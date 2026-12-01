import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Card from '@mui/material/Card';
import CardActions from '@mui/material/CardActions';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Typography from '@mui/material/Typography';
import CardActionArea from '@mui/material/CardActionArea';
import { useNavigate } from 'react-router-dom';

function stripHtml(text = '') {
  return text.replace(/<[^>]*>/g, '').trim();
}

export default function ShowCard({ show }) {
  const navigate = useNavigate();

  const imagen = show?.image?.medium || show?.image?.original || 'https://placeholder.com';
  const descripcion = stripHtml(show?.summary || 'Sin descripción disponible.');
  const genero = show?.genres?.length ? show.genres.join(', ') : 'Sin género';
  const valoracion = show?.rating?.average ?? 'Sin valoración';

  const handleVerDetalle = () => {
    navigate(`/show/${show.id}`);
  };

  return (
    <Card className="show-card">
      <CardActionArea onClick={handleVerDetalle} className="show-card-action">
        <CardMedia component="img" image={imagen} alt={show?.name || 'Show'} className="show-card-media" />
        <CardContent className="show-card-content">
          <Typography gutterBottom variant="h6" component="div" className="show-card-title">
            {show?.name || 'Sin nombre'}
          </Typography>

          <Box className="show-card-meta">
            <Typography variant="body2" className="show-card-genre">
              {genero}
            </Typography>
            <Typography variant="body2" className="show-card-rating">
              ⭐{valoracion}
            </Typography>
          </Box>

          <Typography variant="body2" className="show-card-description">
            {descripcion.length > 120 ? `${descripcion.slice(0, 120)}...` : descripcion}
          </Typography>
        </CardContent>
      </CardActionArea>

      <CardActions className="show-card-actions">
        <Button onClick={handleVerDetalle} variant="contained" size="small" className="show-card-button">
          Ver Detalle
        </Button>
      </CardActions>
    </Card>
  );
}
