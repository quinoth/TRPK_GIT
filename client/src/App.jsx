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

export default function App() {
  return (
    <AppTheme>
      <Box sx={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
        <AppNavBar />
        <Box component="main" sx={{ flexGrow: 1, mt: { xs: 9, md: 11 } }}>
          <Routes>
            <Route path="/" element={<MainContent />} />
            <Route path="/signup" element={<SignUp />} />
            <Route path="/signin" element={<SignIn />} />
            <Route path="/admin" element={<AdminPage />} />
            <Route path="/file-manager" element={<FileManager />} />
          </Routes>
        </Box>
        <Footer />
      </Box>
    </AppTheme>
  );
}