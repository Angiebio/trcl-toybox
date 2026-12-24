// /optimizers/agents.md · Toy 4.6's guide for a learner's AI helper, built from the toy's own files.
import type { APIRoute } from "astro";
import { agentsMd } from "../../lib/agents.js";
import { optimizersGuide } from "../../toys/optimizers/guide.js";
import code from "../../widgets/landscape/optimizers.js?raw";

export const GET: APIRoute = () =>
  new Response(agentsMd(optimizersGuide(code)), { headers: { "Content-Type": "text/markdown; charset=utf-8" } });
