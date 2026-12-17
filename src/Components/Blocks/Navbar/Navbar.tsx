"use client";

import Link from "next/link";
import styles from "./Navbar.module.css";
import { usePathname } from "next/navigation";

const Navbar = () => {
  const pathname = usePathname();

  return (
    <nav className={styles.Navbar}>
      <Link href="/" className={styles.Brand}>
        <img
          src="/inventory/logo.png"
          alt="Icon"
          aria-hidden="true"
          className={styles.Logo}
        />

        <span className={styles.Title}>Little Book Corner</span>
      </Link>

      <div className={styles.Links}>
        <Link
          href="/dashboard"
          className={pathname === "/dashboard" ? styles.Active : ""}
          aria-current={pathname === "/dashboard" ? "page" : undefined}
        >
          Dashboard
        </Link>
        <Link
          href="/room"
          className={pathname === "/room" ? styles.Active : ""}
          aria-current={pathname === "/room" ? "page" : undefined}
        >
          Room
        </Link>
      </div>
    </nav>
  );
};

export default Navbar;
