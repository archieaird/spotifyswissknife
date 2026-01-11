// In-memory job storage (for demo; use Redis/database in production)
const jobs = new Map<string, Job>();

export interface Job {
  id: string;
  type: string;
  status: 'pending' | 'running' | 'completed' | 'failed';
  progress: number;
  message: string;
  result?: any;
  createdAt: Date;
  updatedAt: Date;
}

export function createJob(type: string): string {
  const id = Math.random().toString(36).substring(2, 15);
  const job: Job = {
    id,
    type,
    status: 'pending',
    progress: 0,
    message: 'Job created',
    createdAt: new Date(),
    updatedAt: new Date(),
  };
  jobs.set(id, job);
  return id;
}

export function updateJob(id: string, updates: Partial<Job>) {
  const job = jobs.get(id);
  if (job) {
    Object.assign(job, updates, { updatedAt: new Date() });
  }
}

export function getJob(id: string): Job | undefined {
  return jobs.get(id);
}

export function deleteJob(id: string) {
  jobs.delete(id);
}

// Clean up old jobs (run periodically)
export function cleanupOldJobs() {
  const oneHourAgo = new Date(Date.now() - 60 * 60 * 1000);
  for (const [id, job] of jobs) {
    if (job.updatedAt < oneHourAgo) {
      jobs.delete(id);
    }
  }
}