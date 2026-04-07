import { PostsPage } from './posts/PostsPage';
import { PostsProvider } from './posts/PostsContext';

function App() {
  return (
    <PostsProvider>
      <PostsPage />
    </PostsProvider>
  );
}

export default App;
