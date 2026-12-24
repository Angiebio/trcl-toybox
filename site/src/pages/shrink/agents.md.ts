// /shrink/agents.md · Toy 5.4's guide for a learner's AI helper, built from the toy's own files.
import type { APIRoute } from "astro";
import { agentsMd } from "../../lib/agents.js";
import { shrinkGuide } from "../../toys/shrink/guide.js";
import code from "../../widgets/fit/fit.js?raw";

export const GET: APIRoute = () =>
  new Response(agentsMd(shrinkGuide(code)), { headers: { "Content-Type": "text/markdown; charset=utf-8" } });
