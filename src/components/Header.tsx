import * as DropdownMenu from "@radix-ui/react-dropdown-menu";
import { User, LogOut, Settings } from "lucide-react";

export default function Header() {
  return (
    <header className="w-full h-14 bg-white border-b flex items-center justify-between px-6">
      <h1 className="text-lg font-semibold">Workflow UI</h1>

      {/* User Dropdown */}
      <DropdownMenu.Root>
        <DropdownMenu.Trigger className="flex items-center gap-2 cursor-pointer">
          <User className="w-5 h-5 text-gray-600" />
          <span className="text-sm font-medium">Hema</span>
        </DropdownMenu.Trigger>

        <DropdownMenu.Content
          className="min-w-[150px] bg-white shadow-md rounded-md border p-2"
          sideOffset={5}
        >
          <DropdownMenu.Item className="flex items-center gap-2 px-2 py-1 cursor-pointer rounded hover:bg-gray-100">
            <Settings className="w-4 h-4 text-gray-600" /> Settings
          </DropdownMenu.Item>
          <DropdownMenu.Item className="flex items-center gap-2 px-2 py-1 cursor-pointer rounded hover:bg-gray-100">
            <LogOut className="w-4 h-4 text-gray-600" /> Logout
          </DropdownMenu.Item>
        </DropdownMenu.Content>
      </DropdownMenu.Root>
    </header>
  );
}
