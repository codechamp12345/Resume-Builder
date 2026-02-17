import React from 'react';
import { useNavigate } from 'react-router-dom';

const Footer = () => {
    const navigate = useNavigate();

    return (
        <footer className="bg-gray-900 text-white py-12 mt-auto">
            <div className="container mx-auto px-4">
                <div className="grid md:grid-cols-3 gap-8 mb-8">
                    <div>
                        <div className="flex items-center space-x-2 mb-4">
                            <div className="w-10 h-10 bg-gradient-to-br from-purple-600 to-orange-500 rounded-lg flex items-center justify-center">
                                <span className="text-white font-bold text-xl">R</span>
                            </div>
                            <span className="text-xl font-bold">ResumeBuilder</span>
                        </div>
                        <p className="text-gray-400">Create professional resumes in minutes</p>
                    </div>
                    <div>
                        <h3 className="font-bold mb-4">Quick Links</h3>
                        <div className="space-y-2">
                            <button
                                onClick={() => navigate('/')}
                                className="block text-gray-400 hover:text-white transition"
                            >
                                Home
                            </button>
                            <button
                                onClick={() => {
                                    navigate('/');
                                    setTimeout(() => {
                                        document.getElementById('templates')?.scrollIntoView({ behavior: 'smooth' });
                                    }, 100);
                                }}
                                className="block text-gray-400 hover:text-white transition"
                            >
                                Templates
                            </button>
                            <button
                                onClick={() => {
                                    navigate('/');
                                    setTimeout(() => {
                                        document.getElementById('features')?.scrollIntoView({ behavior: 'smooth' });
                                    }, 100);
                                }}
                                className="block text-gray-400 hover:text-white transition"
                            >
                                Features
                            </button>
                        </div>
                    </div>
                    <div>
                        <h3 className="font-bold mb-4">Support</h3>
                        <button
                            onClick={() => navigate('/feedback')}
                            className="block text-gray-400 hover:text-white transition"
                        >
                            Send Feedback
                        </button>
                    </div>
                </div>
                <div className="border-t border-gray-800 pt-8 text-center text-gray-400">
                    <p>© 2026 ResumeBuilder. All rights reserved.</p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
