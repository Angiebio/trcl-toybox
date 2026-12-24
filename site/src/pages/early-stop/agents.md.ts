// /early-stop/agents.md · Toy 5.7's guide for a learner's AI helper, built from the toy's own files.
import type { APIRoute } from "astro";
import { agentsMd } from "../../lib/agents.js";
import { earlyStopGuide } from "../../toys/early-stop/guide.js";
import code from "../../toys/early-stop/net.js?raw";

export const GET: APIRoute = () =>
  new Response(agentsMd(earlyStopGuide(code)), { headers: { "Content-Type": "text/markdown; charset=utf-8" } });
