import React from 'react';
import type { ResumeData } from '../types/resume';

interface ResumeTemplateProps {
  data: ResumeData | null;
  templateId?: 'modern-sidebar' | 'classic-ats' | 'modern-executive';
}

export const ResumeTemplate: React.FC<ResumeTemplateProps> = ({ data, templateId = 'modern-sidebar' }) => {
  if (!data) return null;
  const skillsList = data.skills.split(',').map(s => s.trim()).filter(Boolean);

  const renderModernSidebar = () => (
    <div 
      id="resume-pdf-template" 
      className="flex w-[850px] min-h-[1100px] font-sans"
      style={{ backgroundColor: '#ffffff', color: '#1f2937' }}
    >
      <div className="w-[35%] p-8 flex flex-col gap-8 flex-shrink-0" style={{ backgroundColor: '#0f172a', color: '#e2e8f0' }}>
        <div>
          <h1 className="text-3xl font-bold uppercase tracking-wider mb-2 leading-tight" style={{ color: '#ffffff' }}>{data.fullName || 'YOUR NAME'}</h1>
          <p className="text-sm font-medium uppercase tracking-widest" style={{ color: '#4ade80' }}>{data.jobTitle || 'Profession'}</p>
        </div>
        <div>
          <h2 className="text-lg font-bold pb-2 mb-4 uppercase tracking-wider border-b" style={{ color: '#ffffff', borderColor: '#334155' }}>Contact</h2>
          <div className="space-y-4 text-sm">
            {data.location && (<div><p className="font-bold text-xs uppercase mb-1" style={{ color: '#94a3b8' }}>Address</p><p style={{ color: '#e2e8f0' }}>{data.location}</p></div>)}
            {data.phone && (<div><p className="font-bold text-xs uppercase mb-1" style={{ color: '#94a3b8' }}>Phone</p><p style={{ color: '#e2e8f0' }}>{data.phone}</p></div>)}
            {data.email && (<div><p className="font-bold text-xs uppercase mb-1" style={{ color: '#94a3b8' }}>Email</p><p style={{ color: '#e2e8f0' }}>{data.email}</p></div>)}
            {data.links && (
                <div>
                  <p className="font-bold text-xs uppercase mb-1" style={{ color: '#94a3b8' }}>Links</p>
                  <div className="space-y-1">
                    {data.links.split(/[,\n]/).map((link, idx) => {
                      const cleanLink = link.trim();
                      if (!cleanLink) return null;
                      return (
                        <a key={idx} href={cleanLink.startsWith('http') ? cleanLink : `https://${cleanLink}`} target="_blank" rel="noopener noreferrer" className="block break-all leading-tight no-underline hover:underline cursor-pointer" style={{ color: '#4ade80', fontSize: '11px' }}>{cleanLink}</a>
                      );
                    })}
                  </div>
                </div>
              )}
          </div>
        </div>
        {skillsList.length > 0 && (
          <div>
            <h2 className="text-lg font-bold pb-2 mb-4 uppercase tracking-wider border-b" style={{ color: '#ffffff', borderColor: '#334155' }}>Skills</h2>
            <ul className="space-y-2 text-sm">
              {skillsList.map((skill, i) => (
                <li key={i} className="flex items-start gap-2">
                  <span className="mt-[2px] font-bold" style={{ color: '#4ade80' }}>•</span>
                  <span style={{ color: '#e2e8f0' }}>{skill}</span>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
      <div className="w-[65%] p-10 flex flex-col gap-8" style={{ backgroundColor: '#ffffff' }}>
        {data.summary && (<div><p className="text-sm leading-relaxed" style={{ color: '#374151' }}>{data.summary}</p></div>)}
        {data.experience.length > 0 && (
          <div>
            <h2 className="text-xl font-bold pb-2 mb-6 uppercase tracking-wider flex items-center gap-2 border-b-2" style={{ color: '#1e293b', borderColor: '#e2e8f0', borderBottomColor: '#e2e8f0' }}>💼 Work History</h2>
            <div className="space-y-6">
              {data.experience.map(exp => (
                <div key={exp.id}>
                  <div className="flex justify-between items-baseline mb-1">
                    <h3 className="text-md font-bold" style={{ color: '#0f172a' }}>{exp.role}</h3>
                    <span className="text-xs font-bold whitespace-nowrap ml-4" style={{ color: '#64748b' }}>{exp.date}</span>
                  </div>
                  <p className="text-sm font-bold mb-2" style={{ color: '#4ade80' }}>{exp.company}</p>
                  <div className="text-[13px] leading-relaxed whitespace-pre-wrap space-y-2" style={{ color: '#374151' }}>
                    {exp.responsibilities.split('\n').map((line, i) => {
                      const cleanLine = line.replace(/^[•\-\*]\s*/, '').trim();
                      if (!cleanLine) return null;
                      return (
                        <div key={i} className="flex items-start gap-2"><span className="font-bold mt-[1px]" style={{ color: '#94a3b8' }}>•</span><span style={{ color: '#374151' }}>{cleanLine}</span></div>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
        {data.education.length > 0 && (
          <div>
            <h2 className="text-xl font-bold pb-2 mb-6 uppercase tracking-wider flex items-center gap-2 border-b-2" style={{ color: '#1e293b', borderColor: '#e2e8f0', borderBottomColor: '#e2e8f0' }}>🎓 Education</h2>
            <div className="space-y-4">
              {data.education.map(edu => (
                <div key={edu.id} className="flex justify-between items-baseline">
                  <div><h3 className="text-md font-bold" style={{ color: '#0f172a' }}>{edu.degree}</h3><p className="text-sm" style={{ color: '#4b5563' }}>{edu.school}</p></div>
                  <span className="text-xs font-bold whitespace-nowrap ml-4" style={{ color: '#64748b' }}>{edu.date}</span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );

  const renderClassicATS = () => (
    <div id="resume-pdf-template" className="w-[850px] min-h-[1100px] p-12 flex flex-col gap-10 font-serif" style={{ backgroundColor: '#ffffff', color: '#111827' }}>
      <div className="text-center pb-6" style={{ borderBottom: '2px solid #111827' }}>
        <h1 className="text-4xl font-bold uppercase tracking-tight mb-3" style={{ color: '#111827' }}>{data.fullName || 'YOUR NAME'}</h1>
        <div className="flex justify-center flex-wrap gap-4 text-sm font-medium" style={{ color: '#111827' }}>
          <span>{data.location}</span><span>•</span><span>{data.phone}</span><span>•</span><span className="font-semibold">{data.email}</span>
        </div>
      </div>
      {data.summary && (
        <section>
          <h2 className="text-lg font-bold uppercase mb-3 tracking-wide" style={{ borderBottom: '1px solid #d1d5db', color: '#111827' }}>Professional Summary</h2>
          <p className="text-[14px] leading-relaxed italic" style={{ color: '#1f2937' }}>{data.summary}</p>
        </section>
      )}
      {data.experience.length > 0 && (
        <section>
          <h2 className="text-lg font-bold uppercase mb-4 tracking-wide" style={{ borderBottom: '1px solid #d1d5db', color: '#111827' }}>Professional Experience</h2>
          <div className="space-y-6">
            {data.experience.map(exp => (
              <div key={exp.id}>
                <div className="flex justify-between items-baseline mb-1">
                  <h3 className="text-base font-bold" style={{ color: '#111827' }}>{exp.company}</h3>
                  <span className="text-sm font-semibold" style={{ color: '#111827' }}>{exp.date}</span>
                </div>
                <p className="text-sm font-bold italic mb-2" style={{ color: '#374151' }}>{exp.role}</p>
                <ul className="list-disc ml-5 space-y-1">
                  {exp.responsibilities.split('\n').map((line, i) => {
                    const cleanLine = line.replace(/^[•\-\*]\s*/, '').trim();
                    if (!cleanLine) return null;
                    return (<li key={i} className="text-[13px] leading-tight" style={{ color: '#1f2937' }}>{cleanLine}</li>);
                  })}
                </ul>
              </div>
            ))}
          </div>
        </section>
      )}
      {data.education.length > 0 && (
        <section>
          <h2 className="text-lg font-bold uppercase mb-4 tracking-wide" style={{ borderBottom: '1px solid #d1d5db', color: '#111827' }}>Education</h2>
          <div className="space-y-4">
            {data.education.map(edu => (
              <div key={edu.id} className="flex justify-between items-baseline">
                <div><h3 className="text-sm font-bold" style={{ color: '#111827' }}>{edu.school}</h3><p className="text-[13px] italic" style={{ color: '#374151' }}>{edu.degree}</p></div>
                <span className="text-sm font-semibold" style={{ color: '#111827' }}>{edu.date}</span>
              </div>
            ))}
          </div>
        </section>
      )}
      {skillsList.length > 0 && (
        <section>
          <h2 className="text-lg font-bold uppercase mb-3 tracking-wide" style={{ borderBottom: '1px solid #d1d5db', color: '#111827' }}>Skills & Core Competencies</h2>
          <p className="text-[13px] leading-relaxed" style={{ color: '#111827' }}><span className="font-bold">Technical Skills: </span>{skillsList.join(' • ')}</p>
        </section>
      )}
    </div>
  );

  const renderModernExecutive = () => (
    <div id="resume-pdf-template" className="w-[850px] min-h-[1100px] flex flex-col font-sans" style={{ backgroundColor: '#ffffff', color: '#111827' }}>
      <div className="h-4 w-full" style={{ backgroundColor: '#ef4444' }}></div>
      <div className="p-12 flex flex-col gap-8">
        <div className="flex justify-between items-start">
          <div className="max-w-md">
            <h1 className="text-4xl font-black uppercase tracking-tighter mb-2" style={{ color: '#000000' }}>{data.fullName || 'YOUR NAME'}</h1>
            <p className="text-lg font-bold tracking-widest uppercase" style={{ color: '#ef4444' }}>{data.jobTitle || 'Profession'}</p>
          </div>
          <div className="text-right text-xs font-mono space-y-1" style={{ color: '#94a3b8' }}>
            <p>{data.email}</p><p>{data.phone}</p><p>{data.location}</p>
          </div>
        </div>
        {data.summary && (<div className="p-6" style={{ backgroundColor: '#f9fafb', borderLeft: '4px solid #ef4444' }}><p className="text-sm leading-relaxed font-medium italic" style={{ color: '#374151' }}>{data.summary}</p></div>)}
        <div className="grid grid-cols-3 gap-10">
          <div className="col-span-2 flex flex-col gap-8">
            {data.experience.length > 0 && (
              <section>
                <h2 className="text-sm font-black uppercase tracking-widest w-fit pb-1 mb-6" style={{ color: '#111827', borderBottom: '2px solid #ef4444' }}>Experience</h2>
                <div className="space-y-8">
                  {data.experience.map(exp => (
                    <div key={exp.id}>
                      <div className="flex justify-between items-baseline mb-2">
                        <h3 className="text-md font-bold uppercase" style={{ color: '#111827' }}>{exp.role}</h3>
                        <span className="text-xs font-mono px-2 py-1 rounded" style={{ backgroundColor: '#f3f4f6', color: '#111827' }}>{exp.date}</span>
                      </div>
                      <p className="text-xs font-black mb-3 tracking-widest uppercase" style={{ color: '#ef4444' }}>{exp.company}</p>
                      <div className="space-y-2">
                        {exp.responsibilities.split('\n').map((line, i) => {
                          const cleanLine = line.replace(/^[•\-\*]\s*/, '').trim();
                          if (!cleanLine) return null;
                          return (<div key={i} className="flex gap-3 text-[13px] leading-snug"><span style={{ color: '#ef4444', fontWeight: 'bold' }}>/</span><span style={{ color: '#111827' }}>{cleanLine}</span></div>);
                        })}
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            )}
          </div>
          <div className="flex flex-col gap-8">
             {skillsList.length > 0 && (
              <section>
                <h2 className="text-sm font-black uppercase tracking-widest w-fit pb-1 mb-6" style={{ color: '#111827', borderBottom: '2px solid #ef4444' }}>Expertise</h2>
                <div className="flex flex-wrap gap-2">{skillsList.map((skill, i) => (<span key={i} className="text-[11px] font-bold uppercase tracking-wider px-3 py-1" style={{ backgroundColor: '#111827', color: '#ffffff' }}>{skill}</span>))}</div>
              </section>
            )}
            {data.education.length > 0 && (
              <section>
                <h2 className="text-sm font-black uppercase tracking-widest w-fit pb-1 mb-6" style={{ color: '#111827', borderBottom: '2px solid #ef4444' }}>Education</h2>
                <div className="space-y-4">
                  {data.education.map(edu => (
                    <div key={edu.id}>
                      <h3 className="text-[12px] font-bold uppercase" style={{ color: '#111827' }}>{edu.degree}</h3>
                      <p className="text-[11px]" style={{ color: '#6b7280' }}>{edu.school}</p>
                      <p className="text-[10px] font-mono mt-1" style={{ color: '#ef4444' }}>{edu.date}</p>
                    </div>
                  ))}
                </div>
              </section>
            )}
          </div>
        </div>
      </div>
    </div>
  );

  const getTemplate = () => {
    switch (templateId) {
      case 'modern-sidebar': return renderModernSidebar();
      case 'classic-ats': return renderClassicATS();
      case 'modern-executive': return renderModernExecutive();
      default: return renderModernSidebar();
    }
  };

  return (
    <div className="mt-12 flex justify-center overflow-x-auto pb-12">
      <div className="shadow-2xl scale-75 origin-top sm:scale-100">
        {getTemplate()}
      </div>
    </div>
  );
};
