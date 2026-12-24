// /cliffs/agents.md · Toy 4.3's guide for a learner's AI helper, built from the toy's own files.
import type { APIRoute } from "astro";
import { agentsMd } from "../../lib/agents.js";
import { cliffsGuide } from "../../toys/cliffs/guide.js";
import code from "../../widgets/landscape/leash.js?raw";

export const GET: APIRoute = () =>
  new Response(agentsMd(cliffsGuide(code)), { headers: { "Content-Type": "text/markdown; charset=utf-8" } });
