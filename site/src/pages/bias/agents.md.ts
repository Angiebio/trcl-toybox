// /bias/agents.md · Toy 1.3's guide for a learner's AI helper, built from the toy's own files.
import type { APIRoute } from "astro";
import { agentsMd } from "../../lib/agents.js";
import { biasGuide } from "../../toys/bias/guide.js";
import code from "../../widgets/plane/perceptron.js?raw";

export const GET: APIRoute = () => {
  const guide = biasGuide(code);
  if (!guide._checks.split || !guide._checks.pinnedHurts) throw new Error("WIRING FAILURE: Toy 1.3's guide no longer matches its world");
  return new Response(agentsMd(guide), { headers: { "Content-Type": "text/markdown; charset=utf-8" } });
};
