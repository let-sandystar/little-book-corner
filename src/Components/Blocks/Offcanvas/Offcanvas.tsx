"use client";

import { useEffect } from "react";
import Button from "@/Components/Elements/Button/Button";
import { IOffcanvasProps } from "./Offcanvas.definition";
import styles from "./Offcanvas.module.css";

const Offcanvas = ({
  title,
  show,
  closeCallback,
  children,
}: IOffcanvasProps) => {
  useEffect(() => {
    if (!show) {
      return;
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        closeCallback();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [show, closeCallback]);

  return (
    <>
      <div
        className={`${styles.Backdrop} ${show ? styles.BackdropVisible : ""}`}
        onClick={closeCallback}
        aria-hidden="true"
      />
      <aside
        className={`${styles.Panel} ${show ? styles.PanelOpen : ""}`}
        role="dialog"
        aria-modal="true"
        aria-label={title}
        inert={!show}
      >
        <div className={styles.Header}>
          {title && <h2>{title}</h2>}
          <Button
            label="X"
            buttonType="danger"
            size="xsmall"
            onClick={closeCallback}
            ariaLabel="Close panel"
          />
        </div>
        <div className={styles.Body}>{children}</div>
      </aside>
    </>
  );
};

export default Offcanvas;
