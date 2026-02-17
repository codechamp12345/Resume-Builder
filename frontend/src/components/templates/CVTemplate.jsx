import React from 'react';

const CVTemplate = ({ data }) => {
    const themeColor = data.color || '#4F46E5';

    return (
        <div className="flex bg-white" style={{ minHeight: '297mm' }}>
            {/* Left Sidebar */}
            <div className="w-1/3 text-white p-8" style={{ backgroundColor: themeColor }}>
                {/* Photo */}
                {data.photo && (
                    <div className="mb-6">
                        <img
                            src={data.photo}
                            alt="Profile"
                            className="w-full rounded-lg object-cover"
                            style={{ maxHeight: '250px' }}
                        />
                    </div>
                )}

                {/* Contact */}
                <div className="mb-6">
                    <h2 className="text-xl font-bold mb-3 border-b-2 border-white pb-2">CONTACT</h2>
                    <div className="space-y-2 text-sm">
                        <div className="break-words">{data.phone}</div>
                        <div className="break-words">{data.email}</div>
                        {data.address && <div className="break-words">{data.address}</div>}
                    </div>
                </div>

                {/* Social Links */}
                <div className="mb-6">
                    <h2 className="text-xl font-bold mb-3 border-b-2 border-white pb-2">SOCIAL</h2>
                    <div className="space-y-2 text-sm">
                        {data.socialLinks.github && (
                            <div className="break-words">
                                <div className="font-semibold">GitHub</div>
                                <div className="opacity-90">{data.socialLinks.github}</div>
                            </div>
                        )}
                        {data.socialLinks.linkedin && (
                            <div className="break-words">
                                <div className="font-semibold">LinkedIn</div>
                                <div className="opacity-90">{data.socialLinks.linkedin}</div>
                            </div>
                        )}
                        {data.socialLinks.telegram && (
                            <div className="break-words">
                                <div className="font-semibold">Telegram</div>
                                <div className="opacity-90">{data.socialLinks.telegram}</div>
                            </div>
                        )}
                        {data.socialLinks.portfolio && (
                            <div className="break-words">
                                <div className="font-semibold">Portfolio</div>
                                <div className="opacity-90">{data.socialLinks.portfolio}</div>
                            </div>
                        )}
                    </div>
                </div>

                {/* Skills */}
                {data.skills && (
                    <div className="mb-6">
                        <h2 className="text-xl font-bold mb-3 border-b-2 border-white pb-2">SKILLS</h2>
                        <div className="space-y-1 text-sm">
                            {data.skills.split(',').map((skill, idx) => (
                                <div key={idx}>• {skill.trim()}</div>
                            ))}
                        </div>
                    </div>
                )}

                {/* Certifications */}
                {data.certifications && (
                    <div>
                        <h2 className="text-xl font-bold mb-3 border-b-2 border-white pb-2">CERTIFICATIONS</h2>
                        <p className="text-sm">{data.certifications}</p>
                    </div>
                )}
            </div>

            {/* Right Content */}
            <div className="w-2/3 p-8">
                {/* Name */}
                <div className="mb-6">
                    <h1 className="text-4xl font-bold mb-2" style={{ color: themeColor }}>
                        {data.fullName || 'Your Name'}
                    </h1>
                    <div className="h-1 w-20 rounded" style={{ backgroundColor: themeColor }}></div>
                </div>

                {/* Objective */}
                {data.objective && (
                    <div className="mb-6">
                        <h2 className="text-2xl font-bold mb-3" style={{ color: themeColor }}>
                            Professional Profile
                        </h2>
                        <p className="text-gray-700 leading-relaxed">{data.objective}</p>
                    </div>
                )}

                {/* Experience */}
                <div className="mb-6">
                    <h2 className="text-2xl font-bold mb-3" style={{ color: themeColor }}>
                        Work Experience
                    </h2>
                    {data.experience.map((exp, idx) => (
                        <div key={idx} className="mb-4">
                            <h3 className="text-lg font-semibold">{exp.title || 'Job Title'}</h3>
                            <div className="text-gray-600 mb-1">
                                {exp.company || 'Company'} | {exp.duration || 'Duration'}
                            </div>
                            <p className="text-gray-700 text-sm">{exp.description}</p>
                        </div>
                    ))}
                </div>

                {/* Education */}
                <div className="mb-6">
                    <h2 className="text-2xl font-bold mb-3" style={{ color: themeColor }}>
                        Education
                    </h2>
                    {data.education.map((edu, idx) => (
                        <div key={idx} className="mb-3">
                            <h3 className="text-lg font-semibold">{edu.degree || 'Degree'}</h3>
                            <div className="text-gray-600">
                                {edu.institution || 'Institution'} | {edu.year || 'Year'}
                            </div>
                        </div>
                    ))}
                </div>

                {/* Projects */}
                {data.projects[0]?.name && (
                    <div>
                        <h2 className="text-2xl font-bold mb-3" style={{ color: themeColor }}>
                            Projects
                        </h2>
                        {data.projects.map((proj, idx) => (
                            <div key={idx} className="mb-3">
                                <h3 className="font-semibold">{proj.name}</h3>
                                <p className="text-gray-700 text-sm">{proj.description}</p>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
};

export default CVTemplate;
