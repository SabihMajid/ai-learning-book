const fs = require('fs');
const path = require('path');

function createChapter(chapterNumber, language = 'en', title, subtitle, content) {
    const chapterId = `ch${chapterNumber}`;
    const filename = `${chapterId}.${language}.mdx`;
    const filePath = path.join('content', 'chapters', filename);
    
    const frontmatter = `---
title: "${title}"
subtitle: "${subtitle}"
---`;

    const sampleContent = content || `# ${title}

This is the content for ${title}.

## Section 1

Content for the first section.

## Section 2

Content for the second section.

\`\`\`python
# Example Python code for ${title}
def example_function():
    print("This is an example from Chapter ${chapterNumber}")
    
example_function()
\`\`\`

:::knowledge-check
### Knowledge Check

This is a sample knowledge check question for Chapter ${chapterNumber}.

- ( ) Option 1
- ( ) Option 2
- (x) Correct option
- ( ) Option 4
:::`;

    const fullContent = `${frontmatter}\n\n${sampleContent}`;
    
    fs.writeFileSync(filePath, fullContent);
    console.log(`Created chapter: ${filePath}`);
}

// Create multiple chapters at once
function createMultipleChapters(startNum, endNum, language = 'en') {
    const titles = [
        "Introduction to ROS2 Robotics",
        "Robot Kinematics", 
        "Sensor Integration in Robotics",
        "Path Planning and Navigation",
        "Computer Vision for Robotics",
        "Robotic Manipulation",
        "Motion Planning",
        "Robot Dynamics",
        "Control Systems for Robotics",
        "Mobile Robotics",
        "Human-Robot Interaction",
        "Machine Learning for Robotics"
    ];

    for (let i = startNum; i <= endNum; i++) {
        const chapterIndex = i - 1; // 0-based index
        const title = titles[chapterIndex] || `Chapter ${i}: Advanced Robotics Topic`;
        const subtitle = `Exploring advanced concepts in robotics for chapter ${i}`;
        
        if (i <= titles.length) {
            createChapter(i, language, title, subtitle);
        } else {
            createChapter(i, language, title, subtitle);
        }
    }
}

// Command line interface
if (require.main === module) {
    const args = process.argv.slice(2);
    
    if (args[0] === 'create') {
        if (args.length >= 4) {
            // Create single chapter
            const chapterNum = args[1];
            const lang = args[2];
            const title = args.slice(3).join(' ');
            const subtitle = `Subtitle for ${title}`;
            createChapter(chapterNum, lang, title, subtitle);
        } else if (args.length === 3) {
            // Create multiple chapters
            const start = parseInt(args[1]);
            const end = parseInt(args[2]);
            createMultipleChapters(start, end, 'en');
            createMultipleChapters(start, end, 'ur');
        } else {
            console.log('Usage:');
            console.log('  node create-chapter.js create <chapter_number> <language> <title>');
            console.log('  node create-chapter.js create <start_number> <end_number>');
            console.log('');
            console.log('Examples:');
            console.log('  node create-chapter.js create 7 en "Advanced Motion Planning"');
            console.log('  node create-chapter.js create 7 10  # Creates chapters 7-10 in both English and Urdu');
        }
    } else {
        console.log('Usage:');
        console.log('  node create-chapter.js create <chapter_number> <language> <title>');
        console.log('  node create-chapter.js create <start_number> <end_number>');
        console.log('');
        console.log('Examples:');
        console.log('  node create-chapter.js create 7 en "Advanced Motion Planning"');
        console.log('  node create-chapter.js create 7 10  # Creates chapters 7-10 in both English and Urdu');
    }
}

module.exports = { createChapter, createMultipleChapters };