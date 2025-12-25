import React from 'react';
import { useForm, SubmitHandler } from 'react-hook-form';
import {
  Container,
  TextField,
  Button,
  Typography,
  Box,
  MenuItem,
} from '@mui/material';
import axiosInstance from '../api/axiosInstance';
import { useNavigate } from 'react-router-dom';
import Swal from 'sweetalert2';

interface NewTicketFormData {
  subject: string;
  description: string;
  priority_id: string;
}

const NewTicket: React.FC = () => {
  const { register, handleSubmit } = useForm<NewTicketFormData>();
  const navigate = useNavigate();

  const onSubmit: SubmitHandler<NewTicketFormData> = async (data) => {
    try {
      await axiosInstance.post('/tickets', data);
      await Swal.fire('הצלחה', 'הפנייה נפתחה בהצלחה', 'success');
      navigate('/tickets');
    } catch (err: any) {
      await Swal.fire(
        'שגיאה',
        err.response?.data?.message || 'משהו השתבש',
        'error'
      );
    }
  };

  return (
    <Container maxWidth="sm">
      <Box sx={{ mt: 4 }}>
        <Typography variant="h5">פתיחת פנייה חדשה</Typography>
        <form onSubmit={handleSubmit(onSubmit)}>
          <TextField
            {...register('subject')}
            label="נושא הפנייה"
            fullWidth
            margin="normal"
            required
          />
          <TextField
            {...register('description')}
            label="פירוט"
            multiline
            rows={4}
            fullWidth
            margin="normal"
            required
          />
          <TextField
            {...register('priority_id')}
            label="דחיוּת"
            select
            fullWidth
            margin="normal"
            required
            defaultValue="1"
          >
            <MenuItem value="1">נמוכה</MenuItem>
            <MenuItem value="2">בינונית</MenuItem>
            <MenuItem value="3">גבוהה</MenuItem>
          </TextField>
          <Button
            type="submit"
            variant="contained"
            color="primary"
            fullWidth
            sx={{ mt: 2 }}
          >
            שלח פנייה
          </Button>
        </form>
      </Box>
    </Container>
  );
};

export default NewTicket;
