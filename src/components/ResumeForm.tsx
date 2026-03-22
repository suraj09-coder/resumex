import React from 'react';
import { Plus, Trash2 } from 'lucide-react';
import type { ResumeData, WorkExperience, Education } from '../types/resume';

interface Props {
  data: ResumeData;
  onChange: (data: ResumeData) => void;
}

export const ResumeForm: React.FC<Props> = ({ data, onChange }) => {
  const updateField = (field: keyof ResumeData, value: any) => {
    onChange({ ...data, [field]: value });
  };

  const addExperience = () => {
    const newExp: WorkExperience = { id: Date.now().toString(), company: '', role: '', date: '', responsibilities: '' };
    updateField('experience', [...data.experience, newExp]);
  };

  const updateExperience = (id: string, field: keyof WorkExperience, value: string) => {
    updateField('experience', data.experience.map(e => e.id === id ? { ...e, [field]: value } : e));
  };

  const removeExperience = (id: string) => {
    updateField('experience', data.experience.filter(e => e.id !== id));
  };

  const addEducation = () => {
    const newEdu: Education = { id: Date.now().toString(), school: '', degree: '', date: '' };
    updateField('education', [...data.education, newEdu]);
  };

  const updateEducation = (id: string, field: keyof Education, value: string) => {
    updateField('education', data.education.map(e => e.id === id ? { ...e, [field]: value } : e));
  };

  const removeEducation = (id: string) => {
    updateField('education', data.education.filter(e => e.id !== id));
  };

  return (
    <div className="w-full space-y-8 text-left">
      {/* Personal Info */}
      <div className="space-y-4">
        <h3 className="text-xl font-bold text-white border-b border-white/10 pb-2">Personal Information</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <input type="text" placeholder="Full Name" value={data.fullName} onChange={e => updateField('fullName', e.target.value)} className="input-field" />
          <input type="text" placeholder="Job Title" value={data.jobTitle} onChange={e => updateField('jobTitle', e.target.value)} className="input-field" />
          <input type="email" placeholder="Email Address" value={data.email} onChange={e => updateField('email', e.target.value)} className="input-field" />
          <input type="tel" placeholder="Phone Number" value={data.phone} onChange={e => updateField('phone', e.target.value)} className="input-field" />
          <input type="text" placeholder="Location (e.g. San Francisco, CA)" value={data.location} onChange={e => updateField('location', e.target.value)} className="input-field" />
          <input type="text" placeholder="Links (LinkedIn, GitHub)" value={data.links} onChange={e => updateField('links', e.target.value)} className="input-field" />
        </div>
      </div>

      {/* Summary */}
      <div className="space-y-4">
        <h3 className="text-xl font-bold text-white border-b border-white/10 pb-2">Professional Summary</h3>
        <textarea rows={3} placeholder="Briefly describe your professional background..." value={data.summary} onChange={e => updateField('summary', e.target.value)} className="input-field" />
      </div>

      {/* Experience */}
      <div className="space-y-4">
        <div className="flex justify-between items-center border-b border-white/10 pb-2">
          <h3 className="text-xl font-bold text-white">Work History</h3>
          <button onClick={addExperience} className="text-brand-neon hover:text-white flex items-center gap-1 text-sm"><Plus className="w-4 h-4"/> Add Job</button>
        </div>
        {data.experience.map((exp) => (
          <div key={exp.id} className="p-5 bg-black/20 rounded-xl border border-white/5 relative group">
            <button onClick={() => removeExperience(exp.id)} className="absolute top-4 right-4 text-brand-red opacity-0 group-hover:opacity-100 transition-opacity hover:text-white"><Trash2 className="w-4 h-4"/></button>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4 pr-6">
              <input type="text" placeholder="Company Name" value={exp.company} onChange={e => updateExperience(exp.id, 'company', e.target.value)} className="input-field" />
              <input type="text" placeholder="Job Title" value={exp.role} onChange={e => updateExperience(exp.id, 'role', e.target.value)} className="input-field" />
              <input type="text" placeholder="Dates (e.g. Jan 2020 - Present)" value={exp.date} onChange={e => updateExperience(exp.id, 'date', e.target.value)} className="input-field" />
            </div>
            <textarea rows={3} placeholder="Raw responsibilities... (The Neural Engine will optimize this for you!)" value={exp.responsibilities} onChange={e => updateExperience(exp.id, 'responsibilities', e.target.value)} className="input-field" />
          </div>
        ))}
        {data.experience.length === 0 && <p className="text-gray-500 italic text-sm">No work experience added yet.</p>}
      </div>

      {/* Education */}
      <div className="space-y-4">
        <div className="flex justify-between items-center border-b border-white/10 pb-2">
          <h3 className="text-xl font-bold text-white">Education</h3>
          <button onClick={addEducation} className="text-brand-neon hover:text-white flex items-center gap-1 text-sm"><Plus className="w-4 h-4"/> Add Education</button>
        </div>
        {data.education.map((edu) => (
          <div key={edu.id} className="p-5 bg-black/20 rounded-xl border border-white/5 relative group">
            <button onClick={() => removeEducation(edu.id)} className="absolute top-4 right-4 text-brand-red opacity-0 group-hover:opacity-100 transition-opacity hover:text-white"><Trash2 className="w-4 h-4"/></button>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pr-6">
              <input type="text" placeholder="School/University" value={edu.school} onChange={e => updateEducation(edu.id, 'school', e.target.value)} className="input-field" />
              <input type="text" placeholder="Degree/Field of Study" value={edu.degree} onChange={e => updateEducation(edu.id, 'degree', e.target.value)} className="input-field" />
              <input type="text" placeholder="Dates (e.g. 2016 - 2020)" value={edu.date} onChange={e => updateEducation(edu.id, 'date', e.target.value)} className="input-field" />
            </div>
          </div>
        ))}
      </div>

      {/* Skills */}
      <div className="space-y-4">
        <h3 className="text-xl font-bold text-white border-b border-white/10 pb-2">Skills</h3>
        <textarea rows={2} placeholder="Typescript, React, Node.js, Project Management... (Comma separated)" value={data.skills} onChange={e => updateField('skills', e.target.value)} className="input-field" />
      </div>
    </div>
  );
};
