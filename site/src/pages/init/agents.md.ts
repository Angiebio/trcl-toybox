// /init/agents.md · Toy 2.7's guide for a learner's AI helper, built from the toy's own files.
import type { APIRoute } from "astro";
import { agentsMd } from "../../lib/agents.js";
import { initGuide } from "../../toys/init/guide.js";
import code from "../../toys/init/init.js?raw";

export const GET: APIRoute = () =>
  new Response(agentsMd(initGuide(code)), { headers: { "Content-Type": "text/markdown; charset=utf-8" } });
