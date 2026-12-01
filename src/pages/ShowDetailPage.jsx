import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import CircularProgress from '@mui/material/CircularProgress';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';

function stripHtml(text = '') {
  return text.replace(/<[^>]*>/g, '').trim();
}

export default function ShowDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [show, setShow] = useState(null);
  const [episodes, setEpisodes] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function cargarDetalle() {
      setLoading(true);
      const [respuestaShow, respuestaEpisodes] = await Promise.all([
        fetch(`https://api.tvmaze.com/shows/${id}`),
        fetch(`https://api.tvmaze.com/shows/${id}/episodes`)
      ]);

      if (!respuestaShow.ok || !respuestaEpisodes.ok) {
        navigate('/404');
        return;
      }

      const dataShow = await respuestaShow.json();
      const dataEpisodes = await respuestaEpisodes.json();

      setShow(dataShow);
      setEpisodes(dataEpisodes);
      setLoading(false);
    }

    if (id) {
      cargarDetalle();
    }
  }, [id, navigate]);

  if (loading) {
    return (
      <Box className="detail-loading">
        <CircularProgress />
      </Box>
    );
  }

  if (!show) {
    return (
      <Box className="detail-empty">
        <Typography variant="h6" sx={{ mb: 2 }}>
          No se encontró la serie.
        </Typography>
        <Button variant="contained" onClick={() => navigate('/')}>
          Volver
        </Button>
      </Box>
    );
  }

  const imagen = show.image?.original || show.image?.medium || 'https://via.placeholder.com/500x700?text=Sin+imagen';
  const sinopsis = stripHtml(show.summary || 'Sin descripción disponible.');

  return (
    <Box className="detail-page">
      <Box className="detail-back-wrapper">
        <Button variant="outlined" onClick={() => navigate('/')} className="detail-back-button">
          ← VOLVER A LA BÚSQUEDA
        </Button>
      </Box>

      <Card className="detail-card">
        <Box className="detail-layout">
          <CardMedia component="img" image={imagen} alt={show.name} className="detail-image" />

          <CardContent className="detail-content">
            <Typography variant="h4" component="h1" className="detail-title">
              {show.name}
            </Typography>

            <Typography variant="body1" className="detail-summary">
              {sinopsis}
            </Typography>

            <Box className="detail-episodes-box">
              <Typography variant="h6" className="detail-episodes-title">
                Episodios
              </Typography>

              {episodes.length > 0 ? (
                <Stack spacing={1} className="detail-episodes-list">
                  {episodes.map((episode) => (
                    <Typography key={episode.id} variant="body2" className="detail-episode-item">
                      T{episode.season} E{episode.number}: {episode.name}
                    </Typography>
                  ))}
                </Stack>
              ) : (
                <Typography variant="body2" className="detail-empty-text">
                  No hay episodios disponibles.
                </Typography>
              )}
            </Box>
          </CardContent>
        </Box>
      </Card>
    </Box>
  );
}
