import { PostsList } from './PostsList';
import { NewPostForm } from './NewPostForm';
import { usePosts } from './PostsContext';

export function PostsPage() {
  const { isLoading } = usePosts();

  if (isLoading) {
    return <div className="w-96 mx-auto mt-6">Loading ...</div>;
  }

  return (
    <div className="w-96 mx-auto mt-6">
      <h2 className="text-xl text-slate-900 font-bold">Posts</h2>
      <NewPostForm />
      <PostsList />
    </div>
  );
}
