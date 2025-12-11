// This would typically be in an API route, not in a client component
// MDX processing in Next.js requires a different approach
// The functions would be used in getStaticProps or getServerSideProps

export async function getMdxContent(slug, locale = 'en') {
  // This function would typically be used in getStaticProps or getServerSideProps
  // For now, we'll use an API route approach
  const response = await fetch(`/api/mdx-content?slug=${slug}&locale=${locale}`);
  return response.json();
}

export async function getAllMdxSlugs(locale = 'en') {
  // API route for getting all slugs
  const response = await fetch(`/api/mdx-slugs?locale=${locale}`);
  return response.json();
}