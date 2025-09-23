import styles from "./styles.module.css";
import clsx from "clsx";
import Heading from "@theme/Heading";
import { ReactNode } from "react";

const UxdButton = ({
  children,
  variant,
  className,
}: {
  children: ReactNode;
  variant: "primary" | "secondary";
  className?: string;
}) => {
  return (
    <button
      className={clsx(
        styles.uxdButton,
        className,
        variant === "primary" && styles.uxdButtonPrimary,
        variant === "secondary" && styles.uxdButtonSecondary
      )}
    >
      {children}
    </button>
  );
};

export default UxdButton;
