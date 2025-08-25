'use client';

import { notFound, useRouter, useParams } from 'next/navigation';
import Link from 'next/link';
import { api } from '@/lib/api';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ArrowLeft, Save, User, BrainCircuit, Smile } from 'lucide-react';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { useToast } from '@/hooks/use-toast';
import type { Interview, Candidate } from '@/lib/types';
import { useEffect, useState } from 'react';
import { Skeleton } from '@/components/ui/skeleton';

const feedbackSchema = z.object({
  professionalSkills: z.string().min(10, { message: "Vui lòng nhập đánh giá chi tiết."}),
  softSkills: z.string().min(10, { message: "Vui lòng nhập đánh giá chi tiết."}),
  result: z.enum(['Đạt', 'Không đạt'], { required_error: "Vui lòng chọn kết quả."}),
});

type FeedbackFormValues = z.infer<typeof feedbackSchema>;

export default function InterviewFeedbackPage() {
  const router = useRouter();
  const params = useParams();
  const id = params.id as string;

  const { toast } = useToast();
  const [interview, setInterview] = useState<Interview | null | undefined>(undefined);
  const [candidate, setCandidate] = useState<Candidate | null | undefined>(undefined);

  const form = useForm<FeedbackFormValues>({
    resolver: zodResolver(feedbackSchema),
  });
  
  useEffect(() => {
    if (id) {
        const foundInterview = api.interviews.getById(id);
        setInterview(foundInterview || null);
        if(foundInterview) {
            const foundCandidate = api.candidates.getById(foundInterview.candidateId);
            setCandidate(foundCandidate || null);
            form.reset({
                professionalSkills: foundInterview.feedback?.professionalSkills || '',
                softSkills: foundInterview.feedback?.softSkills || '',
                result: foundInterview.feedback?.result,
            });
        }
    }
  }, [id, form]);

  const onSubmit = (data: FeedbackFormValues) => {
    if (!interview || !candidate) return;

    // The status of a candidate after an interview should still be 'Đã phỏng vấn'
    // The result of the interview is stored in the feedback.
    // A separate process, like creating a job offer, would change their main status.
    api.interviews.update(interview.id, { feedback: data });
    
    toast({
      title: 'Lưu thành công!',
      description: `Đã lưu phiếu phỏng vấn cho ứng viên ${candidate?.name}.`
    });
    router.push('/dashboard/interviews');
  };

  if (interview === undefined) {
    return (
        <div className="space-y-6 max-w-4xl mx-auto">
            <div className="flex items-center gap-4">
                <Skeleton className="h-10 w-10" />
                <Skeleton className="h-8 w-64" />
            </div>
            <div className="space-y-8">
                <Card>
                    <CardHeader>
                        <Skeleton className="h-8 w-1/2 mb-2" />
                        <Skeleton className="h-5 w-3/4" />
                    </CardHeader>
                    <CardContent>
                        <Skeleton className="h-24 w-full" />
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader>
                        <Skeleton className="h-8 w-1/2 mb-2" />
                        <Skeleton className="h-5 w-3/4" />
                    </CardHeader>
                    <CardContent>
                        <Skeleton className="h-24 w-full" />
                    </CardContent>
                </Card>
                 <Card>
                    <CardHeader>
                        <Skeleton className="h-8 w-1/3 mb-2" />
                    </CardHeader>
                    <CardContent className="space-y-2">
                        <Skeleton className="h-6 w-24" />
                        <Skeleton className="h-6 w-24" />
                    </CardContent>
                </Card>
                <div className="flex justify-end">
                    <Skeleton className="h-10 w-32" />
                </div>
            </div>
        </div>
    )
  }

  if (!interview || !candidate) {
    notFound();
  }

  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      <div className="flex items-center gap-4">
        <Button variant="outline" size="icon" asChild>
          <Link href="/dashboard/interviews">
            <ArrowLeft className="h-4 w-4" />
          </Link>
        </Button>
        <div>
            <h1 className="text-3xl font-bold font-headline">Phiếu Phỏng Vấn</h1>
            <p className="text-muted-foreground">Dành cho ứng viên: <strong>{candidate?.name}</strong></p>
        </div>
      </div>
      
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
            <Card>
                <CardHeader>
                    <CardTitle className="flex items-center gap-2"><BrainCircuit className="text-primary"/>Kỹ năng chuyên môn</CardTitle>
                    <CardDescription>Đánh giá kiến thức, kinh nghiệm và khả năng giải quyết vấn đề liên quan đến vị trí ứng tuyển.</CardDescription>
                </CardHeader>
                <CardContent>
                    <FormField
                        control={form.control}
                        name="professionalSkills"
                        render={({ field }) => (
                            <FormItem>
                                <FormControl>
                                    <Textarea placeholder="Nhận xét chi tiết về kỹ năng chuyên môn..." rows={5} {...field} />
                                </FormControl>
                                <FormMessage />
                            </FormItem>
                        )}
                    />
                </CardContent>
            </Card>

            <Card>
                <CardHeader>
                    <CardTitle className="flex items-center gap-2"><Smile className="text-primary"/>Kỹ năng mềm</CardTitle>
                    <CardDescription>Đánh giá khả năng giao tiếp, làm việc nhóm, tư duy phản biện và các kỹ năng mềm khác.</CardDescription>
                </CardHeader>
                <CardContent>
                    <FormField
                        control={form.control}
                        name="softSkills"
                        render={({ field }) => (
                            <FormItem>
                                <FormControl>
                                    <Textarea placeholder="Nhận xét chi tiết về kỹ năng mềm..." rows={5} {...field} />
                                </FormControl>
                                <FormMessage />
                            </FormItem>
                        )}
                    />
                </CardContent>
            </Card>
            
            <Card>
                <CardHeader>
                    <CardTitle>Kết quả phỏng vấn</CardTitle>
                    <CardDescription>Đưa ra kết luận cuối cùng cho buổi phỏng vấn.</CardDescription>
                </CardHeader>
                <CardContent>
                     <FormField
                        control={form.control}
                        name="result"
                        render={({ field }) => (
                            <FormItem className="space-y-3">
                                <FormControl>
                                    <RadioGroup
                                    onValueChange={field.onChange}
                                    defaultValue={field.value}
                                    className="flex flex-col space-y-1"
                                    >
                                    <FormItem className="flex items-center space-x-3 space-y-0">
                                        <FormControl>
                                        <RadioGroupItem value="Đạt" />
                                        </FormControl>
                                        <FormLabel className="font-normal text-green-600">
                                        Đạt
                                        </FormLabel>
                                    </FormItem>
                                    <FormItem className="flex items-center space-x-3 space-y-0">
                                        <FormControl>
                                        <RadioGroupItem value="Không đạt" />
                                        </FormControl>
                                        <FormLabel className="font-normal text-red-600">
                                        Không đạt
                                        </FormLabel>
                                    </FormItem>
                                    </RadioGroup>
                                </FormControl>
                                <FormMessage />
                            </FormItem>
                        )}
                    />
                </CardContent>
            </Card>
            <div className="flex justify-end">
                <Button type="submit">
                    <Save className="mr-2 h-4 w-4" /> Lưu đánh giá
                </Button>
            </div>
        </form>
      </Form>
    </div>
  );
}
