import { Suspense } from 'react';

import AppRoutes from './routes/routes';

const App = () => {
  return (
    <Suspense>
      <AppRoutes />
    </Suspense>
  );
};

export default App;
