import { Outlet } from 'react-router-dom';
import { TopNav } from './TopNav';
import { SideNav } from './SideNav';

export function MainLayout() {
  return (
    <div className="min-h-screen w-full">
      <TopNav />
      <div className="flex w-full">
        <SideNav />
        <main className="flex-1 p-6">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
