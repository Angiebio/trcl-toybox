// /som/agents.md · Toy 12.6's guide for a learner's AI helper, built from the toy's own files.
import type { APIRoute } from "astro";
import { agentsMd } from "../../lib/agents.js";
import { somGuide } from "../../toys/som/guide.js";
import code from "../../toys/som/som.js?raw";

export const GET: APIRoute = () =>
  new Response(agentsMd(somGuide(code)), { headers: { "Content-Type": "text/markdown; charset=utf-8" } });
