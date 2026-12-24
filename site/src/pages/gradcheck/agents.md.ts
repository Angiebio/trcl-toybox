// /gradcheck/agents.md · Toy 2.5's guide for a learner's AI helper, built from the toy's own files.
import type { APIRoute } from "astro";
import { agentsMd } from "../../lib/agents.js";
import { gradcheckGuide } from "../../toys/gradcheck/guide.js";
import code from "../../widgets/graph/check.js?raw";

export const GET: APIRoute = () =>
  new Response(agentsMd(gradcheckGuide(code)), { headers: { "Content-Type": "text/markdown; charset=utf-8" } });
