export interface Student {
  id: string;
  name: string;
  roll_no: string;
  class: string;
  email: string | null;
  phone: string | null;
  address: string | null;
  created_at: string;
}

export type NewStudent = Omit<Student, "id" | "created_at">;