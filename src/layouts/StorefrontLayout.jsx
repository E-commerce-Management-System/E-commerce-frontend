import { Outlet } from 'react-router-dom';
import StorefrontNavbar from '../components/common/StorefrontNavbar';
import StorefrontFooter from '../components/common/StorefrontFooter';

export default function StorefrontLayout() {
  return (
    <div className="min-h-screen flex flex-col bg-surface font-sans">
      <StorefrontNavbar />
      <main className="flex-1">
        <Outlet />
      </main>
      <StorefrontFooter />
    </div>
  );
}