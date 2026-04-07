import { Provider } from 'react-redux';
import { store } from './app/store';
import { PostsPage } from './posts/PostsPage';

function App() {
  return (
    <Provider store={store}>
      <PostsPage />
    </Provider>
  );
}

export default App;
