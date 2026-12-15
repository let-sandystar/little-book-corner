import { describe, expect, it } from "vitest";
import { getReadingGoalStatus, isFinishedInTime } from "@/utils/readingGoal";
import { ReadingBook } from "@/types/Book.types";

const book = (overrides: Partial<ReadingBook> = {}): ReadingBook => ({
  id: "book-1",
  title: "Test book",
  author: ["Author"],
  totalPages: 300,
  genres: ["Fantasy"],
  currentPage: 100,
  startedAt: "2026-12-01",
  targetDate: "2026-12-20",
  ...overrides,
});

describe("getReadingGoalStatus", () => {
  it("returns null when the book has no target date", () => {
    expect(
      getReadingGoalStatus(book({ targetDate: undefined }), "2026-12-14"),
    ).toBeNull();
  });

  it("spreads the pages left over the days left, rounded up", () => {
    const status = getReadingGoalStatus(book(), "2026-12-14");

    expect(status).toEqual({
      daysLeft: 7,
      pagesLeft: 200,
      pagesPerDay: 29,
      isOverdue: false,
    });
  });

  it("counts the target date itself as a reading day", () => {
    const status = getReadingGoalStatus(book(), "2026-12-20");

    expect(status?.daysLeft).toBe(1);
    expect(status?.pagesPerDay).toBe(200);
  });

  it("is overdue the day after the target date", () => {
    const status = getReadingGoalStatus(book(), "2026-12-21");

    expect(status?.isOverdue).toBe(true);
    expect(status?.daysLeft).toBe(0);
  });

  it("works across months", () => {
    const status = getReadingGoalStatus(
      book({ targetDate: "2027-01-02" }),
      "2026-12-31",
    );

    expect(status?.daysLeft).toBe(3);
  });
});

describe("isFinishedInTime", () => {
  it("is true on or before the target date", () => {
    expect(isFinishedInTime(book(), "2026-12-19")).toBe(true);
    expect(isFinishedInTime(book(), "2026-12-20")).toBe(true);
  });

  it("is false after the target date or without one", () => {
    expect(isFinishedInTime(book(), "2026-12-21")).toBe(false);
    expect(
      isFinishedInTime(book({ targetDate: undefined }), "2026-12-01"),
    ).toBe(false);
  });
});
