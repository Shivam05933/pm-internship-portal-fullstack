import React, { useState, useEffect } from 'react';
import { Search, Mail, MoreHorizontal, ChevronLeft, ChevronRight, Settings } from 'lucide-react';

const Candidates = () => {
    const [loading, setLoading] = useState(true);
    const [candidates, setCandidates] = useState([]);
    const [stats, setStats] = useState({ all: 0, pending: 0, approved: 0, rejected: 0 });
    const [statusFilter, setStatusFilter] = useState('All');
    const [searchQuery, setSearchQuery] = useState('');

    const baseUrl = 'http://localhost:8080/api/company/1'; // 1 dynamic kar sakte ho baad mein

    // --- Backend se Data mangne ka logic ---
    const fetchCandidates = async () => {
        setLoading(true);
        try {
            // Spring Boot Request: Frontend backend se information mang raha hai
            const response = await fetch(`${baseUrl}/candidates?status=${statusFilter}&search=${searchQuery}`);
            const data = await response.json(); // Backend JSON format mein data bhejta hai
            
            setCandidates(data.list); // Maan lo backend 'list' key mein data de raha hai
            setStats(data.stats);     // Backend 'stats' key mein numbers de raha hai
        } catch (error) {
            console.error("Spring Boot connect nahi hua!", error);
            // Testing ke liye dummy data (Image ke according)
            setCandidates([
                { id: 1, name: "Amit Kumar", email: "amit..K@email.com", degree: "B.Tech CSE", college: "IIT Delhi", cgpa: 8.2, skills: ["Java", "Python", "SQL"], status: "Pending", avatar: "A" },
                { id: 2, name: "Priya Sharma", email: "arai_5@email.com", degree: "B.Com", college: "Delhi University", cgpa: 7.9, skills: ["Excel", "Tally"], status: "Approved", avatar: "P" }
            ]);
            setStats({ all: 34, pending: 7, approved: 15, rejected: 12 });
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchCandidates();
    }, [statusFilter]); // Jab bhi tab badlega, data phir se fetch hoga

    const handleAction = async (id, type) => {
        // Accept/Reject logic: Backend ko status update bhejega
        alert(`Candidate ${id} ko ${type} karne ka logic Spring Boot API pe jayega`);
    };

    if (loading) return <div className="p-10 text-center font-bold text-blue-700">Loading Candidates...</div>;

    return (
        <div className="space-y-6 animate-fade-in">
            {/* Search & Filter Bar */}
            <div className="bg-white p-4 rounded-xl shadow-sm border flex items-center gap-4">
                <div className="flex-1 relative">
                    <Search className="absolute left-3 top-2.5 text-gray-400 w-5 h-5" />
                    <input 
                        type="text" placeholder="Search by name or email" 
                        className="w-full pl-10 pr-4 py-2 border rounded-lg outline-none focus:ring-2 focus:ring-blue-500"
                        onChange={(e) => setSearchQuery(e.target.value)}
                    />
                </div>
                <button onClick={fetchCandidates} className="bg-blue-700 text-white px-6 py-2 rounded-lg font-bold flex items-center gap-2 hover:bg-blue-800 transition">
                    <Search size={18} /> Search
                </button>
            </div>

            {/* Status Tabs */}
            <div className="flex justify-between items-center">
                <div className="flex gap-2">
                    {[
                        { label: 'All', val: 'All', count: stats.all, color: 'bg-blue-700' },
                        { label: 'Pending', val: 'Pending', count: stats.pending, color: 'bg-gray-100 text-gray-600' },
                        { label: 'Approved', val: 'Approved', count: stats.approved, color: 'bg-yellow-50 text-yellow-700' },
                        { label: 'Rejected', val: 'Rejected', count: stats.rejected, color: 'bg-green-50 text-green-700' }
                    ].map(tab => (
                        <button 
                            key={tab.label}
                            onClick={() => setStatusFilter(tab.val)}
                            className={`px-4 py-2 rounded-lg text-sm font-bold flex items-center gap-2 border transition-all
                            ${statusFilter === tab.val ? 'bg-blue-700 text-white border-blue-700' : 'bg-white text-gray-500 hover:bg-gray-50'}`}
                        >
                            {tab.label} <span className="bg-white/20 px-2 rounded-full text-xs">{tab.count}</span>
                        </button>
                    ))}
                </div>
                <Settings className="text-gray-400 cursor-pointer" />
            </div>

            {/* Candidates Table */}
            <div className="bg-white rounded-xl shadow-sm border overflow-hidden">
                <table className="w-full text-left">
                    <thead className="bg-gray-50 border-b">
                        <tr className="text-gray-600 text-sm font-semibold">
                            <th className="p-4 w-10"><input type="checkbox" className="rounded" /></th>
                            <th className="p-4">Name</th>
                            <th className="p-4">Degree / College</th>
                            <th className="p-4">Skills</th>
                            <th className="p-4">Status</th>
                            <th className="p-4 text-center">Action</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100">
                        {candidates.map(can => (
                            <tr key={can.id} className="hover:bg-gray-50 transition-colors">
                                <td className="p-4"><input type="checkbox" className="rounded" /></td>
                                <td className="p-4">
                                    <div className="flex items-center gap-3">
                                        <div className="w-10 h-10 bg-gray-200 rounded-full flex items-center justify-center font-bold text-gray-500">{can.avatar}</div>
                                        <div>
                                            <p className="font-bold text-gray-900 text-sm">{can.name}</p>
                                            <p className="text-xs text-gray-400 flex items-center gap-1"><Mail size={12}/> {can.email}</p>
                                        </div>
                                    </div>
                                </td>
                                <td className="p-4">
                                    <p className="font-bold text-gray-900 text-sm">{can.degree}</p>
                                    <p className="text-xs text-gray-400">{can.college}, <span className="font-semibold">{can.cgpa}</span></p>
                                </td>
                                <td className="p-4">
                                    <div className="flex gap-1">
                                        {can.skills.map(s => <span key={s} className="px-2 py-0.5 bg-gray-50 border text-[10px] rounded-full">{s}</span>)}
                                    </div>
                                </td>
                                <td className="p-4">
                                    <span className={`px-3 py-1 rounded-full text-[10px] font-bold 
                                        ${can.status === 'Approved' ? 'bg-green-100 text-green-700' : can.status === 'Rejected' ? 'bg-red-100 text-red-700' : 'bg-yellow-100 text-yellow-700'}`}>
                                        {can.status}
                                    </span>
                                </td>
                                <td className="p-4">
                                    <div className="flex justify-center gap-2">
                                        {can.status === 'Pending' ? (
                                            <>
                                                <button className="px-3 py-1.5 bg-blue-50 text-blue-700 text-xs font-bold rounded-md">Review</button>
                                                <button onClick={() => handleAction(can.id, 'accept')} className="px-3 py-1.5 bg-green-600 text-white text-xs font-bold rounded-md">Accept</button>
                                                <button onClick={() => handleAction(can.id, 'reject')} className="px-3 py-1.5 bg-red-600 text-white text-xs font-bold rounded-md">Reject</button>
                                            </>
                                        ) : (
                                            <button className="px-4 py-1.5 bg-gray-100 text-gray-600 text-xs font-bold rounded-md">View</button>
                                        )}
                                    </div>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default Candidates;