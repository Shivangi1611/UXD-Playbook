import styles from "./styles.module.css";
import clsx from "clsx";
import Heading from "@theme/Heading";

function Section({ children }) {
  return (
    <div className={styles.wrapper}>
      <div className={styles.container}>{children}</div>
    </div>
  );
}

export const SectionTitle = ({
  children,
  className,
  title,
  coloredTitle,
}: {
  children?: React.ReactNode;
  className?: string;
  title?: boolean;
  coloredTitle?: boolean;
}) => {
  return (
    <Heading
      as="h2"
      className={clsx(
        coloredTitle && styles.coloredTitle,
        title && styles.title,
        styles.headingH2,
        className
      )}
    >
      {children}
    </Heading>
  );
};
SectionTitle.displayName = "Section.Title";
SectionTitle.Item = SectionTitle;

export const SectionDescription = ({
  children,
  className,
}: {
  children?: React.ReactNode;
  className?: string;
}) => {
  return <div className={clsx(styles.description, className)}>{children}</div>;
};
SectionDescription.displayName = "Section.Description";
Section.Description = SectionDescription;

export default Section;
