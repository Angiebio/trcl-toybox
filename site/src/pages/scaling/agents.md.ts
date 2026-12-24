// /scaling/agents.md · Toy 2.6's guide for a learner's AI helper, built from the toy's own files.
import type { APIRoute } from "astro";
import { agentsMd } from "../../lib/agents.js";
import { scalingGuide } from "../../toys/scaling/guide.js";
import code from "../../widgets/landscape/measure.js?raw";

export const GET: APIRoute = () =>
  new Response(agentsMd(scalingGuide(code)), { headers: { "Content-Type": "text/markdown; charset=utf-8" } });
