const collectionLabels: Record<string, string> = {
  characters: "Персонажи",
  minorcharacters: "Второстепенные персонажи",
  places: "Места",
  setting: "Сеттинг",
  terms: "Термины",
};

export function getArticleCollectionLabel(slug: string): string {
  return (
    collectionLabels[slug] ??
    slug.replace(/[-_]/g, " ").replace(/^./, (letter) => letter.toLocaleUpperCase("ru-RU"))
  );
}
