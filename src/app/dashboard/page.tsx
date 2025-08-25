import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Users, Calendar, Briefcase, CheckCircle } from "lucide-react";
import { candidates, interviews, jobs } from "@/lib/data";

export default function DashboardPage() {
    const approvedCandidates = candidates.filter(c => c.status === 'Đạt' || c.status === 'Đã phỏng vấn').length;

    const stats = [
        { title: "Tổng ứng viên", value: candidates.length, icon: Users, color: "text-blue-500" },
        { title: "Lịch phỏng vấn", value: interviews.length, icon: Calendar, color: "text-purple-500" },
        { title: "Vị trí mở", value: jobs.length, icon: Briefcase, color: "text-orange-500" },
        { title: "Hồ sơ đạt", value: approvedCandidates, icon: CheckCircle, color: "text-green-500" },
    ];

    return (
        <div className="space-y-8">
            <h1 className="text-3xl font-bold font-headline">Tổng quan</h1>
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
                {stats.map((stat) => (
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
