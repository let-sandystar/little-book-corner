export interface Book {
  id: number;
  title: string;
  author: string[];
  publisher?: string;
  releaseDate?: string;
  totalPages: number;
  imgUrl?: string;
  genres: string[];
}

export interface ReadingBook extends Book {
  currentPage: number;
  startedAt: string;
  targetDate?: string;
}

export interface FinishedBook extends Book {
  finishedAt: string;
  points: number;
}

export interface TBRBook extends Book {
  addedAt: string;
}

export interface AddBookForm {
  title: string;
  author: string;
  pages: number;
  genre?: string[];
  image?: string;
  startedAt?: string;
  currentPage?: number;
}

export interface LogProgressForm {
  currentPage: number;
}
