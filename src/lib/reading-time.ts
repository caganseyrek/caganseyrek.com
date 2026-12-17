export function getReadingTime(content: string): number {
  const wordCount: number = content
    // Remove code blocks
    .replace(/```[\s\S]*?```/g, "")

    // Remove inline code
    .replace(/`[^`]*`/g, "")

    // Remove images
    .replace(/!\[.*?\]\(.*?\)/g, "")

    // Keep link text
    .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")
    .trim()
    .split(/\s+/)
    .filter(Boolean).length;

  return Math.ceil(wordCount / 200);
}
