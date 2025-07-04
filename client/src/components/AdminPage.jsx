import * as React from 'react';
import {
  Container,
  Typography,
  Box,
  TextField,
  List,
  ListItem,
  ListItemText,
  ListItemIcon,
  Select,
  MenuItem,
  FormControl,
  InputLabel,
  Paper,
  Divider,
} from '@mui/material';
import PersonIcon from '@mui/icons-material/Person';

export default function AdminPage() {
  const [users, setUsers] = React.useState([
    { id: 1, name: 'Иванов Иван', email: 'ivanov@example.com', role: 'Обучающийся' },
    { id: 2, name: 'Петров Петр', email: 'petrov@example.com', role: 'Родитель' },
    { id: 3, name: 'Сидорова Анна', email: 'sidorova@example.com', role: 'Психолог' },
  ]);
  const [searchQuery, setSearchQuery] = React.useState('');

  const filteredUsers = users.filter(
    (user) =>
      user.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      user.email.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleRoleChange = (userId, newRole) => {
    setUsers(
      users.map((user) =>
        user.id === userId ? { ...user, role: newRole } : user
      )
    );
  };

  return (
    <Container maxWidth="lg" sx={{ py: { xs: 4, md: 6 }, mt: { xs: 4, md: 6 } }}>
      <Typography variant="h4" gutterBottom sx={{ mb: 4, fontWeight: 600, color: 'primary.main' }}>
        Панель администратора
      </Typography>
      <Box className="card">
        <Typography variant="h6" gutterBottom sx={{ fontWeight: 600, color: 'text.primary', mb: 2 }}>
          Управление пользователями
        </Typography>
        <TextField
          fullWidth
          label="Поиск по имени или email"
          variant="outlined"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          sx={{ mb: 3 }}
        />
        <Paper elevation={0} sx={{ borderRadius: '8px', overflow: 'hidden' }} className="card">
          <List>
            {filteredUsers.map((user, index) => (
              <React.Fragment key={user.id}>
                <ListItem
                  sx={{
                    '&:hover': {
                      backgroundColor: (theme) => theme.palette.primary.main + '10',
                    },
                  }}
                  secondaryAction={
                    <FormControl sx={{ minWidth: 150 }}>
                      <InputLabel>Роль</InputLabel>
                      <Select
                        value={user.role}
                        onChange={(e) => handleRoleChange(user.id, e.target.value)}
                        label="Роль"
                      >
                        <MenuItem value="Психолог">Психолог</MenuItem>
                        <MenuItem value="Родитель">Родитель</MenuItem>
                        <MenuItem value="Обучающийся">Обучающийся</MenuItem>
                      </Select>
                    </FormControl>
                  }
                >
                  <ListItemIcon>
                    <PersonIcon sx={{ color: 'primary.main' }} />
                  </ListItemIcon>
                  <ListItemText
                    primary={user.name}
                    secondary={user.email}
                    primaryTypographyProps={{ fontWeight: 500 }}
                    secondaryTypographyProps={{ color: 'text.secondary' }}
                  />
                </ListItem>
                {index < filteredUsers.length - 1 && <Divider />}
              </React.Fragment>
            ))}
          </List>
        </Paper>
      </Box>
    </Container>
  );
}