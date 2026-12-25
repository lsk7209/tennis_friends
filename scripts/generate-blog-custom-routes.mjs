// Lists blog articles that have their own src/app/blog/<slug>/page.tsx, so the
// proxy can answer unknown blog slugs with an uncached 404 instead of letting
// the ISR [slug] route cache a not-found page. audit:blog-availability checks
// that this list matches the directories.
import fs from "node:fs";
import path from "node:path";

const dir = path.join(process.cwd(), "src/app/blog");
export function listCustomBlogRoutes() {
  return fs.readdirSync(dir, { withFileTypes: true })
    .filter((entry) => entry.isDirectory() && !entry.name.startsWith("[")
      && fs.existsSync(path.join(dir, entry.name, "page.tsx")))
    .map((entry) => entry.name)
    .sort();
}

if (import.meta.url === `file://${process.argv[1]}`) {
  fs.writeFileSync(path.join(process.cwd(), "src/data/blog-custom-routes.json"),
    JSON.stringify(listCustomBlogRoutes(), null, 2) + "\n");
}
