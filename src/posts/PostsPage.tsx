import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchPosts } from './postsSlice';
import { RootState, AppDispatch } from '../app/store';
import { PostsList } from './PostsList';
import { NewPostForm } from './NewPostForm';

export function PostsPage() {
  const dispatch = useDispatch<AppDispatch>();
  const { posts, isLoading } = useSelector((state: RootState) => state.posts);

  useEffect(() => {
    dispatch(fetchPosts());
  }, [dispatch]);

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
