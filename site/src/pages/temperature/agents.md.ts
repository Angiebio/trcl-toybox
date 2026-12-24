// /temperature/agents.md · Toy 12.3's guide for a learner's AI helper, built from the toy's own files.
import type { APIRoute } from "astro";
import { agentsMd } from "../../lib/agents.js";
import { temperatureGuide } from "../../toys/temperature/guide.js";
import code from "../../widgets/bars/sampler.js?raw";

export const GET: APIRoute = () =>
  new Response(agentsMd(temperatureGuide(code)), { headers: { "Content-Type": "text/markdown; charset=utf-8" } });
