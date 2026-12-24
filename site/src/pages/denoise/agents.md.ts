// /denoise/agents.md · Toy 5.8's guide for a learner's AI helper, built from the toy's own files.
import type { APIRoute } from "astro";
import { agentsMd } from "../../lib/agents.js";
import { denoiseGuide } from "../../toys/denoise/guide.js";
import code from "../../toys/denoise/cleaner.js?raw";

export const GET: APIRoute = () =>
  new Response(agentsMd(denoiseGuide(code)), { headers: { "Content-Type": "text/markdown; charset=utf-8" } });
