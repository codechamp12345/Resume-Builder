import React, { useState, useRef } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import html2pdf from 'html2pdf.js';
import { trackResume } from '../services/api';
import SimpleTemplate from '../components/templates/SimpleTemplate';
import ProfessionalTemplate from '../components/templates/ProfessionalTemplate';
import CVTemplate from '../components/templates/CVTemplate';

const ResumeBuilder = () => {
    const { template } = useParams();
    const navigate = useNavigate();
    const resumeRef = useRef();

    const [formData, setFormData] = useState({
        fullName: '',
        phone: '',
        email: '',
        address: '',
        objective: '',
        education: [{ degree: '', institution: '', year: '' }],
        experience: [{ title: '', company: '', duration: '', description: '' }],
        skills: '',
        projects: [{ name: '', description: '' }],
        certifications: '',
        socialLinks: { github: '', linkedin: '', telegram: '', portfolio: '' },
        photo: null,
        color: '#4F46E5'
    });

    const [showPreview, setShowPreview] = useState(false);
    const [error, setError] = useState('');

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handlePhotoUpload = (e) => {
        const file = e.target.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onloadend = () => {
                setFormData({ ...formData, photo: reader.result });
            };
            reader.readAsDataURL(file);
        }
    };

    const handleGenerate = async () => {
        setError('');

        // CV template validation
        if (template === 'CV') {
            if (!formData.photo) {
                setError('Photo is mandatory for CV template');
                return;
            }
            if (!formData.socialLinks.github || !formData.socialLinks.linkedin ||
                !formData.socialLinks.telegram) {
                setError('All social links (GitHub, LinkedIn, Telegram) are required for CV template');
                return;
            }
        }

        try {
            await trackResume(template);
            setShowPreview(true);
        } catch (err) {
            setError('Failed to generate resume');
        }
    };

    const handleDownload = () => {
        const element = resumeRef.current;
        const opt = {
            margin: 0,
            filename: `resume_${Date.now()}.pdf`,
            image: { type: 'jpeg', quality: 0.98 },
            html2canvas: { scale: 2 },
            jsPDF: { unit: 'in', format: 'a4', orientation: 'portrait' }
        };
        html2pdf().set(opt).from(element).save();
    };

    const renderTemplate = () => {
        const props = { data: formData };
        switch (template) {
            case 'Simple':
                return <SimpleTemplate {...props} />;
            case 'Professional':
                return <ProfessionalTemplate {...props} />;
            case 'CV':
                return <CVTemplate {...props} />;
            default:
                return <SimpleTemplate {...props} />;
        }
    };

    if (showPreview) {
        return (
            <div className="min-h-screen bg-gray-100 py-8">
                <div className="container mx-auto px-4">
                    <div className="flex justify-between items-center mb-6">
                        <h2 className="text-2xl font-bold">Resume Preview</h2>
                        <div className="space-x-4">
                            <button
                                onClick={handleDownload}
                                className="bg-green-600 text-white px-6 py-2 rounded-lg hover:bg-green-700"
                            >
                                Download PDF
                            </button>
                            <button
                                onClick={() => setShowPreview(false)}
                                className="bg-gray-600 text-white px-6 py-2 rounded-lg hover:bg-gray-700"
                            >
                                Edit
                            </button>
                            <button
                                onClick={() => navigate('/')}
                                className="bg-primary text-white px-6 py-2 rounded-lg hover:bg-indigo-700"
                            >
                                Home
                            </button>
                        </div>
                    </div>
                    <div ref={resumeRef} className="bg-white shadow-lg mx-auto" style={{ maxWidth: '210mm' }}>
                        {renderTemplate()}
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gray-100 py-8">
            <div className="container mx-auto px-4 max-w-4xl">
                <div className="bg-white rounded-xl shadow-lg p-8">
                    <div className="flex justify-between items-center mb-6">
                        <h2 className="text-3xl font-bold">{template} Template</h2>
                        <button
                            onClick={() => navigate('/')}
                            className="text-gray-600 hover:text-gray-900"
                        >
                            ← Back
                        </button>
                    </div>

                    {error && (
                        <div className="bg-red-50 text-red-600 p-3 rounded-lg mb-4">
                            {error}
                        </div>
                    )}

                    <form className="space-y-6">
                        {/* Personal Info */}
                        <div className="grid md:grid-cols-2 gap-4">
                            <div>
                                <label className="block text-sm font-medium mb-1">Full Name *</label>
                                <input
                                    type="text"
                                    name="fullName"
                                    required
                                    value={formData.fullName}
                                    onChange={handleChange}
                                    className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-primary outline-none"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium mb-1">Phone *</label>
                                <input
                                    type="tel"
                                    name="phone"
                                    required
                                    value={formData.phone}
                                    onChange={handleChange}
                                    className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-primary outline-none"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium mb-1">Email *</label>
                                <input
                                    type="email"
                                    name="email"
                                    required
                                    value={formData.email}
                                    onChange={handleChange}
                                    className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-primary outline-none"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium mb-1">Address</label>
                                <input
                                    type="text"
                                    name="address"
                                    value={formData.address}
                                    onChange={handleChange}
                                    className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-primary outline-none"
                                />
                            </div>
                        </div>

                        {/* Photo Upload */}
                        {(template === 'Professional' || template === 'CV') && (
                            <div>
                                <label className="block text-sm font-medium mb-1">
                                    Photo {template === 'CV' && '*'}
                                </label>
                                <input
                                    type="file"
                                    accept="image/*"
                                    onChange={handlePhotoUpload}
                                    className="w-full px-4 py-2 border rounded-lg"
                                />
                            </div>
                        )}

                        {/* Color Picker */}
                        {(template === 'Professional' || template === 'CV') && (
                            <div>
                                <label className="block text-sm font-medium mb-1">Theme Color</label>
                                <input
                                    type="color"
                                    name="color"
                                    value={formData.color}
                                    onChange={handleChange}
                                    className="h-10 w-20 border rounded-lg cursor-pointer"
                                />
                            </div>
                        )}

                        {/* Objective */}
                        <div>
                            <label className="block text-sm font-medium mb-1">Objective / Summary</label>
                            <textarea
                                name="objective"
                                rows={3}
                                value={formData.objective}
                                onChange={handleChange}
                                className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-primary outline-none resize-none"
                            />
                        </div>

                        {/* Skills */}
                        <div>
                            <label className="block text-sm font-medium mb-1">Skills (comma separated)</label>
                            <input
                                type="text"
                                name="skills"
                                value={formData.skills}
                                onChange={handleChange}
                                placeholder="JavaScript, React, Node.js"
                                className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-primary outline-none"
                            />
                        </div>

                        {/* Social Links */}
                        {(template === 'Professional' || template === 'CV') && (
                            <div>
                                <label className="block text-sm font-medium mb-2">
                                    Social Links {template === 'CV' && '*'}
                                </label>
                                <div className="grid md:grid-cols-2 gap-4">
                                    <input
                                        type="url"
                                        placeholder="GitHub URL"
                                        value={formData.socialLinks.github}
                                        onChange={(e) => setFormData({
                                            ...formData,
                                            socialLinks: { ...formData.socialLinks, github: e.target.value }
                                        })}
                                        className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-primary outline-none"
                                    />
                                    <input
                                        type="url"
                                        placeholder="LinkedIn URL"
                                        value={formData.socialLinks.linkedin}
                                        onChange={(e) => setFormData({
                                            ...formData,
                                            socialLinks: { ...formData.socialLinks, linkedin: e.target.value }
                                        })}
                                        className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-primary outline-none"
                                    />
                                    <input
                                        type="url"
                                        placeholder="Telegram"
                                        value={formData.socialLinks.telegram}
                                        onChange={(e) => setFormData({
                                            ...formData,
                                            socialLinks: { ...formData.socialLinks, telegram: e.target.value }
                                        })}
                                        className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-primary outline-none"
                                    />
                                    <input
                                        type="url"
                                        placeholder="Portfolio URL"
                                        value={formData.socialLinks.portfolio}
                                        onChange={(e) => setFormData({
                                            ...formData,
                                            socialLinks: { ...formData.socialLinks, portfolio: e.target.value }
                                        })}
                                        className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-primary outline-none"
                                    />
                                </div>
                            </div>
                        )}

                        <button
                            type="button"
                            onClick={handleGenerate}
                            className="w-full bg-primary text-white py-3 rounded-lg text-lg hover:bg-indigo-700 transition"
                        >
                            Generate Resume
                        </button>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default ResumeBuilder;
