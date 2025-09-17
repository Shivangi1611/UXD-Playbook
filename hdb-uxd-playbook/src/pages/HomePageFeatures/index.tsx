import BePartOfChange from "./BePartOfChange";
import CorePrinciples from "./CorePrinciples";
import HDBDigiServices from "./HDBDigiServices";
import styles from "./homepagefeatures.module.css";
import OptimisedVaryingExperiences from "./OptimisedVaryingExperiences";
export default function Home() {
  return (
    <>
      <HDBDigiServices />
      <OptimisedVaryingExperiences />
      <CorePrinciples />
      <BePartOfChange />
    </>
  );
}
