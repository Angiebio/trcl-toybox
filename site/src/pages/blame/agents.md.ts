// /blame/agents.md · Toy 2.1's guide for a learner's AI helper, built from the toy's own files.
import type { APIRoute } from "astro";
import { agentsMd } from "../../lib/agents.js";
import { blameGuide } from "../../toys/blame/guide.js";
import code from "../../widgets/graph/graph.js?raw";

export const GET: APIRoute = () =>
  new Response(agentsMd(blameGuide(code)), { headers: { "Content-Type": "text/markdown; charset=utf-8" } });
