import styles from "./designforpolymer.module.css";
import AboutPolymerImg from "../../../../static/images/AboutPolymerImg.svg";
import PolymerKitLogo from "../../../../static/logo/UIKitlogo.svg";
import HankenFontLogo from "../../../../static/logo/HankenGroteckFontlogo.svg";
import TablerIconLogo from "../../../../static/logo/TablerIconlogo.svg";
import UxdCard from "@site/src/components/Card";

export const DesignForPolymer = () => {
  return (
    <div className={styles.designForPolymerContainer}>
      <div className={styles.introText}>
        List of information and resources that we consider useful for designers
        working on HDB digital services that utlilise the Polymer design system.
      </div>
      <div className={styles.aboutPolymerContainer}>
        <span className={styles.title}>About Polymer</span>
        <div className={styles.introText}>
          Our public-facing design system ensures consistency and coherence
          across all HDB digital services on the internet. Its foundational
          components define our brand, establish a cohesive visual language, and
          uphold accessibility standards to deliver an equitable user
          experience.
        </div>
        <div className={styles.aboutPolymerImg}>
          <AboutPolymerImg />
        </div>
      </div>

      <div className={styles.designResourcesContainer}>
        <span className={styles.title}>Design Resources</span>
        <div className={styles.introText}>
          Essential assets to help you efficiently implement and maintain the
          Polymer design system for the relevant HDB public digital services.
        </div>
        <div className={styles.cardContainer}>
          <UxdCard>
            <span className={styles.cardImage}>
              <PolymerKitLogo />
            </span>
            <UxdCard.Title>Polymer UI Kit</UxdCard.Title>
            <UxdCard.Description>
              Our Figma UI kit to design consistent user interfaces.
            </UxdCard.Description>
          </UxdCard>
          <UxdCard>
            <span className={styles.cardImage}>
              <TablerIconLogo />
            </span>
            <UxdCard.Title>Tabler Icons</UxdCard.Title>
            <UxdCard.Description>
              Set of system icons to be used across all HDB products.
            </UxdCard.Description>
          </UxdCard>
          <UxdCard>
            <span className={styles.cardImage}>
              <HankenFontLogo />
            </span>
            <UxdCard.Title>Hanken Grotesk Font</UxdCard.Title>
            <UxdCard.Description>
              Set of text sizes and styles to be used for Polymer products.
            </UxdCard.Description>
          </UxdCard>
        </div>
      </div>
      <div className={styles.connectWithUsContainer}>
        <span className={styles.title}>Connect with us</span>
        <div className={styles.introText}>
          For enquiries, please fill up this form and a member from the HDB UX
          Design team will assist with your query.
        </div>
      </div>
    </div>
  );
};

export default DesignForPolymer;
