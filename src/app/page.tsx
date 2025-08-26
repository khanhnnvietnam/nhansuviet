import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { jobs } from '@/lib/data';
import { Briefcase, MapPin, Building, LogIn, Users } from 'lucide-react';

export default function HomePage() {
  return (
    <div className="flex flex-col min-h-screen">
      <header className="bg-card border-b sticky top-0 z-10">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center">
              <Briefcase className="h-8 w-8 text-primary" />
              <h1 className="ml-2 text-2xl font-bold text-foreground font-headline">Nhân Sự Việt</h1>
            </div>
            <nav className="flex items-center gap-2">
              <Button asChild variant="ghost">
                <Link href="/login/nhanvien">
                  <Users className="mr-2 h-4 w-4" /> Đăng nhập nhân viên
                </Link>
              </Button>
              <Button asChild variant="outline">
                <Link href="/login">
                  <LogIn className="mr-2 h-4 w-4" /> Dành cho nhà tuyển dụng
                </Link>
              </Button>
            </nav>
          </div>
        </div>
      </header>

      <main className="flex-grow">
        <section className="py-12 md:py-20 bg-background">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-3xl md:text-5xl font-bold font-headline text-foreground">
              Tìm kiếm cơ hội việc làm mơ ước
            </h2>
            <p className="mt-4 text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto">
              Khám phá các vị trí tuyển dụng mới nhất từ các công ty hàng đầu tại Việt Nam.
            </p>
          </div>
        </section>

        <section className="py-12 md:py-20 bg-secondary/50">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <h3 className="text-2xl md:text-3xl font-bold font-headline text-center mb-12">
              Vị trí đang tuyển dụng
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {jobs.map((job) => (
                <Card key={job.id} className="flex flex-col transform hover:scale-105 transition-transform duration-300 ease-in-out shadow-lg hover:shadow-2xl">
                  <CardHeader>
                    <CardTitle className="font-headline text-xl">{job.title}</CardTitle>
                    <CardDescription className="flex items-center pt-2">
                      <Building className="h-4 w-4 mr-2" />
                      {job.department}
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="flex-grow">
                    <div className="space-y-2 text-sm text-muted-foreground">
                      <p className="flex items-center">
                        <MapPin className="h-4 w-4 mr-2" />
                        {job.location}
                      </p>
                      <p className="flex items-center">
                        <Briefcase className="h-4 w-4 mr-2" />
                        {job.type}
                      </p>
                    </div>
                  </CardContent>
                  <CardFooter>
                    <Button asChild className="w-full">
                      <Link href={`/apply/${job.id}`}>Ứng tuyển ngay</Link>
                    </Button>
                  </CardFooter>
                </Card>
              ))}
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-card border-t">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-6 text-center text-muted-foreground">
          <p>&copy; {new Date().getFullYear()} Nhân Sự Việt. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
