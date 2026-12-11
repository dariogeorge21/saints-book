import fs from "fs/promises";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const projectRoot = path.resolve(__dirname, "..");
const contentDir = path.join(projectRoot, "content");
const indexFile = path.join(contentDir, "index.json");

/**
 * Synchronizes content/index.json as a lightweight filesystem manifest.
 *
 * Architecture Rule:
 * - profile.json is the single source of truth for saint biographical metadata & translations.
 * - images are discovered dynamically from content/<id>/images/ on the server.
 * - stories are NEVER inlined in index.json; only file paths and available languages are registered.
 */
async function syncIndex() {
  console.log("🔍 Scanning content directory at:", contentDir);

  const entries = await fs.readdir(contentDir, { withFileTypes: true });
  const saintDirs = entries
    .filter((entry) => entry.isDirectory() && !entry.name.startsWith("_"))
    .map((entry) => entry.name)
    .sort();

  const items = [];

  for (const dirName of saintDirs) {
    const saintPath = path.join(contentDir, dirName);
    const profilePath = path.join(saintPath, "profile.json");

    try {
      const profileRaw = await fs.readFile(profilePath, "utf-8");
      const profile = JSON.parse(profileRaw);

      // Detect language subdirectories (e.g. en, hi, ml), excluding special folders like 'images'
      const subEntries = await fs.readdir(saintPath, { withFileTypes: true });
      const langDirs = subEntries
        .filter((e) => e.isDirectory() && e.name !== "images")
        .map((e) => e.name)
        .sort();

      const storiesPaths = {};

      for (const lang of langDirs) {
        const langPath = path.join(saintPath, lang);
        const files = await fs.readdir(langPath);

        const shortStoryFile = files.find(
          (f) => f.toLowerCase() === "shortstory.md"
        );
        const longStoryFile = files.find(
          (f) => f.toLowerCase() === "longstory.md"
        );

        storiesPaths[lang] = {
          ...(shortStoryFile
            ? { shortStory: `content/${dirName}/${lang}/${shortStoryFile}` }
            : {}),
          ...(longStoryFile
            ? { longStory: `content/${dirName}/${lang}/${longStoryFile}` }
            : {}),
        };
      }

      // Push lightweight manifest entry (no duplicated profile data or image lists)
      items.push({
        id: profile.id || dirName,
        path: `content/${dirName}`,
        profile: `content/${dirName}/profile.json`,
        languages: langDirs,
        stories: storiesPaths,
      });

      console.log(`✓ Processed ${dirName} (${langDirs.join(", ")})`);
    } catch (err) {
      console.warn(`⚠️ Skipping ${dirName}: missing or invalid profile.json (${err.message})`);
    }
  }

  const indexData = {
    $schema: "./index.schema.json",
    version: "1.0.0",
    title: "SaintsBook Content Index",
    description: "Primary registry and content manifest for Christian saints chronicles",
    defaultLanguage: "en",
    supportedLanguages: ["en", "ml", "hi"],
    totalItems: items.length,
    items,
  };

  await fs.writeFile(indexFile, JSON.stringify(indexData, null, 2) + "\n", "utf-8");
  console.log(`\n🎉 Successfully synced content/index.json with ${items.length} saints (stories mapped from content files).`);
}

syncIndex().catch((err) => {
  console.error("Error syncing index:", err);
  process.exit(1);
});
