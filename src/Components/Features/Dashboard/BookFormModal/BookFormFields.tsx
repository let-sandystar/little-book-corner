import InputField from "@/Components/Elements/InputField/InputField";
import SelectField from "@/Components/Elements/SelectField/SelectField";
import { GENRES } from "@/data/genres";
import { CurrentBookForm } from "@/types/Book.types";
import { FieldErrors, UseFormRegister } from "react-hook-form";
import styles from "./BookFormFields.module.css";

export type BookFormMode = "current" | "tbr";

interface IBookFormFieldsProps {
  register: UseFormRegister<CurrentBookForm>;
  errors: FieldErrors<CurrentBookForm>;
  mode: BookFormMode;
  totalPages?: number;
  startedAt?: string;
  currentImgUrl?: string;
}

const BookFormFields = ({
  register,
  errors,
  mode,
  totalPages,
  startedAt,
  currentImgUrl,
}: IBookFormFieldsProps) => {
  return (
    <div className={styles.Layout}>
      <div className={styles.Fields}>
        <InputField
          error={errors.title?.message}
          type="text"
          label="Title"
          {...register("title", { required: "Title is required" })}
        />
        <InputField
          error={errors.author?.message}
          type="text"
          label="Author"
          {...register("author", {
            required: "At least one author is required",
          })}
        />
        <InputField
          error={errors.pages?.message}
          type="number"
          label="Pages"
          {...register("pages", {
            required: "Total pages are required",
            min: { value: 10, message: "Needs to be at least 10 pages" },
            valueAsNumber: true,
          })}
        />
        <SelectField
          id="genre"
          label="Genre"
          options={GENRES}
          placeholder="Choose a genre"
          error={errors.genre?.message}
          {...register("genre", { required: "Choose a genre" })}
        />

        {mode === "current" && (
          <>
            <InputField
              type="date"
              label="Started at"
              {...register("startedAt")}
            />
            <InputField
              id="targetDate"
              error={errors.targetDate?.message}
              type="date"
              label="Target date (optional)"
              {...register("targetDate", {
                validate: (value) =>
                  !value ||
                  !startedAt ||
                  value >= startedAt ||
                  "Target date can't be before the start date",
              })}
            />
            <InputField
              error={errors.currentPage?.message}
              type="number"
              label="Current page"
              {...register("currentPage", {
                min: {
                  value: 0,
                  message: "Cannot be below 0",
                },
                validate: (value) =>
                  !value ||
                  !totalPages ||
                  value <= totalPages ||
                  `Cannot exceed total pages (${totalPages})`,
              })}
            />
          </>
        )}

      </div>

      <div className={styles.CoverColumn}>
        {currentImgUrl ? (
          <img
            src={currentImgUrl}
            alt="Current cover"
            className={styles.Cover}
          />
        ) : (
          <div className={styles.NoCover} aria-hidden="true">
            No cover
          </div>
        )}
        <InputField
          type="file"
          label="Cover image"
          accept="image/*"
          {...register("image")}
        />
      </div>
    </div>
  );
};

export default BookFormFields;
