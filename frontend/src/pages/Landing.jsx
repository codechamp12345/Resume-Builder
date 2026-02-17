import React, { useState, useEffect, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { getStats } from '../services/api';
import { AuthContext } from '../context/AuthContext';

const Landing = () => {
    const navigate = useNavigate();
    const { user, logout } = useContext(AuthContext);
    const [stats, setStats] = useState({ totalUsers: 0, totalResumesCreated: 0 });
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

    useEffect(() => {
        fetchStats();
    }, []);

    const fetchStats = async () => {
        try {
            const res = await getStats();
            setStats(res.data);
        } catch (error) {
            console.error('Failed to fetch stats');
        }
    };

    const templates = [
        { name: 'Simple', type: 'Simple', desc: 'Clean and minimal design for any profession' },
        { name: 'Professional', type: 'Professional', desc: 'Modern layout with customizable colors' },
        { name: 'CV Type', type: 'CV', desc: 'Comprehensive format for detailed experience' }
    ];

    const handleTemplateSelect = (template) => {
        if (user) {
            navigate(`/builder/${template}`);
        } else {
            navigate('/login', { state: { template } });
        }
    };

    return (
        <div className="min-h-screen bg-white">
            {/* Navbar */}
            <nav className="bg-white border-b border-gray-100 sticky top-0 z-50 backdrop-blur-lg bg-white/90">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex justify-between items-center h-16">
                        {/* Logo */}
                        <div className="flex items-center cursor-pointer" onClick={() => navigate('/')}>
                            <svg className="w-8 h-8 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                            </svg>
                            <span className="ml-2 text-xl font-bold text-gray-900">ResumeBuilder</span>
                        </div>

                        {/* Desktop Menu */}
                        <div className="hidden md:flex items-center space-x-8">
                            <a href="#templates" className="text-gray-600 hover:text-blue-600 text-sm font-medium transition-colors">
                                Templates
                            </a>
                            <a href="#features" className="text-gray-600 hover:text-blue-600 text-sm font-medium transition-colors">
                                Features
                            </a>
                            <button
                                onClick={() => navigate('/feedback')}
                                className="text-gray-600 hover:text-blue-600 text-sm font-medium transition-colors"
                            >
                                Feedback
                            </button>

                            {user ? (
                                <div className="flex items-center space-x-4">
                                    <span className="text-sm text-gray-700">Hi, {user.name}</span>
                                    <button
                                        onClick={logout}
                                        className="px-4 py-2 text-sm font-medium text-gray-700 hover:text-blue-600 transition-colors"
                                    >
                                        Logout
                                    </button>
                                </div>
                            ) : (
                                <div className="flex items-center space-x-4">
                                    <button
                                        onClick={() => navigate('/login')}
                                        className="text-sm font-medium text-gray-700 hover:text-blue-600 transition-colors"
                                    >
                                        Log in
                                    </button>
                                    <button
                                        onClick={() => navigate('/signup')}
                                        className="px-5 py-2.5 text-sm font-medium text-white bg-blue-600 rounded-lg hover:bg-blue-700 shadow-sm hover:shadow-md transition-all"
                                    >
                                        Sign up
                                    </button>
                                </div>
                            )}
                        </div>

                        {/* Mobile Menu Button */}
                        <button
                            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                            className="md:hidden text-gray-700"
                        >
                            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                {mobileMenuOpen ? (
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                                ) : (
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                                )}
                            </svg>
                        </button>
                    </div>

                    {/* Mobile Menu */}
                    {mobileMenuOpen && (
                        <div className="md:hidden py-4 border-t border-gray-100">
                            <div className="space-y-3">
                                <a href="#templates" className="block text-gray-600 hover:text-blue-600 text-sm">
                                    Templates
                                </a>
                                <a href="#features" className="block text-gray-600 hover:text-blue-600 text-sm">
                                    Features
                                </a>
                                <button
                                    onClick={() => navigate('/feedback')}
                                    className="block text-gray-600 hover:text-blue-600 text-sm"
                                >
                                    Feedback
                                </button>
                                {user ? (
                                    <>
                                        <div className="text-sm text-gray-700">Hi, {user.name}</div>
                                        <button
                                            onClick={logout}
                                            className="block w-full text-left text-sm text-gray-700"
                                        >
                                            Logout
                                        </button>
                                    </>
                                ) : (
                                    <>
                                        <button
                                            onClick={() => navigate('/login')}
                                            className="block text-sm text-gray-700"
                                        >
                                            Log in
                                        </button>
                                        <button
                                            onClick={() => navigate('/signup')}
                                            className="block w-full text-left px-4 py-2 text-sm text-white bg-blue-600 rounded-lg"
                                        >
                                            Sign up
                                        </button>
                                    </>
                                )}
                            </div>
                        </div>
                    )}
                </div>
            </nav>

            {/* Hero Section */}
            <section className="relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-blue-50 via-white to-indigo-50"></div>
                <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-20">
                    <div className="text-center max-w-4xl mx-auto">
                        <div className="inline-flex items-center px-2 py-2 bg-blue-50 rounded-full mb-6">
                            <span className="text-sm font-medium text-blue-600">✨ Professional Resume Builder</span>
                        </div>
                        <h1 className="text-5xl md:text-7xl font-bold text-gray-900 mb-6 leading-tight">
                            Build your resume with
                            <span className="text-blue-600"> confidence</span>
                        </h1>
                        <p className="text-xl md:text-2xl text-gray-600 mb-10 leading-relaxed">
                            Create a professional resume in minutes with our easy-to-use builder.
                            Choose from multiple templates and land your dream job.
                        </p>
                        <div className="flex flex-col sm:flex-row gap-4 justify-center">
                            <button
                                onClick={() => document.getElementById('templates').scrollIntoView({ behavior: 'smooth' })}
                                className="px-8 py-4 text-base font-semibold text-white bg-blue-600 rounded-xl hover:bg-blue-700 shadow-lg hover:shadow-xl transition-all transform hover:-translate-y-0.5"
                            >
                                Get started free
                            </button>
                            <button
                                onClick={() => document.getElementById('features').scrollIntoView({ behavior: 'smooth' })}
                                className="px-8 py-4 text-base font-semibold text-gray-700 bg-white border-2 border-gray-200 rounded-xl hover:border-blue-600 hover:text-blue-600 shadow-md hover:shadow-lg transition-all"
                            >
                                See how it works
                            </button>
                        </div>
                    </div>
                </div>
            </section>

            {/* Stats Section */}
            <section className="bg-gradient-to-r from-blue-600 to-indigo-600 py-16">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid md:grid-cols-2 gap-12 max-w-3xl mx-auto text-center">
                        <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-8 border border-white/20">
                            <div className="text-5xl font-bold text-white mb-2">{stats.totalUsers.toLocaleString()}+</div>
                            <div className="text-lg text-blue-100">Happy Users</div>
                        </div>
                        <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-8 border border-white/20">
                            <div className="text-5xl font-bold text-white mb-2">{stats.totalResumesCreated.toLocaleString()}+</div>
                            <div className="text-lg text-blue-100">Resumes Created</div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Templates Section */}
            <section id="templates" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
                <div className="text-center mb-16">
                    <div className="inline-flex items-center px-4 py-2 bg-blue-50 rounded-full mb-4">
                        <span className="text-sm font-medium text-blue-600">Templates</span>
                    </div>
                    <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
                        Choose your perfect template
                    </h2>
                    <p className="text-xl text-gray-600 max-w-2xl mx-auto">
                        Professional designs crafted to help you stand out and land interviews
                    </p>
                </div>
                <div className="grid md:grid-cols-3 gap-8">
                    {templates.map((template, idx) => (
                        <motion.div
                            key={idx}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: idx * 0.1 }}
                            className="bg-white border-2 border-gray-100 rounded-2xl overflow-hidden hover:shadow-2xl hover:border-blue-200 transition-all hover:-translate-y-2 group"
                        >
                            <div className="h-64 bg-gradient-to-br from-gray-50 to-blue-50/30 border-b-2 border-gray-100 flex items-center justify-center p-6 group-hover:from-blue-50 group-hover:to-indigo-50/30 transition-all">
                                {/* Simple Template Preview */}
                                {template.type === 'Simple' && (
                                    <div className="w-full h-full bg-white border border-gray-200 rounded p-4 text-xs">
                                        <div className="text-center mb-3">
                                            <div className="font-bold text-base text-gray-900">Your Name</div>
                                            <div className="text-gray-500 text-xs">youremail@email.com • +91 8712345678</div>
                                        </div>
                                        <div className="border-t border-gray-300 pt-2 mb-2">
                                            <div className="font-semibold text-xs text-gray-900 mb-1">PROFESSIONAL SUMMARY</div>
                                            <div className="text-gray-600 text-[10px]">Experienced professional with expertise...</div>
                                        </div>
                                        <div className="border-t border-gray-300 pt-2">
                                            <div className="font-semibold text-xs text-gray-900 mb-1">SKILLS</div>
                                            <div className="text-gray-600 text-[10px]">JavaScript • React • Node.js</div>
                                        </div>
                                    </div>
                                )}

                                {/* Professional Template Preview */}
                                {template.type === 'Professional' && (
                                    <div className="w-full h-full bg-white border border-gray-200 rounded overflow-hidden">
                                        <div className="bg-gray-900 text-white p-3 flex items-center gap-2">
                                            <div className="w-10 h-10 bg-gray-300 rounded-full"></div>
                                            <div>
                                                <div className="font-bold text-xs">Your Name</div>
                                                <div className="text-[10px] text-gray-300">Software Engineer</div>
                                            </div>
                                        </div>
                                        <div className="p-3">
                                            <div className="font-semibold text-xs text-gray-900 mb-1">About</div>
                                            <div className="text-gray-600 text-[10px] mb-2">Professional with expertise in web development...</div>
                                            <div className="flex gap-1 flex-wrap">
                                                <span className="bg-gray-900 text-white px-2 py-0.5 rounded text-[9px]">React</span>
                                                <span className="bg-gray-900 text-white px-2 py-0.5 rounded text-[9px]">Node.js</span>
                                            </div>
                                        </div>
                                    </div>
                                )}

                                {/* CV Template Preview */}
                                {template.type === 'CV' && (
                                    <div className="w-full h-full bg-white border border-gray-200 rounded overflow-hidden flex">
                                        <div className="w-2/5 bg-gray-900 text-white p-2">
                                            <div className="w-full h-14 bg-gray-300 rounded mb-2"></div>
                                            <div className="text-[9px] font-bold mb-1">CONTACT</div>
                                            <div className="text-[8px] mb-2 text-gray-300">youremail@email.com<br />+91 8712345678</div>
                                            <div className="text-[9px] font-bold mb-1">SKILLS</div>
                                            <div className="text-[8px] text-gray-300">• JavaScript<br />• React<br />• Node.js</div>
                                        </div>
                                        <div className="w-3/5 p-2">
                                            <div className="font-bold text-xs text-gray-900 mb-1">Your Name</div>
                                            <div className="text-[9px] font-semibold text-gray-900 mb-1">Experience</div>
                                            <div className="text-[8px] text-gray-600">Senior Developer<br />Tech Company</div>
                                        </div>
                                    </div>
                                )}
                            </div>
                            <div className="p-6">
                                <h3 className="text-xl font-bold text-gray-900 mb-2">{template.name}</h3>
                                <p className="text-gray-600 text-sm mb-5 leading-relaxed">{template.desc}</p>
                                <button
                                    onClick={() => handleTemplateSelect(template.type)}
                                    className="w-full px-4 py-3 text-sm font-semibold text-white bg-blue-600 rounded-xl hover:bg-blue-700 shadow-md hover:shadow-lg transition-all"
                                >
                                    Use this template →
                                </button>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </section>

            {/* Features Section */}
            <section id="features" className="bg-gradient-to-b from-white to-blue-50/30 py-24">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-16">
                        <div className="inline-flex items-center px-4 py-2 bg-blue-50 rounded-full mb-4">
                            <span className="text-sm font-medium text-blue-600">Features</span>
                        </div>
                        <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
                            Everything you need to succeed
                        </h2>
                        <p className="text-xl text-gray-600 max-w-2xl mx-auto">
                            Powerful tools designed to help you create the perfect resume
                        </p>
                    </div>
                    <div className="grid md:grid-cols-3 gap-8">
                        {[
                            {
                                title: 'Easy to use',
                                desc: 'Intuitive interface that anyone can master in minutes',
                                icon: (
                                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                                    </svg>
                                )
                            },
                            {
                                title: 'Multiple templates',
                                desc: 'Choose from professionally designed templates',
                                icon: (
                                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 5a1 1 0 011-1h14a1 1 0 011 1v2a1 1 0 01-1 1H5a1 1 0 01-1-1V5zM4 13a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1H5a1 1 0 01-1-1v-6zM16 13a1 1 0 011-1h2a1 1 0 011 1v6a1 1 0 01-1 1h-2a1 1 0 01-1-1v-6z" />
                                    </svg>
                                )
                            },
                            {
                                title: 'Customizable',
                                desc: 'Personalize colors and layout to match your style',
                                icon: (
                                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01" />
                                    </svg>
                                )
                            },
                            {
                                title: 'Download as PDF',
                                desc: 'Export your resume instantly in PDF format',
                                icon: (
                                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                                    </svg>
                                )
                            },
                            {
                                title: 'Secure & private',
                                desc: 'Your data is protected and never shared',
                                icon: (
                                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                                    </svg>
                                )
                            },
                            {
                                title: 'Free to use',
                                desc: 'No hidden fees or premium features',
                                icon: (
                                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                                    </svg>
                                )
                            }
                        ].map((feature, idx) => (
                            <motion.div
                                key={idx}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: idx * 0.1 }}
                                className="bg-white p-8 rounded-2xl border-2 border-gray-100 hover:border-blue-200 hover:shadow-xl transition-all group"
                            >
                                <div className="w-14 h-14 bg-gradient-to-br from-blue-500 to-indigo-600 text-white rounded-xl flex items-center justify-center mb-5 group-hover:scale-110 transition-transform shadow-lg">
                                    {feature.icon}
                                </div>
                                <h3 className="text-xl font-bold text-gray-900 mb-3">{feature.title}</h3>
                                <p className="text-gray-600 leading-relaxed">{feature.desc}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
                <div className="relative overflow-hidden bg-gradient-to-br from-blue-600 via-indigo-600 to-purple-600 rounded-3xl p-12 md:p-16 text-center text-white shadow-2xl">
                    <div className="absolute inset-0 bg-grid-white/10"></div>
                    <div className="relative">
                        <h2 className="text-4xl md:text-5xl font-bold mb-6">Ready to build your future?</h2>
                        <p className="text-xl text-blue-100 mb-10 max-w-2xl mx-auto">
                            Join thousands of professionals who have created their perfect resume with us
                        </p>
                        <button
                            onClick={() => navigate('/signup')}
                            className="px-10 py-4 text-lg font-semibold text-blue-600 bg-white rounded-xl hover:bg-gray-50 shadow-xl hover:shadow-2xl transition-all transform hover:-translate-y-1"
                        >
                            Get started for free →
                        </button>
                    </div>
                </div>
            </section>

            {/* Footer */}
            <footer className="bg-gray-50 border-t border-gray-100 py-16">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid md:grid-cols-4 gap-10 mb-10">
                        <div>
                            <div className="flex items-center mb-4">
                                <svg className="w-7 h-7 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                                </svg>
                                <span className="ml-2 text-lg font-bold text-gray-900">ResumeBuilder</span>
                            </div>
                            <p className="text-sm text-gray-600 leading-relaxed">Create professional resumes in minutes and land your dream job</p>
                        </div>
                        <div>
                            <h3 className="text-sm font-bold text-gray-900 mb-4">Product</h3>
                            <div className="space-y-3">
                                <a href="#templates" className="block text-sm text-gray-600 hover:text-blue-600 transition-colors">Templates</a>
                                <a href="#features" className="block text-sm text-gray-600 hover:text-blue-600 transition-colors">Features</a>
                            </div>
                        </div>
                        <div>
                            <h3 className="text-sm font-bold text-gray-900 mb-4">Support</h3>
                            <button
                                onClick={() => navigate('/feedback')}
                                className="block text-sm text-gray-600 hover:text-blue-600 transition-colors"
                            >
                                Feedback
                            </button>
                        </div>
                        <div>
                            <h3 className="text-sm font-bold text-gray-900 mb-4">Legal</h3>
                            <div className="space-y-3">
                                <a href="#" className="block text-sm text-gray-600 hover:text-blue-600 transition-colors">Privacy</a>
                                <a href="#" className="block text-sm text-gray-600 hover:text-blue-600 transition-colors">Terms</a>
                            </div>
                        </div>
                    </div>
                    <div className="border-t border-gray-200 pt-8 text-center">
                        <p className="text-sm text-gray-500">© 2026 ResumeBuilder. All rights reserved.</p>
                    </div>
                </div>
            </footer>
        </div>
    );
};

export default Landing;