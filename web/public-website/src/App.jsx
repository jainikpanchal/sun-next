import { BrowserRouter } from 'react-router-dom';
import { AuthProvider } from '../../shared-ui/context/AuthContext.jsx';
import { AppLayout } from '../../shared-ui/layouts/AppLayout.jsx';
import { AppRoutes } from './routes/AppRoutes.jsx';

export function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <AppLayout>
          <AppRoutes />
        </AppLayout>
      </AuthProvider>
    </BrowserRouter>
  );
}

export default App;
