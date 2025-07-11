import React from 'react';
import { Routes, Route } from 'react-router-dom';
import AppNavBar from './components/AppNavBar';
import MainContent from './components/MainContent';
import Footer from './components/Footer';
import SignUp from './components/SignUp.jsx';
import SignIn from './components/SignIn.jsx';
import AdminPage from './components/AdminPage.jsx';
import FileManager from './components/FileManager.jsx';
import AppTheme from './theme.jsx';
import Box from '@mui/material/Box';
import Parent from './components/Parent.jsx';
import Typography from '@mui/material/Typography';

export default function App() {
  return (
    <AppTheme>
      <Box sx={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
        <AppNavBar />
        <Box component="main" sx={{ flexGrow: 1, mt: { xs: 9, md: 11 } }}>
          {/* Определение маршрутов приложения с помощью react-router-dom */}
          <Routes>
            {/* Главная страница */}
            <Route path="/" element={<MainContent />} />
            {/* Страница регистрации */}
            <Route path="/signup" element={<SignUp />} />
            {/* Страница авторизации */}
            <Route path="/signin" element={<SignIn />} />
            {/* Панель администратора */}
            <Route path="/admin" element={<AdminPage />} />
            {/* Файловый менеджер */}
            <Route path="/file-manager" element={<FileManager />} />
            {/* Личный кабинет родителя */}
            <Route path="/parent" element={<Parent />}>
            </Route>
            {/* Обработка неизвестных маршрутов (404) */}
            <Route path="*" element={<Typography>404 - Страница не найдена</Typography>} />
          </Routes>
        </Box>
        <Footer />
      </Box>
    </AppTheme>
  );
}