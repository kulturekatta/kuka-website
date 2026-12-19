import { firstEventDate, maxFacilitators, maxGalleryImages, today } from "./store.mjs";

const escape = (value = "") => String(value).replace(/[&<>"']/g, (symbol) => ({
  "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;",
}[symbol]));

const monthName = new Intl.DateTimeFormat("en-IN", { month: "long", timeZone: "UTC" });
const fullDate = new Intl.DateTimeFormat("en-IN", { dateStyle: "medium", timeZone: "UTC" });
const dateObject = (date) => new Date(`${date}T00:00:00Z`);
const yearUrl = (year, id) => id ? `/?year=${year}&amp;edit=${id}` : `/?year=${year}`;

function input(name, label, value, { type = "text", max = 200, required = false, props = "" } = {}) {
  return `<label>${escape(label)}
    <input type="${type}" name="${name}" value="${escape(value)}" maxlength="${max}" ${required ? "required" : ""} ${props}>
  </label>`;
}

function textarea(name, label, value, max, rows = 4) {
  return `<label>${escape(label)}
    <textarea name="${name}" rows="${rows}" maxlength="${max}">${escape(value)}</textarea>
  </label>`;
}

function photoFields(prefix, image, id, label) {
  return `<div class="photo-fields">
    ${image ? `<img class="thumbnail" src="/media/${escape(id)}/${escape(image.file)}" alt="${escape(image.alt)}">` : ""}
    <input type="hidden" name="${prefix}Kept" value="${escape(image?.file)}">
    <label>${escape(label)}
      <input type="file" name="${prefix}File" accept="image/jpeg,image/png,image/webp">
    </label>
    <div class="row">
      ${input(prefix + "Alt", "Image description (alt text)", image?.alt, { max: 240 })}
      ${input(prefix + "Caption", "Caption (optional)", image?.caption, { max: 240 })}
    </div>
    ${image ? '<button type="button" class="text-button" data-clear-image>Clear photo</button>' : ""}
  </div>`;
}

function galleryRow(image, id) {
  return `<fieldset class="entry-row" data-row>
    <legend>Gallery photo</legend>
    ${photoFields("gallery", image, id, "Choose a photo")}
    <button type="button" class="text-button" data-remove-row>Remove photo from draft</button>
  </fieldset>`;
}

function facilitatorRow(facilitator, id) {
  return `<fieldset class="entry-row" data-row>
    <legend>Facilitator</legend>
    ${input("facilitatorName", "Name", facilitator?.name, { max: 160 })}
    ${textarea("facilitatorBio", "Bio (optional)", facilitator?.bio, 2500, 3)}
    ${photoFields("facilitator", facilitator?.image, id, "Portrait (optional)")}
    <button type="button" class="text-button" data-remove-row>Remove facilitator from draft</button>
  </fieldset>`;
}

function yearList(year, records, currentId) {
  const grouped = new Map();
  for (const record of records.filter((item) => item.date.startsWith(`${year}-`))) {
    const month = monthName.format(dateObject(record.date));
    if (!grouped.has(month)) grouped.set(month, []);
    grouped.get(month).push(record);
  }
  if (!grouped.size) return '<p class="muted">No entries for this year yet.</p>';

  return [...grouped].map(([month, entries]) => `
    <h3 class="month">${month}</h3>
    <ul class="entries">${entries.map((entry) => `<li>
      <a href="${yearUrl(year, entry.id)}" ${entry.id === currentId ? 'aria-current="page"' : ""}>
        <strong>${escape(entry.title)}</strong>
        <span>${fullDate.format(dateObject(entry.date))} · ${escape(entry.status)}</span>
      </a>
    </li>`).join("")}</ul>
  `).join("");
}

export function renderAdmin({ drafts, year, draft, categories, token, result }) {
  const years = Array.from({ length: Number(today().slice(0, 4)) - 2024 + 1 }, (_, index) => 2024 + index);
  const notice = result === "published"
    ? "Saved to the local website files. Rebuild the preview to see the entry in The Katta Archives."
    : result === "saved" ? "Draft saved. You can return to it from the year list." : "";
  const draftId = escape(draft?.id);
  const revision = escape(draft?.revision);
  const title = draft ? `Edit ${draft.title}` : "Add a past experience";
  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>KultureKatta Archive Admin</title>
  <link rel="stylesheet" href="/admin.css">
  <script src="/admin.js" defer></script>
</head>
<body>
  <header class="masthead">
    <div class="shell header-content">
      <div><p class="eyebrow">KultureKatta</p><strong>Archive Admin</strong></div>
      <a href="http://localhost:3000/past-experiences" target="_blank" rel="noopener noreferrer">Open the public preview ↗</a>
    </div>
  </header>
  <main class="shell">
    <section class="intro">
      <p class="eyebrow">Since June 2024</p>
      <h1>Past experiences</h1>
      <p>Start with a draft, then add it to The Katta Archives when the details and media are ready.</p>
    </section>

    <div class="workspace">
      <aside class="panel library" aria-labelledby="library-title">
        <h2 id="library-title">Browse by year</h2>
        <nav class="years" aria-label="Archive years">
          ${years.map((option) => `<a href="${yearUrl(option)}" ${option === year ? 'aria-current="page"' : ""}>${option}</a>`).join("")}
        </nav>
        <div class="library-heading"><h3>${year}</h3><a href="${yearUrl(year)}">New entry</a></div>
        ${yearList(year, drafts, draft?.id)}
      </aside>

      <div class="editor">
        <div class="panel form-title">
          <h2>${escape(title)}</h2>
          <p class="muted">${draft ? escape(draft.status) : "Title and date are enough to save a draft."}</p>
          ${draft?.slug ? `<p class="permalink">Page address <code>/past-experiences/${escape(draft.slug)}</code></p>` : ""}
        </div>
        ${notice ? `<p class="notice" role="status">${notice}</p>` : ""}

        <form action="/save" method="post" enctype="multipart/form-data" data-save>
          <input type="hidden" name="csrf" value="${token}">
          <input type="hidden" name="id" value="${draftId}">
          <input type="hidden" name="revision" value="${revision}">
          <div class="form-sections">
            <fieldset class="panel">
              <legend>Event details</legend>
              ${input("title", "Experience title", draft?.title, { max: 160, required: true })}
              <div class="row">
                ${input("date", "Date", draft?.date, { type: "date", required: true, props: `min="${firstEventDate}" max="${today()}"` })}
                ${input("city", "City", draft?.city)}
                ${input("venue", "Venue (optional)", draft?.venue)}
                <label>Category
                  <select name="categorySlug">
                    <option value="">Select a category</option>
                    ${categories.map(({ slug, title }) => `<option value="${escape(slug)}" ${draft?.categorySlug === slug ? "selected" : ""}>${escape(title)}</option>`).join("")}
                  </select>
                </label>
                ${input("format", "Experience format", draft?.format, { props: 'placeholder="e.g. Hands-on Workshop"' })}
                ${input("durationMinutes", "Duration in minutes (optional)", draft?.durationMinutes, { type: "number", props: 'min="1" max="999999" step="1"' })}
              </div>
              ${input("attendance", "Verified attendance (optional)", draft?.attendance, { type: "number", props: 'min="0" max="999999" step="1"' })}
              ${input("originalHref", "HTTPS link to the original event page (optional)", draft?.originalHref, { type: "url", max: 1200 })}
              ${input("termsHref", "HTTPS link to event terms (optional)", draft?.termsHref, { type: "url", max: 1200 })}
            </fieldset>

            <fieldset class="panel">
              <legend>Write the recap</legend>
              ${textarea("description", "Short recap for the archive card", draft?.description, 600, 3)}
              ${textarea("story", "The experience · separate paragraphs with a blank line", draft?.story.join("\n\n"), 12000, 6)}
              ${textarea("highlights", "What we did · one highlight per line", draft?.highlights.join("\n"), 6000, 4)}
            </fieldset>

            <fieldset class="panel">
              <legend>Artists and facilitators</legend>
              <div data-rows="facilitators">${(draft?.facilitators.length ? draft.facilitators : [undefined]).map((person) => facilitatorRow(person, draft?.id)).join("")}</div>
              <button type="button" class="secondary" data-add="facilitators" data-limit="${maxFacilitators}">Add a facilitator</button>
              <template id="facilitators-template">${facilitatorRow()}</template>
            </fieldset>

            <fieldset class="panel">
              <legend>Photos and original creative</legend>
              <p class="muted">Choose JPEG, PNG, or WebP files up to 8 MB each and 64 MB per save. Add an image description before putting each photo in the archive.</p>
              ${photoFields("cover", draft?.cover, draft?.id, "Cover photo")}
              ${input("galleryTitle", "Gallery heading (optional)", draft?.galleryTitle, { max: 160 })}
              <div data-rows="gallery">${(draft?.gallery.length ? draft.gallery : [undefined]).map((photo) => galleryRow(photo, draft?.id)).join("")}</div>
              <button type="button" class="secondary" data-add="gallery" data-limit="${maxGalleryImages}">Add a gallery photo</button>
              <template id="gallery-template">${galleryRow()}</template>
              ${photoFields("poster", draft?.poster, draft?.id, "Original poster or creative (optional)")}
            </fieldset>

            <fieldset class="panel">
              <legend>Hosted video (optional)</legend>
              ${input("videoTitle", "Video title", draft?.video?.title, { max: 160 })}
              ${input("videoSrc", "Direct HTTPS link to the video file", draft?.video?.src, { type: "url", max: 1200 })}
              ${input("videoCaptions", "HTTPS link to WebVTT captions (optional)", draft?.video?.captions, { type: "url", max: 1200 })}
            </fieldset>
          </div>
          <div class="save-bar">
            <p data-status role="status" aria-live="polite"></p>
            <button type="submit" class="primary">Save draft</button>
          </div>
        </form>

        ${draft ? `<form class="panel publish" action="/publish" method="post" data-publish>
          <input type="hidden" name="csrf" value="${token}">
          <input type="hidden" name="id" value="${draftId}">
          <input type="hidden" name="revision" value="${revision}">
          <h3>Add to The Katta Archives</h3>
          <p>Review the saved details and use media you have permission to publish. This writes to the local website files.</p>
          <button type="submit" class="primary">${draft.slug ? "Update local archive" : "Add to local archive"}</button>
          <p data-status role="status" aria-live="polite"></p>
        </form>` : ""}
      </div>
    </div>
  </main>
</body>
</html>`;
}
