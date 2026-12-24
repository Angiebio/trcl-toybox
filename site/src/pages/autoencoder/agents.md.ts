// /autoencoder/agents.md · Toy 3.3's guide for a learner's AI helper, built from the toy's own files.
import type { APIRoute } from "astro";
import { agentsMd } from "../../lib/agents.js";
import { autoencoderGuide } from "../../toys/autoencoder/guide.js";
import code from "../../widgets/plane/autoencoder.js?raw";

export const GET: APIRoute = () => {
  const guide = autoencoderGuide(code);
  if (!Object.values(guide._checks).every(Boolean)) throw new Error(`WIRING FAILURE: Toy 3.3's guide no longer matches its world: ${JSON.stringify(guide._checks)}`);
  return new Response(agentsMd(guide), { headers: { "Content-Type": "text/markdown; charset=utf-8" } });
};
