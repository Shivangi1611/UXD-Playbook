import React from "react";
import HeroImg from "../../../../static/images/Hero-Image.svg";
import ForDesignerLogo from "../../../../static/logo/fordesigner-card-logo.svg";
import ForDeveloperLogo from "../../../../static/logo/fordeveloper-card-logo.svg";
import ForProductOwnerLogo from "../../../../static/logo/forproduct-owner-card-logo.svg";
import styles from "./styles.module.css";
import clsx from "clsx";
import UxdButton from "@site/src/components/Button";
import UxdCard from "@site/src/components/Card";
import Section, {
  SectionTitle,
  SectionDescription,
} from "@site/src/components/Section";

function HDBDigiServices() {
  return (
    <Section>
      <div className={clsx("flex", styles.features)}>
        <div className="text--center flex-1">
          <HeroImg />
        </div>
        <div className="text--left margin-left--xl flex-2">
          <div className={styles.uxdTitles}>
            <SectionTitle title>Build</SectionTitle>
            <SectionTitle coloredTitle>HDB Digital Services</SectionTitle>
          </div>

          <Section.Description>
            Our Polymer and Biome design systems offer user interface guidelines
            and front-end components for building intuitive user experiences for
            the diverse HDB digital services.
          </Section.Description>
          <UxdButton variant="primary">
            <a href="/docs/introduction" className={styles.uxdButtonLink}>
              Get Started
            </a>
          </UxdButton>
        </div>
      </div>

      <div className={clsx(styles.startBuildingSection)}>
        <div className={styles.uxdTitles}>
          <SectionTitle title>Start</SectionTitle>
          <SectionTitle coloredTitle>Building</SectionTitle>
        </div>
        <div className={styles.cardContainer}>
          <UxdCard>
            <span className={styles.cardImage}>
              <ForDesignerLogo />
            </span>
            <UxdCard.Title>For Designers</UxdCard.Title>
            <UxdCard.Description>
              Begin designing accessible and intuitive interfaces, to accelerate
              your design process.
            </UxdCard.Description>
            <a className={styles.linkButton}>Get Started</a>
          </UxdCard>
          <UxdCard>
            <span className={styles.cardImage}>
              <ForDeveloperLogo />
            </span>
            <UxdCard.Title>For Developers</UxdCard.Title>
            <UxdCard.Description>
              Integrate with our system to begin developing responsive React
              components.
            </UxdCard.Description>
            <a className={styles.linkButton}>Get Started</a>
          </UxdCard>
          <UxdCard>
            <span className={styles.cardImage}>
              <ForProductOwnerLogo />
            </span>
            <UxdCard.Title>For Product Owners</UxdCard.Title>
            <UxdCard.Description>
              Learn how our system can help you deliver successful and
              accessible products.
            </UxdCard.Description>
            <a className={styles.linkButton}>Get Started</a>
          </UxdCard>
        </div>
      </div>
    </Section>
  );
}

export default HDBDigiServices;
