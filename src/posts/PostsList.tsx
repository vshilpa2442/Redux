import { usePosts } from './PostsContext';

export function PostsList() {
  const { posts } = usePosts();

  return (
    <ul className="list-none">
      {posts.map((post) => (
        <li key={post.id} className="border-b py-4">
          <h3 className="text-slate-900 font-bold">{post.title}</h3>
          <p className="text-slate-900">{post.description}</p>
        </li>
      ))}
    </ul>
  );
}
