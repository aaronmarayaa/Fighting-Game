type TileBasedLayer = {
  id: number;
  name: string;
  height: number;
  width: number;
  x: number;
  y: number;
  visible: boolean;
  opacity: number;
};

export type TiledTileLayer = TileBasedLayer & {
  type: "tilelayer";
  data: number[];
  object: never;
};

export type TiledLayer = TiledTileLayer | TiledObjectLayer;

export type TiledObjectLayer = TileBasedLayer & {
  type: "Objectgroup";
  object: TiledObject[];
  data: never;
};

export type TiledObject = {
  height: number;
  id: number;
  name: string;
  point: boolean;
  rotation: number;
  type: string;
  visible: boolean;
  width: number;
  x: number;
  y: number;
};
