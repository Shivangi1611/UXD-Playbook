import UxdCard from "@site/src/components/components/Card";
import Section, {
  SectionTitle,
  SectionDescription,
} from "@site/src/components/components/Section";
import ConsistentLogo from "../../../../static/logo/CorePrincipleConsistentlogo.svg";
import EfficientLogo from "../../../../static/logo/CorePrincipleEfficientlogo.svg";
import OrderLogo from "../../../../static/logo/CorePrincipleOrderlogo.svg";
import ReusableLogo from "../../../../static/logo/CorePrincipleReusablelogo.svg";
import styles from "./styles.module.css";
import clsx from "clsx";
function CorePrinciples() {
  return (
    <Section>
      <div className={clsx(styles.startBuildingSection)}>
        <div className={styles.uxdTitles}>
          <SectionTitle
            className={clsx(styles.corePrincipleTitle)}
            coloredTitle
          >
            Core
          </SectionTitle>
          <SectionTitle title>Principles</SectionTitle>
        </div>

        <SectionDescription>
          Our design system principles developed to empower teams to create
          fast, accessible and consistent digital services.
        </SectionDescription>
        <div className={styles.cardContainer}>
          <UxdCard>
            <span className={styles.cardImage}>
              <ConsistentLogo />
            </span>
            <UxdCard.Title>Consistent</UxdCard.Title>
            <UxdCard.Description>
              Uniform design patterns and interactions across all experiences.
            </UxdCard.Description>
          </UxdCard>
          <UxdCard>
            <span className={styles.cardImage}>
              <OrderLogo />
            </span>
            <UxdCard.Title>Order</UxdCard.Title>
            <UxdCard.Description>
              Structured layouts and clear hierarchy for intuitive navigation.
            </UxdCard.Description>
          </UxdCard>
          <UxdCard>
            <span className={styles.cardImage}>
              <ReusableLogo />
            </span>
            <UxdCard.Title>Reusable</UxdCard.Title>
            <UxdCard.Description>
              Adaptable components to enhance scalability and maintainability.
            </UxdCard.Description>
          </UxdCard>
          <UxdCard>
            <span className={styles.cardImage}>
              <EfficientLogo />
            </span>
            <UxdCard.Title>Efficient</UxdCard.Title>
            <UxdCard.Description>
              Optimise and streamline development for faster product iterations.
            </UxdCard.Description>
          </UxdCard>
        </div>
      </div>
    </Section>
  );
}

export default CorePrinciples;
