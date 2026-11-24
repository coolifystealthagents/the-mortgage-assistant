export function filterEditorialPosts(posts, category) {
  return category === null ? posts : posts.filter((post) => post.category === category);
}
