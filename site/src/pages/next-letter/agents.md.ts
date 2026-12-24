// /next-letter/agents.md · Toy 8.2's guide for a learner's AI helper, built from the toy's own files.
import type { APIRoute } from "astro";
import { agentsMd } from "../../lib/agents.js";
import { nextLetterGuide } from "../../toys/next-letter/guide.js";
import code from "../../widgets/tape/charrnn.js?raw";

export const GET: APIRoute = () =>
  new Response(agentsMd(nextLetterGuide(code)), { headers: { "Content-Type": "text/markdown; charset=utf-8" } });
