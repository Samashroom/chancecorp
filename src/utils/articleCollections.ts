const collectionLabels: Record<string, string> = {
  characters: "Персонажи",
  places: "Места",
  terms: "Термины",
};

export function getArticleCollectionLabel(slug: string): string {
  return (
    collectionLabels[slug] ??
    slug.replace(/[-_]/g, " ").replace(/^./, (letter) => letter.toLocaleUpperCase("ru-RU"))
  );
}
