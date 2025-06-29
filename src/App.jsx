import React from 'react';
import AppNavBar from './components/AppNavBar';
import MainContent from './components/MainContent';
import Footer from './components/Footer';
import AppTheme from './theme.jsx';
import Box from '@mui/material/Box';

export default function App() {
  return (
    <AppTheme>
      <Box sx={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
        <AppNavBar />
        <Box component="main" sx={{ flexGrow: 1, mt: { xs: 9, md: 11 } }}>
          <MainContent />
        </Box>
        <Footer />
      </Box>
    </AppTheme>
  );
}