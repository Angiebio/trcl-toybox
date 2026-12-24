// /minibatch/agents.md · Toy 2.4's guide for a learner's AI helper, built from the toy's own files.
import type { APIRoute } from "astro";
import { agentsMd } from "../../lib/agents.js";
import { minibatchGuide } from "../../toys/minibatch/guide.js";
import code from "../../widgets/landscape/batch.js?raw";

export const GET: APIRoute = () =>
  new Response(agentsMd(minibatchGuide(code)), { headers: { "Content-Type": "text/markdown; charset=utf-8" } });
