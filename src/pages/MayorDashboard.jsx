import React, { useState, useEffect } from 'react';
import { CheckCircle, Clock, AlertCircle, Send, Loader2, LogOut, X, TrendingUp, BarChart3 } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const MayorDashboard = () => {
    const [issues, setIssues] = useState([]);
    const [loading, setLoading] = useState(true);
    const [selectedIssue, setSelectedIssue] = useState(null);
    const [email, setEmail] = useState('');
    const [message, setMessage] = useState('');
    const navigate = useNavigate();

    const user = JSON.parse(localStorage.getItem('user') || '{}');

    useEffect(() => {
        if (!user.id || user.role !== 'mayor') {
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

    const updateStatus = async (id, newStatus) => {
        try {
            const res = await fetch(`http://localhost:5000/api/issues/${id}/status`, {
                method: 'PATCH',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ status: newStatus }),
            });
            if (res.ok) {
                fetchIssues();
            }
        } catch (error) {
            console.error('Error updating status:', error);
        }
    };

    const handleForward = async (e) => {
        e.preventDefault();
        if (!selectedIssue || !email) return;

        try {
            const res = await fetch(`http://localhost:5000/api/issues/${selectedIssue._id}/forward`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ email, message }),
            });

            if (res.ok) {
                alert('Issue forwarded successfully!');
                setSelectedIssue(null);
                setEmail('');
                setMessage('');
            }
        } catch (error) {
            console.error('Error forwarding issue:', error);
        }
    };

    const handleLogout = () => {
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        navigate('/login');
    };

    const stats = {
        total: issues.length,
        open: issues.filter(i => i.status === 'Open').length,
        inProgress: issues.filter(i => i.status === 'In Progress').length,
        completed: issues.filter(i => i.status === 'Completed').length,
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
            {/* Header */}
            <div className="bg-slate-800/50 border-b border-cyan-500/20 backdrop-blur-sm sticky top-0 z-10">
                <div className="container mx-auto px-6 py-4 flex justify-between items-center">
                    <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-cyan-500 to-purple-600 flex items-center justify-center">
                            <BarChart3 className="w-6 h-6 text-white" />
                        </div>
                        <h1 className="text-2xl font-bold bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">
                            Command Center
                        </h1>
                    </div>
                    <div className="flex items-center gap-4">
                        <div className="text-sm text-cyan-300">Mayor's Office</div>
                        <button
                            onClick={handleLogout}
                            className="text-slate-400 hover:text-red-400 transition-colors p-2 rounded-lg hover:bg-slate-700/50"
                            title="Log Out"
                        >
                            <LogOut className="w-5 h-5" />
                        </button>
                    </div>
                </div>
            </div>

            {/* Stats */}
            <div className="container mx-auto px-6 py-6">
                <div className="grid grid-cols-4 gap-4 mb-6">
                    <div className="bg-gradient-to-br from-slate-800/80 to-slate-900/80 backdrop-blur-sm border border-cyan-500/30 rounded-xl p-4">
                        <div className="text-cyan-400 text-sm font-medium mb-1">Total Issues</div>
                        <div className="text-3xl font-bold text-white">{stats.total}</div>
                    </div>
                    <div className="bg-gradient-to-br from-slate-800/80 to-slate-900/80 backdrop-blur-sm border border-amber-500/30 rounded-xl p-4">
                        <div className="text-amber-400 text-sm font-medium mb-1">Open</div>
                        <div className="text-3xl font-bold text-white">{stats.open}</div>
                    </div>
                    <div className="bg-gradient-to-br from-slate-800/80 to-slate-900/80 backdrop-blur-sm border border-purple-500/30 rounded-xl p-4">
                        <div className="text-purple-400 text-sm font-medium mb-1">In Progress</div>
                        <div className="text-3xl font-bold text-white">{stats.inProgress}</div>
                    </div>
                    <div className="bg-gradient-to-br from-slate-800/80 to-slate-900/80 backdrop-blur-sm border border-emerald-500/30 rounded-xl p-4">
                        <div className="text-emerald-400 text-sm font-medium mb-1">Completed</div>
                        <div className="text-3xl font-bold text-white">{stats.completed}</div>
                    </div>
                </div>

                {loading ? (
                    <div className="flex justify-center py-20">
                        <Loader2 className="w-8 h-8 animate-spin text-cyan-400" />
                    </div>
                ) : (
                    <div className="bg-gradient-to-br from-slate-800/50 to-slate-900/50 backdrop-blur-sm border border-cyan-500/20 rounded-xl overflow-hidden">
                        <table className="w-full text-left">
                            <thead className="bg-slate-900/50 border-b border-cyan-500/20">
                                <tr>
                                    <th className="px-6 py-4 font-bold text-cyan-400 text-sm uppercase tracking-wider">Issue</th>
                                    <th className="px-6 py-4 font-bold text-cyan-400 text-sm uppercase tracking-wider">Location</th>
                                    <th className="px-6 py-4 font-bold text-cyan-400 text-sm uppercase tracking-wider">Votes</th>
                                    <th className="px-6 py-4 font-bold text-cyan-400 text-sm uppercase tracking-wider">Status</th>
                                    <th className="px-6 py-4 font-bold text-cyan-400 text-sm uppercase tracking-wider">Actions</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-cyan-500/10">
                                {issues.map((issue) => (
                                    <tr key={issue._id} className="hover:bg-slate-700/30 transition-colors group">
                                        <td className="px-6 py-4">
                                            <div className="font-bold text-white mb-1">{issue.title}</div>
                                            <div className="text-sm text-slate-400 line-clamp-1">{issue.description}</div>
                                        </td>
                                        <td className="px-6 py-4 text-slate-300">{issue.location}</td>
                                        <td className="px-6 py-4">
                                            <div className="flex items-center gap-1 text-purple-400 font-bold">
                                                <TrendingUp className="w-4 h-4" />
                                                {issue.upvotes}
                                            </div>
                                        </td>
                                        <td className="px-6 py-4">
                                            <span className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold border ${issue.status === 'Completed'
                                                    ? 'bg-emerald-500/20 border-emerald-500/50 text-emerald-400' :
                                                    issue.status === 'In Progress'
                                                        ? 'bg-purple-500/20 border-purple-500/50 text-purple-400' :
                                                        'bg-amber-500/20 border-amber-500/50 text-amber-400'
                                                }`}>
                                                {issue.status === 'Completed' && <CheckCircle className="w-3.5 h-3.5" />}
                                                {issue.status === 'In Progress' && <Clock className="w-3.5 h-3.5" />}
                                                {issue.status === 'Open' && <AlertCircle className="w-3.5 h-3.5" />}
                                                {issue.status}
                                            </span>
                                        </td>
                                        <td className="px-6 py-4">
                                            <div className="flex items-center gap-2">
                                                <select
                                                    className="bg-slate-700/50 border border-cyan-500/30 text-white rounded-lg text-sm py-1.5 px-3 outline-none focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/20"
                                                    value={issue.status}
                                                    onChange={(e) => updateStatus(issue._id, e.target.value)}
                                                >
                                                    <option value="Open">Open</option>
                                                    <option value="In Progress">In Progress</option>
                                                    <option value="Completed">Completed</option>
                                                </select>
                                                <button
                                                    onClick={() => setSelectedIssue(issue)}
                                                    className="p-2 text-cyan-400 hover:text-cyan-300 hover:bg-cyan-500/10 rounded-lg transition-all border border-cyan-500/30 hover:border-cyan-400/50"
                                                    title="Forward Issue"
                                                >
                                                    <Send className="w-4 h-4" />
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                )}
            </div>

            {/* Forward Modal */}
            {selectedIssue && (
                <div className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center z-50 p-4">
                    <div className="bg-gradient-to-br from-slate-800 to-slate-900 border border-cyan-500/30 rounded-2xl w-full max-w-md p-8 relative shadow-2xl shadow-cyan-500/10">
                        <button
                            onClick={() => setSelectedIssue(null)}
                            className="absolute top-4 right-4 text-slate-400 hover:text-white transition-colors"
                        >
                            <X className="w-6 h-6" />
                        </button>

                        <div className="flex items-center gap-3 mb-4">
                            <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-cyan-500 to-purple-600 flex items-center justify-center">
                                <Send className="w-5 h-5 text-white" />
                            </div>
                            <h2 className="text-2xl font-bold text-white">Forward Issue</h2>
                        </div>
                        <p className="text-slate-400 mb-6">Send "{selectedIssue.title}" to a relevant authority.</p>

                        <form onSubmit={handleForward} className="space-y-4">
                            <div>
                                <label className="block text-sm font-medium text-cyan-400 mb-2">Receiver's Email</label>
                                <input
                                    type="email"
                                    required
                                    className="w-full px-4 py-2.5 rounded-lg bg-slate-700/50 border border-cyan-500/30 text-white placeholder-slate-500 focus:ring-2 focus:ring-cyan-400/50 focus:border-cyan-400 outline-none"
                                    value={email}
                                    onChange={e => setEmail(e.target.value)}
                                    placeholder="authority@city.gov"
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-cyan-400 mb-2">Message (Optional)</label>
                                <textarea
                                    rows="3"
                                    className="w-full px-4 py-2.5 rounded-lg bg-slate-700/50 border border-cyan-500/30 text-white placeholder-slate-500 focus:ring-2 focus:ring-cyan-400/50 focus:border-cyan-400 outline-none resize-none"
                                    value={message}
                                    onChange={e => setMessage(e.target.value)}
                                    placeholder="Add a note..."
                                />
                            </div>

                            <button
                                type="submit"
                                className="w-full py-3 rounded-lg bg-gradient-to-r from-cyan-500 to-purple-600 text-white font-bold hover:from-cyan-400 hover:to-purple-500 transition-all flex items-center justify-center gap-2 shadow-lg shadow-cyan-500/20"
                            >
                                <Send className="w-4 h-4" /> Send Email
                            </button>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
};

export default MayorDashboard;
