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
import Link from 'next/link';
import { Eye, ChevronRight } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useEffect, useState } from 'react';

export default function CandidatesPage() {
  // We need to use a state to re-render the component when data changes in localStorage
  const [candidates, setCandidates] = useState(api.candidates.getAll());

  useEffect(() => {
    const handleStorageChange = () => {
      setCandidates(api.candidates.getAll());
    };
    window.addEventListener('storage', handleStorageChange);
    return () => window.removeEventListener('storage', handleStorageChange);
  }, []);


  const getJobTitle = (jobId: string) => {
    return api.jobs.getById(jobId)?.title || 'Không rõ';
  };

  const statusVariant: { [key: string]: 'default' | 'secondary' | 'destructive' | 'outline' } = {
    'Chờ duyệt': 'default',
    'Đạt': 'outline',
    'Đã phỏng vấn': 'secondary',
    'Không đạt': 'destructive',
  }

  const statusColors = {
    'Chờ duyệt': 'bg-blue-100 text-blue-800 border-blue-300',
    'Đạt': 'bg-green-100 text-green-800 border-green-300',
    'Đã phỏng vấn': 'bg-purple-100 text-purple-800 border-purple-300',
    'Không đạt': 'bg-red-100 text-red-800 border-red-300',
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Quản lý ứng viên</CardTitle>
        <CardDescription>
          Xem, duyệt và quản lý hồ sơ của các ứng viên đã nộp.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Họ và tên</TableHead>
                <TableHead className="hidden md:table-cell">Email</TableHead>
                <TableHead className="hidden lg:table-cell">Vị trí ứng tuyển</TableHead>
                <TableHead>Trạng thái</TableHead>
                <TableHead className="text-right">Hành động</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {candidates.map((candidate) => (
                <TableRow key={candidate.id}>
                  <TableCell className="font-medium">{candidate.name}</TableCell>
                  <TableCell className="hidden md:table-cell text-muted-foreground">{candidate.email}</TableCell>
                  <TableCell className="hidden lg:table-cell text-muted-foreground">{getJobTitle(candidate.jobId)}</TableCell>
                  <TableCell>
                    <Badge variant={statusVariant[candidate.status]} className={cn('font-semibold', statusColors[candidate.status])}>
                      {candidate.status}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-right">
                    <Button variant="ghost" size="sm" asChild>
                      <Link href={`/dashboard/candidates/${candidate.id}`}>
                        <span className="hidden sm:inline">Xem chi tiết</span>
                        <Eye className="h-4 w-4 sm:hidden" />
                        <ChevronRight className="h-4 w-4 ml-2 hidden sm:inline"/>
                      </Link>
                    </Button>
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
