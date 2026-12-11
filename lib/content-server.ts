import fs from "fs/promises";
import path from "path";
import {
  getContentIndex,
  getSaintSummary,
  type ContentLanguage,
  type StoryKind,
  type Saint,
  type SaintProfile,
  type CompleteSaint,
} from "./content";

const VALID_IMAGE_EXTENSIONS = new Set([
  ".jpg",
  ".jpeg",
  ".png",
  ".webp",
  ".svg",
  ".avif",
]);

/**
 * Scans content/[id]/images/ directly on the server and returns sorted API URLs.
 * Server-only cached function.
 */
export async function getSaintImages(id: string): Promise<string[]> {
  "use cache";

  const imagesPath = path.join(process.cwd(), "content", id, "images");

  try {
    const stat = await fs.stat(/*turbopackIgnore: true*/ imagesPath);
    if (!stat.isDirectory()) return [];

    const files = await fs.readdir(/*turbopackIgnore: true*/ imagesPath);
    return files
      .filter((file) => VALID_IMAGE_EXTENSIONS.has(path.extname(file).toLowerCase()))
      .sort((a, b) => a.localeCompare(b, undefined, { numeric: true, sensitivity: "base" }))
      .map((file) => `/api/content/${id}/images/${file}`);
  } catch {
    return [];
  }
}

/**
 * Loads the structured profile for a saint from content/[id]/profile.json.
 * Uses index.json mapping if available, or falls back to standard content path.
 * Server-only cached function.
 */
export async function getSaintProfile(id: string): Promise<SaintProfile | null> {
  "use cache";

  const summary = getSaintSummary(id);
  const rel = summary?.profile
    ? summary.profile.replace(/^content[\\/]/, "")
    : `${id}/profile.json`;
  const fullPath = path.join(process.cwd(), "content", rel);

  try {
    const raw = await fs.readFile(/*turbopackIgnore: true*/ fullPath, "utf-8");
    return JSON.parse(raw) as SaintProfile;
  } catch (error) {
    console.error(`[content] Failed to load profile for ${id}:`, error);
    return null;
  }
}

/**
 * Loads a single saint's profile.json merged with discovered images from content/[id]/images/.
 * Server-only cached function.
 */
export async function getSaintById(id: string): Promise<Saint | null> {
  "use cache";

  const [profile, images] = await Promise.all([
    getSaintProfile(id),
    getSaintImages(id),
  ]);

  if (!profile) return null;

  return {
    ...profile,
    images,
  };
}

/**
 * Loads all registered saints from their individual profile.json files and images/ folders.
 * Preserves the order of content/index.json.
 * Server-only cached function.
 */
export async function getAllSaints(): Promise<Saint[]> {
  "use cache";

  const index = getContentIndex();
  const saints = await Promise.all(
    index.items.map((item) => getSaintById(item.id))
  );

  return saints.filter((saint): saint is Saint => saint !== null);
}

/**
 * Loads the raw markdown story for a saint directly from the content folder.
 * Uses index.json story mapping as the manifest source.
 * Server-only cached function.
 */
export async function getSaintStory(
  id: string,
  language: ContentLanguage = "en",
  kind: StoryKind = "shortStory"
): Promise<string | null> {
  "use cache";

  const summary = getSaintSummary(id);

  // 1. First priority: mapped file path registered in content/index.json
  const mappedRelPath = summary?.stories?.[language]?.[kind];
  if (mappedRelPath) {
    try {
      const rel = mappedRelPath.replace(/^content[\\/]/, "");
      const fullMappedPath = path.join(process.cwd(), "content", rel);
      return await fs.readFile(/*turbopackIgnore: true*/ fullMappedPath, "utf-8");
    } catch {
      // Continue to candidate paths if mapped file failed
    }
  }

  // 2. Direct filesystem resolution in content folder
  const candidates = [
    path.join(process.cwd(), "content", id, language, `${kind}.md`),
    path.join(
      process.cwd(),
      "content",
      id,
      language,
      kind === "longStory" ? "LongStory.md" : "ShortStory.md"
    ),
  ];

  for (const filePath of candidates) {
    try {
      const content = await fs.readFile(/*turbopackIgnore: true*/ filePath, "utf-8");
      return content;
    } catch {
      // Continue to next candidate
    }
  }

  return null;
}

/**
 * Loads the complete saint bundle (profile + discovered images + all stories in all languages).
 * Server-only cached function.
 */
export async function getCompleteSaint(id: string): Promise<CompleteSaint | null> {
  "use cache";

  const [profile, images] = await Promise.all([
    getSaintProfile(id),
    getSaintImages(id),
  ]);

  if (!profile) return null;

  const summary = getSaintSummary(id);
  const languages: ContentLanguage[] = summary?.languages || ["en", "ml", "hi"];
  const stories: CompleteSaint["stories"] = {};

  for (const lang of languages) {
    const [shortStory, longStory] = await Promise.all([
      getSaintStory(id, lang, "shortStory"),
      getSaintStory(id, lang, "longStory"),
    ]);

    stories[lang] = {
      ...(shortStory ? { shortStory } : {}),
      ...(longStory ? { longStory } : {}),
    };
  }

  return {
    profile: {
      ...profile,
      images,
    },
    stories,
  };
}
