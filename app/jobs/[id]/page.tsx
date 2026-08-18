import { notFound } from 'next/navigation';
import JobDetails from '@/components/JobDetails';
import { JOBS, getJob } from '@/lib/jobs';

/** Next 16: `params` is a Promise and must be awaited. */
export default async function JobDetailsPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  if (!getJob(id)) notFound();
  return <JobDetails id={id} />;
}

export function generateStaticParams() {
  return JOBS.map((job) => ({ id: job.id }));
}
