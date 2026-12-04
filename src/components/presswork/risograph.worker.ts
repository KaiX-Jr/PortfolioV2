import { createRisographRenderer, type RisographWorkerRequest, type RisographWorkerResponse } from "./risograph-renderer";

let renderer: Awaited<ReturnType<typeof createRisographRenderer>> = null;

function respond(status: RisographWorkerResponse) {
  self.postMessage(status);
}

self.onmessage = async ({ data }: MessageEvent<RisographWorkerRequest>) => {
  if (data.type === "init") {
    try {
      renderer = await createRisographRenderer(data.canvas, data.image, data.vertex, data.fragment);
      respond(renderer ? "ready" : "failed");
    } catch {
      respond("failed");
    } finally {
      data.image.close();
    }
  } else if (renderer) {
    renderer.draw(data.frame);
    respond("drawn");
  }
};
