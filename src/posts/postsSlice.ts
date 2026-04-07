import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { getPosts } from './getPosts';
import { savePost } from './savePost';
import { PostData, NewPostData } from './types';

type PostsState = {
  posts: PostData[];
  isLoading: boolean;
};

const initialState: PostsState = {
  posts: [],
  isLoading: true,
};

export const fetchPosts = createAsyncThunk('posts/fetchPosts', async () => {
  return await getPosts();
});

export const addPost = createAsyncThunk('posts/addPost', async (newPost: NewPostData) => {
  return await savePost(newPost);
});

const postsSlice = createSlice({
  name: 'posts',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchPosts.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(fetchPosts.fulfilled, (state, action) => {
        state.posts = action.payload;
        state.isLoading = false;
      })

      .addCase(addPost.fulfilled, (state, action) => {
        state.posts.unshift(action.payload);
      });
  },
});

export default postsSlice.reducer;
