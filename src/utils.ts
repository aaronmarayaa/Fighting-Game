export async function fetchMapData(mapFilePath: string) {
  if (!mapFilePath.includes(".json")) {
    throw new Error("Map File Path is invalid ");
  }
  const response = await fetch(mapFilePath);
  if (!response.ok) {
    throw new Error(response.statusText);
  }

  return await response.json();
}
