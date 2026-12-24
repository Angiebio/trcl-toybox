// /skip/agents.md · Toy 4.5's guide for a learner's AI helper, built from the toy's own files.
import type { APIRoute } from "astro";
import { agentsMd } from "../../lib/agents.js";
import { skipGuide } from "../../toys/skip/guide.js";
import code from "../../widgets/graph/chain.js?raw";

export const GET: APIRoute = () =>
  new Response(agentsMd(skipGuide(code)), { headers: { "Content-Type": "text/markdown; charset=utf-8" } });
