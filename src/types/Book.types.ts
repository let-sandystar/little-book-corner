export interface Book {
  id: string;
  title: string;
  author: string[];
  publisher?: string;
  releaseDate?: string;
  totalPages: number;
  imgUrl?: string;
  genres: string[];
  description?: string;
}

export interface ReadingBook extends Book {
  currentPage: number;
  startedAt: string;
  targetDate?: string;
}

export interface FinishedBook extends Book {
  finishedAt: string;
  points: number;
  newGenreBonus?: boolean;
  targetDateBonus?: boolean;
}

export interface TBRBook extends Book {
  addedAt: string;
}

export interface CurrentBookForm {
  title: string;
  author: string;
  pages: number;
  genre?: string;
  image?: string | FileList;
  startedAt?: string;
  targetDate?: string;
  currentPage?: number;
  totalPages?: number;
}

export interface LogProgressForm {
  currentPage: number;
}
