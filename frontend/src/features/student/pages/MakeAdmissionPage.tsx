import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { 
  Save, 
  Settings2, 
  User, 
  Users as UsersIcon, 
  Image as ImageIcon,
  CheckCircle2,
  AlertCircle,
  X
} from 'lucide-react';
import { Button } from '../../../shared/components/Button';
import { Input } from '../../../shared/components/Input';
import { Select } from '../../../shared/components/Select';
import { AdmissionData } from '../types/student.types';
import { studentService } from '../services/studentService';
import * as Constants from '../data/admissionConstants';
import { cn } from '../../../shared/utils/cn';

export default function MakeAdmissionPage() {
  const [notification, setNotification] = useState<{ type: 'success' | 'error', message: string } | null>(null);
  const [uploadedFiles, setUploadedFiles] = useState<Record<string, { name: string, size: number, error?: string }>>({});

  const { register, handleSubmit } = useForm<AdmissionData>({
    defaultValues: {
      idNo: '6493',
      admissionNo: '3338/26',
      password: '••••••••',
      gender: 'Male',
      isBPL: false,
    },
  });

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>, label: string) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const maxSize = 500 * 1024; // 500KB
    if (file.size > maxSize) {
      setUploadedFiles(prev => ({
        ...prev,
        [label]: { name: file.name, size: file.size, error: 'File size exceeds 500KB limit' }
      }));
      setNotification({ type: 'error', message: `Failed to upload ${label}: File too large.` });
      return;
    }

    setUploadedFiles(prev => ({
      ...prev,
      [label]: { name: file.name, size: file.size }
    }));
    setNotification({ type: 'success', message: `${label} uploaded successfully!` });
    
    setTimeout(() => setNotification(null), 3000);
  };

  const onSubmit = async (data: AdmissionData) => {
    try {
      setNotification({ type: 'success', message: 'Submitting admission data...' });
      await studentService.submitAdmission(data);
      setNotification({ type: 'success', message: 'Admission form finalized and saved successfully!' });
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } catch (error) {
      setNotification({ type: 'error', message: 'Failed to save admission data. Please check your connection.' });
    }
  };

  return (
    <div className="max-w-[1400px] mx-auto p-4 space-y-6">
      {/* Notification Toast */}
      {notification && (
        <div className={cn(
          "fixed top-6 right-6 z-50 flex items-center gap-3 px-6 py-4 rounded-xl shadow-2xl animate-in slide-in-from-top-4 duration-300",
          notification.type === 'success' ? "bg-emerald-500 text-white" : "bg-rose-500 text-white"
        )}>
          {notification.type === 'success' ? <CheckCircle2 size={20} /> : <AlertCircle size={20} />}
          <div className="flex flex-col">
            <span className="text-xs font-black uppercase tracking-widest">{notification.type === 'success' ? 'Success' : 'Error'}</span>
            <span className="text-sm font-medium">{notification.message}</span>
          </div>
          <button onClick={() => setNotification(null)} className="ml-4 hover:scale-110 transition-transform">
            <X size={18} />
          </button>
        </div>
      )}

      <div className="bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden">
        {/* Header */}
        <div className="bg-blue-600 text-white px-8 py-5 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 rounded-xl bg-white/20 flex items-center justify-center backdrop-blur-sm">
              <Settings2 size={22} />
            </div>
            <div className="flex flex-col">
              <span className="text-xs font-black uppercase tracking-[0.2em] opacity-70">Management System</span>
              <span className="text-xl font-black tracking-tight mt-[-2px]">Create New Admission</span>
            </div>
          </div>
          <div className="flex items-center gap-4">
             <div className="flex flex-col items-end mr-6">
                <span className="text-[10px] font-black uppercase tracking-widest opacity-60">Registrar</span>
                <span className="text-sm font-bold">Tarun Account</span>
             </div>
             <Button 
                onClick={handleSubmit(onSubmit)}
                className="bg-orange-500 hover:bg-orange-600 text-white rounded-xl px-10 py-3 text-sm font-black uppercase shadow-lg shadow-orange-500/20 transition-all hover:-translate-y-0.5 active:translate-y-0"
              >
                <Save size={18} className="mr-2" />
                Finalize
              </Button>
          </div>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="p-10 space-y-16">
          
          {/* Section 01: Student Personal & Academic Profile (MERGED) */}
          <section className="bg-gray-50/50 rounded-2xl border border-gray-100 p-8 pt-6">
            <div className="flex items-center justify-between mb-8">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-2xl bg-indigo-500 text-white flex items-center justify-center shadow-lg shadow-indigo-500/20">
                  <User size={24} />
                </div>
                <div className="flex flex-col">
                  <h2 className="font-black text-gray-800 text-base uppercase tracking-widest leading-none">Student Profile</h2>
                  <span className="text-[10px] font-bold text-gray-500 uppercase tracking-[0.2em] mt-1">Personal identification & Institutional details</span>
                </div>
              </div>
              <div className="px-5 py-2 bg-white rounded-xl border border-gray-100 text-xs font-black text-indigo-500 shadow-sm uppercase tracking-widest">Section 01</div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-x-8 gap-y-6">
              <div className="md:col-span-2">
                <Input label="Student Name" {...register('studentName')} placeholder="Enter full name" />
              </div>
              <Input label="Date of Birth" type="date" {...register('dob')} />
              <div className="space-y-2">
                <label className="block text-[11px] font-black text-gray-500 uppercase tracking-widest ml-1">Gender</label>
                <div className="grid grid-cols-2 gap-2 h-11 p-1 bg-white border border-gray-100 rounded-xl">
                  <button type="button" className="rounded-lg bg-blue-600 text-white text-xs font-black shadow-sm">Male</button>
                  <button type="button" className="rounded-lg text-gray-500 text-xs font-bold hover:bg-gray-50 transition-colors">Female</button>
                </div>
              </div>
              <Input label="Blood Group" {...register('bloodGroup')} />
              <Input label="Aadhar No." {...register('aadharNo')} />
              <Input label="Roll No" {...register('rollNo')} />
              <Select label="Category" options={Constants.CATEGORIES} {...register('category')} />
              <Select label="Caste" options={Constants.CASTES} {...register('caste')} />
              <Input label="Height" {...register('height')} />
              <Input label="Weight" {...register('weight')} />

              {/* Academic Details - Placed after student profile as requested */}
              <Input label="ID NO." {...register('idNo')} disabled className="text-rose-500 font-black bg-white/50 border-rose-100" />
              <Input label="PEN No." {...register('penNo')} placeholder="eg. PEN-2024-001" />
              <Select label="Admission Class" options={Constants.ADMISSION_CLASSES} {...register('admissionClass')} />
              <Select label="Class" options={Constants.CLASSES} {...register('class')} />
              <Select label="Section" options={Constants.SECTIONS} {...register('section')} />
              <Input label="Admission No." {...register('admissionNo')} disabled className="text-rose-500 font-black bg-white/50 border-rose-100" />
              <Input label="Date of Admission" type="date" {...register('admissionDate')} />
              <Select label="House" options={Constants.HOUSES} {...register('house')} />
              <Input label="Student Type" {...register('studentType')} />
              <Select label="Sibling" options={[{value: '', label: 'Select Some Options'}]} {...register('sibling')} />
              <Input label="Location" {...register('location')} placeholder="none" />
              <Input label="Bus Route" {...register('busRoute')} placeholder="Bus" />
              <Input label="Bus Detail" {...register('busDetail')} placeholder="none" />
              <Input label="Hostel" {...register('hostel')} placeholder="Hostel" />
              <Input label="Hostel Type" {...register('hostelType')} placeholder="None" />
              <Input label="SSSMID" {...register('sssmid')} />
            </div>
          </section>

          {/* Section 02: Parental & Contact */}
          <section className="bg-gray-50/50 rounded-2xl border border-gray-100 p-8 pt-6">
            <div className="flex items-center justify-between mb-8">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-2xl bg-amber-500 text-white flex items-center justify-center shadow-lg shadow-amber-500/20">
                  <UsersIcon size={24} />
                </div>
                <div className="flex flex-col">
                  <h2 className="font-black text-gray-800 text-base uppercase tracking-widest leading-none">Parental Details</h2>
                  <span className="text-[10px] font-bold text-gray-500 uppercase tracking-[0.2em] mt-1">Guardian contact & residential info</span>
                </div>
              </div>
              <div className="px-5 py-2 bg-white rounded-xl border border-gray-100 text-xs font-black text-amber-500 shadow-sm uppercase tracking-widest">Section 02</div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-6">
              <Input label="Father's Name" {...register('fathersName')} />
              <Input label="Father's Occupation" {...register('fathersOccupation')} />
              <Input label="Mother's Name" {...register('mothersName')} />
              <Input label="Mobile No" type="tel" {...register('mobileNo')} />
              <Input label="E-mail Id" type="email" {...register('emailId')} />
              <Input label="Discount Mode" {...register('discountMode')} />
              <Input label="Short Add." {...register('shortAdd')} />
              <Input label="App Password" {...register('password')} disabled className="bg-white/50 text-rose-500 font-black border-rose-100" />
              
              <div className="lg:col-span-2 space-y-2">
                <label className="block text-[11px] font-black text-gray-500 uppercase tracking-widest ml-1">Residential Address</label>
                <textarea 
                  {...register('address')} 
                  rows={3}
                  className="w-full px-5 py-4 rounded-xl border border-gray-100 bg-white font-medium text-sm focus:ring-4 focus:ring-blue-600/10 transition-all outline-none"
                  placeholder="Full address details here..."
                />
              </div>

              <div className="lg:col-span-2 flex items-center gap-5 p-6 bg-white border border-gray-100 rounded-3xl h-[78px] shadow-sm">
                <div className="relative flex items-center">
                  <input 
                    type="checkbox" 
                    {...register('isBPL')} 
                    className="w-6 h-6 rounded-lg border-blue-200 text-blue-600 focus:ring-blue-500 cursor-pointer transition-all" 
                  />
                </div>
                <div className="flex flex-col">
                  <span className="text-xs font-black text-blue-600 uppercase tracking-widest">BPL Category</span>
                  <span className="text-[11px] text-gray-500 font-bold opacity-60">Verified poverty line status admission</span>
                </div>
              </div>
            </div>
          </section>

          {/* Section 03: Documents Upload */}
          <section className="bg-gray-50/50 rounded-2xl border border-gray-100 p-8 pt-6">
            <div className="flex items-center justify-between mb-8">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-2xl bg-emerald-500 text-white flex items-center justify-center shadow-lg shadow-emerald-500/20">
                  <ImageIcon size={24} />
                </div>
                <div className="flex flex-col">
                  <h2 className="font-black text-gray-800 text-base uppercase tracking-widest leading-none">Final Documents</h2>
                  <span className="text-[10px] font-bold text-gray-500 uppercase tracking-[0.2em] mt-1">Upload verified attachments</span>
                </div>
              </div>
              <div className="px-5 py-2 bg-white rounded-xl border border-gray-100 text-xs font-black text-emerald-500 shadow-sm uppercase tracking-widest">Section 03</div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {['Photo', 'TC', 'Parents Photo', 'Adhar Photo'].map((label) => (
                <div 
                  key={label} 
                  className={cn(
                    "group relative bg-white border-2 border-dashed p-8 rounded-[2rem] flex flex-col items-center justify-center gap-4 transition-all duration-300",
                    uploadedFiles[label]?.error 
                      ? "border-rose-300 bg-rose-50" 
                      : uploadedFiles[label] 
                        ? "border-emerald-300 bg-emerald-50/50 shadow-inner" 
                        : "border-gray-100 hover:border-blue-600 hover:bg-blue-50/10 hover:shadow-xl"
                  )}
                >
                  <div className={cn(
                    "w-16 h-16 rounded-3xl shadow-sm flex items-center justify-center transition-all duration-300",
                    uploadedFiles[label]?.error 
                      ? "bg-rose-500 text-white" 
                      : uploadedFiles[label] 
                        ? "bg-emerald-500 text-white" 
                        : "bg-gray-50 text-gray-400 group-hover:text-blue-600"
                  )}>
                    {uploadedFiles[label]?.error ? <AlertCircle size={32} /> : uploadedFiles[label] ? <CheckCircle2 size={32} /> : <ImageIcon size={32} />}
                  </div>
                  
                  <div className="text-center space-y-1">
                    <span className={cn(
                      "text-[11px] font-black uppercase tracking-[0.2em] block",
                      uploadedFiles[label]?.error ? "text-rose-600" : uploadedFiles[label] ? "text-emerald-700" : "text-gray-500 group-hover:text-blue-600"
                    )}>{label}</span>
                    <p className="text-[10px] text-gray-400 font-bold italic">Max size: 500 KB</p>
                  </div>

                  {uploadedFiles[label] && (
                    <div className="mt-2 text-center bg-white/50 px-3 py-1 rounded-full border border-current/10">
                      <span className={cn(
                        "text-[10px] font-black truncate max-w-[140px] block",
                        uploadedFiles[label].error ? "text-rose-500" : "text-emerald-600"
                      )}>
                        {uploadedFiles[label].name}
                      </span>
                    </div>
                  )}

                  <input 
                    type="file" 
                    accept="image/*"
                    onChange={(e) => handleFileUpload(e, label)}
                    className="absolute inset-0 opacity-0 cursor-pointer" 
                  />
                </div>
              ))}
            </div>
          </section>

          <div className="pt-10 border-t border-gray-100 flex justify-end gap-4">
             <Button 
               variant="outline" 
               className="px-10 h-14 border-gray-200 text-gray-500 font-black uppercase tracking-widest text-xs hover:bg-gray-50 cursor-pointer"
               onClick={() => window.location.reload()}
             >
               Discard
             </Button>
             <Button 
               onClick={handleSubmit(onSubmit)}
               className="bg-blue-600 hover:bg-blue-700 text-white px-14 h-14 shadow-2xl shadow-blue-500/20 font-black uppercase text-xs tracking-[0.2em] cursor-pointer"
             >
               Finalize Admission
             </Button>
          </div>
        </form>
      </div>
    </div>
  );
}