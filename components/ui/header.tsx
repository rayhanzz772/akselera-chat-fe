"use client";

import Image from "next/image";
import Link from "next/link";
import { ChevronDown, LogOut, Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { ModeToggle } from "@/components/ui/mode-toggle";
import { initialsFrom } from "@/lib/format/name";

interface HeaderProps {
  userName?: string;
  onLogout?: () => void;
  className?: string;
}

export function Header({ userName, onLogout, className = "" }: HeaderProps) {
  const { resolvedTheme, setTheme } = useTheme();

  return (
    <header className={`mx-auto flex h-14 border-b bg-background/80 backdrop-blur w-full shrink-0 items-center justify-between gap-4 px-4 sm:px-6 ${className}`}>
          <Link href="/" aria-label="Akselera Chat home" className="flex items-center">
            <Image
              src="/assets/logo/new-dark.png"
              alt="Akselera Tech"
              width={240}
              height={90}
              priority
              className="h-6 w-auto object-contain dark:hidden"
            />
            <Image
              src="/assets/logo/new-white.png"
              alt="Akselera Tech"
              width={240}
              height={90}
              priority
              className="hidden h-6 w-auto object-contain dark:block"
            />
          </Link>
      <div className="flex items-center gap-3">
        {userName ? (
          <DropdownMenu>
            <DropdownMenuTrigger
              type="button"
              aria-label={`${userName} menu`}
              className="flex items-center gap-2 rounded-lg py-1 pl-1 pr-2 text-sm font-medium outline-none transition-colors hover:bg-muted focus-visible:ring-2 focus-visible:ring-ring"
            >
              <Avatar>
                <AvatarFallback className="text-xs font-semibold">
                  {initialsFrom(userName)}
                </AvatarFallback>
              </Avatar>
              <span className="hidden max-w-40 truncate sm:inline">{userName}</span>
              <ChevronDown className="size-4 text-muted-foreground" aria-hidden="true" />
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-48">
              <DropdownMenuItem
                onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}
              >
                {resolvedTheme === "dark"
                  ? <Sun className="size-4" aria-hidden="true" />
                  : <Moon className="size-4" aria-hidden="true" />}
                Change theme
              </DropdownMenuItem>
              {onLogout && (
                <>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem variant="destructive" onClick={onLogout}>
                    <LogOut className="size-4" aria-hidden="true" />
                    Logout
                  </DropdownMenuItem>
                </>
              )}
            </DropdownMenuContent>
          </DropdownMenu>
        ) : (
          <ModeToggle />
        )}
      </div>
    </header>
  );
}
