import { jobs as initialJobs, candidates as initialCandidates, users as initialUsers, interviews as initialInterviews } from './data';
import type { Job, Candidate, User, Interview, CandidateStatus } from './types';

// Helper to check if running in a browser environment
const isBrowser = typeof window !== 'undefined';

class LocalStorageManager<T extends { id: string }> {
  private key: string;
  private initialData: T[];

  constructor(key: string, initialData: T[]) {
    this.key = key;
    this.initialData = initialData;
    this.init();
  }

  private init() {
    if (!isBrowser) return;
    const data = localStorage.getItem(this.key);
    if (!data) {
      localStorage.setItem(this.key, JSON.stringify(this.initialData));
    }
  }

  private read(): T[] {
    if (!isBrowser) return this.initialData; // Return initial data in SSR
    try {
        const data = localStorage.getItem(this.key);
        return data ? JSON.parse(data) : [];
    } catch (error) {
        console.error(`Error reading from localStorage key "${this.key}":`, error);
        return [];
    }
  }

  private write(data: T[]) {
    if (!isBrowser) return;
    localStorage.setItem(this.key, JSON.stringify(data));
    // Dispatch a storage event to notify other tabs/windows
    window.dispatchEvent(new Event('storage'));
  }

  getAll(): T[] {
    return this.read();
  }

  getById(id: string): T | undefined {
    return this.read().find(item => item.id === id);
  }

  create(newItem: Omit<T, 'id'>): T {
    const items = this.read();
    const newId = (Math.max(0, ...items.map(i => parseInt(i.id))) + 1).toString();
    const fullNewItem = { ...newItem, id: newId } as T;
    this.write([...items, fullNewItem]);
    return fullNewItem;
  }

  update(id: string, updates: Partial<Omit<T, 'id'>>): T | undefined {
    const items = this.read();
    const index = items.findIndex(item => item.id === id);
    if (index === -1) return undefined;
    items[index] = { ...items[index], ...updates };
    this.write(items);
    return items[index];
  }

  delete(id: string): boolean {
    const items = this.read();
    const newItems = items.filter(item => item.id !== id);
    if (items.length === newItems.length) return false;
    this.write(newItems);
    return true;
  }
}


class InterviewManager extends LocalStorageManager<Interview> {
    constructor(key: string, initialData: Interview[]) {
        super(key, initialData);
    }

    getByCandidateId(candidateId: string): Interview | undefined {
        return this.getAll().find(interview => interview.candidateId === candidateId);
    }
}


export const api = {
    jobs: new LocalStorageManager<Job>('jobs', initialJobs),
    candidates: new LocalStorageManager<Candidate>('candidates', initialCandidates),
    users: new LocalStorageManager<User>('users', initialUsers),
    interviews: new InterviewManager('interviews', initialInterviews),
};
