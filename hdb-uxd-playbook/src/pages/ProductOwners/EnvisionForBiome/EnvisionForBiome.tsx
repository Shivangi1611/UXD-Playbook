import styles from "./envisionforbiome.module.css";
import AboutBiomeImg from "../../../../static/images/AboutBiomeImg.svg";
import UIKitLogo from "../../../../static/logo/UIKitlogo.svg";
import TablerIconLogo from "../../../../static/logo/TablerIconlogo.svg";
import HankenFontLogo from "../../../../static/logo/HankenGroteckFontlogo.svg";
import UxdCard from "@site/src/components/Card";
export const EnvisionForBiome = () => {
  return (
    <div className={styles.designForBiomeContainer}>
      <div className={styles.introText}>
        List of information and resources that we consider useful for product
        owners working on HDB digital services that utlilise the Polymer design
        system.
      </div>
      <div className={styles.aboutBiomeContainer}>
        <span className={styles.title}>About Biome</span>
        <div className={styles.introText}>
          Our public-facing design system ensures consistency and coherence
          across all HDB digital services on the internet. Its foundational
          components define our brand, establish a cohesive visual language, and
          uphold accessibility standards to deliver an equitable user
          experience.
        </div>
        <div className={styles.aboutBiomeImg}>
          <AboutBiomeImg />
        </div>
      </div>

      <div className={styles.designResourcesContainer}>
        <span className={styles.title}>Design Resources</span>
        <div className={styles.introText}>
          Essential assets to help you efficiently implement and maintain the
          Biome design system for the relevant HDB public digital services.
        </div>
        <div className={styles.cardContainer}>
          <UxdCard>
            <span className={styles.cardImage}>
              <UIKitLogo />
            </span>
            <UxdCard.Title>Biome UI Kit</UxdCard.Title>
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
            <UxdCard.Title>Inter Font</UxdCard.Title>
            <UxdCard.Description>
              Set of text sizes and styles to be used for Biome products.
            </UxdCard.Description>
          </UxdCard>
          <UxdCard>
            <span className={styles.cardImage}>
              <HankenFontLogo />
            </span>
            <UxdCard.Title>IBM Plex Font</UxdCard.Title>
            <UxdCard.Description>
              Set of text sizes and styles to only be used for alphanumeric
              details in Biome.
            </UxdCard.Description>
          </UxdCard>
        </div>
      </div>
      <div className={styles.connectWithUsContainer}>
        <span className={styles.title}>Connect with us</span>
        <div className={styles.introText}>
          For enquiries, please fill up this{" "}
          <a href="#" className={styles.formLink}>
            form
          </a>{" "}
          and a member from the HDB UX Design team will assist with your query.
        </div>
      </div>
    </div>
  );
};

export default EnvisionForBiome;
