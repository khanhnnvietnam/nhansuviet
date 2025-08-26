
'use client';

import { notFound, useParams } from 'next/navigation';
import Link from 'next/link';
import { api } from '@/lib/api';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ArrowLeft, Mail, Phone, Calendar, User, KeyRound } from 'lucide-react';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { format } from 'date-fns';
import { vi } from 'date-fns/locale';
import React, { useEffect, useState } from 'react';
import type { User as UserType } from '@/lib/types';
import { Skeleton } from '@/components/ui/skeleton';

export default function PersonnelDetailPage() {
  const params = useParams();
  const id = params.id as string;
  const [user, setUser] = useState<UserType | null | undefined>(undefined);
  const [currentUser, setCurrentUser] = useState<UserType | null>(null);

  useEffect(() => {
    if (id) {
      setUser(api.users.getById(id) || null);
    }
    const loggedInUserId = localStorage.getItem('loggedInUserId');
    if (loggedInUserId) {
        setCurrentUser(api.users.getById(loggedInUserId));
    }
  }, [id]);

  if (user === undefined) {
    return (
      <div className="space-y-6 max-w-4xl mx-auto">
        <div className="flex items-center gap-4">
          <Skeleton className="h-10 w-10" />
          <Skeleton className="h-8 w-64" />
        </div>
        <Card>
          <CardHeader className="border-b">
            <div className="flex items-center gap-4">
              <Skeleton className="h-20 w-20 rounded-full" />
              <div className="space-y-2">
                <Skeleton className="h-8 w-48" />
                <Skeleton className="h-6 w-24" />
              </div>
            </div>
          </CardHeader>
          <CardContent className="pt-6 grid md:grid-cols-2 gap-x-8 gap-y-4">
            <Skeleton className="h-12 w-full" />
            <Skeleton className="h-12 w-full" />
            <Skeleton className="h-12 w-full" />
            <Skeleton className="h-12 w-full" />
            <Skeleton className="h-12 w-full" />
          </CardContent>
        </Card>
      </div>
    )
  }
  
  if (!user) {
    notFound();
  }
  
  const roleColors: { [key: string]: string } = {
    'Admin': 'bg-red-200 text-red-800 border-red-400',
    'Giám đốc': 'bg-red-100 text-red-800 border-red-300',
    'Trưởng phòng': 'bg-purple-100 text-purple-800 border-purple-300',
    'Nhân viên': 'bg-blue-100 text-blue-800 border-blue-300',
    'HR': 'bg-yellow-100 text-yellow-800 border-yellow-300',
    'Interviewer': 'bg-green-100 text-green-800 border-green-300',
  };

  const canViewCredentials = currentUser?.role === 'Admin' || currentUser?.role === 'HR';


  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      <div className="flex items-center gap-4">
        <Button variant="outline" size="icon" asChild>
          <Link href="/dashboard/personnel">
            <ArrowLeft className="h-4 w-4" />
          </Link>
        </Button>
        <h1 className="text-3xl font-bold font-headline">Thông tin nhân sự</h1>
      </div>
      
      <Card>
        <CardHeader className="border-b">
            <div className="flex items-center gap-4">
                <Avatar className="h-20 w-20 border-2 border-primary">
                    <AvatarImage src={`https://placehold.co/80x80.png?text=${user.name.charAt(0)}`} alt={user.name} />
                    <AvatarFallback>{user.name.charAt(0)}</AvatarFallback>
                </Avatar>
                <div>
                    <CardTitle className="text-2xl">{user.name}</CardTitle>
                    <CardDescription className="mt-1">
                        <Badge className={roleColors[user.role] || ''}>{user.role}</Badge>
                    </CardDescription>
                </div>
            </div>
        </CardHeader>
        <CardContent className="pt-6 grid md:grid-cols-2 gap-x-8 gap-y-4">
            <div className="flex items-center">
              <Mail className="h-5 w-5 mr-3 text-muted-foreground" />
              <div>
                  <p className="text-sm text-muted-foreground">Email</p>
                  <p className="font-medium">{user.email}</p>
              </div>
            </div>
            <div className="flex items-center">
              <Phone className="h-5 w-5 mr-3 text-muted-foreground" />
              <div>
                  <p className="text-sm text-muted-foreground">Số điện thoại</p>
                  <p className="font-medium">{user.phone}</p>
              </div>
            </div>
            <div className="flex items-center">
              <Calendar className="h-5 w-5 mr-3 text-muted-foreground" />
              <div>
                  <p className="text-sm text-muted-foreground">Ngày sinh</p>
                  <p className="font-medium">
                    {user.birthDate ? format(new Date(user.birthDate), "dd/MM/yyyy", { locale: vi }) : 'N/A'}
                  </p>
              </div>
            </div>
             <div className="flex items-center">
              <User className="h-5 w-5 mr-3 text-muted-foreground" />
              <div>
                  <p className="text-sm text-muted-foreground">Tài khoản đăng nhập</p>
                  {canViewCredentials ? (
                     <p className="font-medium">{user.username}</p>
                  ) : (
                     <p className="font-medium italic text-muted-foreground">(Không có quyền xem)</p>
                  )}
              </div>
            </div>
             <div className="flex items-center">
              <KeyRound className="h-5 w-5 mr-3 text-muted-foreground" />
              <div>
                  <p className="text-sm text-muted-foreground">Mật khẩu</p>
                  {canViewCredentials ? (
                     <p className="font-medium">{user.password}</p>
                  ) : (
                     <p className="font-medium italic text-muted-foreground">(Không có quyền xem)</p>
                  )}
              </div>
            </div>
        </CardContent>
      </Card>
    </div>
  );
}
