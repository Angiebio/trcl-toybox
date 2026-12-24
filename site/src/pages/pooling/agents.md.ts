// /pooling/agents.md · Toy 9.3's guide for a learner's AI helper, built from the toy's own files.
import type { APIRoute } from "astro";
import { agentsMd } from "../../lib/agents.js";
import { poolingGuide } from "../../toys/pooling/guide.js";
import code from "../../toys/pooling/pool.js?raw";

export const GET: APIRoute = () =>
  new Response(agentsMd(poolingGuide(code)), { headers: { "Content-Type": "text/markdown; charset=utf-8" } });
