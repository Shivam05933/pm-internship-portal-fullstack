import React, { useState, useEffect } from 'react';
import { 
    Plus, Search, Edit2, Pause, XCircle, ChevronLeft, 
    ChevronRight, Settings, Play 
} from 'lucide-react';

const PostInternship = () => {
    const [loading, setLoading] = useState(true);
    const [internships, setInternships] = useState([]);
    const [searchQuery, setSearchQuery] = useState('');
    const [showExpired, setShowExpired] = useState(false);
    const [pagination, setPagination] = useState({ current: 1, total: 4 });

    const companyId = 1; // Backend integration ke waqt dynamic hoga
    const baseUrl = `http://localhost:8080/api/company/${companyId}/internships`;

    // --- 1. Fetch Internships from Spring Boot ---
    const fetchInternships = async () => {
        setLoading(true);
        try {
            // Backend URL query params ke saath
            const response = await fetch(`${baseUrl}?search=${searchQuery}&expired=${showExpired}&page=${pagination.current}`);
            const data = await response.json();
            setInternships(data.content); // Spring Boot Pageable response
            setPagination({ ...pagination, total: data.totalPages });
        } catch (error) {
            console.error("Backend connection failed, using dummy data for UI testing.");
            // Screenshot ke according dummy data
            setInternships([
                { 
                    id: 1, title: "Java Development Intern", location: "Mumbai", 
                    startDate: "May 1, 2024", endDate: "Jun 30, 2024", 
                    skills: ["Java", "Spring Boot"], applicants: 12, status: "Active",
                    pending: 3, approved: 21
                },
                { 
                    id: 2, title: "Frontend Developer Intern", location: "Remote", 
                    startDate: "May 5, 2024", endDate: "Jul 31, 2024", 
                    skills: ["React.js", "JavaScript"], applicants: 8, status: "Active",
                    pending: 3, approved: 1
                },
                { 
                    id: 3, title: "AI/ML Internship", location: "Pune", 
                    startDate: "Jun 1, 2024", endDate: "Nov 30, 2024", 
                    skills: ["Python", "TensorFlow"], applicants: 10, status: "Active",
                    pending: 8, approved: 1
                }
            ]);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchInternships();
    }, [searchQuery, showExpired, pagination.current]);

    // --- 2. Action Handlers (Edit, Pause, Close) ---
    const handleStatusUpdate = async (id, newStatus) => {
        try {
            await fetch(`${baseUrl}/${id}/status`, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ status: newStatus })
            });
            fetchInternships(); // Refresh list
        } catch (err) {
            alert(`Status update failed for ID ${id}`);
        }
    };

    if (loading) return <div className="p-10 text-center font-bold text-blue-700">Loading Internships...</div>;

    return (
        <div className="space-y-6">
            {/* Header Section */}
            <div className="flex justify-between items-center">
                <button className="bg-blue-700 text-white px-5 py-2.5 rounded-lg font-bold flex items-center gap-2 hover:bg-blue-800 transition shadow-md">
                    <Plus size={20} /> Create Internship
                </button>
                <div className="flex items-center gap-4">
                    <div className="flex items-center gap-2">
                        <span className="text-sm text-gray-500 font-medium">Show expired</span>
                        <div 
                            onClick={() => setShowExpired(!showExpired)}
                            className={`w-10 h-5 flex items-center rounded-full p-1 cursor-pointer transition-all ${showExpired ? 'bg-blue-600' : 'bg-gray-300'}`}
                        >
                            <div className={`bg-white w-3 h-3 rounded-full shadow-md transform transition-all ${showExpired ? 'translate-x-5' : ''}`}></div>
                        </div>
                    </div>
                    <button className="p-2 text-gray-400 hover:bg-white rounded-lg border border-transparent hover:border-gray-200"><Settings size={20}/></button>
                </div>
            </div>

            {/* Title & Search Bar */}
            <div className="flex justify-between items-end">
                <h3 className="text-xl font-bold text-gray-800">Your Internships</h3>
                <div className="w-80 relative">
                    <Search className="absolute left-3 top-2.5 text-gray-400 w-5 h-5" />
                    <input 
                        type="text" 
                        placeholder="Search by title or description" 
                        className="w-full pl-10 pr-10 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none transition"
                        onChange={(e) => setSearchQuery(e.target.value)}
                    />
                    <ChevronRight className="absolute right-3 top-2.5 text-gray-400 w-5 h-5 rotate-90" />
                </div>
            </div>

            {/* Table Header Lookalike */}
            <div className="bg-gray-50 border-b p-4 flex text-gray-500 text-sm font-bold uppercase tracking-wider rounded-t-xl">
                <div className="w-10"><input type="checkbox" className="rounded" /></div>
                <div className="flex-1 ml-4">Title / Description</div>
                <div className="w-32 text-center">Applicants</div>
                <div className="w-24 text-center">Status</div>
                <div className="w-40 text-center">Candidates</div>
                <div className="w-48 text-center">Actions</div>
            </div>

            {/* Internship List */}
            <div className="bg-white rounded-b-xl shadow-sm border border-t-0 divide-y overflow-hidden">
                {internships.map((job) => (
                    <div key={job.id} className="p-5 flex items-start hover:bg-gray-50 transition">
                        <div className="w-10 pt-1"><input type="checkbox" className="rounded" /></div>
                        
                        {/* Title & Info */}
                        <div className="flex-1 ml-4 space-y-1">
                            <h4 className="font-bold text-gray-900">{job.title}</h4>
                            <p className="text-sm text-gray-500">{job.location}</p>
                            <p className="text-xs text-gray-400 font-medium">{job.startDate} — {job.endDate}</p>
                            <p className="text-xs text-blue-600 font-semibold">{job.skills.join(", ")}</p>
                        </div>

                        {/* Applicants */}
                        <div className="w-32 text-center self-center">
                            <span className="font-bold text-gray-700">{job.applicants} Applicants</span>
                        </div>

                        {/* Status Badge */}
                        <div className="w-24 text-center self-center">
                            <span className={`px-4 py-1 rounded-full text-xs font-bold ${job.status === 'Active' ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-600'}`}>
                                {job.status}
                            </span>
                        </div>

                        {/* Candidate Counts */}
                        <div className="w-40 text-center self-center space-y-1">
                            <div className="flex justify-center gap-4 text-xs font-bold text-gray-500">
                                <span>{job.pending} Pending</span>
                                <span>{job.approved} Approved</span>
                            </div>
                        </div>

                        {/* Action Buttons */}
                        <div className="w-48 flex justify-center gap-2 self-center">
{job.status === 'Active' ? (
        // Agar internship Active hai, toh Edit, Pause aur Close dikhao
        <>
            <button className="flex items-center gap-1 px-3 py-1.5 bg-gray-50 text-gray-600 text-xs font-bold rounded border border-gray-200 hover:bg-gray-100">
                <Edit2 size={12}/> Edit
            </button>
            <button onClick={() => handleStatusUpdate(job.id, 'Paused')} className="flex items-center gap-1 px-3 py-1.5 bg-orange-50 text-orange-600 text-xs font-bold rounded border border-orange-100 hover:bg-orange-100">
                <Pause size={12}/> Pause
            </button>
            <button onClick={() => handleStatusUpdate(job.id, 'Closed')} className="flex items-center gap-1 px-3 py-1.5 bg-red-50 text-red-600 text-xs font-bold rounded border border-red-100 hover:bg-red-100">
                <XCircle size={12}/> Close
            </button>
        </>
    ) : (
        // Agar internship Closed ya Paused hai, toh Re-open dikhao
        <button onClick={() => handleStatusUpdate(job.id, 'Active')} className="bg-blue-700 text-white px-5 py-1.5 rounded-md text-sm font-bold shadow-sm hover:bg-blue-800 flex items-center gap-1">
            <Play size={12}/> Re-open
        </button>
    )}
                        </div>
                    </div>
                ))}
            </div>

            {/* Pagination Footer */}
            <div className="flex justify-between items-center px-2 py-4">
                <p className="text-sm text-gray-500">1 – {internships.length} of {internships.length}</p>
                <div className="flex items-center gap-2">
                    <button className="p-2 border rounded hover:bg-white text-gray-400"><ChevronLeft size={16}/></button>
                    <button className="w-8 h-8 flex items-center justify-center bg-blue-700 text-white rounded font-bold text-sm">1</button>
                    <button className="w-8 h-8 flex items-center justify-center border rounded hover:bg-white text-gray-600 text-sm">2</button>
                    <button className="w-8 h-8 flex items-center justify-center border rounded hover:bg-white text-gray-600 text-sm">3</button>
                    <button className="w-8 h-8 flex items-center justify-center border rounded hover:bg-white text-gray-600 text-sm">4</button>
                    <button className="p-2 border rounded hover:bg-white text-gray-400"><ChevronRight size={16}/></button>
                </div>
            </div>
        </div>
    );
};

export default PostInternship;