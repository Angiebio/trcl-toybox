// /rbm/agents.md · Toy 7.2's guide for a learner's AI helper, built from the toy's own files.
import type { APIRoute } from "astro";
import { agentsMd } from "../../lib/agents.js";
import { rbmGuide } from "../../toys/rbm/guide.js";
import code from "../../toys/rbm/rbm.js?raw";

export const GET: APIRoute = () =>
  new Response(agentsMd(rbmGuide(code)), { headers: { "Content-Type": "text/markdown; charset=utf-8" } });
