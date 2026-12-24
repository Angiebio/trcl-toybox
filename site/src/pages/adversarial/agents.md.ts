// /adversarial/agents.md · Toy 12.4's guide for a learner's AI helper, built from the toy's own files.
import type { APIRoute } from "astro";
import { agentsMd } from "../../lib/agents.js";
import { adversarialGuide } from "../../toys/adversarial/guide.js";
import code from "../../toys/adversarial/fool.js?raw";

export const GET: APIRoute = () =>
  new Response(agentsMd(adversarialGuide(code)), { headers: { "Content-Type": "text/markdown; charset=utf-8" } });
