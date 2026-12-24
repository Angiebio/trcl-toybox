// /graph-conv/agents.md · Toy 10.2's guide for a learner's AI helper, built from the toy's own files.
import type { APIRoute } from "astro";
import { agentsMd } from "../../lib/agents.js";
import { graphConvGuide } from "../../toys/graph-conv/guide.js";
import code from "../../toys/graph-conv/conv.js?raw";

export const GET: APIRoute = () =>
  new Response(agentsMd(graphConvGuide(code)), { headers: { "Content-Type": "text/markdown; charset=utf-8" } });
