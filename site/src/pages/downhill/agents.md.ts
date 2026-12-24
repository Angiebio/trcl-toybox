// /downhill/agents.md · Toy 2.3's guide for a learner's AI helper, built from the toy's own files.
import type { APIRoute } from "astro";
import { agentsMd } from "../../lib/agents.js";
import { downhillGuide } from "../../toys/downhill/guide.js";
import code from "../../widgets/landscape/hill.js?raw";

export const GET: APIRoute = () =>
  new Response(agentsMd(downhillGuide(code)), { headers: { "Content-Type": "text/markdown; charset=utf-8" } });
