// /llms.txt · the toy box's index for AI helpers (llmstxt.org convention).
import type { APIRoute } from "astro";
import { llmsTxt } from "../lib/agents.js";
import { TOYS } from "../toys/registry.js";

export const GET: APIRoute = () =>
  new Response(llmsTxt(TOYS), { headers: { "Content-Type": "text/plain; charset=utf-8" } });
