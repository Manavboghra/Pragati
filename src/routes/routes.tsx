import { Route, Routes } from 'react-router-dom';
import PublicRoutes from './PublicRoutes';
import Dashboard from '../pages/Dashboard';

const AppRoutes = () => {
  return (
    <Routes>
      <Route element={<PublicRoutes />}>
        <Route path="/" element={<Dashboard />} />
        <Route path="/projects" element={<Dashboard />} />
        <Route path="/team" element={<Dashboard />} />
      </Route>
    </Routes>
  );
};

export default AppRoutes;
