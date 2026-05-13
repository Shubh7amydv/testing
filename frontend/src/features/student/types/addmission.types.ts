export type AdmissionStatus = "Pending" | "Approved" | "Rejected";
export type StudentType = "New" | "Transfer";
export type Gender = "Male" | "Female";

export interface Admission {
  id: string;
  admission_no: string;
  first_name: string;
  last_name: string;
  gender: Gender;
  date_of_birth: string;
  blood_group: string;
  father_name: string;
  phone: string;
  admission_class: string;
  student_type: StudentType;
  status: AdmissionStatus;
  photo?: string;
  created_at: string;
}

export interface AdmissionFilters {
  search: string;
  status: AdmissionStatus | "";
  admission_class: string;
  student_type: StudentType | "";
}