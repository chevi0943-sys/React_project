import React from 'react';
import {
  Typography,
  Container,
  Button,
} from '@mui/material';
import { Link } from 'react-router-dom';

const NotFound: React.FC = () => (
  <Container sx={{ textAlign: 'center', mt: 10 }}>
    <Typography variant="h2">404</Typography>
    <Typography variant="h5">אופס... הדף לא נמצא</Typography>
    <Button component={Link} to="/dashboard" variant="contained" sx={{ mt: 2 }}>
      חזרה לבית
    </Button>
  </Container>
);

export default NotFound;
