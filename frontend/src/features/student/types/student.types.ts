export interface AdmissionData {
  // Personal & Academic details
  idNo: string;
  penNo: string;
  admissionClass: string;
  class: string;
  section: string;
  busRoute: string;
  hostel: string;
  admissionDate: string;
  sibling: string;
  gender: 'Male' | 'Female';
  admissionNo: string;
  house: string;
  studentType: string;
  hostelType: string;
  busDetail: string;
  sssmid: string;
  location: string;
  height: string;
  weight: string;

  // Profile Details
  studentName: string;
  dob: string;
  fathersName: string;
  fathersOccupation: string;
  bloodGroup: string;
  mothersName: string;
  aadharNo: string;
  shortAdd: string;
  rollNo: string;
  category: string;
  caste: string;
  emailId: string;
  mobileNo: string;
  password: string;
  address: string;
  discountMode: string;
  isBPL: boolean;

  // Documents
  photo?: File | string | null;
  tc?: File | string | null;
  parentsPhoto?: File | string | null;
  adharPhoto?: File | string | null;
}