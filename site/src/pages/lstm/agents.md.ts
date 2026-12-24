// /lstm/agents.md · Toy 8.4's guide for a learner's AI helper, built from the toy's own files.
import type { APIRoute } from "astro";
import { agentsMd } from "../../lib/agents.js";
import { lstmGuide } from "../../toys/lstm/guide.js";
import code from "../../widgets/tape/lstm.js?raw";

export const GET: APIRoute = () =>
  new Response(agentsMd(lstmGuide(code)), { headers: { "Content-Type": "text/markdown; charset=utf-8" } });
