// /bumps/agents.md · Toy 6.1's guide for a learner's AI helper, built from the toy's own files.
import type { APIRoute } from "astro";
import { agentsMd } from "../../lib/agents.js";
import { bumpsGuide } from "../../toys/bumps/guide.js";
import code from "../../widgets/plane/rbf.js?raw";

export const GET: APIRoute = () =>
  new Response(agentsMd(bumpsGuide(code)), { headers: { "Content-Type": "text/markdown; charset=utf-8" } });
