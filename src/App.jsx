import { lazy, Suspense } from 'react';

const Home = lazy(() => import('./pages/Home'));
const Work = lazy(() => import('./pages/Work'));

export default function App() {
  const isWork = window.location.pathname.replace(/\/$/, '') === '/work';
  return <Suspense fallback={null}>{isWork ? <Work /> : <Home />}</Suspense>;
}
