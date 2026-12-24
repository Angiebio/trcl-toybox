// /recommend/agents.md · Toy 3.4's guide for a learner's AI helper, built from the toy's own files.
import type { APIRoute } from "astro";
import { agentsMd } from "../../lib/agents.js";
import { recommendGuide } from "../../toys/recommend/guide.js";
import code from "../../toys/recommend/mf.js?raw";

export const GET: APIRoute = () =>
  new Response(agentsMd(recommendGuide(code)), { headers: { "Content-Type": "text/markdown; charset=utf-8" } });
