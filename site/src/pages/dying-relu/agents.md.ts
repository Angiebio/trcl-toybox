// /dying-relu/agents.md · Toy 4.4's guide for a learner's AI helper, built from the toy's own files.
import type { APIRoute } from "astro";
import { agentsMd } from "../../lib/agents.js";
import { dyingReluGuide } from "../../toys/dying-relu/guide.js";
import code from "../../toys/dying-relu/purr.js?raw";

export const GET: APIRoute = () =>
  new Response(agentsMd(dyingReluGuide(code)), { headers: { "Content-Type": "text/markdown; charset=utf-8" } });
