export const GENRES = [
  "Fantasy",
  "Science Fiction",
  "Mystery & Crime",
  "Thriller",
  "Romance",
  "Horror",
  "Historical Fiction",
  "General Fiction",
  "Young Adult",
  "Biography & Memoir",
  "Non-fiction",
  "Poetry",
  "Other",
] as const;

export type Genre = (typeof GENRES)[number];

const GENRE_KEYWORDS: [Genre, string[]][] = [
  ["Fantasy", ["fantasy", "magic", "dragon"]],
  ["Science Fiction", ["science fiction", "sci-fi", "dystopia", "space"]],
  ["Mystery & Crime", ["mystery", "crime", "detective"]],
  ["Thriller", ["thriller", "suspense"]],
  ["Romance", ["romance"]],
  ["Horror", ["horror", "ghost", "paranormal"]],
  ["Historical Fiction", ["historical"]],
  ["Young Adult", ["young adult", "juvenile"]],
  ["Biography & Memoir", ["biography", "autobiography", "memoir"]],
  ["Poetry", ["poetry"]],
  ["General Fiction", ["fiction"]],
];

export const isGenre = (value: string): value is Genre =>
  (GENRES as readonly string[]).includes(value);

export const mapGoogleCategory = (categories: string[] = []): Genre => {
  if (categories.length === 0) {
    return "Other";
  }

  const text = categories.join(" ").toLowerCase();

  const match = GENRE_KEYWORDS.find(([, keywords]) =>
    keywords.some((keyword) => text.includes(keyword)),
  );

  return match ? match[0] : "Non-fiction";
};

export const getBookGenre = (genres: string[]): Genre => {
  const savedGenre = genres.find(isGenre);
  return savedGenre ?? mapGoogleCategory(genres);
};
