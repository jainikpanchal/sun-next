import { Header } from '../components/Header.jsx';
import { Footer } from '../components/Footer.jsx';

export function AppLayout({ children }) {
  return (
    <div className="app-layout">
      <Header />
      <main id="app" className="site-main">
        {children}
      </main>
      <Footer />
    </div>
  );
}
