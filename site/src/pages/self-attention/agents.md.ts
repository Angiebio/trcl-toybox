// /self-attention/agents.md · Toy 12.2's guide for a learner's AI helper, built from the toy's own files.
import type { APIRoute } from "astro";
import { agentsMd } from "../../lib/agents.js";
import { selfAttentionGuide } from "../../toys/self-attention/guide.js";
import code from "../../toys/self-attention/heads.js?raw";

export const GET: APIRoute = () =>
  new Response(agentsMd(selfAttentionGuide(code)), { headers: { "Content-Type": "text/markdown; charset=utf-8" } });
