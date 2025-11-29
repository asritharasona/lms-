import { BookOpen, Calendar, FileText, Home, Library, User, Bell, Users, Settings, BarChart3 } from "lucide-react";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";

interface LMSNavigationProps {
  currentView: string;
  setCurrentView: (view: string) => void;
  deadlineCount: number;
  userRole?: 'student' | 'faculty' | 'admin';
}

export default function LMSNavigation({ currentView, setCurrentView, deadlineCount, userRole = 'student' }: LMSNavigationProps) {
  const getNavItems = () => {
    const baseItems = [
      { id: 'dashboard', label: 'Dashboard', icon: Home },
      { id: 'profile', label: 'Profile', icon: User },
    ];

    if (userRole === 'student') {
      return [
        ...baseItems.slice(0, 1), // Dashboard
        { id: 'courses', label: 'My Courses', icon: BookOpen },
        { id: 'assignments', label: 'Assignments', icon: FileText, badge: deadlineCount > 0 ? deadlineCount : null },
        { id: 'workbooks', label: 'Workbooks', icon: Calendar },
        { id: 'library', label: 'Reference Library', icon: Library },
        ...baseItems.slice(1), // Profile
      ];
    } else if (userRole === 'faculty') {
      return [
        ...baseItems.slice(0, 1), // Dashboard
        { id: 'add-course', label: 'Course Management', icon: BookOpen },
        { id: 'add-assignment', label: 'Assignment Management', icon: FileText },
        { id: 'manage-resources', label: 'Resource Library', icon: Library },
        ...baseItems.slice(1), // Profile
      ];
    } else { // admin
      return [
        ...baseItems.slice(0, 1), // Dashboard
        { id: 'courses', label: 'Course Management', icon: BookOpen },
        { id: 'users', label: 'User Management', icon: Users },
        { id: 'analytics', label: 'Analytics', icon: BarChart3 },
        { id: 'settings', label: 'System Settings', icon: Settings },
        { id: 'library', label: 'Content Library', icon: Library },
        ...baseItems.slice(1), // Profile
      ];
    }
  };

  const navItems = getNavItems();

  return (
    <nav className="w-64 bg-card border-r border-border p-4">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-primary">EduPortal</h1>
        <p className="text-sm text-muted-foreground">Learning Management System</p>
      </div>
      
      <div className="space-y-2">
        {navItems.map((item) => {
          const Icon = item.icon;
          return (
            <Button
              key={item.id}
              variant={currentView === item.id ? "default" : "ghost"}
              className="w-full justify-start gap-3"
              onClick={() => setCurrentView(item.id)}
            >
              <Icon className="h-4 w-4" />
              <span className="flex-1 text-left">{item.label}</span>
              {item.badge && (
                <Badge variant="destructive" className="ml-auto">
                  {item.badge}
                </Badge>
              )}
            </Button>
          );
        })}
      </div>

      {deadlineCount > 0 && (
        <div className="mt-8 p-3 bg-destructive/10 border border-destructive/20 rounded-lg">
          <div className="flex items-center gap-2 mb-2">
            <Bell className="h-4 w-4 text-destructive" />
            <span className="text-sm font-medium text-destructive">Upcoming Deadlines</span>
          </div>
          <p className="text-xs text-muted-foreground">
            You have {deadlineCount} assignment{deadlineCount > 1 ? 's' : ''} due soon
          </p>
        </div>
      )}
    </nav>
  );
}