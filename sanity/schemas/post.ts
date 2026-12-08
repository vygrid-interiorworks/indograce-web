// sanity/schemas/post.ts
export const postSchema = {
  name: 'post',
  title: 'Blog Post',
  type: 'document',
  fields: [
    { name: 'title', title: 'Title', type: 'string' },
    { name: 'slug', title: 'Slug', type: 'slug', options: { source: 'title' } },
    { name: 'category', title: 'Topic Category', type: 'string' },
    { name: 'publishedAt', title: 'Published Date', type: 'datetime' },
    { name: 'readTime', title: 'Read Time', type: 'string' },
    { name: 'excerpt', title: 'Excerpt', type: 'text' },
    { name: 'coverImage', title: 'Cover Image', type: 'image', options: { hotspot: true } },
    { name: 'content', title: 'Body Paragraphs', type: 'array', of: [{ type: 'text' }] },
  ],
};

