import { randomBytes } from "node:crypto";
import { readFile } from "node:fs/promises";
import { createServer } from "node:http";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { experienceCategories } from "../../data/experienceCategories.ts";
import { getPastExperiences, getUpcomingExperiences } from "../../app/data/scheduledExperiences.ts";
import { AdminError, createArchiveStore, today } from "./store.mjs";
import { renderAdmin } from "./view.mjs";

const host = "127.0.0.1";
const directory = dirname(fileURLToPath(import.meta.url));
const maxBodySize = 64 * 1024 * 1024;
const assets = new Map([
  ["/admin.css", ["admin.css", "text/css; charset=utf-8"]],
  ["/admin.js", ["admin.js", "text/javascript; charset=utf-8"]],
]);
const imageTypes = { jpg: "image/jpeg", png: "image/png", webp: "image/webp" };

async function readForm(request, origin) {
  if (Number(request.headers["content-length"]) > maxBodySize) {
    throw new AdminError("This save is larger than 64 MB. Try uploading the photos in smaller batches.", 413);
  }
  const chunks = [];
  let size = 0;
  for await (const chunk of request.iterator({ destroyOnReturn: false })) {
    size += chunk.length;
    if (size > maxBodySize) {
      request.resume();
      throw new AdminError("This save is larger than 64 MB. Try uploading the photos in smaller batches.", 413);
    }
    chunks.push(chunk);
  }

  try {
    return await new Request(origin, {
      method: "POST",
      headers: { "content-type": request.headers["content-type"] ?? "" },
      body: Buffer.concat(chunks),
    }).formData();
  } catch {
    throw new AdminError("The form could not be read. Please try again.");
  }
}

export function createArchiveAdmin(root) {
  const token = randomBytes(32).toString("hex");
  const now = Date.now();
  const reservedSlugs = [...getPastExperiences(now), ...getUpcomingExperiences(now)].map(({ archiveSlug }) => archiveSlug);
  const store = createArchiveStore(root, experienceCategories, reservedSlugs);

  return createServer(async (request, response) => {
    response.setHeader("Cache-Control", "no-store");
    response.setHeader("X-Content-Type-Options", "nosniff");
    response.setHeader("Content-Security-Policy", "default-src 'none'; style-src 'self'; script-src 'self'; img-src 'self'; connect-src 'self'; form-action 'self'; frame-ancestors 'none'; base-uri 'none'");
    response.setHeader("Referrer-Policy", "no-referrer");
    response.setHeader("X-Robots-Tag", "noindex, nofollow");
    const wantsJson = request.headers.accept?.includes("application/json");
    const send = (status, content, contentType = "text/plain; charset=utf-8") => {
      response.writeHead(status, { "content-type": contentType });
      response.end(content);
    };

    try {
      const port = request.socket.localPort;
      const requestHost = request.headers.host;
      if (requestHost !== `${host}:${port}` && requestHost !== `localhost:${port}`) {
        throw new AdminError("Open the archive admin on this computer.", 403);
      }
      const origin = `http://${requestHost}`;
      const url = new URL(request.url, origin);
      if (url.origin !== origin) throw new AdminError("Invalid request address.", 400);

      if (request.method === "GET") {
        const asset = assets.get(url.pathname);
        if (asset) {
          const [file, contentType] = asset;
          return send(200, await readFile(resolve(directory, file)), contentType);
        }
        if (url.pathname.startsWith("/media/")) {
          const [, , id, name, extra] = url.pathname.split("/");
          if (!name || extra !== undefined) throw new AdminError("Image unavailable.", 404);
          const image = await store.readImage(id, name);
          return send(200, image, imageTypes[name.split(".").at(-1)]);
        }
        if (url.pathname !== "/") throw new AdminError("Page unavailable.", 404);

        const drafts = await store.list();
        const draft = drafts.find(({ id }) => id === url.searchParams.get("edit"));
        const currentYear = Number(today().slice(0, 4));
        const requestedYear = Number(url.searchParams.get("year"));
        const year = draft
          ? Number(draft.date.slice(0, 4))
          : Number.isInteger(requestedYear) && requestedYear >= 2024 && requestedYear <= currentYear
            ? requestedYear
            : currentYear;
        return send(200, renderAdmin({ drafts, year, draft, categories: experienceCategories, token, result: url.searchParams.get("result") }), "text/html; charset=utf-8");
      }

      if (request.method === "POST" && (url.pathname === "/save" || url.pathname === "/publish")) {
        if (request.headers.origin !== origin) throw new AdminError("Use the archive form in this browser tab.", 403);
        const form = await readForm(request, origin);
        if (form.get("csrf") !== token) throw new AdminError("Reload the archive form and try again.", 403);
        const publishing = url.pathname === "/publish";
        const draft = await (publishing ? store.publish(form) : store.save(form));
        const params = new URLSearchParams({
          year: draft.date.slice(0, 4),
          edit: draft.id,
          result: publishing ? "published" : "saved",
        });
        const location = `/?${params}`;
        if (wantsJson) return send(200, JSON.stringify({ location }), "application/json");
        response.writeHead(303, { Location: location });
        return response.end();
      }

      throw new AdminError("Page unavailable.", 404);
    } catch (error) {
      const known = error instanceof AdminError;
      if (!known) console.error("Archive admin:", error.code ?? error.name);
      const message = known ? error.message : "The archive could not save your changes. Try again.";
      const status = known ? error.status : 500;
      if (wantsJson) return send(status, JSON.stringify({ message }), "application/json");
      return send(status, message);
    }
  });
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const projectRoot = resolve(directory, "../..");
  const server = createArchiveAdmin(projectRoot);
  server.on("error", (error) => {
    console.error(error.code === "EADDRINUSE" ? "Port 3001 is already in use." : `Archive admin could not start: ${error.message}`);
    process.exitCode = 1;
  });
  server.listen(3001, host, () => {
    console.log("KultureKatta archive admin is open at http://127.0.0.1:3001");
  });
}
