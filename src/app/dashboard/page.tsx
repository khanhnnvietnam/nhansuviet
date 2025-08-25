'use client';

import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Users, Calendar, Briefcase, CheckCircle } from "lucide-react";
import { api } from "@/lib/api";
import { useEffect, useState } from "react";

export default function DashboardPage() {
    const [stats, setStats] = useState({
        totalCandidates: 0,
        totalInterviews: 0,
        openJobs: 0,
        approvedCandidates: 0,
    });

    useEffect(() => {
        const updateStats = () => {
            const candidates = api.candidates.getAll();
            const interviews = api.interviews.getAll();
            const jobs = api.jobs.getAll();
            const approvedCandidates = candidates.filter(c => c.status === 'Đạt' || c.status === 'Đã phỏng vấn').length;

            setStats({
                totalCandidates: candidates.length,
                totalInterviews: interviews.length,
                openJobs: jobs.length,
                approvedCandidates: approvedCandidates,
            });
        };

        window.addEventListener('storage', updateStats);
        updateStats(); // Initial load

        return () => {
            window.removeEventListener('storage', updateStats);
        }
    }, []);

    const statItems = [
        { title: "Tổng ứng viên", value: stats.totalCandidates, icon: Users, color: "text-blue-500" },
        { title: "Lịch phỏng vấn", value: stats.totalInterviews, icon: Calendar, color: "text-purple-500" },
        { title: "Vị trí mở", value: stats.openJobs, icon: Briefcase, color: "text-orange-500" },
        { title: "Hồ sơ đạt", value: stats.approvedCandidates, icon: CheckCircle, color: "text-green-500" },
    ];

    return (
        <div className="space-y-8">
            <h1 className="text-3xl font-bold font-headline">Tổng quan</h1>
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
                {statItems.map((stat) => (
                    <Card key={stat.title} className="shadow-md hover:shadow-lg transition-shadow">
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium text-muted-foreground">
                                {stat.title}
                            </CardTitle>
                            <stat.icon className={`h-5 w-5 ${stat.color}`} />
                        </CardHeader>
                        <CardContent>
                            <div className="text-4xl font-bold">{stat.value}</div>
                        </CardContent>
                    </Card>
                ))}
            </div>
            <div className="grid gap-6 lg:grid-cols-2">
                 <Card>
                    <CardHeader>
                        <CardTitle>Ứng viên mới</CardTitle>
                    </CardHeader>
                    <CardContent>
                       <p className="text-sm text-muted-foreground">
                        Hiển thị danh sách các ứng viên mới nhất ở đây.
                       </p>
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader>
                        <CardTitle>Lịch phỏng vấn sắp tới</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <p className="text-sm text-muted-foreground">
                            Hiển thị các cuộc phỏng vấn sắp tới ở đây.
                        </p>
                    </CardContent>
                </Card>
            </div>
        </div>
    )
}
