import styles from "./styles.module.css";
import clsx from "clsx";
import BePartOfChangeImg from "../../../../static/images/BePartoftheChangePng-desktop-homepage.svg";
import Section, {
  SectionTitle,
  SectionDescription,
} from "@site/src/components/components/Section";

function BePartOfChange() {
  return (
    <Section>
      <div className={clsx("flex", styles.features)}>
        <div className="text--left margin-right--xl flex-2">
          <SectionTitle title>Be the part of Change</SectionTitle>
          <SectionDescription>
            No matter who you are, you can help us build a trusted and inclusive
            design system together.
            <span className={clsx(styles.uxdButtonGroup)}>
              <button className={styles.uxdButton}>Send Feedback</button>
              <button className={styles.uxdButtonSecondary}>Contribute</button>
            </span>
          </SectionDescription>
        </div>
        <div className="text--center flex-1">
          <BePartOfChangeImg className={styles.bePartOfChangeImg} />
        </div>
      </div>
    </Section>
  );
}

export default BePartOfChange;
