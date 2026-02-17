import React, { useState, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';

const Navbar = () => {
    const navigate = useNavigate();
    const { user, logout } = useContext(AuthContext);
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

    return (
        <nav className="bg-white/80 backdrop-blur-md shadow-lg sticky top-0 z-50">
            <div className="container mx-auto px-4">
                <div className="flex justify-between items-center py-4">
                    {/* Logo */}
                    <div className="flex items-center space-x-2 cursor-pointer" onClick={() => navigate('/')}>
                        <div className="w-10 h-10 bg-gradient-to-br from-purple-600 to-orange-500 rounded-lg flex items-center justify-center">
                            <span className="text-white font-bold text-xl">R</span>
                        </div>
                        <span className="text-2xl font-bold bg-gradient-to-r from-purple-600 to-orange-500 bg-clip-text text-transparent">
                            ResumeBuilder
                        </span>
                    </div>

                    {/* Desktop Menu */}
                    <div className="hidden md:flex items-center space-x-8">
                        <button
                            onClick={() => navigate('/')}
                            className="text-gray-700 hover:text-purple-600 transition font-medium"
                        >
                            Home
                        </button>
                        <button
                            onClick={() => navigate('/feedback')}
                            className="text-gray-700 hover:text-purple-600 transition font-medium"
                        >
                            Feedback
                        </button>

                        {user ? (
                            <div className="flex items-center space-x-4">
                                <span className="text-gray-700">Hi, {user.name}</span>
                                <button
                                    onClick={logout}
                                    className="px-4 py-2 bg-gradient-to-r from-purple-600 to-orange-500 text-white rounded-lg hover:shadow-lg transition"
                                >
                                    Logout
                                </button>
                            </div>
                        ) : (
                            <div className="flex items-center space-x-4">
                                <button
                                    onClick={() => navigate('/login')}
                                    className="text-gray-700 hover:text-purple-600 transition font-medium"
                                >
                                    Login
                                </button>
                                <button
                                    onClick={() => navigate('/signup')}
                                    className="px-6 py-2 bg-gradient-to-r from-purple-600 to-orange-500 text-white rounded-lg hover:shadow-lg transition"
                                >
                                    Sign Up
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
                    <div className="md:hidden pb-4 space-y-3">
                        <button
                            onClick={() => navigate('/')}
                            className="block text-gray-700 hover:text-purple-600 transition"
                        >
                            Home
                        </button>
                        <button
                            onClick={() => navigate('/feedback')}
                            className="block text-gray-700 hover:text-purple-600 transition"
                        >
                            Feedback
                        </button>
                        {user ? (
                            <>
                                <div className="text-gray-700">Hi, {user.name}</div>
                                <button
                                    onClick={logout}
                                    className="block w-full text-left px-4 py-2 bg-gradient-to-r from-purple-600 to-orange-500 text-white rounded-lg"
                                >
                                    Logout
                                </button>
                            </>
                        ) : (
                            <>
                                <button
                                    onClick={() => navigate('/login')}
                                    className="block text-gray-700 hover:text-purple-600 transition"
                                >
                                    Login
                                </button>
                                <button
                                    onClick={() => navigate('/signup')}
                                    className="block w-full text-left px-4 py-2 bg-gradient-to-r from-purple-600 to-orange-500 text-white rounded-lg"
                                >
                                    Sign Up
                                </button>
                            </>
                        )}
                    </div>
                )}
            </div>
        </nav>
    );
};

export default Navbar;
