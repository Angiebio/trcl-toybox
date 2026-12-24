// /newton/agents.md · Toy 4.7's guide for a learner's AI helper, built from the toy's own files.
import type { APIRoute } from "astro";
import { agentsMd } from "../../lib/agents.js";
import { newtonGuide } from "../../toys/newton/guide.js";
import code from "../../widgets/landscape/newton.js?raw";

export const GET: APIRoute = () =>
  new Response(agentsMd(newtonGuide(code)), { headers: { "Content-Type": "text/markdown; charset=utf-8" } });
