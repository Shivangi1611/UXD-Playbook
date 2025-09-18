import clsx from "clsx";
import React from "react";
import styles from "./footer.module.css";
export default function UxdFooter() {
  return (
    <div className={clsx(styles.uxdFooter)}>
      <h2>HDB UXD Playbook</h2>
      <p>
        Our design systems repository for building intuitive user experiences
        for HDB digital services.
      </p>
      <div
        className={clsx(
          "row align-items-start",
          styles.uxdFooterLinksContainer
        )}
      >
        {[...Array(6)].map((_, i) => (
          <div className="col" key={i}>
            Column
            {[...Array(6)].map((_, j) => (
              <ul key={j}>
                <li>item</li>
              </ul>
            ))}
          </div>
        ))}
      </div>
      <div className={clsx(styles.uxdFooterBottom)}>
        <div
          className={clsx(
            styles.uxdFooterBottomRight,
            styles.uxdFooterBottomLinks
          )}
        >
          <span>Contact</span>
          <span>Feedback</span>
          <span>React.gov.sg</span>
        </div>
        <div
          className={clsx(
            styles.uxdFooterBottomLeft,
            styles.uxdFooterBottomLinks
          )}
        >
          <span>Report Vulnerability</span>
          <span>Privacy Statement</span>
          <span>Terms of use</span>
        </div>
        <div
          className={clsx(
            styles.uxdFooterBottomRight,
            styles.uxdFooterBottomLinks
          )}
        >
          <span>© 2025 Government of Singapore</span>
        </div>
        <div
          className={clsx(
            styles.uxdFooterBottomRight,
            styles.uxdFooterBottomLinks
          )}
        >
          <span>Last Updated 01 Jan 2025</span>
        </div>
      </div>
    </div>
  );
}
