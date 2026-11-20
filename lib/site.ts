/**
 * Адресът на сайта. Никога не пиши домейна на ръка: сайтът на Hack TUES 12 публикуваше
 * адреси за hack-tues.com, след като се премести на 12.hack-tues.com.
 *
 * Vercel дава VERCEL_PROJECT_PRODUCTION_URL сам (домейнът от Settings → Domains).
 * NEXT_PUBLIC_SITE_URL го надделява, ако трябва друг адрес.
 */
const productionHost = process.env.VERCEL_PROJECT_PRODUCTION_URL;

export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (productionHost ? `https://${productionHost}` : "http://localhost:3000");

export const absoluteUrl = (path: string) => new URL(path, SITE_URL).toString();
