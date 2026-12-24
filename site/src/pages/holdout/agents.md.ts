// /holdout/agents.md · Toy 5.2's guide for a learner's AI helper, built from the toy's own files.
import type { APIRoute } from "astro";
import { agentsMd } from "../../lib/agents.js";
import { holdoutGuide } from "../../toys/holdout/guide.js";
import code from "../../widgets/fit/measure.js?raw";

export const GET: APIRoute = () =>
  new Response(agentsMd(holdoutGuide(code)), { headers: { "Content-Type": "text/markdown; charset=utf-8" } });
