// /ensembles/agents.md · Toy 5.6's guide for a learner's AI helper, built from the toy's own files.
import type { APIRoute } from "astro";
import { agentsMd } from "../../lib/agents.js";
import { ensemblesGuide } from "../../toys/ensembles/guide.js";
import code from "../../widgets/plane/ensemble.js?raw";

export const GET: APIRoute = () =>
  new Response(agentsMd(ensemblesGuide(code)), { headers: { "Content-Type": "text/markdown; charset=utf-8" } });
