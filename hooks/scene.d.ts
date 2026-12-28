/** The Snowfall backdrop for a context fill of 0 to 100, as one SVG string, with the prompt cache sign on the cabin and the computer's load on a signpost. */
export function scene(percent: number, cache?: { minutes: number } | { cold: string } | null, load?: { memory: number; cpu: number; gpu: number } | null): string
