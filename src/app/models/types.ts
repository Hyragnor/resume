
export const ROOT = {
  id: '', //uuid
  from: new Date(),
  to: new Date(),
  title: '',
  description: '',
  parent: '',
}

export interface LiveEvent {
  id: string;
  from: Date;
  to: Date | null;
  title: string;
  description: string;
  parent: string;
  techstack: Array<Technology & { duration: number }>;
}

interface Technology {
  id: string;
  name: string;
  link: string | null;
  icon: string | null;
}
