import React, { useState } from 'react';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';
import clsx from 'clsx';

import styles from './CodeExamplePersona.module.css';

const CodeExamplePersona = ({ 
  title = "Code Example", 
  children, 
  defaultLevel = 'beginner',
  language = "python"
}) => {
  const [activeLevel, setActiveLevel] = useState(defaultLevel);

  // Find the content for each level from the children
  const contentByLevel = {};
  React.Children.forEach(children, (child) => {
    if (child.props.level) {
      contentByLevel[child.props.level] = child;
    }
  });

  return (
    <div className={styles.codeExampleContainer}>
      <h3>{title}</h3>
      <Tabs
        groupId="code-example-level"
        defaultValue={defaultLevel}
        values={[
          { label: '🎯 Beginner', value: 'beginner' },
          { label: '⚙️ Intermediate', value: 'intermediate' },
          { label: '🚀 Advanced', value: 'advanced' },
        ]}
        onChange={(newValue) => setActiveLevel(newValue)}
      >
        <TabItem value="beginner">
          <div className={clsx(styles.levelContent, styles.beginner)}>
            <div className={styles.codeHeader}>
              <span className={styles.levelBadge}>Beginner</span>
              <span className={styles.langBadge}>{language}</span>
            </div>
            {contentByLevel.beginner || (
              <pre className={styles.codeBlock}>
                <code>No beginner-level code available.</code>
              </pre>
            )}
          </div>
        </TabItem>
        <TabItem value="intermediate">
          <div className={clsx(styles.levelContent, styles.intermediate)}>
            <div className={styles.codeHeader}>
              <span className={styles.levelBadge}>Intermediate</span>
              <span className={styles.langBadge}>{language}</span>
            </div>
            {contentByLevel.intermediate || (
              <pre className={styles.codeBlock}>
                <code>No intermediate-level code available.</code>
              </pre>
            )}
          </div>
        </TabItem>
        <TabItem value="advanced">
          <div className={clsx(styles.levelContent, styles.advanced)}>
            <div className={styles.codeHeader}>
              <span className={styles.levelBadge}>Advanced</span>
              <span className={styles.langBadge}>{language}</span>
            </div>
            {contentByLevel.advanced || (
              <pre className={styles.codeBlock}>
                <code>No advanced-level code available.</code>
              </pre>
            )}
          </div>
        </TabItem>
      </Tabs>
    </div>
  );
};

export default CodeExamplePersona;