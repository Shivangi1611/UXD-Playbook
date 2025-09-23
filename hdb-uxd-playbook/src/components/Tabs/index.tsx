import React, { ReactNode, useState } from "react";
import styles from "./styles.module.css";
import clsx from "clsx";

export interface Tab {
  label: string;
  content: ReactNode;
}

export interface TabsProps {
  tabs: Tab[];
  className?: string;
  children?: ReactNode;
  tabsPanelWithTitle?: boolean;
}

const UxdTabs = ({ tabs, className, tabsPanelWithTitle }: TabsProps) => {
  const [activeIndex, setActiveIndex] = useState(0);
  return (
    <div className={clsx(styles.tabs)}>
      <div className={clsx(styles.tabsContainer, className)}>
        {tabs.map((tab, index) => (
          <button
            key={tab.label}
            className={clsx(
              styles.tabItem,
              activeIndex === index && styles.tabLabelActive
            )}
            onClick={() => setActiveIndex(index)}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <div
        className={clsx(
          tabsPanelWithTitle
            ? styles.tabsPanelWithTitleContainer
            : styles.tabPanel
        )}
      >
        {tabs[activeIndex].content}
      </div>
    </div>
  );
};

export const TabsPanelContainer = ({
  children,
  className,
}: {
  children?: React.ReactNode;
  className?: string;
}) => {
  return (
    <div className={clsx(styles.tabsPanelWithTitleContainer, className)}>
      {children}
    </div>
  );
};
TabsPanelContainer.displayName = "UxdTabs.PanelContainer";
UxdTabs.PanelTitle = TabsPanelContainer;

export const TabsPanelTitle = ({
  children,
  className,
}: {
  children?: React.ReactNode;
  className?: string;
}) => {
  return (
    <div className={clsx(styles.panelTitleContainer)}>
      <div className={clsx(styles.panelTitle, className)}>{children}</div>
    </div>
  );
};
TabsPanelTitle.displayName = "UxdTabs.PanelTitle";
UxdTabs.PanelTitle = TabsPanelTitle;

export const TabsPanelContent = ({
  children,
  className,
}: {
  children?: React.ReactNode;
  className?: string;
}) => {
  return <div className={clsx(styles.panelContent, className)}>{children}</div>;
};
TabsPanelContent.displayName = "UxdTabs.PanelContent";
UxdTabs.PanelContent = TabsPanelContent;

export default UxdTabs;
