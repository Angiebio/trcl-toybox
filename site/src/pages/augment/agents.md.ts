// /augment/agents.md · Toy 9.4's guide for a learner's AI helper, built from the toy's own files.
import type { APIRoute } from "astro";
import { agentsMd } from "../../lib/agents.js";
import { augmentGuide } from "../../toys/augment/guide.js";
import code from "../../toys/augment/changes.js?raw";

export const GET: APIRoute = () =>
  new Response(agentsMd(augmentGuide(code)), { headers: { "Content-Type": "text/markdown; charset=utf-8" } });
