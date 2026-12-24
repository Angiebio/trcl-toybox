// /loss/agents.md · toy 1.6's guide for a learner's AI helper, built from the toy's own files.
import type { APIRoute } from "astro";
import { agentsMd } from "../../lib/agents.js";
import { lossGuide } from "../../toys/loss/guide.js";
import code from "../../toys/loss/ouch.js?raw";

export const GET: APIRoute = () =>
  new Response(agentsMd(lossGuide(code)), { headers: { "Content-Type": "text/markdown; charset=utf-8" } });
