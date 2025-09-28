import * as React from 'react';
import {
  Container,
  Typography,
  Paper,
  TextField,
  Button,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Box,
  Alert,
  CircularProgress,
  Divider,
} from '@mui/material';
import { useNavigate } from 'react-router-dom';
import { useChildrenData } from '../useChildrenData.js';

export default function VideoConference() {
  const [formData, setFormData] = React.useState({
    childId: '',
    meetingName: '',
    meetingDescription: '',
    duration: 60,
  });
  const [error, setError] = React.useState(null);
  const [loading, setLoading] = React.useState(false);
  const [meetingUrl, setMeetingUrl] = React.useState(null); // URL д

  const navigate = useNavigate();
  const children = useChildrenData(); // Список детей

  // Обработчик изменения полей формы
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const validateForm = () => {
    if (!formData.childId) {
      return 'Выберите ребенка.';
    }
    if (!formData.meetingName.trim()) {
      return 'Введите название встречи.';
    }
    if (!formData.meetingDescription.trim()) {
      return 'Введите описание встречи.';
    }
    if (formData.duration < 15 || formData.duration > 240) {
      return 'Длительность должна быть от 15 до 240 минут.';
    }
    return null;
  };

  // Обработчик отправки формы
  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationError = validateForm();
    if (validationError) {
      setError(validationError);
      return;
    }

    setLoading(true);
    setError(null);
    try {
      // Заглушка
      const simulatedJoinUrl = `https://your-bbb-server/bigbluebutton/api/join?meetingID=meeting-${Date.now()}&fullName=${encodeURIComponent(formData.meetingName)}&password=psychologist&redirect=true`;

      setMeetingUrl(simulatedJoinUrl);
      setLoading(false);
    } catch (err) {
      setError(err.message);
      setLoading(false);
    }
  };

  // Присоединение к встрече (открытие в новой вкладке)
  const joinMeeting = () => {
    if (meetingUrl) {
      window.open(meetingUrl, '_blank');
    }
  };

  return (
    <Container maxWidth="lg" sx={{ py: { xs: 2, md: 4 } }}>
      <Typography variant="h5" gutterBottom sx={{ mb: 3, fontWeight: 600, color: 'primary.main' }}>
        Создание видеоконференции
      </Typography>

      {/* Форма создания видеоконференции */}
      <Paper elevation={0} sx={{ p: 3, borderRadius: '8px', mb: 4 }}>
        <Typography variant="h6" sx={{ mb: 2, fontWeight: 600, color: 'primary.main' }}>
          Настройка видеоконференции
        </Typography>
        <form onSubmit={handleSubmit}>
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
            {/* Выбор ребенка */}
            <FormControl fullWidth>
              <InputLabel>Ребенок</InputLabel>
              <Select
                name="childId"
                value={formData.childId}
                onChange={handleChange}
                label="Ребенок"
                aria-label="Выберите ребенка"
              >
                {children.map((child) => (
                  <MenuItem key={child.id} value={child.id}>
                    {child.name} ({child.age} лет)
                  </MenuItem>
                ))}
              </Select>
            </FormControl>

            {/* Название встречи */}
            <TextField
              name="meetingName"
              label="Название встречи"
              value={formData.meetingName}
              onChange={handleChange}
              required
              fullWidth
              aria-label="Введите название видеоконференции"
            />

            {/* Описание встречи */}
            <TextField
              name="meetingDescription"
              label="Описание (тема консультации)"
              value={formData.meetingDescription}
              onChange={handleChange}
              required
              multiline
              rows={3}
              fullWidth
              aria-label="Введите описание видеоконференции"
            />

            {/* Длительность */}
            <TextField
              name="duration"
              label="Длительность (минуты)"
              type="number"
              value={formData.duration}
              onChange={handleChange}
              inputProps={{ min: 15, max: 240 }}
              fullWidth
              aria-label="Укажите длительность видеоконференции"
            />

            <Button type="submit" variant="contained" color="primary" disabled={loading}>
              {loading ? <CircularProgress size={24} /> : 'Создать встречу'}
            </Button>

            {error && (
              <Alert severity="error" onClose={() => setError(null)}>
                {error}
              </Alert>
            )}
          </Box>
        </form>
      </Paper>

      {/* Секция для присоединения к встрече */}
      {meetingUrl && (
        <Paper elevation={0} sx={{ p: 3, borderRadius: '8px' }}>
          <Typography variant="h6" sx={{ mb: 2, fontWeight: 600, color: 'primary.main' }}>
            Присоединиться к встрече
          </Typography>
          <Divider sx={{ mb: 2 }} />
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
            <Typography variant="body1" color="text.secondary">
              URL для присоединения: {meetingUrl}
            </Typography>
            <Button variant="contained" color="info" onClick={joinMeeting}>
              Присоединиться к видеоконференции
            </Button>
          </Box>
        </Paper>
      )}
    </Container>
  );
}