// /xor/agents.md · Toy 1.8's guide for a learner's AI helper, built from the toy's own files.
import type { APIRoute } from "astro";
import { agentsMd } from "../../lib/agents.js";
import { xorGuide } from "../../toys/xor/guide.js";
import code from "../../widgets/plane/mlp.js?raw";

export const GET: APIRoute = () => {
  const guide = xorGuide(code);
  if (!guide._checks.xor) throw new Error("WIRING FAILURE: Toy 1.8's guide no longer matches its world");
  return new Response(agentsMd(guide), { headers: { "Content-Type": "text/markdown; charset=utf-8" } });
};
