import { useSelector } from 'react-redux';
import { RootState } from '../app/store';

export function PostsList() {
  const posts = useSelector((state: RootState) => state.posts.posts);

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
