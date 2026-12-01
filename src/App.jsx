import Box from '@mui/material/Box';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import './App.css';
import Navbar from './components/Navbar';
import SearchPage from './pages/SearchPage';
import ShowDetailPage from './pages/ShowDetailPage';
import NotFoundPage from './pages/NotFoundPage';

function App() {
  return (
    <BrowserRouter>
      <Box sx={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
        <Navbar />
        <Routes>
          <Route path="/" element={<SearchPage />} />
          <Route path="/show/:id" element={<ShowDetailPage />} />
          <Route path="/404" element={<NotFoundPage />} />
        </Routes>
      </Box>
    </BrowserRouter>
  );
}

export default App
