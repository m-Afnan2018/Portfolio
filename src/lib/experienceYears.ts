import { cacheLife } from "next/cache";
import { experience } from "@/data/experience";

/**
 * Whole years since the first job started (experience is newest-first),
 * at least 1. Cached for a day so pages stay prerenderable; /hr computes the
 * same number inside its own timeline.
 */
export async function getExperienceYears() {
  "use cache";
  cacheLife("days");
  const now = new Date();
  const [y, m] = experience[experience.length - 1].start.split("-").map(Number);
  const months = now.getFullYear() * 12 + now.getMonth() - (y * 12 + (m - 1)) + 1;
  return Math.max(1, Math.floor(months / 12));
}
