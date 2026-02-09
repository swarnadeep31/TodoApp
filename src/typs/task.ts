export interface Task {
  id: string;
  title: string;
  description: string;
  dateTime: string;
  deadline: string;
  priority: 'Low' | 'Medium' | 'High';
  completed: boolean;
  createdAt: number;
}
