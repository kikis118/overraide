// word count of a post's written text only: no markup, image captions, embeds, link targets,
// in-text citations such as (Kerbl et al., 2023) or (Snow, 1971), or the music credit line
export function wordCount(body: string | undefined): number {
  return (body ?? "")
    .replace(/<[^>]+>/g, " ")
    .replace(/!\[[^\]]*\]\([^)]*\)/g, " ")
    .replace(/^\*Music:.*$/gm, " ")
    .replace(/\([^()]*\b(1[89]|20)\d{2}(–\d{2,4})?[a-z]?\)/g, " ")
    .replace(/\[([^\]]*)\]\([^)]*\)/g, "$1")
    .replace(/[#*_>`]/g, " ")
    .split(/\s+/)
    .filter((w) => /[\p{L}\p{N}]/u.test(w)).length;
}
