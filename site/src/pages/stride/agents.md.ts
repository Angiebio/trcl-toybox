// /stride/agents.md · Toy 9.2's guide for a learner's AI helper, built from the toy's own files.
import type { APIRoute } from "astro";
import { agentsMd } from "../../lib/agents.js";
import { strideGuide } from "../../toys/stride/guide.js";
import code from "../../toys/stride/size.js?raw";

export const GET: APIRoute = () =>
  new Response(agentsMd(strideGuide(code)), { headers: { "Content-Type": "text/markdown; charset=utf-8" } });
