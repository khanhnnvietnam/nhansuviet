import { notFound } from 'next/navigation';
import Link from 'next/link';
import { candidates, jobs } from '@/lib/data';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ArrowLeft, Check, X, User, Mail, Phone, Briefcase, FileText } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';

export default function CandidateDetailPage({ params }: { params: { id: string } }) {
  const candidate = candidates.find((c) => c.id === params.id);
  
  if (!candidate) {
    notFound();
  }

  const job = jobs.find(j => j.id === candidate.jobId);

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
                <Button className="w-full bg-accent hover:bg-accent/90">
                    <Check className="mr-2 h-4 w-4" /> Duyệt hồ sơ
                </Button>
                <Button variant="destructive" className="w-full">
                    <X className="mr-2 h-4 w-4" /> Loại hồ sơ
                </Button>
                <Button variant="outline" className="w-full">
                    <Calendar className="mr-2 h-4 w-4" /> Lên lịch phỏng vấn
                </Button>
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
                    <iframe src={candidate.resumeUrl} className="w-full h-full border-0 rounded-md" title={`Hồ sơ của ${candidate.name}`} />
                </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
