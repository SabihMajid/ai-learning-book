import React, { useState } from 'react';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';
import clsx from 'clsx';

import styles from './PersonaAwareContent.module.css';

const PersonaAwareContent = ({ children, defaultLevel = 'beginner' }) => {
  const [activeLevel, setActiveLevel] = useState(defaultLevel);

  // Find the content for each level from the children
  const contentByLevel = {};
  React.Children.forEach(children, (child) => {
    if (child.props.level) {
      contentByLevel[child.props.level] = child;
    }
  });

  return (
    <div className={styles.personaAwareContainer}>
      <Tabs
        groupId="persona-level"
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
            {contentByLevel.beginner || (
              <p>No beginner-level content available for this section.</p>
            )}
          </div>
        </TabItem>
        <TabItem value="intermediate">
          <div className={clsx(styles.levelContent, styles.intermediate)}>
            {contentByLevel.intermediate || (
              <p>No intermediate-level content available for this section.</p>
            )}
          </div>
        </TabItem>
        <TabItem value="advanced">
          <div className={clsx(styles.levelContent, styles.advanced)}>
            {contentByLevel.advanced || (
              <p>No advanced-level content available for this section.</p>
            )}
          </div>
        </TabItem>
      </Tabs>
    </div>
  );
};

export default PersonaAwareContent;