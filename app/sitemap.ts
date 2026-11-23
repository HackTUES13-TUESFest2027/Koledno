import { execFileSync } from "node:child_process";
import type { MetadataRoute } from "next";
import { absoluteUrl } from "@/lib/site";

// Статично и при `output: "export"` (временното хостване на r630).
export const dynamic = "force-static";

/** Датата на последния commit, който е сменил текстовете или картата. */
function posledanaPromiana(): Date | undefined {
  try {
    const iso = execFileSync("git", ["log", "-1", "--format=%cI", "--", "content", "public"], {
      encoding: "utf8",
      stdio: ["ignore", "pipe", "ignore"],
    }).trim();
    return iso ? new Date(iso) : undefined;
  } catch {
    return undefined;
  }
}

export default function sitemap(): MetadataRoute.Sitemap {
  return [{ url: absoluteUrl("/"), lastModified: posledanaPromiana() }];
}
