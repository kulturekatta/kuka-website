import { randomUUID } from "node:crypto";
import { copyFile, mkdir, readFile, rename, writeFile } from "node:fs/promises";
import { constants } from "node:fs";
import { dirname, join } from "node:path";

export const firstEventDate = "2024-06-01";
export const maxGalleryImages = 12;
export const maxFacilitators = 8;
const bytesPerMegabyte = 1024 * 1024;
const idPattern = /^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/;
const filePattern = /^[a-f0-9-]{36}\.(jpg|png|webp)$/;
const localDate = new Intl.DateTimeFormat("en-CA", {
  timeZone: "Asia/Kolkata",
  year: "numeric",
  month: "2-digit",
  day: "2-digit",
});

export function today() {
  const parts = Object.fromEntries(localDate.formatToParts(new Date()).map(({ type, value }) => [type, value]));
  return `${parts.year}-${parts.month}-${parts.day}`;
}

export class AdminError extends Error {
  constructor(message, status = 400) {
    super(message);
    this.status = status;
  }
}

async function readList(path) {
  try {
    const entries = JSON.parse(await readFile(path, "utf8"));
    if (!Array.isArray(entries)) throw new Error("Archive data must be an array.");
    return entries;
  } catch (error) {
    if (error.code === "ENOENT") return [];
    throw error;
  }
}

async function writeList(path, entries) {
  await mkdir(dirname(path), { recursive: true });
  const stagingPath = `${path}.${randomUUID()}.tmp`;
  await writeFile(stagingPath, `${JSON.stringify(entries, null, 2)}\n`, { flag: "wx" });
  await rename(stagingPath, path);
}

function clean(value, max = 200) {
  return typeof value === "string" ? value.trim().slice(0, max) : "";
}

function parseDate(value) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const date = new Date(`${value}T00:00:00Z`);
  return !Number.isNaN(date.valueOf()) && date.toISOString().slice(0, 10) === value;
}

function optionalNumber(value, label, minimum) {
  if (!value) return undefined;
  if (!/^\d{1,6}$/.test(value) || Number(value) < minimum) {
    throw new AdminError(`Enter a whole number for ${label} of at least ${minimum}.`);
  }
  return Number(value);
}

function mediaUrl(value, label) {
  if (!value) return undefined;
  try {
    const url = new URL(value);
    if (url.protocol === "https:" && !url.username && !url.password) return url.href;
  } catch {
    // Invalid text receives the same guidance as an unsupported URL.
  }
  throw new AdminError(`Enter a full HTTPS link for ${label}.`);
}

function imageExtension(bytes) {
  if (bytes.length >= 4 && bytes[0] === 0xff && bytes[1] === 0xd8 && bytes[2] === 0xff) return "jpg";
  if (bytes.subarray(0, 8).equals(Buffer.from("89504e470d0a1a0a", "hex"))) return "png";
  if (bytes.toString("ascii", 0, 4) === "RIFF" && bytes.toString("ascii", 8, 12) === "WEBP") return "webp";
  return null;
}

async function acceptImage(file, previous, alt, caption, uploads) {
  if (file && typeof file !== "string" && file.size) {
    if (file.size > 8 * bytesPerMegabyte) throw new AdminError("Each image must be 8 MB or smaller.");
    const bytes = Buffer.from(await file.arrayBuffer());
    const extension = imageExtension(bytes);
    if (!extension) throw new AdminError("Choose a JPEG, PNG, or WebP image.");
    const name = `${randomUUID()}.${extension}`;
    uploads.push({ name, bytes });
    return { file: name, alt, caption };
  }
  return previous ? { file: previous.file, alt, caption } : undefined;
}

async function readImages(form, prefix, prior, limit, uploads) {
  const files = form.getAll(prefix + "File");
  if (files.length > limit) throw new AdminError(`This section accepts up to ${limit} photos.`);
  const kept = form.getAll(prefix + "Kept");
  const descriptions = form.getAll(prefix + "Alt");
  const captions = form.getAll(prefix + "Caption");
  return Promise.all(files.map((file, index) => acceptImage(
    file,
    prior.find((image) => image.file === kept[index]),
    clean(descriptions[index], 240),
    clean(captions[index], 240),
    uploads,
  )));
}

function allImages(draft) {
  return [draft.cover, draft.poster, ...draft.gallery, ...draft.facilitators.map(({ image }) => image)].filter(Boolean);
}

function publicRecord(draft) {
  const path = `/images/past-experiences/${draft.date.slice(0, 4)}/${draft.slug}`;
  const makeImage = (image) => ({
    src: `${path}/${image.file}`,
    alt: image.alt,
    ...(image.caption && { caption: image.caption }),
  });
  return {
    slug: draft.slug,
    title: draft.title,
    date: draft.date,
    city: draft.city,
    categorySlug: draft.categorySlug,
    format: draft.format,
    description: draft.description,
    ...(draft.venue && { venue: draft.venue }),
    ...(draft.durationMinutes !== undefined && { durationMinutes: draft.durationMinutes }),
    ...(draft.attendance !== undefined && { attendance: draft.attendance }),
    ...(draft.story.length && { story: draft.story }),
    ...(draft.highlights.length && { highlights: draft.highlights }),
    ...(draft.galleryTitle && { galleryTitle: draft.galleryTitle }),
    ...(draft.cover && { image: makeImage(draft.cover) }),
    ...(draft.poster && { originalCreative: makeImage(draft.poster) }),
    ...(draft.gallery.length && { gallery: draft.gallery.map(makeImage) }),
    ...(draft.video && { video: draft.video }),
    ...(draft.originalHref && { originalHref: draft.originalHref }),
    ...(draft.termsHref && { termsHref: draft.termsHref }),
    ...(draft.facilitators.length && {
      facilitators: draft.facilitators.map(({ name, bio, image }) => ({
        name,
        ...(bio && { bio }),
        ...(image && { image: makeImage(image) }),
      })),
    }),
  };
}

function chooseSlug(title, date, taken) {
  const words = title.toLowerCase().normalize("NFKD").replace(/\p{M}/gu, "");
  const base = words.replace(/[^a-z\d]+/g, "-").slice(0, 68).replace(/^-+|-+$/g, "") || "experience";
  const datedSlug = `${base}-${date}`;
  let slug = datedSlug;
  let edition = 2;
  while (taken.has(slug)) slug = `${datedSlug}-${edition++}`;
  return slug;
}

export function createArchiveStore(root, categories, reservedSlugs = []) {
  const privateRoot = join(root, ".archive-admin");
  const draftsPath = join(privateRoot, "drafts.json");
  const uploadsPath = join(privateRoot, "uploads");
  const publishedPath = join(root, "app", "data", "historicalExperiences.json");
  const categorySlugs = new Set(categories.map(({ slug }) => slug));
  let queue = Promise.resolve();

  function mutate(action) {
    const next = queue.then(action);
    queue = next.catch(() => {});
    return next;
  }

  function getDraft(form, drafts) {
    const id = clean(form.get("id"));
    const draft = drafts.find((record) => record.id === id);
    if (id && !draft) throw new AdminError("This draft could not be found.", 404);
    if (draft && String(draft.revision) !== form.get("revision")) {
      throw new AdminError("This draft changed in another tab. Open it again before saving.", 409);
    }
    return draft;
  }

  return {
    async list() {
      const [drafts, published] = await Promise.all([readList(draftsPath), readList(publishedPath)]);
      return drafts.map((draft) => {
        const entry = published.find(({ slug }) => slug === draft.slug);
        return {
          ...draft,
          status: entry
            ? (JSON.stringify(publicRecord(draft)) === JSON.stringify(entry) ? "In local archive" : "Unpublished edits")
            : "Draft",
        };
      }).sort((a, b) => b.date.localeCompare(a.date) || a.title.localeCompare(b.title));
    },
    save(form) {
      return mutate(async () => {
        const drafts = await readList(draftsPath);
        const previous = getDraft(form, drafts);
        const text = (name, max) => clean(form.get(name), max);
        const id = previous?.id ?? randomUUID();
        const title = text("title", 160);
        const date = text("date", 10);
        if (!title) throw new AdminError("Enter the experience title.");
        if (!parseDate(date) || date < firstEventDate || date > today()) {
          throw new AdminError("Enter the actual experience date between 1 June 2024 and today.");
        }
        const categorySlug = text("categorySlug", 80);
        if (categorySlug && !categorySlugs.has(categorySlug)) throw new AdminError("Choose a category from the list.");
        const videoSrc = mediaUrl(text("videoSrc", 1200), "the video");
        const videoCaptions = mediaUrl(text("videoCaptions", 1200), "video captions");
        const videoTitle = text("videoTitle", 160);
        const uploads = [];
        const [cover] = await readImages(form, "cover", [previous?.cover].filter(Boolean), 1, uploads);
        const [poster] = await readImages(form, "poster", [previous?.poster].filter(Boolean), 1, uploads);
        const gallery = (await readImages(form, "gallery", previous?.gallery ?? [], maxGalleryImages, uploads)).filter(Boolean);
        const names = form.getAll("facilitatorName");
        const bios = form.getAll("facilitatorBio");
        const photos = await readImages(form, "facilitator", (previous?.facilitators ?? []).map(({ image }) => image).filter(Boolean), maxFacilitators, uploads);
        if (names.length > maxFacilitators) throw new AdminError(`Add up to ${maxFacilitators} facilitators.`);
        const facilitators = names.map((name, index) => ({
          name: clean(name, 160),
          bio: clean(bios[index], 2500),
          image: photos[index],
        })).filter(({ name, bio, image }) => name || bio || image);
        const draft = {
          id,
          slug: previous?.slug,
          revision: (previous?.revision ?? 0) + 1,
          title,
          date,
          city: text("city"),
          venue: text("venue"),
          categorySlug,
          format: text("format"),
          durationMinutes: optionalNumber(text("durationMinutes"), "duration", 1),
          attendance: optionalNumber(text("attendance"), "attendance", 0),
          description: text("description", 600),
          story: text("story", 12000).split(/\r?\n\s*\r?\n/).map((value) => value.trim()).filter(Boolean),
          highlights: text("highlights", 6000).split(/\r?\n/).map((value) => value.trim()).filter(Boolean),
          cover,
          poster,
          gallery,
          galleryTitle: text("galleryTitle", 160),
          facilitators,
          video: videoSrc || videoTitle || videoCaptions ? { src: videoSrc, title: videoTitle, captions: videoCaptions } : undefined,
          originalHref: mediaUrl(text("originalHref", 1200), "the original event page"),
          termsHref: mediaUrl(text("termsHref", 1200), "the event terms"),
        };

        if (uploads.length) {
          const folder = join(uploadsPath, id);
          await mkdir(folder, { recursive: true });
          for (const { name, bytes } of uploads) {
            await writeFile(join(folder, name), bytes, { flag: "wx" });
          }
        }
        await writeList(draftsPath, [...drafts.filter((item) => item.id !== id), draft]);
        return draft;
      });
    },
    publish(form) {
      return mutate(async () => {
        const drafts = await readList(draftsPath);
        const draft = getDraft(form, drafts);
        if (!draft) throw new AdminError("Save a draft before adding it to the archive.");
        if (!draft.city || !draft.format || !draft.categorySlug || !draft.description) {
          throw new AdminError("Add a city, category, format, and short recap before adding this experience to the archive.");
        }
        if (draft.facilitators.some(({ name }) => !name)) throw new AdminError("Enter a name for each facilitator you include.");
        if (draft.video && (!draft.video.title || !draft.video.src)) {
          throw new AdminError("Add both a title and a direct link for the video before adding it to the archive.");
        }
        const images = allImages(draft);
        if (images.some(({ alt }) => !alt)) throw new AdminError("Add a short image description for each photo before adding it to the archive.");
        const published = await readList(publishedPath);
        if (!draft.slug) {
          const taken = new Set([...reservedSlugs, ...published.map(({ slug }) => slug), ...drafts.map(({ slug }) => slug)]);
          draft.slug = chooseSlug(draft.title, draft.date, taken);
          await writeList(draftsPath, drafts);
        }
        const entry = publicRecord(draft);
        if (images.length) {
          const folder = join(root, "public", "images", "past-experiences", draft.date.slice(0, 4), draft.slug);
          await mkdir(folder, { recursive: true });
          for (const { file } of images) {
            try {
              await copyFile(join(uploadsPath, draft.id, file), join(folder, file), constants.COPYFILE_EXCL);
            } catch (error) {
              if (error.code !== "EEXIST") throw error;
            }
          }
        }
        await writeList(publishedPath, [...published.filter(({ slug }) => slug !== draft.slug), entry]
          .sort((a, b) => b.date.localeCompare(a.date) || a.slug.localeCompare(b.slug)));
        return draft;
      });
    },
    async readImage(id, name) {
      if (!idPattern.test(id) || !filePattern.test(name)) throw new AdminError("Image unavailable.", 404);
      try {
        return await readFile(join(uploadsPath, id, name));
      } catch (error) {
        if (error.code === "ENOENT") throw new AdminError("Image unavailable.", 404);
        throw error;
      }
    },
  };
}
