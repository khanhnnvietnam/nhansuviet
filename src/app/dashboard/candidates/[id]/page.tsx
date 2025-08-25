
'use client';

import { notFound, useRouter, useParams } from 'next/navigation';
import Link from 'next/link';
import { api } from '@/lib/api';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ArrowLeft, Check, X, Mail, Phone, Briefcase, FileText, Calendar, Award, Star, MessageSquareQuote, UserPlus } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';
import { useToast } from '@/hooks/use-toast';
import React, { useEffect, useState, useCallback } from 'react';
import type { Candidate, Job, Interview } from '@/lib/types';
import { Skeleton } from '@/components/ui/skeleton';
import { ScheduleInterviewForm } from '@/components/schedule-interview-form';

export default function CandidateDetailPage() {
  const router = useRouter();
  const params = useParams();
  const id = params.id as string;
  
  const { toast } = useToast();
  
  const [candidate, setCandidate] = useState<Candidate | null | undefined>(undefined);
  const [job, setJob] = useState<Job | null | undefined>(undefined);
  const [interview, setInterview] = useState<Interview | null | undefined>(undefined);
  const [isLoading, setIsLoading] = useState(true);


  const fetchCandidateData = useCallback(() => {
    setIsLoading(true);
    if (id) {
        const foundCandidate = api.candidates.getById(id);
        if (foundCandidate) {
            setCandidate(foundCandidate);
            setJob(api.jobs.getById(foundCandidate.jobId));
            const foundInterview = api.interviews.getAll().find(i => i.candidateId === foundCandidate.id);
            setInterview(foundInterview || null);
        } else {
            setCandidate(null);
            setInterview(null);
        }
    }
    setIsLoading(false);
  }, [id]);

  useEffect(() => {
    fetchCandidateData();
    const handleStorageChange = () => {
        fetchCandidateData();
    };
    window.addEventListener('storage', handleStorageChange);
    return () => {
        window.removeEventListener('storage', handleStorageChange);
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
  
  const handleRecruit = () => {
    if (!candidate) return;

    const newUser = api.users.create({
        name: candidate.name,
        email: candidate.email,
        phone: candidate.phone,
        role: 'Nhân viên',
        avatar: `https://placehold.co/40x40.png?text=${candidate.name.charAt(0)}`,
        birthDate: '', // Can be updated later
    });

    const updatedCandidate = api.candidates.update(candidate.id, { status: 'Đã tuyển dụng' });
    setCandidate(updatedCandidate);

    toast({
        title: 'Tuyển dụng thành công!',
        description: `${candidate.name} đã được chuyển thành nhân viên và tài khoản đã được tạo.`,
        className: 'bg-green-100 border-green-400 text-green-700',
    });
    
    // Redirect to the new personnel's detail page
    router.push(`/dashboard/personnel/${newUser.id}`);
  }

  const onInterviewScheduled = () => {
    fetchCandidateData(); // Re-fetch data to update status
    router.push('/dashboard/interviews');
  }

  if (isLoading) {
    return (
        <div className="space-y-6">
            <div className="flex items-center gap-4">
                <Skeleton className="h-10 w-10" />
                <Skeleton className="h-8 w-64" />
            </div>
            <div className="grid lg:grid-cols-3 gap-6">
                <div className="lg:col-span-2 space-y-6">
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
                <div className="lg:col-span-1">
                    <Card>
                        <CardHeader>
                           <Skeleton className="h-7 w-32" />
                        </CardHeader>
                        <CardContent>
                           <Skeleton className="h-48 w-full" />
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

  const statusColors: { [key: string]: string } = {
    'Chờ duyệt': 'bg-blue-100 text-blue-800 border-blue-300',
    'Đạt': 'bg-green-100 text-green-800 border-green-300',
    'Đã phỏng vấn': 'bg-purple-100 text-purple-800 border-purple-300',
    'Không đạt': 'bg-red-100 text-red-800 border-red-300',
    'Đã tuyển dụng': 'bg-primary text-primary-foreground border-primary/50'
  };

  const resultColors: { [key: string]: string } = {
      'Đạt': 'text-green-600 font-bold',
      'Không đạt': 'text-red-600 font-bold',
  };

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
      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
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

            {interview?.feedback && (
                <Card>
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2">
                            <Award className="h-5 w-5 text-primary" />
                            Kết quả phỏng vấn
                        </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4 text-sm grid sm:grid-cols-2 md:grid-cols-3 gap-6">
                        <div className="space-y-1">
                            <div className="font-semibold flex items-center gap-2">
                            <Star className="h-4 w-4 text-yellow-500" /> Kỹ năng chuyên môn
                            </div>
                            <p className="text-muted-foreground pl-6 italic">"{interview.feedback.professionalSkills}"</p>
                        </div>
                        <div className="space-y-1">
                            <div className="font-semibold flex items-center gap-2">
                            <MessageSquareQuote className="h-4 w-4 text-blue-500" /> Kỹ năng mềm
                            </div>
                            <p className="text-muted-foreground pl-6 italic">"{interview.feedback.softSkills}"</p>
                        </div>
                        <div className="space-y-1">
                            <div className="font-semibold">Kết luận</div>
                            <p className={cn(resultColors[interview.feedback.result])}>
                                {interview.feedback.result}
                            </p>
                        </div>
                    </CardContent>
                </Card>
            )}

             <Card>
                <CardHeader>
                    <div className="flex items-center gap-2">
                        <FileText className="h-5 w-5"/>
                        <CardTitle>CV đính kèm</CardTitle>
                    </div>
                </CardHeader>
                <CardContent>
                    <div className="aspect-[4/5] w-full bg-muted rounded-md">
                        <div className="w-full h-full flex items-center justify-center">
                        <p className="text-muted-foreground text-center p-4">Xem trước hồ sơ không có sẵn trong bản demo.</p>
                        </div>
                    </div>
                </CardContent>
            </Card>
        </div>

        <div className="lg:col-span-1 space-y-6">
          <Card>
            <CardHeader>
                <CardTitle>Hành động</CardTitle>
            </CardHeader>
            <CardContent>
                {candidate.status === 'Chờ duyệt' && (
                <div className="flex flex-col gap-2">
                    <Button className="w-full bg-accent hover:bg-accent/90" onClick={() => handleUpdateStatus('Đạt')}>
                        <Check className="mr-2 h-4 w-4" /> Duyệt hồ sơ
                    </Button>
                    <Button variant="destructive" className="w-full" onClick={() => handleUpdateStatus('Không đạt')}>
                        <X className="mr-2 h-4 w-4" /> Loại hồ sơ
                    </Button>
                </div>
                )}
                {candidate.status === 'Đạt' && (
                    <ScheduleInterviewForm candidate={candidate} onInterviewScheduled={onInterviewScheduled} />
                )}
                {candidate.status === 'Đã phỏng vấn' && interview?.feedback?.result === 'Đạt' && (
                    <Button className="w-full" onClick={handleRecruit}>
                        <UserPlus className="mr-2 h-4 w-4" /> Thực hiện tuyển dụng
                    </Button>
                )}
                {candidate.status === 'Đã phỏng vấn' && (!interview?.feedback || interview.feedback.result === 'Không đạt') && (
                    <p className="text-sm text-muted-foreground text-center">Chờ kết quả hoặc ứng viên không đạt.</p>
                )}
                {candidate.status === 'Không đạt' && (
                    <p className="text-sm text-muted-foreground text-center">Ứng viên đã bị loại.</p>
                )}
                 {candidate.status === 'Đã tuyển dụng' && (
                    <p className="text-sm text-muted-foreground text-center">Ứng viên đã trở thành nhân viên.</p>
                )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
