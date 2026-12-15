import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import {
  getBookReward,
  NEW_GENRE_BONUS,
  POINTS_PER_BOOK,
  TARGET_DATE_BONUS,
} from "@/utils/points";
import { FinishedBook, ReadingBook } from "@/types/Book.types";

// Small helpers so each test only has to describe what matters for it
const readingBook = (overrides: Partial<ReadingBook> = {}): ReadingBook => ({
  id: "book-1",
  title: "Test book",
  author: ["Author"],
  totalPages: 200,
  genres: ["Fantasy"],
  currentPage: 200,
  startedAt: "2026-12-01",
  ...overrides,
});

const finishedBook = (genre: string): FinishedBook => ({
  ...readingBook({ id: `finished-${genre}`, genres: [genre] }),
  finishedAt: "2026-11-01",
  points: POINTS_PER_BOOK,
});

describe("getBookReward", () => {
  beforeEach(() => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date(2026, 11, 15, 12));
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it("gives base points for a book in a genre the user has already read", () => {
    const reward = getBookReward(readingBook(), [finishedBook("Fantasy")]);

    expect(reward.isNewGenre).toBe(false);
    expect(reward.points).toBe(POINTS_PER_BOOK);
  });

  it("gives a bonus for the first book in a new genre", () => {
    const reward = getBookReward(readingBook(), [finishedBook("Romance")]);

    expect(reward.isNewGenre).toBe(true);
    expect(reward.points).toBe(POINTS_PER_BOOK + NEW_GENRE_BONUS);
  });

  it("counts the very first finished book as a new genre", () => {
    const reward = getBookReward(readingBook(), []);

    expect(reward.points).toBe(POINTS_PER_BOOK + NEW_GENRE_BONUS);
  });

  it("gives a bonus when the book is finished on the target date", () => {
    const book = readingBook({ targetDate: "2026-12-15" });
    const reward = getBookReward(book, [finishedBook("Fantasy")]);

    expect(reward.isInTime).toBe(true);
    expect(reward.points).toBe(POINTS_PER_BOOK + TARGET_DATE_BONUS);
  });

  it("gives no target date bonus when the date has passed", () => {
    const book = readingBook({ targetDate: "2026-12-14" });
    const reward = getBookReward(book, [finishedBook("Fantasy")]);

    expect(reward.isInTime).toBe(false);
    expect(reward.points).toBe(POINTS_PER_BOOK);
  });

  it("gives no target date bonus when no target date is set", () => {
    const reward = getBookReward(readingBook(), [finishedBook("Fantasy")]);

    expect(reward.isInTime).toBe(false);
  });

  it("adds both bonuses together", () => {
    const book = readingBook({ targetDate: "2026-12-20" });
    const reward = getBookReward(book, []);

    expect(reward.points).toBe(
      POINTS_PER_BOOK + NEW_GENRE_BONUS + TARGET_DATE_BONUS,
    );
  });
});
