import { Outlet } from 'react-router';
import Footer from '../Components/Footer/Footer';
import Navbar from '../Components/Navbar/Navbar';

const MainLayout = () => {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Navbar stays fixed at the top */}
      <Navbar />

      {/* Main content area with transition support */}
      <main className="grow min-h-screen">
        <Outlet />
      </main>

      {/* Footer at the bottom */}
      <Footer />
    </div>
  );
};

export default MainLayout;
