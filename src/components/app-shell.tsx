'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  BookOpen,
  Building2,
  Contact,
  CookingPot,
  Home,
  LayoutGrid,
  Map,
  Sparkles,
  Train,
} from 'lucide-react';

import type { NavItem } from '@/lib/types';
import { cn } from '@/lib/utils';
import {
  Sidebar,
  SidebarContent,
  SidebarHeader,
  SidebarInset,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarProvider,
  SidebarTrigger,
  SidebarFooter,
} from '@/components/ui/sidebar';
import { Button } from './ui/button';
import { Logo } from './icons';
import { ThemeToggle } from './theme-toggle';

const navItems: NavItem[] = [
  { title: 'Home', href: '/', icon: <Home /> },
  {
    title: 'Plan Your Trip',
    href: '/plan-trip',
    icon: <Sparkles />,
  },
  { title: 'Stadiums', href: '/stadiums', icon: <Building2 /> },
  { title: 'Cities', href: '/cities', icon: <Map /> },
  { title: 'Hotels', href: '/hotels', icon: <Building2 /> },
  { title: 'Transport', href: '/transport', icon: <Train /> },
  { title: 'Food', href: '/food', icon: <CookingPot /> },
  {
    title: 'Things To Do',
    href: '/things-to-do',
    icon: <LayoutGrid />,
  },
  { title: 'Blog', href: '/blog', icon: <BookOpen /> },
  { title: 'Contact', href: '/contact', icon: <Contact /> },
];

export function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  return (
    <SidebarProvider>
      <Sidebar>
        <SidebarHeader>
          <div className="flex items-center gap-2 p-2">
            <Button
              asChild
              variant="ghost"
              className="h-auto p-0 text-sidebar-foreground hover:bg-transparent"
            >
              <Link href="/">
                <Logo className="h-8 w-8 text-primary" />
                <span className="text-lg font-headline font-semibold group-data-[collapsible=icon]:hidden">
                  AFCON Guide
                </span>
              </Link>
            </Button>
          </div>
        </SidebarHeader>
        <SidebarContent>
          <SidebarMenu>
            {navItems.map((item) => (
              <SidebarMenuItem key={item.title}>
                <Button
                  asChild
                  variant="ghost"
                  className={cn(
                    'w-full justify-start text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground',
                    'group-data-[collapsible=icon]:h-10 group-data-[collapsible=icon]:w-10 group-data-[collapsible=icon]:justify-center',
                    pathname === item.href &&
                      'bg-sidebar-accent text-sidebar-accent-foreground'
                  )}
                >
                  <Link href={item.href}>
                    {item.icon}
                    <span className="group-data-[collapsible=icon]:hidden">
                      {item.title}
                    </span>
                  </Link>
                </Button>
              </SidebarMenuItem>
            ))}
          </SidebarMenu>
        </SidebarContent>
        <SidebarFooter>
          <div className="flex items-center gap-2 p-2 group-data-[collapsible=icon]:justify-center">
             <ThemeToggle />
          </div>
        </SidebarFooter>
      </Sidebar>
      <SidebarInset>
        <header className="sticky top-0 z-10 flex h-14 items-center gap-4 border-b bg-background/80 px-4 backdrop-blur-sm md:px-6">
          <SidebarTrigger className="md:hidden" />
          <div className="flex-1">
            <h1 className="text-xl font-semibold font-headline">
              {navItems.find((item) => item.href === pathname)?.title ||
                'AFCON Morocco Guide'}
            </h1>
          </div>
        </header>
        <main className="flex-1 p-4 md:p-6">{children}</main>
      </SidebarInset>
    </SidebarProvider>
  );
}
