// /hopfield/agents.md · Toy 7.1's guide for a learner's AI helper, built from the toy's own files.
import type { APIRoute } from "astro";
import { agentsMd } from "../../lib/agents.js";
import { hopfieldGuide } from "../../toys/hopfield/guide.js";
import code from "../../toys/hopfield/hopfield.js?raw";

export const GET: APIRoute = () =>
  new Response(agentsMd(hopfieldGuide(code)), { headers: { "Content-Type": "text/markdown; charset=utf-8" } });
