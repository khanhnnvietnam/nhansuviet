import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Briefcase, ArrowLeft } from 'lucide-react';

export default function LoginPage() {
  return (
    <div className="flex items-center justify-center min-h-screen bg-background p-4">
      <div className="w-full max-w-md">
         <div className="flex justify-center mb-6">
            <Link href="/" className="flex items-center gap-2 text-2xl font-bold text-foreground font-headline">
              <Briefcase className="h-8 w-8 text-primary" />
              <span>Nhân Sự Việt</span>
            </Link>
          </div>
        <Card className="shadow-2xl">
          <CardHeader className="text-center">
            <CardTitle className="text-2xl font-headline">Đăng nhập hệ thống</CardTitle>
            <CardDescription>Dành cho nhà tuyển dụng và quản trị viên</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <Input id="email" type="email" placeholder="hr@congty.com" defaultValue="hr@demo.com" required />
              </div>
              <div className="space-y-2">
                <Label htmlFor="password">Mật khẩu</Label>
                <Input id="password" type="password" defaultValue="password" required />
              </div>
            </div>
            <Button type="submit" className="w-full mt-6" asChild>
                <Link href="/dashboard">Đăng nhập</Link>
            </Button>
            <div className="mt-4 text-center text-sm">
                <Link href="/" className="inline-flex items-center text-muted-foreground hover:text-primary transition-colors">
                    <ArrowLeft className="mr-1 h-3 w-3" />
                    Quay lại trang tuyển dụng
                </Link>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
