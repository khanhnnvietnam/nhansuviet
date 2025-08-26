'use client';

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { api } from '@/lib/api';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { MoreHorizontal, UserPlus } from 'lucide-react';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import type { User } from '@/lib/types';

export default function PersonnelPage() {
  const [users, setUsers] = useState<User[]>([]);

  useEffect(() => {
    const handleStorageChange = () => {
      setUsers(api.users.getAll());
    };
    window.addEventListener('storage', handleStorageChange);
    handleStorageChange(); // Initial load
    return () => window.removeEventListener('storage', handleStorageChange);
  }, []);


  const roleColors: { [key: string]: string } = {
    'Admin': 'bg-red-200 text-red-800 border-red-400',
    'Giám đốc': 'bg-red-100 text-red-800 border-red-300',
    'Trưởng phòng': 'bg-purple-100 text-purple-800 border-purple-300',
    'Nhân viên': 'bg-blue-100 text-blue-800 border-blue-300',
    'HR': 'bg-yellow-100 text-yellow-800 border-yellow-300',
    'Interviewer': 'bg-green-100 text-green-800 border-green-300',
  };

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between">
        <div>
            <CardTitle>Quản lý nhân sự</CardTitle>
            <CardDescription>
            Xem và quản lý thông tin nhân sự trong công ty.
            </CardDescription>
        </div>
        <Button>
            <UserPlus className="mr-2 h-4 w-4" /> Thêm nhân sự
        </Button>
      </CardHeader>
      <CardContent>
        <div className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Họ và tên</TableHead>
                <TableHead className="hidden md:table-cell">Email</TableHead>
                <TableHead>Chức danh</TableHead>
                <TableHead className="text-right">Tùy chọn</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {users.map((user) => (
                <TableRow key={user.id}>
                  <TableCell className="font-medium">
                    <div className="flex items-center gap-3">
                      <Avatar>
                        <AvatarImage src={`https://placehold.co/40x40.png?text=${user.name.charAt(0)}`} alt={user.name} />
                        <AvatarFallback>{user.name.charAt(0)}</AvatarFallback>
                      </Avatar>
                      <span>{user.name}</span>
                    </div>
                  </TableCell>
                  <TableCell className="hidden md:table-cell text-muted-foreground">{user.email}</TableCell>
                  <TableCell>
                    <Badge className={roleColors[user.role] || ''}>{user.role}</Badge>
                  </TableCell>
                  <TableCell className="text-right">
                     <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="icon">
                          <MoreHorizontal className="h-4 w-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuItem asChild>
                          <Link href={`/dashboard/personnel/${user.id}`}>Xem chi tiết</Link>
                        </DropdownMenuItem>
                        <DropdownMenuItem>Chỉnh sửa</DropdownMenuItem>
                        <DropdownMenuItem className="text-destructive">
                          Xóa
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </CardContent>
    </Card>
  );
}
