import React, { type ReactNode } from "react";
import clsx from "clsx";
import { ThemeClassNames } from "@docusaurus/theme-common";
import { useDoc } from "@docusaurus/plugin-content-docs/client";
import LastUpdated from "@theme/LastUpdated";
import styles from "./styles.module.css";
function EditMetaRow({ lastUpdatedAt, lastUpdatedBy, className }) {
  return (
    <div
      className={clsx(
        ThemeClassNames.docs.docFooterEditMetaRow,
        "row",
        className
      )}
    >
      <div className={clsx(styles.lastUpdated)}>
        {(lastUpdatedAt || lastUpdatedBy) && (
          <LastUpdated
            lastUpdatedAt={lastUpdatedAt}
            lastUpdatedBy={lastUpdatedBy}
          />
        )}
      </div>
    </div>
  );
}

export default function DocItemFooter(): ReactNode {
  const { metadata } = useDoc();
  const { lastUpdatedAt, lastUpdatedBy } = metadata;

  const canDisplayEditMetaRow = !!(lastUpdatedAt || lastUpdatedBy);

  const canDisplayFooter = canDisplayEditMetaRow;

  if (!canDisplayFooter) {
    return null;
  }

  return (
    <footer
      className={clsx(ThemeClassNames.docs.docFooter, "docusaurus-mt-lg")}
    >
      {canDisplayEditMetaRow && (
        <EditMetaRow
          className={clsx(
            "margin-top--sm",
            styles.lastUpdatedContainer,
            ThemeClassNames.docs.docFooterEditMetaRow
          )}
          lastUpdatedAt={lastUpdatedAt}
          lastUpdatedBy={lastUpdatedBy}
        />
      )}
    </footer>
  );
}
