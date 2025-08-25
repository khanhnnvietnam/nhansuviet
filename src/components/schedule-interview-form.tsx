'use client';

import * as React from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { format } from 'date-fns';
import { Calendar as CalendarIcon, Check, ChevronsUpDown, User, Users, Calendar as CalendarIconForm } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { Calendar } from '@/components/ui/calendar';
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '@/components/ui/popover';
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from '@/components/ui/command';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { useToast } from '@/hooks/use-toast';
import { api } from '@/lib/api';
import type { Candidate, User } from '@/lib/types';

const scheduleSchema = z.object({
  candidateName: z.string(),
  scheduledAt: z.date({
    required_error: 'Vui lòng chọn ngày phỏng vấn.',
  }),
  scheduledTime: z.string().regex(/^([01]\d|2[0-3]):([0-5]\d)$/, {
    message: 'Định dạng giờ không hợp lệ (HH:mm).',
  }),
  interviewerIds: z.array(z.string()).min(1, { message: 'Vui lòng chọn ít nhất một người phỏng vấn.' }),
});

type ScheduleFormValues = z.infer<typeof scheduleSchema>;

interface ScheduleInterviewFormProps {
  candidate: Candidate;
  onInterviewScheduled: () => void;
}

export function ScheduleInterviewForm({ candidate, onInterviewScheduled }: ScheduleInterviewFormProps) {
  const { toast } = useToast();
  const [open, setOpen] = React.useState(false);
  const [dialogOpen, setDialogOpen] = React.useState(false);
  const [users, setUsers] = React.useState<User[]>([]);

  React.useEffect(() => {
    // Only HR, Managers, Directors, and designated Interviewers can conduct interviews.
    const potentialInterviewers = api.users.getAll().filter(u => 
        u.role === 'Trưởng phòng' || 
        u.role === 'Interviewer' || 
        u.role === 'HR' || 
        u.role === 'Giám đốc'
    );
    setUsers(potentialInterviewers);
  }, []);

  const form = useForm<ScheduleFormValues>({
    resolver: zodResolver(scheduleSchema),
    defaultValues: {
      candidateName: candidate.name,
      scheduledTime: '09:00',
      interviewerIds: [],
    },
  });

  const onSubmit = (data: ScheduleFormValues) => {
    const [hours, minutes] = data.scheduledTime.split(':').map(Number);
    const scheduledDateTime = new Date(data.scheduledAt);
    scheduledDateTime.setHours(hours, minutes);

    api.interviews.create({
      candidateId: candidate.id,
      interviewerIds: data.interviewerIds,
      scheduledAt: scheduledDateTime.toISOString(),
    });
    api.candidates.update(candidate.id, { status: 'Đã phỏng vấn' });

    toast({
      title: 'Lên lịch thành công!',
      description: `Đã lên lịch phỏng vấn cho ${candidate.name} vào lúc ${data.scheduledTime} ${format(data.scheduledAt, 'dd/MM/yyyy')}.`,
    });
    setDialogOpen(false); // Close the dialog
    onInterviewScheduled(); // Callback to parent
  };

  return (
    <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
      <DialogTrigger asChild>
        <Button className="w-full">
            <CalendarIconForm className="mr-2 h-4 w-4" /> Lên lịch phỏng vấn
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[500px]">
        <DialogHeader>
          <DialogTitle>Lên lịch phỏng vấn</DialogTitle>
          <DialogDescription>
            Chọn ngày giờ và người phỏng vấn cho ứng viên.
          </DialogDescription>
        </DialogHeader>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
            <FormField
              control={form.control}
              name="candidateName"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Ứng viên</FormLabel>
                  <FormControl>
                    <div className="relative">
                        <User className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                        <Input {...field} disabled className="pl-10" />
                    </div>
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <div className="grid grid-cols-2 gap-4">
                <FormField
                control={form.control}
                name="scheduledAt"
                render={({ field }) => (
                    <FormItem className="flex flex-col">
                    <FormLabel>Ngày phỏng vấn</FormLabel>
                    <Popover>
                        <PopoverTrigger asChild>
                        <FormControl>
                            <Button
                            variant={'outline'}
                            className={cn(
                                'pl-3 text-left font-normal',
                                !field.value && 'text-muted-foreground'
                            )}
                            >
                            {field.value ? (
                                format(field.value, 'dd/MM/yyyy')
                            ) : (
                                <span>Chọn ngày</span>
                            )}
                            <CalendarIcon className="ml-auto h-4 w-4 opacity-50" />
                            </Button>
                        </FormControl>
                        </PopoverTrigger>
                        <PopoverContent className="w-auto p-0" align="start">
                        <Calendar
                            mode="single"
                            selected={field.value}
                            onSelect={field.onChange}
                            disabled={(date) => date < new Date(new Date().setHours(0,0,0,0))}
                            initialFocus
                        />
                        </PopoverContent>
                    </Popover>
                    <FormMessage />
                    </FormItem>
                )}
                />
                 <FormField
                    control={form.control}
                    name="scheduledTime"
                    render={({ field }) => (
                        <FormItem>
                        <FormLabel>Giờ phỏng vấn</FormLabel>
                        <FormControl>
                            <Input type="time" {...field} />
                        </FormControl>
                        <FormMessage />
                        </FormItem>
                    )}
                />
            </div>
            
            <FormField
              control={form.control}
              name="interviewerIds"
              render={({ field }) => (
                <FormItem className="flex flex-col">
                  <FormLabel>Người phỏng vấn</FormLabel>
                  <Popover open={open} onOpenChange={setOpen}>
                    <PopoverTrigger asChild>
                      <FormControl>
                        <Button
                          variant="outline"
                          role="combobox"
                          className={cn(
                            'w-full justify-between',
                            !field.value && 'text-muted-foreground'
                          )}
                        >
                            <div className="flex items-center gap-2">
                                <Users className="h-4 w-4"/>
                                {field.value?.length > 0
                                ? users
                                    .filter(u => field.value.includes(u.id))
                                    .map(u => u.name)
                                    .join(', ')
                                : 'Chọn người phỏng vấn...'}
                            </div>
                          <ChevronsUpDown className="ml-2 h-4 w-4 shrink-0 opacity-50" />
                        </Button>
                      </FormControl>
                    </PopoverTrigger>
                    <PopoverContent className="w-[450px] p-0">
                      <Command>
                        <CommandInput placeholder="Tìm nhân sự..." />
                        <CommandList>
                            <CommandEmpty>Không tìm thấy nhân sự.</CommandEmpty>
                            <CommandGroup>
                            {users.map((user) => (
                                <CommandItem
                                key={user.id}
                                value={user.name}
                                onSelect={() => {
                                    const selectedIds = field.value || [];
                                    const newSelectedIds = selectedIds.includes(user.id)
                                    ? selectedIds.filter((id) => id !== user.id)
                                    : [...selectedIds, user.id];
                                    form.setValue('interviewerIds', newSelectedIds, { shouldValidate: true });
                                    setOpen(true);
                                }}
                                >
                                <Check
                                    className={cn(
                                    'mr-2 h-4 w-4',
                                    field.value?.includes(user.id) ? 'opacity-100' : 'opacity-0'
                                    )}
                                />
                                {user.name}
                                </CommandItem>
                            ))}
                            </CommandGroup>
                        </CommandList>
                      </Command>
                    </PopoverContent>
                  </Popover>
                  <FormDescription>
                    Bạn có thể chọn nhiều người.
                  </FormDescription>
                  <FormMessage />
                </FormItem>
              )}
            />

            <Button type="submit" className="w-full">
              <CalendarIconForm className="mr-2 h-4 w-4" /> Xác nhận lên lịch
            </Button>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}
