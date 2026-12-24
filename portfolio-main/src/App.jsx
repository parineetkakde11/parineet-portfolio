import { Navigate, Route, Routes } from 'react-router-dom';
import { Analytics } from '@vercel/analytics/react';
import Home from './pages/Home';
import NotFound from './pages/NotFound';

export default function App() {
  return (
    <>
      <Routes>
        <Route index element={<Home />} />
        {/* Old multi-page URLs now point at sections of the single world page. */}
        <Route path="projects" element={<Navigate to="/#projects" replace />} />
        <Route path="achievements" element={<Navigate to="/#achievements" replace />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
      <Analytics />
    </>
  );
}
