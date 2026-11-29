export const storyZoomLevels = [1, 1.5, 2];
export function storyCameraTransform(position, zoom = 1) {
  const z = storyZoomLevels.includes(zoom) ? zoom : 1,
    limit = (z - 1) * 50;
  const pan = (value) => Math.max(-limit, Math.min(limit, (50 - value) * z));
  return { zoom: z, x: pan(position.x), y: pan(position.y) };
}
