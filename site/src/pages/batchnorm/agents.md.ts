// /batchnorm/agents.md · Toy 4.8's guide for a learner's AI helper, built from the toy's own files.
import type { APIRoute } from "astro";
import { agentsMd } from "../../lib/agents.js";
import { batchnormGuide } from "../../toys/batchnorm/guide.js";
import code from "../../widgets/bars/batchnorm.js?raw";

export const GET: APIRoute = () =>
  new Response(agentsMd(batchnormGuide(code)), { headers: { "Content-Type": "text/markdown; charset=utf-8" } });
