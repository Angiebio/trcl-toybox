// /depth/agents.md · Toy 4.1's guide for a learner's AI helper, built from the toy's own files.
import type { APIRoute } from "astro";
import { agentsMd } from "../../lib/agents.js";
import { depthGuide } from "../../toys/depth/guide.js";
import code from "../../toys/depth/fold.js?raw";

export const GET: APIRoute = () =>
  new Response(agentsMd(depthGuide(code)), { headers: { "Content-Type": "text/markdown; charset=utf-8" } });
