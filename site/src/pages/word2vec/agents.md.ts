// /word2vec/agents.md · Toy 3.5's guide for a learner's AI helper, built from the toy's own files.
import type { APIRoute } from "astro";
import { agentsMd } from "../../lib/agents.js";
import { word2vecGuide } from "../../toys/word2vec/guide.js";
import code from "../../widgets/words/sgns.js?raw";

export const GET: APIRoute = () =>
  new Response(agentsMd(word2vecGuide(code)), { headers: { "Content-Type": "text/markdown; charset=utf-8" } });
