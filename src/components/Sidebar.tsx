// src/components/Sidebar.tsx
import { Home, Settings, User } from "lucide-react";

export default function Sidebar() {
  return (
    <div className="w-64 h-screen bg-gray-50 border-r p-4 flex flex-col">
      <div className="flex items-center gap-2 mb-6">
        <Home className="w-5 h-5 text-gray-600" />
        <span className="text-sm font-medium">Dashboard</span>
      </div>

      <div className="flex items-center gap-2 mb-6">
        <User className="w-5 h-5 text-gray-600" />
        <span className="text-sm font-medium">Profile</span>
      </div>

      <div className="flex items-center gap-2">
        <Settings className="w-5 h-5 text-gray-600" />
        <span className="text-sm font-medium">Settings</span>
      </div>
    </div>
  );
}
