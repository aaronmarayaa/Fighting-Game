import type { KaboomCtx } from "kaboom";
import k from "./kaboomCtx";
import { fetchMapData } from "./utils";

k.loadSprite(
  "background-layer-1",
  "./assets/background/background_layer_1.png",
);

k.loadSprite(
  "background-layer-2",
  "./assets/background/background_layer_2.png",
);

async function arena(k: KaboomCtx) {
  k.add([k.sprite("background-layer-1"), k.pos(0, 0), k.scale(4), k.fixed()]);
  k.add([k.sprite("background-layer-2"), k.pos(0, 0), k.scale(4), k.fixed()]);

  const { layers, tileWidth, tileHeight } =
    await fetchMapData("./maps/arena.json");

  const map = k.add([k.pos(0, 0)]);

  let layer;
  for (layer of layers) {
    if (
      layer.name === "DecorationSpawnPoints" &&
      layer.type === "objectgroup"
    ) {
    }
  }
}

k.scene("arena", () => arena(k));

k.go("arena");
