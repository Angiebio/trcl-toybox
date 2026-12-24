// /softmax/agents.md · toy 1.5's guide for a learner's AI helper, built from the toy's own files.
import type { APIRoute } from "astro";
import { agentsMd } from "../../lib/agents.js";
import { softmaxGuide } from "../../toys/softmax/guide.js";
import code from "../../widgets/bars/softmax.js?raw";

export const GET: APIRoute = () =>
  new Response(agentsMd(softmaxGuide(code)), { headers: { "Content-Type": "text/markdown; charset=utf-8" } });
