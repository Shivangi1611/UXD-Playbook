import styles from "./styles.module.css";
import clsx from "clsx";
import BePartOfChangeImg from "../../../../static/images/BePartoftheChangePng-desktop-homepage.svg";
import Section, {
  SectionTitle,
  SectionDescription,
} from "@site/src/components/Section";
import UxdButton from "@site/src/components/Button";

function BePartOfChange() {
  return (
    <Section>
      <div className={clsx("flex", styles.features)}>
        <div className="text--left margin-right--xl flex-2">
          <SectionTitle title>Be the part of Change</SectionTitle>
          <SectionDescription>
            Our public-facing design system focused on delivering accessible and
            delightful user experiences across all digital touchpoints for HDB
            customers.
          </SectionDescription>
          <div className={clsx(styles.uxdButtonGroup)}>
            <UxdButton variant="primary">Send Feedback</UxdButton>
            <UxdButton variant="secondary">Contribute</UxdButton>
          </div>
        </div>
        <div className="text--center flex-1">
          <BePartOfChangeImg className={styles.bePartOfChangeImg} />
        </div>
      </div>
    </Section>
  );
}

export default BePartOfChange;
