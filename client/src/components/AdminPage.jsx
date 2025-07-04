import * as React from 'react';
import {
  Container,
  Typography,
  Box,
  TextField,
  List,
  ListItem,
  ListItemText,
  Select,
  MenuItem,
  FormControl,
  InputLabel,
} from '@mui/material';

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
    <Container maxWidth="lg" sx={{ py: { xs: 4, md: 6 } }}>
      <Typography variant="h4" gutterBottom sx={{ mb: 4 }}>
        Панель администратора
      </Typography>

      <Box>
        <Typography variant="h6" gutterBottom>
          Управление пользователями
        </Typography>
        <TextField
          fullWidth
          label="Поиск по имени или email"
          variant="outlined"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          sx={{ mb: 2 }}
        />
        <List>
          {filteredUsers.map((user) => (
            <ListItem
              key={user.id}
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
              <ListItemText primary={user.name} secondary={user.email} />
            </ListItem>
          ))}
        </List>
      </Box>
    </Container>
  );
}