import React, { useState, useEffect } from 'react';
import { Plus, Heart, MapPin, Loader2, LogOut, X, TrendingUp, Trash2 } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const ResidentDashboard = () => {
    const [issues, setIssues] = useState([]);
    const [loading, setLoading] = useState(true);
    const [showModal, setShowModal] = useState(false);
    const [newIssue, setNewIssue] = useState({ title: '', description: '', location: '' });
    const navigate = useNavigate();

    const user = JSON.parse(localStorage.getItem('user') || '{}');

    useEffect(() => {
        if (!user.id) {
            navigate('/login');
            return;
        }
        fetchIssues();
    }, []);

    const fetchIssues = async () => {
        try {
            const res = await fetch('http://localhost:5000/api/issues');
            const data = await res.json();
            if (Array.isArray(data)) {
                setIssues(data);
            } else {
                setIssues([]);
            }
            setLoading(false);
        } catch (error) {
            console.error('Error fetching issues:', error);
            setIssues([]);
            setLoading(false);
        }
    };

    const handleVote = async (id) => {
        try {
            const res = await fetch(`http://localhost:5000/api/issues/${id}/vote`, {
                method: 'PATCH',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ userId: user.id }),
            });
            if (res.ok) {
                fetchIssues();
            }
        } catch (error) {
            console.error('Error voting:', error);
        }
    };

    const handleDelete = async (id) => {
        if (!window.confirm('Are you sure you want to delete this issue?')) {
            return;
        }

        try {
            const res = await fetch(`http://localhost:5000/api/issues/${id}`, {
                method: 'DELETE',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ userEmail: user.email }),
            });

            if (res.ok) {
                fetchIssues();
            } else {
                const data = await res.json();
                alert(data.message || 'Failed to delete issue');
            }
        } catch (error) {
            console.error('Error deleting issue:', error);
            alert('Failed to delete issue');
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const res = await fetch('http://localhost:5000/api/issues', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ ...newIssue, createdBy: user.email }),
            });
            if (res.ok) {
                setShowModal(false);
                setNewIssue({ title: '', description: '', location: '' });
                fetchIssues();
            }
        } catch (error) {
            console.error('Error posting issue:', error);
        }
    };

    const handleLogout = () => {
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        navigate('/login');
    };

    const stats = {
        total: issues.length,
        myVotes: issues.filter(i => i.upvotedBy && i.upvotedBy.includes(user.id)).length,
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
            {/* Header */}
            <div className="bg-slate-800/50 border-b border-cyan-500/20 backdrop-blur-sm sticky top-0 z-10">
                <div className="container mx-auto px-6 py-4 flex justify-between items-center">
                    <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-cyan-500 to-purple-600 flex items-center justify-center">
                            <TrendingUp className="w-6 h-6 text-white" />
                        </div>
                        <h1 className="text-2xl font-bold bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">
                            Community Hub
                        </h1>
                    </div>
                    <div className="flex gap-3">
                        <button
                            onClick={() => setShowModal(true)}
                            className="bg-gradient-to-r from-cyan-500 to-purple-600 text-white px-5 py-2.5 rounded-lg font-bold hover:from-cyan-400 hover:to-purple-500 transition-all flex items-center gap-2 shadow-lg shadow-cyan-500/20"
                        >
                            <Plus className="w-5 h-5" /> Report Issue
                        </button>
                        <button
                            onClick={handleLogout}
                            className="text-slate-400 hover:text-red-400 transition-colors p-2 rounded-lg hover:bg-slate-700/50"
                            title="Log Out"
                        >
                            <LogOut className="w-6 h-6" />
                        </button>
                    </div>
                </div>
            </div>

            {/* Stats Bar */}
            <div className="container mx-auto px-6 py-6">
                <div className="grid grid-cols-2 gap-4 mb-6">
                    <div className="bg-gradient-to-br from-slate-800/80 to-slate-900/80 backdrop-blur-sm border border-cyan-500/30 rounded-xl p-4">
                        <div className="text-cyan-400 text-sm font-medium mb-1">Total Issues</div>
                        <div className="text-3xl font-bold text-white">{stats.total}</div>
                    </div>
                    <div className="bg-gradient-to-br from-slate-800/80 to-slate-900/80 backdrop-blur-sm border border-purple-500/30 rounded-xl p-4">
                        <div className="text-purple-400 text-sm font-medium mb-1">Issues You Supported</div>
                        <div className="text-3xl font-bold text-white">{stats.myVotes}</div>
                    </div>
                </div>

                {/* Content */}
                {loading ? (
                    <div className="flex justify-center py-20">
                        <Loader2 className="w-8 h-8 animate-spin text-cyan-400" />
                    </div>
                ) : (
                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
                        {issues.map((issue) => {
                            const hasVoted = issue.upvotedBy && issue.upvotedBy.includes(user.id);
                            return (
                                <div
                                    key={issue._id}
                                    className="group bg-gradient-to-br from-slate-800/60 to-slate-900/60 backdrop-blur-sm border border-cyan-500/20 rounded-xl p-6 hover:border-cyan-400/40 hover:shadow-xl hover:shadow-cyan-500/10 transition-all"
                                >
                                    {/* Status Badge */}
                                    <div className="flex justify-between items-start mb-4">
                                        <h3 className="font-bold text-lg text-white line-clamp-1 flex-1">{issue.title}</h3>
                                        <span className={`ml-2 px-2.5 py-1 rounded-lg text-xs font-bold border whitespace-nowrap ${issue.status === 'Completed'
                                                ? 'bg-emerald-500/20 border-emerald-500/50 text-emerald-400' :
                                                issue.status === 'In Progress'
                                                    ? 'bg-purple-500/20 border-purple-500/50 text-purple-400' :
                                                    'bg-amber-500/20 border-amber-500/50 text-amber-400'
                                            }`}>
                                            {issue.status}
                                        </span>
                                    </div>

                                    {/* Description */}
                                    <p className="text-slate-400 text-sm mb-4 line-clamp-3">{issue.description}</p>

                                    {/* Location */}
                                    <div className="flex items-center gap-2 text-cyan-400 text-xs mb-5 border-t border-cyan-500/10 pt-4">
                                        <MapPin className="w-4 h-4" />
                                        <span className="text-slate-400">{issue.location}</span>
                                    </div>

                                    {/* Footer */}
                                    <div className="flex items-center justify-between border-t border-cyan-500/10 pt-4">
                                        <button
                                            onClick={() => handleVote(issue._id)}
                                            className={`flex items-center gap-2 transition-all font-bold text-sm px-4 py-2 rounded-lg ${hasVoted
                                                    ? 'bg-gradient-to-r from-pink-500/20 to-purple-500/20 border border-pink-500/50 text-pink-400'
                                                    : 'bg-slate-700/50 border border-cyan-500/30 text-slate-400 hover:text-cyan-400 hover:border-cyan-400/50'
                                                }`}
                                        >
                                            <Heart className={`w-4 h-4 ${hasVoted ? 'fill-current' : ''}`} />
                                            <span>{issue.upvotes}</span>
                                        </button>

                                        <div className="flex items-center gap-2">
                                            <span className="text-xs text-slate-500">by {issue.createdBy}</span>
                                            {issue.createdBy === user.email && (
                                                <button
                                                    onClick={() => handleDelete(issue._id)}
                                                    className="p-2 text-slate-400 hover:text-red-400 hover:bg-red-500/10 rounded-lg transition-all border border-transparent hover:border-red-500/30"
                                                    title="Delete Issue"
                                                >
                                                    <Trash2 className="w-4 h-4" />
                                                </button>
                                            )}
                                        </div>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                )}
            </div>

            {/* Modal */}
            {showModal && (
                <div className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center z-50 p-4">
                    <div className="bg-gradient-to-br from-slate-800 to-slate-900 border border-cyan-500/30 rounded-2xl w-full max-w-md p-8 relative shadow-2xl shadow-cyan-500/10">
                        <button
                            onClick={() => setShowModal(false)}
                            className="absolute top-4 right-4 text-slate-400 hover:text-white transition-colors"
                        >
                            <X className="w-6 h-6" />
                        </button>

                        <div className="flex items-center gap-3 mb-6">
                            <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-cyan-500 to-purple-600 flex items-center justify-center">
                                <Plus className="w-5 h-5 text-white" />
                            </div>
                            <h2 className="text-2xl font-bold text-white">Report an Issue</h2>
                        </div>

                        <form onSubmit={handleSubmit} className="space-y-4">
                            <div>
                                <label className="block text-sm font-medium text-cyan-400 mb-2">Title</label>
                                <input
                                    type="text"
                                    required
                                    className="w-full px-4 py-2.5 rounded-lg bg-slate-700/50 border border-cyan-500/30 text-white placeholder-slate-500 focus:ring-2 focus:ring-cyan-400/50 focus:border-cyan-400 outline-none"
                                    value={newIssue.title}
                                    onChange={e => setNewIssue({ ...newIssue, title: e.target.value })}
                                    placeholder="e.g., Pothole on Main St"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-cyan-400 mb-2">Location</label>
                                <input
                                    type="text"
                                    required
                                    className="w-full px-4 py-2.5 rounded-lg bg-slate-700/50 border border-cyan-500/30 text-white placeholder-slate-500 focus:ring-2 focus:ring-cyan-400/50 focus:border-cyan-400 outline-none"
                                    value={newIssue.location}
                                    onChange={e => setNewIssue({ ...newIssue, location: e.target.value })}
                                    placeholder="e.g., 123 Main St"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-cyan-400 mb-2">Description</label>
                                <textarea
                                    required
                                    rows="4"
                                    className="w-full px-4 py-2.5 rounded-lg bg-slate-700/50 border border-cyan-500/30 text-white placeholder-slate-500 focus:ring-2 focus:ring-cyan-400/50 focus:border-cyan-400 outline-none resize-none"
                                    value={newIssue.description}
                                    onChange={e => setNewIssue({ ...newIssue, description: e.target.value })}
                                    placeholder="Describe the issue in detail..."
                                />
                            </div>
                            <div className="flex gap-3 pt-4">
                                <button
                                    type="button"
                                    onClick={() => setShowModal(false)}
                                    className="flex-1 px-4 py-2.5 rounded-lg border border-slate-600 text-slate-300 font-medium hover:bg-slate-700/50 transition-all"
                                >
                                    Cancel
                                </button>
                                <button
                                    type="submit"
                                    className="flex-1 px-4 py-2.5 rounded-lg bg-gradient-to-r from-cyan-500 to-purple-600 text-white font-bold hover:from-cyan-400 hover:to-purple-500 transition-all shadow-lg shadow-cyan-500/20"
                                >
                                    Submit Report
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
};

export default ResidentDashboard;
