// /message-passing/agents.md · Toy 10.1's guide for a learner's AI helper, built from the toy's own files.
import type { APIRoute } from "astro";
import { agentsMd } from "../../lib/agents.js";
import { messagePassingGuide } from "../../toys/message-passing/guide.js";
import code from "../../toys/message-passing/listen.js?raw";

export const GET: APIRoute = () =>
  new Response(agentsMd(messagePassingGuide(code)), { headers: { "Content-Type": "text/markdown; charset=utf-8" } });
