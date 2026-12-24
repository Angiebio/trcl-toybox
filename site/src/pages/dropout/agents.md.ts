// /dropout/agents.md · Toy 5.5's guide for a learner's AI helper, built from the toy's own files.
import type { APIRoute } from "astro";
import { agentsMd } from "../../lib/agents.js";
import { dropoutGuide } from "../../toys/dropout/guide.js";
import code from "../../toys/dropout/dropout.js?raw";

export const GET: APIRoute = () =>
  new Response(agentsMd(dropoutGuide(code)), { headers: { "Content-Type": "text/markdown; charset=utf-8" } });
