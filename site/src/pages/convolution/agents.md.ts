// /convolution/agents.md · Toy 9.1's guide for a learner's AI helper, built from the toy's own files.
import type { APIRoute } from "astro";
import { agentsMd } from "../../lib/agents.js";
import { convolutionGuide } from "../../toys/convolution/guide.js";
import code from "../../toys/convolution/filter.js?raw";

export const GET: APIRoute = () =>
  new Response(agentsMd(convolutionGuide(code)), { headers: { "Content-Type": "text/markdown; charset=utf-8" } });
