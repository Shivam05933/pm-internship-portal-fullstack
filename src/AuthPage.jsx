import React, { useState } from 'react';
import { User, Lock, Building, Shield, Mail, ArrowRight, UserPlus } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const AuthPage = () => {
    // States
    const [activeRole, setActiveRole] = useState('student');
    const [isSignUp, setIsSignUp] = useState(false);
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [fullName, setFullName] = useState('');
    const [email, setEmail] = useState('');

    

    const navigate = useNavigate();

    // Function jo backend ko data bhejega
    const handleSubmit = async (e) => {
        e.preventDefault(); // Page refresh rokne ke liye

        // 1. Data Object jo backend ko jayega
        const payload = {
            role: activeRole,
            username: username,
            password: password,
        };

        if (isSignUp) {
            payload.fullName = fullName;
            payload.email = email;
        }

        // 2. API Details
        const endpoint = isSignUp ? '/api/auth/signup' : '/api/auth/login';
        const baseUrl = 'http://localhost:8080'; // Spring Boot ka default port 8080 hota hai 

        try {
            const response = await fetch(`${baseUrl}${endpoint}`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(payload)
            });

            const data = await response.json();

            if (response.ok) {
                if (isSignUp) {
                    alert("Registration Successful! Ab Login kariye.");
                    setIsSignUp(false); // Signup ke baad Login page dikhao
                } else {
                    alert(`Login Successful as ${activeRole.toUpperCase()}!`);
                    
                    // FIXED: Login ke baad role-wise redirect logic
                    if (activeRole === 'student') navigate('/student-home');
                    else if (activeRole === 'company') navigate('/company-dashboard');
                    else if (activeRole === 'admin') navigate('/admin-panel');
                }
            } else {
                alert("Error: " + data.message);
            }
        } catch (err) {
            console.error("Connection Error:", err);
            alert("Bhai, pehle backend server start karo (Port 8080)!");
        }
    };

    return (
        <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center p-4 font-sans text-gray-800">
            
            {/* Header Section */}
            <div className="text-center mb-6">
                <div className="flex items-center justify-center gap-3 mb-2">
                    <div className="w-10 h-10 bg-blue-800 rounded-full flex items-center justify-center text-xl shadow-lg">🏛️</div>
                    <div className="text-left">
                        <h1 className="text-xl font-bold text-gray-900 leading-tight">PM Internship Portal</h1>
                        <p className="text-xs text-gray-500 font-medium">Ministry of Corporate Affairs</p>
                    </div>
                </div>
                <p className="text-gray-500 text-sm">
                    {isSignUp ? "Create an account to get started" : "Sign in to access your dashboard"}
                </p>
            </div>

            {/* Main Card */}
            <div className="bg-white shadow-xl rounded-xl w-full max-w-sm overflow-hidden border border-gray-100 transition-all duration-300">
                <div className="p-6 pb-2">
                    <h2 className="text-center text-lg font-semibold mb-4 text-gray-800">
                        {isSignUp ? "Join as" : "Choose Your Role"}
                    </h2>
                    
                    {/* Role Selection */}
                    <div className="flex bg-gray-100 p-1 rounded-lg mb-6">
                        {['student', 'company', 'admin'].map((role) => (
                            <button
                                key={role}
                                type="button"
                                onClick={() => setActiveRole(role)}
                                className={`flex-1 flex items-center justify-center py-2 text-sm font-medium rounded-md transition-all capitalize
                                ${activeRole === role ? 'bg-white text-gray-900 shadow-sm' : 'text-gray-500 hover:text-gray-700'}`}
                            >
                                {role === 'student' && <User className="w-3 h-3 mr-1" />}
                                {role === 'company' && <Building className="w-3 h-3 mr-1" />}
                                {role === 'admin' && <Shield className="w-3 h-3 mr-1" />}
                                {role}
                            </button>
                        ))}
                    </div>

                    {/* FIXED: added onSubmit here */}
                    <form onSubmit={handleSubmit} className="space-y-4 transition-all duration-300">
                        {isSignUp && (
                            <>
                                <div className="animate-fade-in-down">
                                    <label className="block text-xs font-semibold text-gray-600 mb-1 ml-1">Full Name</label>
                                    <div className="relative">
                                        <User className="absolute left-3 top-3 text-gray-400 w-4 h-4" />
                                        <input type="text" value={fullName} onChange={(e) => setFullName(e.target.value)} placeholder="ex. Rahul Sharma" className="w-full pl-10 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-600 transition" required />
                                    </div>
                                </div>
                                <div className="animate-fade-in-down delay-75">
                                    <label className="block text-xs font-semibold text-gray-600 mb-1 ml-1">Email Address</label>
                                    <div className="relative">
                                        <Mail className="absolute left-3 top-3 text-gray-400 w-4 h-4" />
                                        <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="student@example.com" className="w-full pl-10 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-600 transition" required />
                                    </div>
                                </div>
                            </>
                        )}

                        <div>
                            <label className="block text-xs font-semibold text-gray-600 mb-1 ml-1">Username</label>
                            <div className="relative">
                                <User className="absolute left-3 top-3 text-gray-400 w-4 h-4" />
                                <input type="text" value={username} onChange={(e) => setUsername(e.target.value)} placeholder={isSignUp ? "Create a username" : "Enter username"} className="w-full pl-10 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-600 transition" required />
                            </div>
                        </div>

                        <div>
                            <label className="block text-xs font-semibold text-gray-600 mb-1 ml-1">Password</label>
                            <div className="relative">
                                <Lock className="absolute left-3 top-3 text-gray-400 w-4 h-4" />
                                <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="••••••••" className="w-full pl-10 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-600 transition" required />
                            </div>
                        </div>

                        <button
                            type="submit"
                            className="w-full mt-6 bg-blue-800 hover:bg-blue-900 text-white font-semibold py-3 rounded-lg transition duration-200 shadow-md flex items-center justify-center gap-2"
                        >
                            {isSignUp ? (
                                <>Create Account <UserPlus className="w-4 h-4" /></>
                            ) : (
                                <>Sign in as {activeRole.charAt(0).toUpperCase() + activeRole.slice(1)} <ArrowRight className="w-4 h-4" /></>
                            )}
                        </button>
                    </form>

                    <div className="mt-5 text-center mb-4">
                        <p className="text-sm text-gray-600">
                            {isSignUp ? "Already have an account?" : "Don't have an account?"}
                            <button onClick={() => setIsSignUp(!isSignUp)} className="ml-2 font-bold text-blue-700 hover:underline focus:outline-none">
                                {isSignUp ? "Sign In" : "Sign Up"}
                            </button>
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AuthPage;