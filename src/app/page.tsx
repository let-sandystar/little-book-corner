"use client";

import Button from "@/Components/Elements/Button/Button";
import { NEW_GENRE_BONUS, POINTS_PER_BOOK } from "@/utils/points";
import { useRouter } from "next/navigation";
import styles from "./page.module.css";

export default function Home() {
  const router = useRouter();

  return (
    <main className={styles.Landing}>
      <section className={styles.Hero}>
        <img
          src={"/other/decorated_room.png"}
          alt="Virtual room with furniture and decorations"
          className={styles.HeroImg}
        />
        <div className={styles.HeroText}>
          <h1>Build your own reading corner</h1>
          <p>
            Little book corner transforms reading into a cozy gaming
            experience.
          </p>
          <Button
            label="Start"
            buttonType="primary"
            size="large"
            onClick={() => router.push("/dashboard")}
          />
        </div>
      </section>

      <section className={styles.Steps} aria-labelledby="how-it-works">
        <h2 id="how-it-works">How it works</h2>
        <ol className={styles.StepList}>
          <li className={styles.Step}>
            <span className={styles.StepNumber} aria-hidden="true">
              1
            </span>
            <p>
              Add books to your TBR shelf or set as current reading. Log your
              progress as you read.
            </p>
          </li>
          <li className={styles.Step}>
            <span className={styles.StepNumber} aria-hidden="true">
              2
            </span>
            <p>
              Complete books and earn coins. Every finished book grants{" "}
              {POINTS_PER_BOOK} coins. To challenge yourself, read a new genre
              and earn a bonus worth {NEW_GENRE_BONUS} coins!
            </p>
          </li>
          <li className={styles.Step}>
            <span className={styles.StepNumber} aria-hidden="true">
              3
            </span>
            <p>
              Spend your coins on furniture, decorations, wallpapers, and more
              to create your perfect reading space.
            </p>
          </li>
        </ol>
      </section>
    </main>
  );
}
