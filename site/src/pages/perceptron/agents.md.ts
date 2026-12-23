// /perceptron/agents.md · Toy 1.2's guide for a learner's AI helper, built from the toy's own files.
import type { APIRoute } from "astro";
import { agentsMd } from "../../lib/agents.js";
import { perceptronGuide } from "../../toys/perceptron/guide.js";
import code from "../../widgets/plane/perceptron.js?raw";

export const GET: APIRoute = () => {
  const guide = perceptronGuide(code);
  if (!guide._checks.split || !guide._checks.settled) throw new Error("WIRING FAILURE: Toy 1.2's guide no longer matches its world");
  return new Response(agentsMd(guide), { headers: { "Content-Type": "text/markdown; charset=utf-8" } });
};
