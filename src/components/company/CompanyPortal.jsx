import Candidates from './Candidates'; // 1. Sabse upar import karo
import PostInternship from './PostInternship';
import React, { useState, useEffect } from 'react';
import {
    LayoutDashboard, Users, PlusCircle, BarChart3, Settings,
    LogOut, Bell, User, MapPin, Briefcase
} from 'lucide-react';

const CompanyPortal = () => {
    // 1. States
    const [loading, setLoading] = useState(true); // Shuru mein loading true rahega
    const [activeSection, setActiveSection] = useState('dashboard');
    const [companyInfo, setCompanyInfo] = useState({
        name: "Tata Consultancy Services",
        hrName: "TCS HR",
        sector: "Information Technology",
        location: "Mumbai",
        totalCapacity: 500,
        capacityUsed: 450
    });
    const [stats, setStats] = useState({ totalApps: 4, pending: 1, approved: 0 });
    const [applications, setApplications] = useState([]);

// Maan lo ye ID login ke baad mil rahi hai (Abhi ke liye 1 rakhte hain)
    const companyId = 1; 

    useEffect(() => {
        const fetchDashboardData = async () => {
            const baseUrl = 'http://localhost:8080/api/company';
            try {
                // --- DYNAMIC ID KA USE (Backticks use karke) ---
                const profileRes = await fetch(`${baseUrl}/profile/${companyId}`);
                const profileData = await profileRes.json();
                setCompanyInfo(profileData);

                const statsRes = await fetch(`${baseUrl}/stats/${companyId}`);
                const statsData = await statsRes.json();
                setStats(statsData);

                const appsRes = await fetch(`${baseUrl}/applications/pending/${companyId}`);
                const appsData = await appsRes.json();
                setApplications(appsData);

            } catch (error) {
                console.error("Data load nahi ho paya:", error);
            } finally {
                // --- LOADING FALSE KARO (Data aaye ya error, loading band hogi) ---
                setLoading(false); 
            }
        };

        fetchDashboardData();
    }, [companyId]); // ID badalne par phir se fetch hoga

    // 3. Sidebar Items Logic
    const menuItems = [
        { id: 'dashboard', label: 'Dashboard', icon: <LayoutDashboard size={20} /> },
        { id: 'candidates', label: 'Candidates', icon: <Users size={20} /> },
        { id: 'post', label: 'Post Internships', icon: <PlusCircle size={20} /> },
        { id: 'analytics', label: 'Analytics', icon: <BarChart3 size={20} /> },
        { id: 'settings', label: 'Company Settings', icon: <Settings size={20} /> },
    ];
    return (
        <div className="flex min-h-screen bg-[#F8FAFC]">
            {/* --- LEFT SIDEBAR (Common for all) --- */}
            <aside className="w-64 bg-white border-r border-gray-200 flex flex-col">
                <div className="p-6 flex items-center gap-2">
                    <div className="w-10 h-10 bg-blue-700 rounded-lg flex items-center justify-center text-white font-bold">CP</div>
                    <div>
                        <h1 className="text-lg font-bold text-blue-900 leading-tight">Company Portal</h1>
                        <p className="text-[10px] text-gray-500 font-medium">Welcome, {companyInfo.hrName}</p>
                    </div>
                </div>

                <nav className="flex-1 px-4 space-y-2">
                    {menuItems.map((item) => (
                        <button
                            key={item.id}
                            onClick={() => setActiveSection(item.id)}
                            className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-all
                                ${activeSection === item.id
                                    ? 'bg-blue-50 text-blue-700 border-l-4 border-blue-700'
                                    : 'text-gray-500 hover:bg-gray-50 hover:text-gray-700'}`}
                        >
                            {item.icon}
                            {item.label}
                        </button>
                    ))}
                </nav>

                <div className="p-4 border-t border-gray-100">
                    <button className="w-full flex items-center gap-3 px-4 py-3 text-sm text-gray-500 hover:text-red-600 transition-colors">
                        <LogOut size={20} />
                        Logout
                    </button>
                </div>
            </aside>

            {/* --- MAIN CONTENT AREA --- */}
            <main className="flex-1 overflow-y-auto">
                {/* Header Navigation */}
                <header className="bg-white h-16 border-b border-gray-200 flex items-center justify-between px-8 sticky top-0 z-10">
                    <h2 className="text-gray-400 font-medium capitalize">
                        {activeSection}
                    </h2>
                    <div className="flex items-center gap-6">
                        <div className="relative">
                            <Bell size={20} className="text-gray-500 cursor-pointer" />
                            <span className="absolute -top-1 -right-1 bg-orange-500 text-white text-[10px] w-4 h-4 rounded-full flex items-center justify-center">3</span>
                        </div>
                        <div className="flex items-center gap-3 border-l pl-6">
                            <div className="w-8 h-8 bg-blue-700 rounded-full flex items-center justify-center text-white text-xs">
                                <User size={16} />
                            </div>
                            <span className="text-sm font-semibold text-gray-700">{companyInfo.hrName}</span>
                        </div>
                    </div>
                </header>

                {/* Content rendering based on state */}
                <div className="p-8">

                    {activeSection === 'dashboard' && (
                        <div className="max-w-7xl mx-auto space-y-8">
                            {/* Welcome Section */}
                            <div>
                                <h1 className="text-3xl font-bold text-gray-900">Welcome, {companyInfo.name}!</h1>
                                <p className="text-gray-500 mt-1">Manage your internship programs and review candidates</p>
                            </div>

                            {/* Stats Row */}
                            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                                <StatCard label="Applications" value={stats.totalApps} icon={<Users className="text-blue-600" />} />
                                <StatCard label="Pending Review" value={stats.pending} icon={<LayoutDashboard className="text-orange-500" />} />
                                <StatCard label="Approved" value={stats.approved} icon={<User className="text-green-500" />} />
                                <StatCard
                                    label="Capacity Used"
                                    value={`${companyInfo.capacityUsed}/${companyInfo.totalCapacity}`}
                                    icon={<Briefcase className="text-red-400" />}
                                />
                            </div>

                            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                                {/* Middle Section: New Applications */}
                                <div className="lg:col-span-2 space-y-6">
                                    <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
                                        <div className="flex justify-between items-center mb-6">
                                            <h3 className="font-bold text-gray-800 text-lg">New Applications</h3>
                                            <span className="bg-orange-100 text-orange-600 text-xs px-3 py-1 rounded-full font-bold">1 pending</span>
                                        </div>

                                        {applications.map(app => (
                                            <div key={app.id} className="border rounded-xl p-5 hover:border-blue-200 transition-all group">
                                                <div className="flex justify-between items-start">
                                                    <div className="flex gap-4">
                                                        <div className="w-12 h-12 bg-blue-50 text-blue-700 rounded-lg flex items-center justify-center font-bold text-lg uppercase">
                                                            {app.name.split(' ').map(n => n[0]).join('')}
                                                        </div>
                                                        <div>
                                                            <h4 className="font-bold text-gray-900">{app.name}</h4>
                                                            <p className="text-xs text-gray-400 flex items-center gap-1">
                                                                {app.role} • Applied {app.date}
                                                            </p>
                                                        </div>
                                                    </div>
                                                    <span className="bg-blue-50 text-blue-600 text-[10px] px-2 py-1 rounded uppercase font-bold tracking-wider">{app.status}</span>
                                                </div>
                                                <div className="mt-4 flex flex-wrap gap-8 text-sm">
                                                    <div><span className="text-gray-400">CGPA:</span> <span className="font-semibold">{app.cgpa}</span></div>
                                                    <div><span className="text-gray-400">Experience:</span> <span className="font-semibold">{app.experience}</span></div>
                                                </div>
                                                <div className="mt-4 flex gap-2">
                                                    {app.skills.map(skill => (
                                                        <span key={skill} className="bg-gray-50 text-gray-600 text-[11px] px-3 py-1 rounded-full border">{skill}</span>
                                                    ))}
                                                    <span className="bg-gray-50 text-gray-400 text-[11px] px-2 py-1 rounded-full border">+2</span>
                                                </div>
                                                <div className="mt-6 flex justify-between items-center">
                                                    <span className="text-xs text-gray-400">Contact: {app.email}</span>
                                                    <div className="flex gap-3">
                                                        <button className="px-5 py-2 text-sm font-semibold text-gray-600 bg-gray-100 rounded-lg hover:bg-gray-200">Review</button>
                                                        <button className="px-5 py-2 text-sm font-semibold text-gray-600 bg-gray-100 rounded-lg hover:bg-gray-200">Reject</button>
                                                        <button className="px-5 py-2 text-sm font-semibold text-white bg-blue-700 rounded-lg hover:bg-blue-800 shadow-md">Accept</button>
                                                    </div>
                                                </div>
                                            </div>
                                        ))}
                                    </div>

                                    {/* Accepted Candidates Section */}
                                    <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
                                        <div className="flex justify-between items-center mb-6">
                                            <h3 className="font-bold text-gray-800 text-lg">Accepted Candidates</h3>
                                            <span className="bg-green-100 text-green-600 text-xs px-3 py-1 rounded-full font-bold">0 accepted</span>
                                        </div>
                                        <div className="flex flex-col items-center justify-center py-12 text-gray-400">
                                            <Users size={48} className="mb-4 opacity-20" />
                                            <p className="font-bold">No Accepted Candidates</p>
                                            <p className="text-sm">Accepted candidates will appear here</p>
                                        </div>
                                    </div>
                                </div>

                                {/* Right Sidebar: Company Profile & Info */}
                                <div className="space-y-6">
                                    <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
                                        <h3 className="font-bold text-gray-800 text-lg mb-6">Company Profile</h3>
                                        <div className="space-y-4">
                                            <div>
                                                <label className="text-xs text-gray-400 uppercase font-bold tracking-wider">Sector</label>
                                                <p className="text-gray-800 font-medium">{companyInfo.sector}</p>
                                            </div>
                                            <div>
                                                <label className="text-xs text-gray-400 uppercase font-bold tracking-wider">Location</label>
                                                <p className="text-gray-800 font-medium flex items-center gap-1">
                                                    <MapPin size={14} /> {companyInfo.location}
                                                </p>
                                            </div>
                                            <div>
                                                <label className="text-xs text-gray-400 uppercase font-bold tracking-wider">Total Capacity</label>
                                                <p className="text-gray-800 font-medium">{companyInfo.totalCapacity} interns</p>
                                            </div>
                                            <div className="pt-2">
                                                <div className="flex justify-between text-xs mb-1">
                                                    <span className="text-gray-400 uppercase font-bold">Capacity Used</span>
                                                    <span className="text-blue-700 font-bold">90%</span>
                                                </div>
                                                <div className="w-full h-2 bg-gray-100 rounded-full overflow-hidden">
                                                    <div className="h-full bg-blue-700" style={{ width: '90%' }}></div>
                                                </div>
                                            </div>
                                            <button className="w-full mt-4 py-2 border rounded-lg text-sm font-semibold text-gray-600 hover:bg-gray-50">Edit Company Profile</button>
                                        </div>
                                    </div>

                                    {/* Capacity Overview */}
                                    <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
                                        <h3 className="font-bold text-gray-800 text-lg mb-4">Capacity Overview</h3>
                                        <div className="text-center py-4">
                                            <p className="text-4xl font-bold text-blue-700">50</p>
                                            <p className="text-xs text-gray-400 font-medium uppercase mt-1">Positions Available</p>
                                        </div>
                                        <div className="space-y-3 mt-4 text-sm">
                                            <div className="flex justify-between"><span className="text-gray-500">Approved</span><span className="font-bold">0</span></div>
                                            <div className="flex justify-between"><span className="text-gray-500">Pending</span><span className="font-bold">1</span></div>
                                            <div className="flex justify-between text-green-600 font-bold pt-2 border-t"><span>Available</span><span>50</span></div>
                                        </div>
                                    </div>

                                    {/* Quick Actions */}
                                    <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
                                        <h3 className="font-bold text-gray-800 text-lg mb-4">Quick Actions</h3>
                                        <div className="space-y-3">
                                            <button className="w-full flex items-center gap-2 text-sm text-gray-600 hover:text-blue-700 transition-all font-medium">
                                                <PlusCircle size={16} /> Post New Internship
                                            </button>
                                            <button className="w-full flex items-center gap-2 text-sm text-gray-600 hover:text-blue-700 transition-all font-medium">
                                                <BarChart3 size={16} /> View Analytics
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ) 
                    }

                    {activeSection === 'candidates' && <Candidates />}

                    {/* 2. Naya Post Internship section add kiya */}
                    {activeSection === 'post' && <PostInternship />}

                </div>
            </main>
        </div>
    );
};

// Internal StatCard Component
const StatCard = ({ label, value, icon }) => (
    <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex items-center gap-4 hover:shadow-md transition-shadow">
        <div className="w-12 h-12 bg-gray-50 rounded-xl flex items-center justify-center">
            {icon}
        </div>
        <div>
            <p className="text-xs text-gray-400 font-bold uppercase tracking-wider">{label}</p>
            <p className="text-2xl font-bold text-gray-900">{value}</p>
        </div>
    </div>
);

export default CompanyPortal;