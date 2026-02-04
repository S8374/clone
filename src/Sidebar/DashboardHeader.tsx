"use client";

import {
  BoltIcon,
  ChevronDownIcon,
  LogOutIcon,
  UserPenIcon,
  BellIcon,
  SearchIcon,
} from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { useState } from "react";

interface DashboardHeaderProps {
  userData: { email: string; role: string };
}

const initialNotifications = [
  { id: 1, user: "Chris Tompson", action: "requested review on", target: "PR #42", timestamp: "15 minutes ago", unread: true, image: "/origin/avatar-80-01.jpg" },
];

function Dot({ className }: { className?: string }) {
  return (
    <svg aria-hidden="true" className={className} fill="currentColor" height="6" width="6" viewBox="0 0 6 6" xmlns="http://www.w3.org/2000/svg">
      <circle cx="3" cy="3" r="3" />
    </svg>
  );
}

export default function DashboardHeader({ userData }: DashboardHeaderProps) {
  const [notifications, setNotifications] = useState(initialNotifications);
  const [searchOpen, setSearchOpen] = useState(false);
  const unreadCount = notifications.filter((n) => n.unread).length;

  const handleMarkAllAsRead = () => setNotifications(notifications.map((n) => ({ ...n, unread: false })));
  const handleNotificationClick = (id: number) => setNotifications(notifications.map((n) => (n.id === id ? { ...n, unread: false } : n)));

  return (
    <header className="h-16 border-b bg-background flex items-center justify-between lg:justify-end px-4 lg:px-6 gap-4">
      {/* Mobile Search */}
      <div className="lg:hidden flex-1 max-w-xs">
        {searchOpen ? (
          <div className="flex items-center gap-2">
            <Input
              placeholder="Search..."
              className="h-9"
              autoFocus
              onBlur={() => setSearchOpen(false)}
            />
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setSearchOpen(false)}
            >
              <XIcon className="h-4 w-4" />
            </Button>
          </div>
        ) : (
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setSearchOpen(true)}
            className="md:hidden"
          >
            <SearchIcon size={16} />
          </Button>
        )}
      </div>

      {/* Desktop Search */}
      <div className="hidden md:flex lg:hidden flex-1 max-w-sm">
        <div className="relative w-full">
          <SearchIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search..."
            className="pl-9 h-9"
          />
        </div>
      </div>

      {/* Right side buttons */}
      <div className="flex items-center gap-2 lg:gap-4">
        {/* Notifications */}
        <Popover>
          <PopoverTrigger asChild>
            <Button variant="outline" size="icon" className="relative">
              <BellIcon size={16} />
              {unreadCount > 0 && (
                <Badge className="-top-2 -translate-x-1/2 absolute left-full min-w-5 px-1 text-xs">
                  {unreadCount > 99 ? "99+" : unreadCount}
                </Badge>
              )}
            </Button>
          </PopoverTrigger>
          <PopoverContent className="w-80 p-1" align="end">
            <div className="flex items-baseline justify-between gap-4 px-3 py-2">
              <div className="font-semibold text-sm">Notifications</div>
              {unreadCount > 0 && (
                <button 
                  className="font-medium text-xs hover:underline" 
                  onClick={handleMarkAllAsRead}
                >
                  Mark all as read
                </button>
              )}
            </div>
            <div className="h-px bg-border my-1" />
            <div className="max-h-[300px] overflow-y-auto">
              {notifications.map((n) => (
                <div 
                  key={n.id} 
                  className="relative rounded-md px-3 py-2 text-sm transition-colors hover:bg-accent"
                >
                  <div className="flex items-start gap-3">
                    <img 
                      src={n.image} 
                      alt={n.user} 
                      className="h-8 w-8 rounded-md flex-shrink-0" 
                    />
                    <div className="flex-1 space-y-1 min-w-0">
                      <button 
                        onClick={() => handleNotificationClick(n.id)} 
                        className="text-left text-foreground/80 after:absolute after:inset-0 w-full truncate"
                      >
                        <span className="font-medium text-foreground hover:underline">{n.user}</span> {n.action}{" "}
                        <span className="font-medium text-foreground hover:underline">{n.target}</span>.
                      </button>
                      <div className="text-muted-foreground text-xs">{n.timestamp}</div>
                    </div>
                  </div>
                  {n.unread && <div className="absolute end-0 top-1/2 -translate-y-1/2"><Dot /></div>}
                </div>
              ))}
            </div>
          </PopoverContent>
        </Popover>

        {/* Avatar Dropdown */}
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" className="flex items-center gap-2 p-0">
              <Avatar className="h-8 w-8">
                <AvatarImage src="/origin/avatar.jpg" alt="Profile image" />
                <AvatarFallback>KK</AvatarFallback>
              </Avatar>
              <ChevronDownIcon size={16} className="opacity-60 hidden lg:block" />
            </Button>
          </DropdownMenuTrigger>

          <DropdownMenuContent className="w-64" align="end">
            <DropdownMenuLabel className="flex flex-col p-4">
              <span className="font-medium text-sm truncate">Keith Kennedy</span>
              <span className="text-xs text-muted-foreground truncate">{userData.email}</span>
            </DropdownMenuLabel>

            <DropdownMenuSeparator />
            <DropdownMenuGroup>
              <DropdownMenuItem className="cursor-pointer">
                <BoltIcon size={16} className="opacity-60 mr-2" />
                <span>Option 1</span>
              </DropdownMenuItem>
            </DropdownMenuGroup>

            <DropdownMenuSeparator />
            <DropdownMenuGroup>
              <DropdownMenuItem className="cursor-pointer">
                <UserPenIcon size={16} className="opacity-60 mr-2" />
                <span>Profile</span>
              </DropdownMenuItem>
            </DropdownMenuGroup>

            <DropdownMenuSeparator />
            <DropdownMenuItem className="cursor-pointer text-destructive">
              <LogOutIcon size={16} className="opacity-60 mr-2" />
              <span>Logout</span>
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </header>
  );
}

// Add missing XIcon component
function XIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M18 6 6 18" />
      <path d="m6 6 12 12" />
    </svg>
  );
}