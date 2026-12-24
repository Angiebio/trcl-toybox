// /digits/agents.md · Toy 1.9's guide for a learner's AI helper, built from the toy's own files.
import type { APIRoute } from "astro";
import { agentsMd } from "../../lib/agents.js";
import { digitsGuide } from "../../toys/digits/guide.js";
import reader from "../../toys/digits/reader.js?raw";
import eye from "../../toys/digits/eye.js?raw";

export const GET: APIRoute = () =>
  new Response(agentsMd(digitsGuide(`${reader.trimEnd()}\n\n// ---- eye.js ----\n${eye}`)), { headers: { "Content-Type": "text/markdown; charset=utf-8" } });
