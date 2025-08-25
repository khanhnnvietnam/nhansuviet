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
import { interviews, candidates, users } from '@/lib/data';
import Link from 'next/link';
import { CalendarPlus, UserCheck, Users, Eye } from 'lucide-react';
import { format } from 'date-fns';
import { vi } from 'date-fns/locale';

export default function InterviewsPage() {
    const getCandidateName = (candidateId: string) => candidates.find(c => c.id === candidateId)?.name || 'N/A';
    const getInterviewerNames = (interviewerIds: string[]) => 
        interviewerIds.map(id => users.find(u => u.id === id)?.name || 'N/A').join(', ');

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between">
        <div>
            <CardTitle>Lịch phỏng vấn</CardTitle>
            <CardDescription>
            Quản lý và theo dõi các buổi phỏng vấn đã lên lịch.
            </CardDescription>
        </div>
        <Button>
            <CalendarPlus className="mr-2 h-4 w-4" /> Lên lịch mới
        </Button>
      </CardHeader>
      <CardContent>
        <div className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Ứng viên</TableHead>
                <TableHead className="hidden md:table-cell">Thời gian</TableHead>
                <TableHead className="hidden lg:table-cell">Người phỏng vấn</TableHead>
                <TableHead>Trạng thái</TableHead>
                <TableHead className="text-right">Hành động</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {interviews.map((interview) => (
                <TableRow key={interview.id}>
                  <TableCell className="font-medium flex items-center gap-2">
                    <UserCheck className="h-4 w-4 text-muted-foreground"/>
                    {getCandidateName(interview.candidateId)}
                  </TableCell>
                  <TableCell className="hidden md:table-cell text-muted-foreground">
                    {format(interview.scheduledAt, "HH:mm, EEEE, dd/MM/yyyy", { locale: vi })}
                  </TableCell>
                  <TableCell className="hidden lg:table-cell text-muted-foreground">
                    <div className="flex items-center gap-2">
                        <Users className="h-4 w-4"/>
                        {getInterviewerNames(interview.interviewerIds)}
                    </div>
                  </TableCell>
                  <TableCell>
                    <Badge variant={interview.feedback ? 'secondary' : 'default'}>
                      {interview.feedback ? 'Đã hoàn thành' : 'Sắp diễn ra'}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-right">
                    <Button variant="outline" size="sm" asChild>
                      <Link href={`/dashboard/interviews/${interview.id}/feedback`}>
                        <Eye className="mr-2 h-4 w-4" />
                        {interview.feedback ? 'Xem phiếu' : 'Điền phiếu'}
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
