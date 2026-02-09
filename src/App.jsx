import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link, Navigate } from 'react-router-dom';
import LoginPage from './pages/LoginPage';
import ProductListPage from './pages/ProductListPage';
import ProtectedRoute from './components/ProtectedRoute';
import { useSelector, useDispatch } from 'react-redux';
import { logout } from './features/auth/authSlice';
import { AppBar, Toolbar, Typography, Button, Container, Box } from '@mui/material';

function App() {
  const { token } = useSelector((state) => state.auth);
  const dispatch = useDispatch();

  const handleLogout = () => {
    dispatch(logout());
  };

  return (
    <Router>
      <AppBar position="static">
        <Toolbar>
          <Typography variant="h6" component="div" sx={{ flexGrow: 1 }}>
            Products
          </Typography>
          {token && (
            <>
              <Button color="inherit" component={Link} to="/products">Products</Button>
              <Button color="inherit" onClick={handleLogout}>Logout</Button>
            </>
          )}
        </Toolbar>
      </AppBar>
      <Box sx={{ width: '100%', flexGrow: 1 }}>
        <Routes>
          <Route path="/login" element={<LoginPage />} />
          <Route element={<ProtectedRoute />}>
            <Route path="/products" element={<ProductListPage />} />
            <Route path="/" element={<Navigate to="/products" replace />} />
          </Route>
        </Routes>
      </Box>
    </Router>
  );
}

export default App;
