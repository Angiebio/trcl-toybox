// /feature-maps/agents.md · Toy 9.5's guide for a learner's AI helper, built from the toy's own files.
import type { APIRoute } from "astro";
import { agentsMd } from "../../lib/agents.js";
import { featureMapsGuide } from "../../toys/feature-maps/guide.js";
import code from "../../toys/feature-maps/inside.js?raw";

export const GET: APIRoute = () =>
  new Response(agentsMd(featureMapsGuide(code)), { headers: { "Content-Type": "text/markdown; charset=utf-8" } });
