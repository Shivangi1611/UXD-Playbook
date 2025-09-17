import styles from "./styles.module.css";
import clsx from "clsx";
import Heading from "@theme/Heading";
import { ReactNode } from "react";

const UxdCard = ({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) => {
  return <div className={styles.card}>{children}</div>;
};

export const CardTitle = ({
  children,
  className,
}: {
  children?: React.ReactNode;
  className?: string;
}) => {
  return (
    <div className={styles.cardContent}>
      <h4 className={clsx(styles.cardTitle, className)}>{children}</h4>
    </div>
  );
};
CardTitle.displayName = "UxdCard.Title";
UxdCard.Title = CardTitle;

export const CardDescription = ({
  children,
  className,
}: {
  children?: React.ReactNode;
  className?: string;
}) => {
  return (
    <div className={clsx(styles.cardDescription, className)}>{children}</div>
  );
};
CardDescription.displayName = "UxdCard.Description";
UxdCard.Description = CardDescription;

export default UxdCard;
