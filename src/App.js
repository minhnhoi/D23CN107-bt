import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import MainLayout from './components/MainLayout';
import DashboardPage from './pages/DashboardPage';
import DirectorsPage from './pages/DirectorsPage';
import ProducersPage from './pages/ProducersPage';
import StarsPage from './pages/StarsPage';
import GenresPage from './pages/GenresPage';
import MoviesPage from './pages/MoviesPage';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<MainLayout />}>
          <Route path="/" element={<DashboardPage />} />
          <Route path="/directors" element={<DirectorsPage />} />
          <Route path="/producers" element={<ProducersPage />} />
          <Route path="/stars" element={<StarsPage />} />
          <Route path="/genres" element={<GenresPage />} />
          <Route path="/movies" element={<MoviesPage />} />
        </Route>
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
