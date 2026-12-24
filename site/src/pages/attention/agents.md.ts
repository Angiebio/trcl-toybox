// /attention/agents.md · Toy 12.1's guide for a learner's AI helper, built from the toy's own files.
import type { APIRoute } from "astro";
import { agentsMd } from "../../lib/agents.js";
import { attentionGuide } from "../../toys/attention/guide.js";
import code from "../../widgets/attention/attention.js?raw";

export const GET: APIRoute = () =>
  new Response(agentsMd(attentionGuide(code)), { headers: { "Content-Type": "text/markdown; charset=utf-8" } });
