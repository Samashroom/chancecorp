export function getArticleSlug(id: string): string {
  return id.replace(/\.(?:md|mdx)$/i, "");
}
