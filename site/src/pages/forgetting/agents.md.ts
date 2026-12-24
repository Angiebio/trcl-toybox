// /forgetting/agents.md · Toy 8.3's guide for a learner's AI helper, built from the toy's own files.
import type { APIRoute } from "astro";
import { agentsMd } from "../../lib/agents.js";
import { forgettingGuide } from "../../toys/forgetting/guide.js";
import code from "../../widgets/tape/rnn.js?raw";

export const GET: APIRoute = () =>
  new Response(agentsMd(forgettingGuide(code)), { headers: { "Content-Type": "text/markdown; charset=utf-8" } });
