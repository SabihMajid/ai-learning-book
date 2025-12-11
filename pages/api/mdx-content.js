// pages/api/mdx-content.js
import fs from 'fs';
import path from 'path';
import matter from 'gray-matter';

const rootDirectory = path.join(process.cwd(), 'content');

export default async function handler(req, res) {
  const { slug, locale = 'en' } = req.query;

  try {
    const filePath = path.join(rootDirectory, 'chapters', `${slug}.${locale}.mdx`);

    // Check if file exists first
    if (!fs.existsSync(filePath)) {
      return res.status(404).json({
        error: 'MDX file not found',
        frontMatter: { title: 'Chapter Not Found', subtitle: 'The requested chapter does not exist' },
        content: '<p>The requested chapter could not be found.</p>'
      });
    }

    const fileContent = fs.readFileSync(filePath, 'utf8');
    const { data, content } = matter(fileContent);

    res.status(200).json({
      frontMatter: data,
      content: content,
    });
  } catch (error) {
    console.error('Error reading MDX file:', error);
    res.status(500).json({
      error: 'Failed to read MDX file',
      frontMatter: { title: 'Error Loading Chapter', subtitle: 'There was an error loading this chapter' },
      content: '<p>There was an error loading this chapter. Please try again later.</p>'
    });
  }
}