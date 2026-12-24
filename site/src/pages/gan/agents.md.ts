// /gan/agents.md · Toy 12.5's guide for a learner's AI helper, built from the toy's own files.
import type { APIRoute } from "astro";
import { agentsMd } from "../../lib/agents.js";
import { ganGuide } from "../../toys/gan/guide.js";
import code from "../../widgets/gan/gan.js?raw";

export const GET: APIRoute = () =>
  new Response(agentsMd(ganGuide(code)), { headers: { "Content-Type": "text/markdown; charset=utf-8" } });
