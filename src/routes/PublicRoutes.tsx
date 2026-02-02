import { Outlet } from 'react-router-dom';
import AppLayout from '../components/layout';

const PublicRoutes = () => {
  return (
    <AppLayout>
      <Outlet />
    </AppLayout>
  );
};

export default PublicRoutes;
