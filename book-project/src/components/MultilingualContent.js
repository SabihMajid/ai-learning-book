import React, { useState } from 'react';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';
import clsx from 'clsx';
import styles from './MultilingualContent.module.css';

const MultilingualContent = ({ 
  children, 
  defaultLanguage = 'english',
  showLanguageToggle = true 
}) => {
  const [activeLanguage, setActiveLanguage] = useState(defaultLanguage);

  // Find the content for each language from the children
  const contentByLanguage = {};
  React.Children.forEach(children, (child) => {
    if (child.props.language) {
      contentByLanguage[child.props.language] = child;
    }
  });

  if (!showLanguageToggle) {
    // If no toggle is needed, just return the default language content
    return <div>{contentByLanguage[defaultLanguage]}</div>;
  }

  return (
    <div className={styles.multilingualContainer}>
      <Tabs
        groupId="language-selector"
        defaultValue={defaultLanguage}
        values={[
          { label: '🇬🇧 English', value: 'english' },
          { label: '🇵🇰 اردو', value: 'urdu' },
        ]}
        onChange={(newValue) => setActiveLanguage(newValue)}
      >
        <TabItem value="english">
          <div className={clsx(styles.languageContent, styles.english)}>
            {contentByLanguage.english || (
              <p>No English content available.</p>
            )}
          </div>
        </TabItem>
        <TabItem value="urdu">
          <div className={clsx(styles.languageContent, styles.urdu, styles.rightToLeft)} 
               dir="rtl" 
               style={{ textAlign: 'right' }}>
            {contentByLanguage.urdu || (
              <p>اردو کا مواد دستیاب نہیں ہے۔</p>
            )}
          </div>
        </TabItem>
      </Tabs>
    </div>
  );
};

export default MultilingualContent;