import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';

import Login from './pages/Login';
import Register from './pages/Register';
import ChecklistList from './pages/ChecklistList';
import ChecklistDetail from './pages/ChecklistDetail';


function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Navigate to="/login" />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/checklists" element={<ChecklistList />} />
        <Route path="/checklists/:id" element={<ChecklistDetail />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
