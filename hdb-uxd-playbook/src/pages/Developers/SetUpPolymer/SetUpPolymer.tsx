import styles from "./setuppolymer.module.css";
import Tabs, {
  TabsPanelContainer,
  TabsPanelContent,
  TabsPanelTitle,
} from "@site/src/components/Tabs";

const RequestUserTokenSteps = () => {
  return (
    <ul>
      <li>Head to Gitlab and login</li>
      <li>Go to the Personal Access Token Page</li>
      <li>Click Add new token under the Personal Access Tokens section</li>
      <li>Give a name to the token and select scopes api and read_api</li>
      <li>Save the token somewhere as it will be used later</li>
    </ul>
  );
};

const tabStep1Data = [
  {
    label: "Vite",
    content: (
      <>
        <TabsPanelTitle>Vite</TabsPanelTitle>
        <TabsPanelContent>
          dependencies &#123; <br />
          // If your app supports Android versions before Ice Cream Sandwich
          (API level 14) implementation&nbsp;&nbsp;
          <a className={styles.formLink}>
            'com.facebook.fresco:animated-base-support:1.3.0'
          </a>
          <br /> // For animated GIF support implementation&nbsp;&nbsp;
          <a className={styles.formLink}>
            'com.facebook.fresco:animated-gif:3.2.0'
          </a>
          <br />
          &#125;
        </TabsPanelContent>
      </>
    ),
  },
  {
    label: "CRA",
    content: (
      <>
        <TabsPanelTitle>CRA</TabsPanelTitle>
        <TabsPanelContent>Some content</TabsPanelContent>
      </>
    ),
  },
];

const tabStep3Data = [
  {
    label: "GitLab",
    content: (
      <div className={styles.requestUserTokenStepsContainer}>
        <RequestUserTokenSteps />
      </div>
    ),
  },
  { label: "Nexus", content: <p>This is your Profile tab.</p> },
];

const tabStep4Data = [
  {
    label: "GitLab",
    content: (
      <>
        <TabsPanelTitle>GitLab</TabsPanelTitle>
        <TabsPanelContent>
          dependencies &#123; <br />
          // If your app supports Android versions before Ice Cream Sandwich
          (API level 14) implementation&nbsp;&nbsp;
          <a className={styles.formLink}>
            'com.facebook.fresco:animated-base-support:1.3.0'
          </a>
          <br /> // For animated GIF support implementation&nbsp;&nbsp;
          <a className={styles.formLink}>
            'com.facebook.fresco:animated-gif:3.2.0'
          </a>
          <br />
          &#125;
        </TabsPanelContent>
      </>
    ),
  },
  {
    label: "Nexus",
    content: (
      <>
        <TabsPanelTitle>Nexus</TabsPanelTitle>
        <TabsPanelContent>Some content</TabsPanelContent>
      </>
    ),
  },
];
const tabStep5Data = [
  {
    label: "npm",
    content: (
      <>
        <TabsPanelTitle>npm</TabsPanelTitle>
        <TabsPanelContent>
          dependencies &#123; <br />
          // If your app supports Android versions before Ice Cream Sandwich
          (API level 14) implementation&nbsp;&nbsp;
          <a className={styles.formLink}>
            'com.facebook.fresco:animated-base-support:1.3.0'
          </a>
          <br /> // For animated GIF support implementation&nbsp;&nbsp;
          <a className={styles.formLink}>
            'com.facebook.fresco:animated-gif:3.2.0'
          </a>
          <br />
          &#125;
        </TabsPanelContent>
      </>
    ),
  },
  {
    label: "yarn",
    content: (
      <>
        <TabsPanelTitle>yarn</TabsPanelTitle>
        <TabsPanelContent>Some content</TabsPanelContent>
      </>
    ),
  },
];

export const SetUpPolymer = () => {
  return (
    <div className={styles.setUpPolymerContainer}>
      <div className={styles.introText}>
        Polymer Component Library uses React as the underlying JS framework, and
        React Bootstrap v2.10.2 as the underlying component library.
      </div>
      <div className={styles.stepContainer}>
        <span className={styles.title}>1. Create boilerplate React app</span>
        <div className={styles.introText}>
          You may skip this step if you have a React application. Generate a
          boilerplate React app with the official create-react-app tool OR using
          Vite
        </div>
        <div className={styles.tabsContainer}>
          <Tabs tabs={tabStep1Data} tabsPanelWithTitle />
        </div>
      </div>

      <div className={styles.stepContainer}>
        <span className={styles.title}>2. Request access to registry</span>
        <div className={styles.introText}>
          Contact HDB-UXDEngineers@hdb.gov.sg to get access to the HDB design
          system registry on Gitlab or Nexus
        </div>
      </div>
      <div className={styles.stepContainer}>
        <span className={styles.title}>3. Request user token</span>
        <div className={styles.introText}>
          If you are getting the package from Gitlab, go to step 3a, for nexus
          go to step 3b.
        </div>
        <div className={styles.tabsContainer}>
          <Tabs tabs={tabStep3Data} />
        </div>
      </div>
      <div className={styles.stepContainer}>
        <span className={styles.title}>4. Setup .npmrc file</span>
        <div className={styles.introText}>
          If you are getting the package from Gitlab, go to step 3a, for nexus
          go to step 3b.
        </div>
        <div className={styles.tabsContainer}>
          <Tabs tabs={tabStep4Data} />
        </div>
      </div>
      <div className={styles.stepContainer}>
        <span className={styles.title}>5. Install Polymer package</span>
        <div className={styles.introText}>
          If you are getting the package from Gitlab, go to step 3a, for nexus
          go to step 3b.
        </div>
        <div className={styles.tabsContainer}>
          <Tabs tabs={tabStep5Data} />
        </div>
      </div>
      <div className={styles.stepContainer}>
        <span className={styles.title}>6. Set up your repository</span>
        <div className={styles.introText}>
          Import the Polymer stylesheet in your App.tsx or App.js file.
        </div>
        <div className={styles.tabsPanelContainer}>
          <TabsPanelContainer>
            <TabsPanelTitle>npm</TabsPanelTitle>
            <TabsPanelContent>
              dependencies &#123; <br />
              // If your app supports Android versions before Ice Cream Sandwich
              (API level 14) implementation&nbsp;&nbsp;
              <a className={styles.formLink}>
                'com.facebook.fresco:animated-base-support:1.3.0'
              </a>
              <br /> // For animated GIF support implementation&nbsp;&nbsp;
              <a className={styles.formLink}>
                'com.facebook.fresco:animated-gif:3.2.0'
              </a>
              <br />
              &#125;
            </TabsPanelContent>
          </TabsPanelContainer>
        </div>

        <div className={styles.introText}>
          Install react package for tabler icons (v3.1.0)
        </div>
        <div className={styles.tabsPanelContainer}>
          <TabsPanelContainer>
            <TabsPanelTitle>npm</TabsPanelTitle>
            <TabsPanelContent>
              dependencies &#123; <br />
              // If your app supports Android versions before Ice Cream Sandwich
              (API level 14) implementation&nbsp;&nbsp;
              <a className={styles.formLink}>
                'com.facebook.fresco:animated-base-support:1.3.0'
              </a>
              <br /> // For animated GIF support implementation&nbsp;&nbsp;
              <a className={styles.formLink}>
                'com.facebook.fresco:animated-gif:3.2.0'
              </a>
              <br />
              &#125;
            </TabsPanelContent>
          </TabsPanelContainer>
        </div>
        <div className={styles.introText}>
          Embed font's code in the {"<head>"} of your html
        </div>
        <div className={styles.tabsPanelContainer}>
          <TabsPanelContainer>
            <TabsPanelTitle>npm</TabsPanelTitle>
            <TabsPanelContent>
              dependencies &#123; <br />
              // If your app supports Android versions before Ice Cream Sandwich
              (API level 14) implementation&nbsp;&nbsp;
              <a className={styles.formLink}>
                'com.facebook.fresco:animated-base-support:1.3.0'
              </a>
              <br /> // For animated GIF support implementation&nbsp;&nbsp;
              <a className={styles.formLink}>
                'com.facebook.fresco:animated-gif:3.2.0'
              </a>
              <br />
              &#125;
            </TabsPanelContent>
          </TabsPanelContainer>
        </div>
      </div>
      <div className={styles.stepContainer}>
        <span className={styles.title}>7. Import components</span>
        <div className={styles.introText}>
          Embed font's code in the {"<head>"} of your html
        </div>
        <div className={styles.tabsPanelContainer}>
          <TabsPanelContainer>
            <TabsPanelTitle>npm</TabsPanelTitle>
            <TabsPanelContent>
              dependencies &#123; <br />
              // If your app supports Android versions before Ice Cream Sandwich
              (API level 14) implementation&nbsp;&nbsp;
              <a className={styles.formLink}>
                'com.facebook.fresco:animated-base-support:1.3.0'
              </a>
              <br /> // For animated GIF support implementation&nbsp;&nbsp;
              <a className={styles.formLink}>
                'com.facebook.fresco:animated-gif:3.2.0'
              </a>
              <br />
              &#125;
            </TabsPanelContent>
          </TabsPanelContainer>
        </div>
      </div>
      <div className={styles.stepContainer}>
        <span className={styles.title}>Feedback</span>
        <div className={styles.introText}>
          If you face any issues with the installation or would like to feedback
          to help us continue to improve our design system, you can email us at
          HDB-UXDEngineers@hdb.gov.sg.
        </div>
      </div>
    </div>
  );
};

export default SetUpPolymer;
