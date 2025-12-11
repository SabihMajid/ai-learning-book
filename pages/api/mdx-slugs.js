// pages/api/mdx-slugs.js
import fs from 'fs';
import path from 'path';

const rootDirectory = path.join(process.cwd(), 'content');

export default async function handler(req, res) {
  const { locale = 'en' } = req.query;
  
  try {
    const chapterDir = path.join(rootDirectory, 'chapters');
    const files = fs.readdirSync(chapterDir);

    const slugs = files
      .filter((file) => file.endsWith(`.${locale}.mdx`))
      .map((file) => file.replace(`.${locale}.mdx`, ''))
      .sort((a, b) => {
        // Extract the number from the chapter slug (e.g., ch1 -> 1, ch10 -> 10)
        const numA = parseInt(a.replace('ch', ''));
        const numB = parseInt(b.replace('ch', ''));
        return numA - numB;
      });

    res.status(200).json(slugs);
  } catch (error) {
    console.error('Error reading chapter directory:', error);
    res.status(500).json({ error: 'Failed to read chapter directory' });
  }
}