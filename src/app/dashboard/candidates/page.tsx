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
import { useEffect, useState, useMemo } from 'react';
import type { Candidate, Interview } from '@/lib/types';

type CandidateWithInterview = Candidate & {
  interviewResult?: 'Đạt' | 'Không đạt';
};

export default function CandidatesPage() {
  const [candidates, setCandidates] = useState<CandidateWithInterview[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const handleStorageChange = () => {
      setIsLoading(true);
      const allCandidates = api.candidates.getAll();
      const allInterviews = api.interviews.getAll();
      
      const candidatesWithData = allCandidates.map(candidate => {
        const interview = allInterviews.find(i => i.candidateId === candidate.id);
        return {
          ...candidate,
          interviewResult: interview?.feedback?.result,
        };
      }).filter(c => c.status !== 'Đã tuyển dụng'); // Filter out recruited candidates
      setCandidates(candidatesWithData);
      setIsLoading(false);
    };
    window.addEventListener('storage', handleStorageChange);
    handleStorageChange(); // Initial load
    return () => window.removeEventListener('storage', handleStorageChange);
  }, []);


  const getJobTitle = (jobId: string) => {
    return api.jobs.getById(jobId)?.title || 'Không rõ';
  };

  const statusColors: { [key: string]: string } = {
    'Chờ duyệt': 'bg-blue-100 text-blue-800 border-blue-300',
    'Đạt': 'bg-green-100 text-green-800 border-green-300',
    'Đã phỏng vấn': 'bg-purple-100 text-purple-800 border-purple-300',
    'Không đạt': 'bg-red-100 text-red-800 border-red-300',
    'Phỏng vấn: Đạt': 'bg-teal-100 text-teal-800 border-teal-300',
    'Phỏng vấn: Không đạt': 'bg-pink-100 text-pink-800 border-pink-300',
    'Đã tuyển dụng': 'bg-primary text-primary-foreground border-primary/50'
  };

  const getStatusInfo = (candidate: CandidateWithInterview) => {
    if (candidate.interviewResult) {
      const resultText = `Phỏng vấn: ${candidate.interviewResult}`;
      return {
        text: resultText,
        colorClass: statusColors[resultText],
      };
    }
    return {
      text: candidate.status,
      colorClass: statusColors[candidate.status],
    };
  };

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
                <TableHead>Trạng thái / Kết quả PV</TableHead>
                <TableHead className="text-right">Hành động</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {candidates.map((candidate) => {
                const statusInfo = getStatusInfo(candidate);
                return (
                  <TableRow key={candidate.id}>
                    <TableCell className="font-medium">{candidate.name}</TableCell>
                    <TableCell className="hidden md:table-cell text-muted-foreground">{candidate.email}</TableCell>
                    <TableCell className="hidden lg:table-cell text-muted-foreground">{getJobTitle(candidate.jobId)}</TableCell>
                    <TableCell>
                      <Badge className={cn('font-semibold', statusInfo.colorClass)}>
                        {statusInfo.text}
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
                );
              })}
            </TableBody>
          </Table>
        </div>
      </CardContent>
    </Card>
  );
}
