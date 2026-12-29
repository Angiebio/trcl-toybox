// /sitemap.xml · every page a search engine should find: the home page, each live toy, and any
// extra pages listed below. Built from registry.js, so a new toy joins the map the day it goes live.
// v0.1 · 29DEC2026 · Flame Johnson (Angie opened the toy box to search engines, 29 Dec 2026)
//
// Philosophical: a map that's written by hand goes stale the first time someone forgets it. This
// one is drawn from the same list the home page reads, so it can't disagree with what's on the shelf.
import type { APIRoute } from "astro";
import { liveToys } from "../toys/registry.js";

const SITE = "https://toybox.therealcat.ai";
// Pages that aren't toys. Add one here when it should be found by search.
const EXTRA = ["/teach/"];

export const GET: APIRoute = () => {
  const paths = ["/", ...EXTRA, ...liveToys().map((t) => `/${t.slug}/`)];
  const urls = paths.map((p) => `  <url><loc>${SITE}${p}</loc></url>`).join("\n");
  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;
  return new Response(xml, { headers: { "Content-Type": "application/xml; charset=utf-8" } });
};
