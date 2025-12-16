import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { Plus, Search, Filter, AlertCircle, CheckCircle, Clock, X, Loader2 } from 'lucide-react';

// Define Interface for Referral Data from API
interface Referral {
    id: string;
    patient: string;
    age: number;
    from: string;
    to: string;
    priority: string;
    status: string;
    received: string;
}

export const Referrals = () => {
    const [referrals, setReferrals] = useState<Referral[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [searchQuery, setSearchQuery] = useState('');

    useEffect(() => {
        const fetchReferrals = async () => {
            try {
                // IMPORTANT: Ensure this URL matches your WAMP setup
                const response = await fetch('http://localhost/Management%20Information%20System/backend/api/referrals.php');

                if (!response.ok) {
                    throw new Error('Failed to fetch referrals');
                }

                const data = await response.json();
                setReferrals(data);
            } catch (err) {
                console.error("Error fetching data:", err);
                // Fallback to empty list or keep loading false to show error
                setError('Failed to load referrals. Is the backend running?');
            } finally {
                setLoading(false);
            }
        };

        fetchReferrals();
    }, []);

    const filteredReferrals = referrals.filter(ref =>
        ref.patient.toLowerCase().includes(searchQuery.toLowerCase()) ||
        ref.id.toLowerCase().includes(searchQuery.toLowerCase())
    );

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-slate-50">eReferrals</h1>
                    <p className="text-slate-500 dark:text-slate-400 mt-1">Manage incoming and outgoing patient referrals.</p>
                </div>
                <Button>
                    <Plus className="mr-2 h-4 w-4" />
                    New Referral
                </Button>
            </div>

            <Card>
                <CardHeader>
                    <div className="flex flex-col md:flex-row justify-between items-center gap-4">
                        <CardTitle>Incoming Referrals</CardTitle>
                        <div className="flex w-full md:w-auto space-x-2">
                            <div className="relative flex-1 md:w-64">
                                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                                <input
                                    type="text"
                                    placeholder="Search patients..."
                                    value={searchQuery}
                                    onChange={(e) => setSearchQuery(e.target.value)}
                                    className="w-full pl-9 pr-4 py-2 text-sm bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 text-slate-900 dark:text-white placeholder-slate-400"
                                />
                                {searchQuery && (
                                    <button
                                        onClick={() => setSearchQuery('')}
                                        className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
                                    >
                                        <X className="h-4 w-4" />
                                    </button>
                                )}
                            </div>
                            <Button variant="outline" size="sm">
                                <Filter className="mr-2 h-4 w-4" />
                                Filter
                            </Button>
                        </div>
                    </div>
                </CardHeader>
                <CardContent>
                    {loading ? (
                        <div className="flex justify-center items-center py-12">
                            <Loader2 className="h-8 w-8 animate-spin text-indigo-500" />
                            <span className="ml-2 text-slate-500">Loading referrals...</span>
                        </div>
                    ) : error ? (
                        <div className="text-center py-12 text-red-500">
                            <p>{error}</p>
                            <p className="text-sm text-slate-400 mt-2">Check console for details.</p>
                        </div>
                    ) : filteredReferrals.length === 0 ? (
                        <div className="text-center py-12 text-slate-500">
                            No referrals found.
                        </div>
                    ) : (
                        <div className="overflow-x-auto">
                            <table className="w-full text-sm text-left">
                                <thead className="text-xs text-slate-500 dark:text-slate-400 uppercase bg-slate-50 dark:bg-slate-800/50">
                                    <tr>
                                        <th className="px-4 py-3">ID</th>
                                        <th className="px-4 py-3">Patient</th>
                                        <th className="px-4 py-3">Origin</th>
                                        <th className="px-4 py-3">Priority</th>
                                        <th className="px-4 py-3">Status</th>
                                        <th className="px-4 py-3">Received</th>
                                        <th className="px-4 py-3">Actions</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {filteredReferrals.map((ref) => (
                                        <tr key={ref.id} className="border-b border-slate-100 dark:border-slate-800 last:border-0 hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors">
                                            <td className="px-4 py-3 font-medium text-slate-900 dark:text-slate-200">{ref.id}</td>
                                            <td className="px-4 py-3">
                                                <div>
                                                    <div className="font-medium text-slate-900 dark:text-slate-200">{ref.patient}</div>
                                                    <div className="text-xs text-slate-500 dark:text-slate-400">{ref.age} yrs</div>
                                                </div>
                                            </td>
                                            <td className="px-4 py-3 text-slate-500 dark:text-slate-400">{ref.from}</td>
                                            <td className="px-4 py-3">
                                                <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-bold border
                                                    ${ref.priority === 'Critical' ? 'bg-red-100 text-red-800 border-red-200 dark:bg-red-900/30 dark:text-red-300 dark:border-red-900/50' :
                                                        ref.priority === 'High' ? 'bg-orange-100 text-orange-800 border-orange-200 dark:bg-orange-900/30 dark:text-orange-300 dark:border-orange-900/50' :
                                                            ref.priority === 'Medium' ? 'bg-blue-100 text-blue-800 border-blue-200 dark:bg-blue-900/30 dark:text-blue-300 dark:border-blue-900/50' :
                                                                'bg-slate-100 text-slate-800 border-slate-200 dark:bg-slate-800 dark:text-slate-300 dark:border-slate-700'}`}>
                                                    {ref.priority}
                                                </span>
                                            </td>
                                            <td className="px-4 py-3">
                                                <div className="flex items-center text-slate-700 dark:text-slate-300">
                                                    {ref.status === 'Pending Review' && <AlertCircle className="w-4 h-4 text-yellow-500 mr-2" />}
                                                    {ref.status === 'Accepted' && <CheckCircle className="w-4 h-4 text-green-500 mr-2" />}
                                                    {ref.status === 'Triaged' && <Clock className="w-4 h-4 text-blue-500 mr-2" />}
                                                    {ref.status}
                                                </div>
                                            </td>
                                            <td className="px-4 py-3 text-slate-500 dark:text-slate-400">{ref.received}</td>
                                            <td className="px-4 py-3">
                                                <Button variant="outline" size="sm">Review</Button>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    )}
                </CardContent>
            </Card>
        </div>
    );
};
