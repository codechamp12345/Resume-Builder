import React from 'react';

const SimpleTemplate = ({ data }) => {
    return (
        <div className="p-12 bg-white" style={{ minHeight: '297mm' }}>
            {/* Header */}
            <div className="text-center mb-8">
                <h1 className="text-4xl font-bold mb-2">{data.fullName || 'Your Name'}</h1>
                <div className="text-gray-600 space-x-4">
                    <span>{data.phone}</span>
                    <span>•</span>
                    <span>{data.email}</span>
                    {data.address && (
                        <>
                            <span>•</span>
                            <span>{data.address}</span>
                        </>
                    )}
                </div>
            </div>

            {/* Objective */}
            {data.objective && (
                <div className="mb-6">
                    <h2 className="text-xl font-bold mb-2 border-b-2 border-gray-300 pb-1">OBJECTIVE</h2>
                    <p className="text-gray-700">{data.objective}</p>
                </div>
            )}

            {/* Skills */}
            {data.skills && (
                <div className="mb-6">
                    <h2 className="text-xl font-bold mb-2 border-b-2 border-gray-300 pb-1">SKILLS</h2>
                    <p className="text-gray-700">{data.skills}</p>
                </div>
            )}

            {/* Education */}
            <div className="mb-6">
                <h2 className="text-xl font-bold mb-2 border-b-2 border-gray-300 pb-1">EDUCATION</h2>
                {data.education.map((edu, idx) => (
                    <div key={idx} className="mb-3">
                        <div className="font-semibold">{edu.degree || 'Degree'}</div>
                        <div className="text-gray-600">{edu.institution || 'Institution'} • {edu.year || 'Year'}</div>
                    </div>
                ))}
            </div>

            {/* Experience */}
            <div className="mb-6">
                <h2 className="text-xl font-bold mb-2 border-b-2 border-gray-300 pb-1">EXPERIENCE</h2>
                {data.experience.map((exp, idx) => (
                    <div key={idx} className="mb-3">
                        <div className="font-semibold">{exp.title || 'Job Title'}</div>
                        <div className="text-gray-600">{exp.company || 'Company'} • {exp.duration || 'Duration'}</div>
                        <p className="text-gray-700 mt-1">{exp.description}</p>
                    </div>
                ))}
            </div>

            {/* Projects */}
            {data.projects[0]?.name && (
                <div className="mb-6">
                    <h2 className="text-xl font-bold mb-2 border-b-2 border-gray-300 pb-1">PROJECTS</h2>
                    {data.projects.map((proj, idx) => (
                        <div key={idx} className="mb-3">
                            <div className="font-semibold">{proj.name}</div>
                            <p className="text-gray-700">{proj.description}</p>
                        </div>
                    ))}
                </div>
            )}

            {/* Certifications */}
            {data.certifications && (
                <div className="mb-6">
                    <h2 className="text-xl font-bold mb-2 border-b-2 border-gray-300 pb-1">CERTIFICATIONS</h2>
                    <p className="text-gray-700">{data.certifications}</p>
                </div>
            )}
        </div>
    );
};

export default SimpleTemplate;
