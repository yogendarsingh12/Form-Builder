import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import AdminDashboard from './pages/AdminDashboard';
import CreateForm from './pages/CreateForm';
import EditForm from './pages/EditForm';
import DataAnalysis from './pages/DataAnalysis';
import PublicForm from './pages/PublicForm';
import AdminLayout from './components/AdminLayout';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Navigate to="/admin" replace />} />
        
        <Route path="/admin" element={<AdminLayout />}>
          <Route index element={<AdminDashboard />} />
          <Route path="create" element={<CreateForm />} />
          <Route path="edit/:id" element={<EditForm />} />
          <Route path=":id" element={<DataAnalysis />} />
        </Route>
        
        <Route path="/form/:id" element={<PublicForm />} />
      </Routes>
    </Router>
  );
}

export default App;
