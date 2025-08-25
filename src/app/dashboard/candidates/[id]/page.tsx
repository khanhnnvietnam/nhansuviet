'use client';

import { notFound, useRouter } from 'next/navigation';
import Link from 'next/link';
import { api } from '@/lib/api';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ArrowLeft, Check, X, User, Mail, Phone, Briefcase, FileText, Calendar } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';
import { useToast } from '@/hooks/use-toast';
import React from 'react';

export default function CandidateDetailPage({ params }: { params: { id: string } }) {
  const router = useRouter();
  const { toast } = useToast();
  const candidate = api.candidates.getById(params.id);
  
  if (!candidate) {
    notFound();
  }

  const job = api.jobs.getById(candidate.jobId);

  const statusColors = {
    'Chờ duyệt': 'bg-blue-100 text-blue-800 border-blue-300',
    'Đạt': 'bg-green-100 text-green-800 border-green-300',
    'Đã phỏng vấn': 'bg-purple-100 text-purple-800 border-purple-300',
    'Không đạt': 'bg-red-100 text-red-800 border-red-300',
  }

  const handleUpdateStatus = (status: 'Đạt' | 'Không đạt') => {
    api.candidates.update(candidate.id, { status });
    toast({
      title: 'Cập nhật thành công',
      description: `Hồ sơ của ${candidate.name} đã được chuyển sang trạng thái "${status}".`
    });
    router.refresh();
  };

  const handleScheduleInterview = () => {
    api.interviews.create({
      candidateId: candidate.id,
      interviewerIds: ['2', '3'], // Mock data, you can create a modal to select interviewers
      scheduledAt: new Date(new Date().setDate(new Date().getDate() + 7)), // Mock data, schedule for next week
    });
    api.candidates.update(candidate.id, { status: 'Đã phỏng vấn' });
    toast({
      title: 'Lên lịch thành công',
      description: `Đã lên lịch phỏng vấn cho ${candidate.name}.`
    });
    router.push('/dashboard/interviews');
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
                    <Button variant="outline" className="w-full" onClick={handleScheduleInterview}>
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
