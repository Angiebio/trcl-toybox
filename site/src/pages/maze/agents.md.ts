// /maze/agents.md · toy 11.2's guide for a learner's AI helper, built from the toy's own files.
import type { APIRoute } from "astro";
import { agentsMd } from "../../lib/agents.js";
import { mazeGuide } from "../../toys/maze/guide.js";
import code from "../../widgets/rl/grid.js?raw";

export const GET: APIRoute = () =>
  new Response(agentsMd(mazeGuide(code)), { headers: { "Content-Type": "text/markdown; charset=utf-8" } });
