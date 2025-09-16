import type { KaboomCtx } from "kaboom";
import k from "./kaboomCtx";

k.loadSprite(
  "background-layer-1",
  "./assets/background/background-layer-1.png",
);

k.loadSprite(
  "background-layer-1",
  "./assets/background/background-layer-1.png",
);

function arena(k: KaboomCtx) {}

k.scene("arena", () => arena(k));
