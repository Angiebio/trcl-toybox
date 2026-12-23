// /pounce/agents.md · toy one's guide for a learner's AI helper, built from the toy's own files.
import type { APIRoute } from "astro";
import { agentsMd } from "../../lib/agents.js";
import { pounceGuide } from "../../toys/pounce/guide.js";
import code from "../../toys/pounce/neuron.js?raw";

export const GET: APIRoute = () =>
  new Response(agentsMd(pounceGuide(code)), { headers: { "Content-Type": "text/markdown; charset=utf-8" } });
