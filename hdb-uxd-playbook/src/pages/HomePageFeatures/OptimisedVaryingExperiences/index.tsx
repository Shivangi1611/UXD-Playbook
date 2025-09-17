import styles from "./styles.module.css";
import clsx from "clsx";
import PolymerImg from "../../../../static/images/Polymer-desktop-homepage.svg";
import BiomeImg from "../../../../static/images/Biome-desktop-homepage.svg";
import BiomeLogo from "../../../../static/logo/BiomeLogo.svg";
import UxdButton from "@site/src/components/components/Button";
import Section, {
  SectionTitle,
  SectionDescription,
} from "@site/src/components/components/Section";

function OptimisedVaryingExperiences() {
  return (
    <Section>
      <div className={clsx("flex", styles.features)}>
        <div className="text--left">
          <div className={styles.uxdTitles}>
            <SectionTitle title>Optimised for</SectionTitle>
            <SectionTitle coloredTitle>Varying</SectionTitle>
            <SectionTitle title>Experiences</SectionTitle>
          </div>

          <SectionDescription>
            HDB utilises two distinct design systems for our products. One
            optimised for user-friendly consumer experiences, and the other
            built for efficient enterprise workflows.
          </SectionDescription>
        </div>
      </div>
      <div className={clsx("flex", styles.features)}>
        <div className="text--center flex-1">
          <PolymerImg />
        </div>
        <div className="text--left margin-left--xl flex-2">
          <SectionTitle title className={clsx(styles.sectionTitleWithLogo)}>
            <span className={styles.polymerLogo}></span> Polymer
          </SectionTitle>
          <SectionDescription>
            Our public-facing design system focused on delivering accessible and
            delightful user experiences across all digital touchpoints for HDB
            customers.
            <div className={clsx(styles.uxdButtonGroup)}>
              <UxdButton variant="primary">Learn More</UxdButton>
              <UxdButton variant="secondary">View Storybook</UxdButton>
            </div>
          </SectionDescription>
        </div>
      </div>
      <div className={styles.divider}></div>
      <div className={clsx("flex", styles.features)}>
        <div className="text--left margin-right--xl flex-2">
          <SectionTitle className={styles.sectionTitleWithLogo}>
            <BiomeLogo />
            Biome
          </SectionTitle>
          <SectionDescription>
            Our public-facing design system focused on delivering accessible and
            delightful user experiences across all digital touchpoints for HDB
            customers.
            <div className={clsx(styles.uxdButtonGroup)}>
              <UxdButton variant="primary">Learn More</UxdButton>
              <UxdButton variant="secondary">View Storybook</UxdButton>
            </div>
          </SectionDescription>
        </div>
        <div className="text--center flex-1">
          <BiomeImg />
        </div>
      </div>
    </Section>
  );
}

export default OptimisedVaryingExperiences;
