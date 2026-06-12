import { ReactNode } from 'react';
import Navbar from './Navbar';

interface LayoutProps {
  children: ReactNode;
}

const Layout = ({ children }: LayoutProps) => {
  return (
    <div className="app-layout">
      <Navbar />
      <main className="main-content" id="main-content">
        {children}
      </main>
      <footer className="footer">
        <div className="footer-inner">
          <p>© 2025 La Mesa — Restaurante. Todos los derechos reservados.</p>
        </div>
      </footer>
    </div>
  );
};

export default Layout;
