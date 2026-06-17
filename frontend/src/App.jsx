import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './contexts/AuthContext';
import ProtectedRoute from './components/ProtectedRoute';
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import ManageTools from './pages/ManageTools';
import ManageUsers from './pages/ManageUsers';
import AddEditTool from './pages/AddEditTool';
import ViewTools from './pages/ViewTools';
import Welcome from './pages/Welcome';
import NotFound from './pages/NotFound';
import './styles/global.css';

function App() {
  return (
    <AuthProvider>
      <Router future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
        <Routes>
          <Route path="/" element={<Welcome />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />

          <Route path="/dashboard" element={
            <ProtectedRoute><Dashboard /></ProtectedRoute>
          } />
          <Route path="/view-tools" element={
            <ProtectedRoute><ViewTools /></ProtectedRoute>
          } />
          <Route path="/add-tool" element={
            <ProtectedRoute requiredRole="admin"><AddEditTool /></ProtectedRoute>
          } />
          <Route path="/manage-tools" element={
            <ProtectedRoute requiredRole="admin"><ManageTools /></ProtectedRoute>
          } />
          <Route path="/manage-users" element={
            <ProtectedRoute requiredRole="admin"><ManageUsers /></ProtectedRoute>
          } />
          <Route path="/manage-tools/add" element={
            <ProtectedRoute requiredRole="admin"><AddEditTool /></ProtectedRoute>
          } />
          <Route path="/manage-tools/edit/:id" element={
            <ProtectedRoute requiredRole="admin"><AddEditTool /></ProtectedRoute>
          } />

          <Route path="*" element={<NotFound />} />
        </Routes>
      </Router>
    </AuthProvider>
  );
}

export default App;
