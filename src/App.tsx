import { Analytics } from '@vercel/analytics/react';
import BookFlipProvider from './components/BookFlipProvider';
import Layout from './components/Layout';

function App() {
  return (
    <BookFlipProvider>
      <Layout />
      <Analytics />
    </BookFlipProvider>
  );
}

export default App;
