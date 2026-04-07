import { createContext, useContext, useEffect, useState, ReactNode } from 'react';
import { getPosts } from './getPosts';
import { savePost } from './savePost';
import { PostData, NewPostData } from './types';

type PostsContextType = {
  posts: PostData[];
  isLoading: boolean;
  handleSave: (data: NewPostData) => Promise<void>;
};

const PostsContext = createContext<PostsContextType | undefined>(undefined);

export function PostsProvider({ children }: { children: ReactNode }) {
  const [isLoading, setIsLoading] = useState(true);
  const [posts, setPosts] = useState<PostData[]>([]);

  useEffect(() => {
    let cancel = false;

    getPosts().then((data) => {
      if (!cancel) {
        setPosts(data);
        setIsLoading(false);
      }
    });

    return () => {
      cancel = true;
    };
  }, []);

  async function handleSave(newPostData: NewPostData) {
    const newPost = await savePost(newPostData);
    setPosts((prev) => [newPost, ...prev]);
  }

  return (
    <PostsContext.Provider value={{ posts, isLoading, handleSave }}>
      {children}
    </PostsContext.Provider>
  );
}

export function usePosts() {
  const context = useContext(PostsContext);
  if (!context) {
    throw new Error('usePosts must be used within PostsProvider');
  }
  return context;
}
