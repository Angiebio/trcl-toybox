// /layers/agents.md · Toy 1.7's guide for a learner's AI helper, built from the toy's own files.
import type { APIRoute } from "astro";
import { agentsMd } from "../../lib/agents.js";
import { layersGuide } from "../../toys/layers/guide.js";
import code from "../../widgets/net/forward.js?raw";

export const GET: APIRoute = () =>
  new Response(agentsMd(layersGuide(code)), { headers: { "Content-Type": "text/markdown; charset=utf-8" } });
