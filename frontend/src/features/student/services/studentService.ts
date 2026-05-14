import axios from 'axios';
import { AdmissionData } from '../types/student.types';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'https://api.example.com';

export const studentService = {
  submitAdmission: async (data: AdmissionData) => {
    try {
      const response = await axios.post(`${API_BASE_URL}/admissions`, data);
      return response.data;
    } catch (error) {
      console.error('Error submitting admission:', error);
      throw error;
    }
  }
};