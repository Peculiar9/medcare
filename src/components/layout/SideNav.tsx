import { NavLink } from '@/components/NavLink';
import { cn } from '@/lib/utils';
import { useUIStore } from '@/store/ui-store';
import {
  LayoutDashboard,
  Users,
  FileText,
  Pill,
  TestTube,
  Calendar,
  ArrowRightLeft,
  BarChart3,
  Settings,
  ChevronLeft,
} from 'lucide-react';
import { Button } from '@/components/ui/button';

const navItems = [
  { icon: LayoutDashboard, label: 'Dashboard', path: '/dashboard' },
  { icon: Users, label: 'Patients', path: '/patients' },
  { icon: FileText, label: 'Consultations', path: '/consultations' },
  { icon: Pill, label: 'Prescriptions', path: '/prescriptions' },
  { icon: TestTube, label: 'Lab Tests', path: '/lab' },
  { icon: Calendar, label: 'Appointments', path: '/appointments' },
  { icon: ArrowRightLeft, label: 'Referrals', path: '/referrals' },
  { icon: BarChart3, label: 'Analytics', path: '/analytics' },
  { icon: Settings, label: 'Admin', path: '/admin' },
]

// Add to dev menu in development
if (import.meta.env.DEV) {
  navItems.push({
    icon: Settings,
    label: 'Components',
    path: '/showcase',
  });
}

export function SideNav() {
  const { sidebarCollapsed, toggleSidebar } = useUIStore();

  return (
    <>
      {/* Mobile overlay */}
      {!sidebarCollapsed && (
        <div
          className="fixed inset-0 z-40 bg-background/80 backdrop-blur-sm lg:hidden"
          onClick={toggleSidebar}
        />
      )}

      {/* Sidebar */}
      <aside
        className={cn(
          'fixed left-0 top-16 z-40 h-[calc(100vh-4rem)] border-r bg-card transition-all duration-300 lg:sticky lg:block',
          sidebarCollapsed ? '-translate-x-full lg:w-16 lg:translate-x-0' : 'w-64'
        )}
      >
        <div className="flex h-full flex-col">
          <div className="flex-1 space-y-1 p-3">
            {navItems.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                className={cn(
                  'flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors hover:bg-accent hover:text-accent-foreground',
                  sidebarCollapsed && 'justify-center'
                )}
                activeClassName="bg-primary text-primary-foreground hover:bg-primary hover:text-primary-foreground"
              >
                <item.icon className="h-5 w-5 flex-shrink-0" />
                {!sidebarCollapsed && <span>{item.label}</span>}
              </NavLink>
            ))}
          </div>

          <div className="border-t p-3">
            <Button
              variant="ghost"
              size="sm"
              onClick={toggleSidebar}
              className={cn(
                'hidden w-full lg:flex',
                sidebarCollapsed ? 'justify-center' : 'justify-between'
              )}
            >
              {!sidebarCollapsed && <span className="text-sm">Collapse</span>}
              <ChevronLeft
                className={cn(
                  'h-4 w-4 transition-transform',
                  sidebarCollapsed && 'rotate-180'
                )}
              />
            </Button>
          </div>
        </div>
      </aside>
    </>
  );
}
