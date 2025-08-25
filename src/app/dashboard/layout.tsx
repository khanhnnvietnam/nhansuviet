'use client';

import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { api } from '@/lib/api';
import type { User } from '@/lib/types';
import {
  SidebarProvider,
  Sidebar,
  SidebarHeader,
  SidebarContent,
  SidebarFooter,
  SidebarTrigger,
  SidebarInset,
} from '@/components/ui/sidebar';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { DashboardNav } from '@/components/dashboard-nav';
import { Briefcase, LogOut } from 'lucide-react';
import Link from 'next/link';
import { Skeleton } from '@/components/ui/skeleton';

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const router = useRouter();
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const userId = localStorage.getItem('loggedInUserId');
    if (!userId) {
      router.push('/login');
    } else {
      const currentUser = api.users.getById(userId);
      if (currentUser) {
        setUser(currentUser);
      } else {
        // User ID in storage is invalid
        localStorage.removeItem('loggedInUserId');
        router.push('/login');
      }
      setIsLoading(false);
    }
  }, [router]);

  const handleLogout = () => {
    localStorage.removeItem('loggedInUserId');
    router.push('/');
  };

  if (isLoading) {
    return (
      <div className="flex min-h-screen">
          <div className="hidden md:flex flex-col w-64 border-r p-4 gap-4">
              <Skeleton className="h-10 w-48" />
              <div className="flex flex-col gap-2 mt-4">
                  <Skeleton className="h-8 w-full" />
                  <Skeleton className="h-8 w-full" />
                  <Skeleton className="h-8 w-full" />
                  <Skeleton className="h-8 w-full" />
              </div>
              <div className="mt-auto space-y-2">
                  <Skeleton className="h-10 w-full" />
                   <Skeleton className="h-10 w-full" />
              </div>
          </div>
          <div className="flex-1 p-8">
              <Skeleton className="h-full w-full" />
          </div>
      </div>
    );
  }

  return (
    <SidebarProvider>
      <Sidebar>
        <SidebarHeader className="p-4">
          <div className="flex items-center gap-2">
            <Briefcase className="w-8 h-8 text-primary" />
            <div className="flex flex-col">
              <h2 className="text-lg font-semibold font-headline">Nhân Sự Việt</h2>
              <p className="text-sm text-muted-foreground">Bảng điều khiển</p>
            </div>
          </div>
        </SidebarHeader>
        <SidebarContent className="p-2">
          <DashboardNav />
        </SidebarContent>
        <SidebarFooter className="p-4 flex-col gap-4">
          <div className="flex items-center gap-3">
             <Avatar>
                <AvatarImage src={`https://placehold.co/40x40.png?text=${user?.name.charAt(0)}`} data-ai-hint="person portrait" alt="User avatar" />
                <AvatarFallback>{user?.name.charAt(0) || 'U'}</AvatarFallback>
            </Avatar>
            <div className="flex flex-col">
                <span className="text-sm font-semibold">{user?.name}</span>
                <span className="text-xs text-muted-foreground">{user?.role}</span>
            </div>
          </div>
          <Button variant="outline" className="w-full" onClick={handleLogout}>
              <LogOut className="mr-2 h-4 w-4" /> Đăng xuất
          </Button>
        </SidebarFooter>
      </Sidebar>
      <SidebarInset>
        <header className="flex items-center justify-between p-4 border-b">
            <h1 className="text-2xl font-bold font-headline">Trang quản trị</h1>
            <div className="md:hidden">
                <SidebarTrigger />
            </div>
        </header>
        <main className="p-4 md:p-6 lg:p-8">
            {children}
        </main>
      </SidebarInset>
    </SidebarProvider>
  );
}
