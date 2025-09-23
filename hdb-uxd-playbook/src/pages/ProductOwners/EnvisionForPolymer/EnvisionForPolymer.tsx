import styles from "./envisionforpolymer.module.css";
import AboutPolymerImg from "../../../../static/images/AboutEnvForPoly.svg";
import CompliancePolyImg from "../../../../static/images/ComplianceEnvForPoly.svg";

export const EnvisionForPolymer = () => {
  return (
    <div className={styles.designForPolymerContainer}>
      <div className={styles.introText}>
        List of information and resources that we consider useful for product
        owners working on HDB digital services that utlilise the Polymer design
        system.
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
        <span className={styles.title}>Compliance</span>
        <div className={styles.introText}>
          Adopt patterns aligned with accessibility and security guidelines to
          ensure a seamless digital experience for the public.
        </div>
        <div className={styles.aboutPolymerImg}>
          <CompliancePolyImg />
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

export default EnvisionForPolymer;
