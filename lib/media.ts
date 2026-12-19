/** Small WebP poster for native video elements, which cannot use next/image. */
export function smallPoster(poster?: string): string | undefined {
  if (!poster) return undefined;
  const name = poster.split("/").pop()?.replace(/\.jpg$/i, ".webp");
  return name ? `/media/portfolio/posters/sm/${name}` : poster;
}
