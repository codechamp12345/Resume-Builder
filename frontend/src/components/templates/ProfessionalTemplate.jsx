import React from 'react';

const ProfessionalTemplate = ({ data }) => {
    const themeColor = data.color || '#4F46E5';

    return (
        <div className="bg-white" style={{ minHeight: '297mm' }}>
            {/* Header */}
            <div className="p-12 text-white" style={{ backgroundColor: themeColor }}>
                <div className="flex items-center gap-6">
                    {data.photo && (
                        <img
                            src={data.photo}
                            alt="Profile"
                            className="w-32 h-32 rounded-full object-cover border-4 border-white"
                        />
                    )}
                    <div>
                        <h1 className="text-4xl font-bold mb-2">{data.fullName || 'Your Name'}</h1>
                        <div className="space-y-1">
                            <div>{data.phone} • {data.email}</div>
                            {data.address && <div>{data.address}</div>}
                        </div>
                    </div>
                </div>
            </div>

            <div className="p-12">
                {/* Objective */}
                {data.objective && (
                    <div className="mb-6">
                        <h2 className="text-2xl font-bold mb-3" style={{ color: themeColor }}>
                            Professional Summary
                        </h2>
                        <p className="text-gray-700 leading-relaxed">{data.objective}</p>
                    </div>
                )}

                {/* Skills */}
                {data.skills && (
                    <div className="mb-6">
                        <h2 className="text-2xl font-bold mb-3" style={{ color: themeColor }}>Skills</h2>
                        <div className="flex flex-wrap gap-2">
                            {data.skills.split(',').map((skill, idx) => (
                                <span
                                    key={idx}
                                    className="px-3 py-1 rounded-full text-sm text-white"
                                    style={{ backgroundColor: themeColor }}
                                >
                                    {skill.trim()}
                                </span>
                            ))}
                        </div>
                    </div>
                )}

                {/* Experience */}
                <div className="mb-6">
                    <h2 className="text-2xl font-bold mb-3" style={{ color: themeColor }}>Experience</h2>
                    {data.experience.map((exp, idx) => (
                        <div key={idx} className="mb-4 border-l-4 pl-4" style={{ borderColor: themeColor }}>
                            <h3 className="text-lg font-semibold">{exp.title || 'Job Title'}</h3>
                            <div className="text-gray-600 mb-1">
                                {exp.company || 'Company'} • {exp.duration || 'Duration'}
                            </div>
                            <p className="text-gray-700">{exp.description}</p>
                        </div>
                    ))}
                </div>

                {/* Education */}
                <div className="mb-6">
                    <h2 className="text-2xl font-bold mb-3" style={{ color: themeColor }}>Education</h2>
                    {data.education.map((edu, idx) => (
                        <div key={idx} className="mb-3">
                            <h3 className="text-lg font-semibold">{edu.degree || 'Degree'}</h3>
                            <div className="text-gray-600">
                                {edu.institution || 'Institution'} • {edu.year || 'Year'}
                            </div>
                        </div>
                    ))}
                </div>

                {/* Social Links */}
                {(data.socialLinks.github || data.socialLinks.linkedin) && (
                    <div className="mb-6">
                        <h2 className="text-2xl font-bold mb-3" style={{ color: themeColor }}>Connect</h2>
                        <div className="space-y-1 text-sm">
                            {data.socialLinks.github && (
                                <div>GitHub: <a href={data.socialLinks.github} className="text-blue-600">{data.socialLinks.github}</a></div>
                            )}
                            {data.socialLinks.linkedin && (
                                <div>LinkedIn: <a href={data.socialLinks.linkedin} className="text-blue-600">{data.socialLinks.linkedin}</a></div>
                            )}
                            {data.socialLinks.telegram && (
                                <div>Telegram: {data.socialLinks.telegram}</div>
                            )}
                            {data.socialLinks.portfolio && (
                                <div>Portfolio: <a href={data.socialLinks.portfolio} className="text-blue-600">{data.socialLinks.portfolio}</a></div>
                            )}
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default ProfessionalTemplate;
