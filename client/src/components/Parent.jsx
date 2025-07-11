import * as React from 'react';
import { Outlet } from 'react-router-dom';
import { Container, Typography, Box, Paper, Stack, Button } from '@mui/material';
import { alpha } from '@mui/material/styles';
import ChildCareIcon from '@mui/icons-material/ChildCare';
import CalendarMonthIcon from '@mui/icons-material/CalendarMonth';
import ChatIcon from '@mui/icons-material/Chat';

// Данные для карточек "Чем может помочь психолог"
const psychologistCards = [
  {
    image: '/parent_1.png',
    alt: 'Справиться с тревожностью',
    text: 'Справиться с тревожностью. Понять причины беспокойства и обрести гармонию с собой.',
  },
  {
    image: '/parent_2.png',
    alt: 'Осознать планы и цели жизни',
    text: 'Осознать планы и цели жизни. Найти свой карьерный путь и решить, в котором вы будете расти и развиваться.',
  },
  {
    image: '/parent_3.png',
    alt: 'Улучшить отношения с близкими',
    text: 'Улучшить отношения с близкими. Выстроить конструктивный диалог с семьёй, друзьями и партнёром.',
  },
  {
    image: '/parent_4.png',
    alt: 'Научиться выстраивать личные границы',
    text: 'Научиться выстраивать личные границы. Строить комфортную коммуникацию в любых ситуациях и решать личные проблемы. Найти силы для гармоничной жизни.',
  },
];

export default function Parent() {
  // Стиль на кнопок
  const buttonStyles = {
    fontWeight: 500,
    textTransform: 'none',
    borderRadius: '12px',
    color: 'primary.main',
	borderColor: 'primary.main',
    '&:hover': {
      backgroundColor: (theme) => alpha(theme.palette.primary.main, 0.2),
      color: 'primary.light',
      borderColor: 'primary.light',
    },
    px: 2,
    py: 1,
  };

  // Стиль для карточек "Чем может помочь психолог"
  const cardStyles = {
    p: { xs: 2, md: 3 },
    borderRadius: '12px',
    flex: 1,
    textAlign: 'center',
    backgroundColor: '#ffffff',
	boxShadow: (theme) => theme.shadows[4],
	boxSizing: 'border-box',
	minWidth: { xs: 'auto', md: '200px' },
	maxWidth: { xs: '100%', md: 'none' },
  };

  // Заглушка для ссылок
  const handlePlaceholderClick = React.useCallback((section) => {
    alert(`${section} находится в разработке`);
  }, []);

  return (
    <Container maxWidth="lg" sx={{ py: { xs: 4, md: 6 }, mt: { xs: 4, md: 6 } }}>
      <Typography variant="h4" gutterBottom sx={{ mb: 4, fontWeight: 600, color: 'primary.main' }}>
        Личный кабинет родителя
      </Typography>

      {/* Навигационные кнопки (xs-mobile, md-desktop)*/}
      <Stack direction={{ xs: 'column', md: 'row' }} spacing={{ xs: 1, md: 2 }} sx={{ mb: 4 }}>
        <Button
          variant="outlined"
          color="info"
          startIcon={<ChildCareIcon />}
          sx={buttonStyles}
          onClick={() => handlePlaceholderClick('Дети')}
        >
          Дети
        </Button>
        <Button
          variant="outlined"
          color="info"
          startIcon={<CalendarMonthIcon />}
          sx={buttonStyles}
          onClick={() => handlePlaceholderClick('Расписание консультаций')}
        >
          Расписание консультаций
        </Button>
        <Button
          variant="outlined"
          color="info"
          startIcon={<ChatIcon />}
          sx={buttonStyles}
          onClick={() => handlePlaceholderClick('Чат с психологами')}
        >
          Чат с психологами
        </Button>
      </Stack>

      {/* Телефон экстренного обращения */}
      <Paper elevation={0} sx={{ p: 2, mb: 4, borderRadius: '12px'}}>
        <Typography variant="h6" sx={{ fontWeight: 600, color: 'primary.main' }}>
          Телефон экстренного обращения:
        </Typography>
        <Typography variant="body1" sx={{ color: 'text.secondary' }}>
          +7 (800) 000-00-00
        </Typography>
      </Paper>

      {/* Секция "Чем может помочь психолог" */}
      <Typography variant="h5" gutterBottom sx={{ mb: 3, fontWeight: 600, color: 'primary.main' }}>
        Чем может помочь психолог
      </Typography>
      <Stack direction={{ xs: 'column', md: 'row' }} spacing={3} sx={{ mb: 4 }}>
        {psychologistCards.slice(0, 2).map((card, index) => (
          <Paper key={index} elevation={0} sx={cardStyles}>
            <img
              src={card.image}
              alt={card.alt}
              style={{ maxWidth: '200px', maxHeight: '200px', objectFit: 'contain', marginBottom: '16px' }}
            />
            <Typography variant="body1" sx={{ color: 'text.secondary', lineHeight: 1.6 }}>
              {card.text}
            </Typography>
          </Paper>
        ))}
      </Stack>
      <Stack direction={{ xs: 'column', md: 'row' }} spacing={3}>
        {psychologistCards.slice(2).map((card, index) => (
          <Paper key={index} elevation={0} sx={cardStyles}>
            <img
              src={card.image}
              alt={card.alt}
              style={{ maxWidth: '200px', maxHeight: '200px', objectFit: 'contain', marginBottom: '16px' }}
            />
            <Typography variant="body1" sx={{ color: 'text.secondary', lineHeight: 1.6 }}>
              {card.text}
            </Typography>
          </Paper>
        ))}
      </Stack>

      <Box sx={{ mt: 4 }}>
        <Outlet />
      </Box>
    </Container>
  );
}