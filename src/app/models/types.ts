
export const ROOT = {
  id: '9f950228-c828-4c03-896a-0c9076af0e85', //uuid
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
