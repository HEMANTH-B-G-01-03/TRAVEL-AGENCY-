import { useState } from 'react';
import { Outlet } from 'react-router-dom';
import Footer from './Footer';
import Navbar from './Navbar';
import Sidebar from './Sidebar';

export default function Layout() {
  const [open, setOpen] = useState(false);

  return (
    <div className="shell">
      <Navbar onMenu={() => setOpen((v) => !v)} />
      <div className="shell-body">
        <Sidebar open={open} onNavigate={() => setOpen(false)} />
        <main className="content">
          <Outlet />
        </main>
      </div>
      <Footer />
    </div>
  );
}
