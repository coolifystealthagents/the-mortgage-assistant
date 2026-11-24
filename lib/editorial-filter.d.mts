export type CategoryPost = { category: string };

export function filterEditorialPosts<T extends CategoryPost>(
  posts: T[],
  category: string | null,
): T[];
