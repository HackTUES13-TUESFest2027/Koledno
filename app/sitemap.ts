import { execFileSync } from "node:child_process";
import type { MetadataRoute } from "next";
import { absoluteUrl } from "@/lib/site";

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
