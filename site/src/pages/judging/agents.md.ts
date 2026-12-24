// /judging/agents.md · toy 5.3's guide for a learner's AI helper, built from the toy's own files.
import type { APIRoute } from "astro";
import { agentsMd } from "../../lib/agents.js";
import { judgingGuide } from "../../toys/judging/guide.js";
import code from "../../widgets/judge/judge.js?raw";

export const GET: APIRoute = () =>
  new Response(agentsMd(judgingGuide(code)), { headers: { "Content-Type": "text/markdown; charset=utf-8" } });
