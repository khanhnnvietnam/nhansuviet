'use client';

import { notFound, useRouter, useParams } from 'next/navigation';
import Link from 'next/link';
import { api } from '@/lib/api';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ArrowLeft, Check, X, Mail, Phone, Briefcase, FileText, Calendar } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';
import { useToast } from '@/hooks/use-toast';
import React, { useEffect, useState, useCallback } from 'react';
import type { Candidate, Job } from '@/lib/types';
import { Skeleton } from '@/components/ui/skeleton';

export default function CandidateDetailPage() {
  const router = useRouter();
  const params = useParams();
  const id = params.id as string;
  
  const { toast } = useToast();
  
  const [candidate, setCandidate] = useState<Candidate | null | undefined>(undefined);
  const [job, setJob] = useState<Job | null | undefined>(undefined);

  const fetchCandidateData = useCallback(() => {
    if (id) {
        const foundCandidate = api.candidates.getById(id);
        if (foundCandidate) {
            setCandidate(foundCandidate);
            setJob(api.jobs.getById(foundCandidate.jobId));
        } else {
            setCandidate(null);
        }
    }
  }, [id]);

  useEffect(() => {
    fetchCandidateData();
    window.addEventListener('storage', fetchCandidateData);
    return () => {
        window.removeEventListener('storage', fetchCandidateData);
    }
  }, [id, fetchCandidateData]);

  const handleUpdateStatus = (status: 'Đạt' | 'Không đạt') => {
    if (!candidate) return;
    const updatedCandidate = api.candidates.update(candidate.id, { status });
    if (updatedCandidate) {
        setCandidate(updatedCandidate); // Optimistic update
    }
    toast({
      title: 'Cập nhật thành công',
      description: `Hồ sơ của ${candidate.name} đã được chuyển sang trạng thái "${status}".`
    });
  };

  const handleScheduleInterview = () => {
    if (!candidate) return;
    api.interviews.create({
      candidateId: candidate.id,
      interviewerIds: ['2', '3'], // Mock data, you can create a modal to select interviewers
      scheduledAt: new Date(new Date().setDate(new Date().getDate() + 7)), // Mock data, schedule for next week
    });
    const updatedCandidate = api.candidates.update(candidate.id, { status: 'Đã phỏng vấn' });
    if(updatedCandidate) {
        setCandidate(updatedCandidate); // Optimistic update
    }
    toast({
      title: 'Lên lịch thành công',
      description: `Đã lên lịch phỏng vấn cho ${candidate.name}.`
    });
    router.push('/dashboard/interviews');
  };

  if (candidate === undefined) {
    return (
        <div className="space-y-6">
            <div className="flex items-center gap-4">
                <Skeleton className="h-10 w-10" />
                <Skeleton className="h-8 w-64" />
            </div>
            <div className="grid lg:grid-cols-3 gap-6">
                <div className="lg:col-span-1 space-y-6">
                    <Card>
                        <CardHeader>
                            <Skeleton className="h-8 w-3/4 mb-2" />
                            <Skeleton className="h-6 w-1/2" />
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <Skeleton className="h-5 w-full" />
                            <Skeleton className="h-5 w-full" />
                            <Skeleton className="h-5 w-full" />
                        </CardContent>
                    </Card>
                    <Card>
                        <CardHeader>
                            <Skeleton className="h-7 w-24" />
                        </CardHeader>
                        <CardContent className="flex flex-col gap-2">
                           <Skeleton className="h-10 w-full" />
                           <Skeleton className="h-10 w-full" />
                        </CardContent>
                    </Card>
                </div>
                <div className="lg:col-span-2">
                    <Card className="h-full">
                        <CardHeader>
                            <Skeleton className="h-7 w-48" />
                        </CardHeader>
                        <CardContent>
                            <Skeleton className="aspect-[4/5] w-full" />
                        </CardContent>
                    </Card>
                </div>
            </div>
        </div>
    )
  }
  
  if (!candidate) {
    notFound();
  }

  const statusColors = {
    'Chờ duyệt': 'bg-blue-100 text-blue-800 border-blue-300',
    'Đạt': 'bg-green-100 text-green-800 border-green-300',
    'Đã phỏng vấn': 'bg-purple-100 text-purple-800 border-purple-300',
    'Không đạt': 'bg-red-100 text-red-800 border-red-300',
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <Button variant="outline" size="icon" asChild>
          <Link href="/dashboard/candidates">
            <ArrowLeft className="h-4 w-4" />
          </Link>
        </Button>
        <h1 className="text-3xl font-bold font-headline">Chi tiết ứng viên</h1>
      </div>
      
      <div className="grid lg:grid-cols-3 gap-6">
        <div className="lg:col-span-1 space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>{candidate.name}</CardTitle>
              <CardDescription>
                <Badge className={cn('mt-1', statusColors[candidate.status])}>{candidate.status}</Badge>
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4 text-sm">
              <div className="flex items-center">
                <Mail className="h-4 w-4 mr-3 text-muted-foreground" />
                <span>{candidate.email}</span>
              </div>
              <div className="flex items-center">
                <Phone className="h-4 w-4 mr-3 text-muted-foreground" />
                <span>{candidate.phone}</span>
              </div>
              <div className="flex items-center">
                <Briefcase className="h-4 w-4 mr-3 text-muted-foreground" />
                <span>{job?.title || 'Không rõ'}</span>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
                <CardTitle>Hành động</CardTitle>
            </CardHeader>
            <CardContent className="flex flex-col gap-2">
                {candidate.status === 'Chờ duyệt' && (
                  <>
                    <Button className="w-full bg-accent hover:bg-accent/90" onClick={() => handleUpdateStatus('Đạt')}>
                        <Check className="mr-2 h-4 w-4" /> Duyệt hồ sơ
                    </Button>
                    <Button variant="destructive" className="w-full" onClick={() => handleUpdateStatus('Không đạt')}>
                        <X className="mr-2 h-4 w-4" /> Loại hồ sơ
                    </Button>
                  </>
                )}
                 {candidate.status === 'Đạt' && (
                    <Button className="w-full" onClick={handleScheduleInterview}>
                        <Calendar className="mr-2 h-4 w-4" /> Lên lịch phỏng vấn
                    </Button>
                 )}
                 {candidate.status === 'Đã phỏng vấn' && (
                    <p className="text-sm text-muted-foreground text-center">Ứng viên đã được lên lịch phỏng vấn.</p>
                 )}
                 {candidate.status === 'Không đạt' && (
                    <p className="text-sm text-muted-foreground text-center">Ứng viên đã bị loại.</p>
                 )}
            </CardContent>
          </Card>
        </div>

        <div className="lg:col-span-2">
          <Card className="h-full">
            <CardHeader>
                <div className="flex items-center gap-2">
                    <FileText className="h-5 w-5"/>
                    <CardTitle>Hồ sơ ứng viên</CardTitle>
                </div>
            </CardHeader>
            <CardContent>
                <div className="aspect-[4/5] w-full bg-muted rounded-md">
                    {/* In a real app, you would have a secure way to serve files */}
                    <div className="w-full h-full flex items-center justify-center">
                      <p className="text-muted-foreground">Xem trước hồ sơ không có sẵn trong bản demo.</p>
                    </div>
                </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
