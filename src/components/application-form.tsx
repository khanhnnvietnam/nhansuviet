'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { extractCandidateInfo } from '@/ai/flows/extract-candidate-info';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { useToast } from '@/hooks/use-toast';
import type { Job } from '@/lib/types';
import { Loader2, Upload, FileCheck2, User, Mail, Phone, Edit2, Check } from 'lucide-react';
import { api } from '@/lib/api';
import { useRouter } from 'next/navigation';

const formSchema = z.object({
  name: z.string().min(2, { message: 'Họ tên phải có ít nhất 2 ký tự.' }),
  email: z.string().email({ message: 'Email không hợp lệ.' }),
  phone: z.string().min(10, { message: 'Số điện thoại không hợp lệ.' }),
  resume: z.any().refine((files) => files?.length === 1, 'Vui lòng tải lên hồ sơ.'),
});

type ApplicationFormValues = z.infer<typeof formSchema>;

export function ApplicationForm({ job }: { job: Job }) {
  const { toast } = useToast();
  const router = useRouter();
  const [resumePreview, setResumePreview] = useState<string | null>(null);
  const [isExtracting, setIsExtracting] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isEditing, setIsEditing] = useState(true);

  const form = useForm<ApplicationFormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: '',
      email: '',
      phone: '',
    },
  });

  const handleFileChange = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file && file.type === 'application/pdf') {
      form.setValue('resume', event.target.files);
      setResumePreview(URL.createObjectURL(file));
      setIsExtracting(true);

      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onload = async () => {
        const resumeDataUri = reader.result as string;
        try {
          const { name, email, phoneNumber } = await extractCandidateInfo({ resumeDataUri });
          form.reset({ ...form.getValues(), name, email, phone: phoneNumber });
          toast({
            title: 'Trích xuất thành công',
            description: 'Thông tin của bạn đã được tự động điền vào biểu mẫu.',
          });
          setIsEditing(false);
        } catch (error) {
          console.error('Error extracting info:', error);
          toast({
            title: 'Lỗi trích xuất',
            description: 'Không thể tự động trích xuất thông tin. Vui lòng điền thủ công.',
            variant: 'destructive',
          });
        } finally {
          setIsExtracting(false);
        }
      };
    } else {
      toast({
        title: 'Tệp không hợp lệ',
        description: 'Vui lòng tải lên tệp PDF.',
        variant: 'destructive',
      });
      setResumePreview(null);
      form.resetField('resume');
    }
  };

  const onSubmit = async (data: ApplicationFormValues) => {
    setIsSubmitting(true);
    
    // This is where you'd normally upload the file
    // For demo purposes, we'll just use a placeholder URL
    const resumeUrl = '/resumes/sample.pdf';

    api.candidates.create({
        name: data.name,
        email: data.email,
        phone: data.phone,
        jobId: job.id,
        resumeUrl: resumeUrl,
        status: 'Chờ duyệt',
    });

    console.log('Application Submitted:', { ...data, jobId: job.id, resumeUrl });
    
    setIsSubmitting(false);
    setIsSubmitted(true);
    
    toast({
      title: 'Nộp hồ sơ thành công!',
      description: 'Cảm ơn bạn đã ứng tuyển. Chúng tôi sẽ liên hệ với bạn sớm.',
      className: 'bg-green-100 border-green-400 text-green-700',
    });
  };
  
  if (isSubmitted) {
    return (
      <Card className="text-center shadow-lg">
        <CardHeader>
          <div className="mx-auto bg-accent rounded-full p-4 w-fit">
            <FileCheck2 className="h-12 w-12 text-white" />
          </div>
          <CardTitle className="text-2xl font-bold mt-4">Nộp hồ sơ thành công!</CardTitle>
          <CardDescription>Cảm ơn bạn đã ứng tuyển vào vị trí {job.title}.<br/>Chúng tôi sẽ xem xét hồ sơ và liên hệ với bạn trong thời gian sớm nhất.</CardDescription>
        </CardHeader>
        <CardContent>
            <Button onClick={() => router.push('/')}>Quay về trang chủ</Button>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="shadow-lg">
      <CardHeader>
        <CardTitle>Thông tin ứng tuyển</CardTitle>
        <CardDescription>Vui lòng điền thông tin và tải lên hồ sơ của bạn (định dạng PDF).</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div>
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                <FormField
                  control={form.control}
                  name="resume"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Hồ sơ của bạn (PDF)</FormLabel>
                      <FormControl>
                        <div className="relative">
                          <Input
                            type="file"
                            accept=".pdf"
                            onChange={handleFileChange}
                            className="pl-10"
                            disabled={isExtracting}
                          />
                          <Upload className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                        </div>
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <h3 className="font-semibold text-lg">Thông tin cá nhân</h3>
                    {!isEditing && (
                      <Button variant="ghost" size="sm" onClick={() => setIsEditing(true)}>
                        <Edit2 className="h-4 w-4 mr-2"/> Chỉnh sửa
                      </Button>
                    )}
                  </div>
                  <FormField
                    control={form.control}
                    name="name"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Họ và tên</FormLabel>
                        <FormControl>
                          <div className="relative">
                            <User className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                            <Input placeholder="Nguyễn Văn A" {...field} className="pl-10" disabled={!isEditing} />
                          </div>
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="email"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Email</FormLabel>
                        <FormControl>
                          <div className="relative">
                            <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                            <Input placeholder="email@example.com" {...field} className="pl-10" disabled={!isEditing} />
                          </div>
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="phone"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Số điện thoại</FormLabel>
                        <FormControl>
                           <div className="relative">
                            <Phone className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                            <Input placeholder="0123456789" {...field} className="pl-10" disabled={!isEditing} />
                          </div>
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>
                 
                {isEditing && (
                  <Button type="button" onClick={() => setIsEditing(false)} className="w-full" variant="outline">
                    <Check className="mr-2 h-4 w-4" /> Xác nhận thông tin
                  </Button>
                )}
                
                <Button type="submit" className="w-full" disabled={isExtracting || isSubmitting || isEditing}>
                  {isExtracting && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                  {isExtracting && 'Đang trích xuất...'}
                  {isSubmitting && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                  {isSubmitting && 'Đang nộp hồ sơ...'}
                  {!isExtracting && !isSubmitting && 'Nộp hồ sơ'}
                </Button>
                 {isEditing && (
                    <p className="text-sm text-muted-foreground text-center">Vui lòng xác nhận thông tin trước khi nộp hồ sơ.</p>
                )}
              </form>
            </Form>
          </div>
          <div className="bg-secondary/50 rounded-lg p-4">
            <h3 className="font-semibold text-lg mb-4 text-center">Xem trước hồ sơ</h3>
            <div className="aspect-[3/4] w-full bg-muted rounded-md flex items-center justify-center">
              {resumePreview ? (
                <iframe src={resumePreview} className="w-full h-full border-0 rounded-md" title="Resume Preview" />
              ) : (
                <p className="text-muted-foreground">Tải lên hồ sơ để xem trước</p>
              )}
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
