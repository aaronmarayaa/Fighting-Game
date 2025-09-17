export async function fetchMapData(mapFilePath: string) {
  const response = await fetch(mapFilePath);
  if (!response.ok) {
    throw new Error(response.statusText);
  }

  return await response.json();
}
