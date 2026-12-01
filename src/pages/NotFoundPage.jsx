import { Link } from 'react-router-dom'
import { Box, Button, Container, Typography } from '@mui/material'

export default function NotFoundPage() {
  return (
    <Container maxWidth="sm" className="not-found-container">
      <Box component="main" className="not-found-box">
        <Typography variant="h1" component="h1" className="not-found-code">
          404
        </Typography>
        <Typography variant="h4" component="h2" className="not-found-title">
          Página no encontrada
        </Typography>
        <Typography color="text.secondary" className="not-found-text">
          Lo sentimos, la página que buscas no existe.
        </Typography>
        <Button component={Link} to="/" variant="contained" className="not-found-button">
          Volver al inicio
        </Button>
      </Box>
    </Container>
  )
}
