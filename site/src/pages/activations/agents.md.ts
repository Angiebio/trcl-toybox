// /activations/agents.md · toy 1.4's guide for a learner's AI helper, built from the toy's own files.
import type { APIRoute } from "astro";
import { agentsMd } from "../../lib/agents.js";
import { activationsGuide } from "../../toys/activations/guide.js";
import code from "../../toys/activations/activations.js?raw";

export const GET: APIRoute = () =>
  new Response(agentsMd(activationsGuide(code)), { headers: { "Content-Type": "text/markdown; charset=utf-8" } });
