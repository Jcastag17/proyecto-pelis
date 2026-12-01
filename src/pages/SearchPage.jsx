import Box from '@mui/material/Box';
import Paper from '@mui/material/Paper';
import TextField from '@mui/material/TextField';
import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';
import SearchIcon from '@mui/icons-material/Search';
import ClearIcon from '@mui/icons-material/Clear';
import Typography from '@mui/material/Typography';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import ShowCard from '../components/ShowCard';

export default function SearchPage() {
  const [palabra, setPalabra] = useState('');
  const [shows, setShows] = useState([]);
  const navigate = useNavigate();

  async function eventoBuscar() {
    if (!palabra.trim()) return;

    const respuesta = await fetch(
      `https://api.tvmaze.com/search/shows?q=${encodeURIComponent(palabra)}`
    );
    const data = await respuesta.json();
    const listaShows = data.map((item) => item.show).filter(Boolean);

    if (listaShows.length === 0) {
      navigate('/404');
      return;
    }

    setShows(listaShows);
  }

  function limpia(){
    setPalabra('');
    setShows([]);
  }

  return (
    <Box className="search-page">
      <Paper elevation={0} className="search-paper">
        <Box className="search-row">
          <h2 className="search-title">Buscador de series y películas</h2>
          <TextField
            fullWidth
            label="Buscar serie o película"
            id="search-field"
            className="search-input"
            value={palabra}
            onChange={(e) => setPalabra(e.target.value)}
          />
          <Stack spacing={1.5} direction="row" className="search-actions">
            <Button
              onClick={eventoBuscar}
              variant="contained"
              className="search-btn search-btn-primary"
              startIcon={<SearchIcon />}
            >
              Buscar
            </Button>
            <Button
              variant="outlined"
              className="search-btn search-btn-secondary"
              startIcon={<ClearIcon />}
              onClick={limpia}
            >
              Limpiar
            </Button>
          </Stack>
        </Box>
      </Paper>

      <Box className="results-grid">
        {shows.length > 0 ? (
          shows.map((show) => <ShowCard key={show.id} show={show} />)
        ) : (
          <Typography variant="body1" className="results-empty">
            Aquí aparecerán los resultados de tu búsqueda.
          </Typography>
        )}
      </Box>
    </Box>
  );
}
