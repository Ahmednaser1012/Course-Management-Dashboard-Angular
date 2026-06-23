export interface Course {
  id: string;
  courseName: string;
  instructorName: string;
  category: string;
  duration: number;
  price: number;
  status: 'Active' | 'Draft' | 'Archived';
  description?: string;
  createdDate: string;
}
