import Link from 'next/link';
import { jobs } from '@/lib/data';
import { notFound } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { ArrowLeft, Briefcase } from 'lucide-react';
import { ApplicationForm } from '@/components/application-form';

export default function ApplyPage({ params }: { params: { id: string } }) {
  const job = jobs.find((j) => j.id === params.id);

  if (!job) {
    notFound();
  }

  return (
    <>
      <header className="bg-card border-b sticky top-0 z-10">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center">
              <Briefcase className="h-8 w-8 text-primary" />
              <h1 className="ml-2 text-2xl font-bold text-foreground font-headline">Nhân Sự Việt</h1>
            </div>
             <Button asChild variant="ghost">
                <Link href="/">
                  <ArrowLeft className="mr-2 h-4 w-4" /> Quay lại danh sách
                </Link>
              </Button>
          </div>
        </div>
      </header>
      <main className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-10">
            <h2 className="text-3xl font-bold font-headline">Ứng tuyển vị trí</h2>
            <p className="text-2xl text-primary font-semibold mt-1">{job.title}</p>
          </div>
          <ApplicationForm job={job} />
        </div>
      </main>
    </>
  );
}
