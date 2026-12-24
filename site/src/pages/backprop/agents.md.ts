// /backprop/agents.md · Toy 2.2's guide for a learner's AI helper, built from the toy's own files.
import type { APIRoute } from "astro";
import { agentsMd } from "../../lib/agents.js";
import { backpropGuide } from "../../toys/backprop/guide.js";
import code from "../../widgets/net/backprop.js?raw";

export const GET: APIRoute = () =>
  new Response(agentsMd(backpropGuide(code)), { headers: { "Content-Type": "text/markdown; charset=utf-8" } });
