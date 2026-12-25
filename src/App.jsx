import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { Layout } from './components/Layout';
import { HomePage } from './pages/HomePage';
import { SchoolPage } from './pages/SchoolPage';
import { JourneyPage } from './pages/JourneyPage';
import { ContactPage } from './pages/ContactPage';
import { NotFoundPage } from './pages/NotFoundPage';

export function App() {
  return (
    <BrowserRouter basename={import.meta.env.BASE_URL}>
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<HomePage />} />
          <Route path="school" element={<SchoolPage />} />
          <Route path="journey" element={<JourneyPage />} />
          <Route path="contact" element={<ContactPage />} />

          {/* Backwards-compatible redirects for legacy capitalized paths */}
          <Route path="School" element={<Navigate to="/school" replace />} />
          <Route path="Journey" element={<Navigate to="/journey" replace />} />
          <Route path="Contact" element={<Navigate to="/contact" replace />} />

          <Route path="*" element={<NotFoundPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
