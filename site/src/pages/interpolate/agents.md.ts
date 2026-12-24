// /interpolate/agents.md · Toy 6.2's guide for a learner's AI helper, built from the toy's own files.
import type { APIRoute } from "astro";
import { agentsMd } from "../../lib/agents.js";
import { interpolateGuide } from "../../toys/interpolate/guide.js";
import code from "../../widgets/fit/bumps.js?raw";

export const GET: APIRoute = () =>
  new Response(agentsMd(interpolateGuide(code)), { headers: { "Content-Type": "text/markdown; charset=utf-8" } });
