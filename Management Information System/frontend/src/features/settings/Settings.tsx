import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { Bell, Lock, Globe, Database, Loader2, Check, Users, Plus, X } from 'lucide-react';

interface UserData {
    id: string;
    name: string;
    email: string;
    role: string;
    joined_at: string;
}

export const Settings = () => {
    const [loading, setLoading] = useState(false);
    const [saved, setSaved] = useState(false);

    // Form State
    const [hospitalName, setHospitalName] = useState("City General Hospital");
    const [timezone, setTimezone] = useState("UTC-05:00 (Eastern)");
    const [emailAlerts, setEmailAlerts] = useState(true);
    const [smsAlerts, setSmsAlerts] = useState(false);
    const [criticalSounds, setCriticalSounds] = useState(true);
    const [sessionTimeout, setSessionTimeout] = useState("15 min");

    // User Management State
    const [users, setUsers] = useState<UserData[]>([]);
    const [usersLoading, setUsersLoading] = useState(true);
    const [showAddModal, setShowAddModal] = useState(false);
    const [editingUser, setEditingUser] = useState<UserData | null>(null);
    const [formData, setFormData] = useState({
        id: '',
        name: '',
        email: '',
        password: '',
        role: 'doctor'
    });

    // Check if current user is admin
    const [isAdmin, setIsAdmin] = useState(false);

    useEffect(() => {
        const storedUser = localStorage.getItem('user');
        if (storedUser) {
            try {
                const user = JSON.parse(storedUser);
                setIsAdmin(user.role === 'admin');
            } catch (e) {
                console.error("Failed to parse user data", e);
            }
        }
    }, []);

    const fetchUsers = async () => {
        try {
            const res = await fetch('http://localhost/Management%20Information%20System/backend/api/users.php');
            const data = await res.json();
            if (Array.isArray(data)) {
                setUsers(data);
            }
        } catch (error) {
            console.error(error);
        } finally {
            setUsersLoading(false);
        }
    };

    useEffect(() => {
        fetchUsers();
    }, []);

    const handleAddUser = async (e: React.FormEvent) => {
        e.preventDefault();
        try {
            const res = await fetch('http://localhost/Management%20Information%20System/backend/api/users.php', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(formData)
            });
            if (res.ok) {
                setShowAddModal(false);
                setFormData({ id: '', name: '', email: '', password: '', role: 'doctor' });
                fetchUsers();
            }
        } catch (err) {
            console.error(err);
        }
    };

    const handleEditUser = async (e: React.FormEvent) => {
        e.preventDefault();
        try {
            const res = await fetch('http://localhost/Management%20Information%20System/backend/api/users.php', {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(formData)
            });
            if (res.ok) {
                setEditingUser(null);
                setFormData({ id: '', name: '', email: '', password: '', role: 'doctor' });
                fetchUsers();
            }
        } catch (err) {
            console.error(err);
        }
    };

    const openEditModal = (user: UserData) => {
        setEditingUser(user);
        setFormData({
            id: user.id,
            name: user.name,
            email: user.email,
            password: '', // Don't populate password for security
            role: user.role
        });
    };

    const closeModal = () => {
        setShowAddModal(false);
        setEditingUser(null);
        setFormData({ id: '', name: '', email: '', password: '', role: 'doctor' });
    };

    const handleSave = () => {
        setLoading(true);
        // Simulate API call
        setTimeout(() => {
            setLoading(false);
            setSaved(true);
            setTimeout(() => setSaved(false), 2000);
        }, 1000);
    };

    return (
        <div className="space-y-6 relative">
            {/* Add/Edit User Modal */}
            {(showAddModal || editingUser) && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
                    <div className="bg-white dark:bg-slate-900 w-full max-w-md rounded-2xl shadow-2xl border border-slate-200 dark:border-slate-800 overflow-hidden">
                        <div className="p-4 border-b border-slate-100 dark:border-slate-800 flex justify-between items-center">
                            <h3 className="font-bold text-lg dark:text-white">{editingUser ? 'Edit User' : 'Add New User'}</h3>
                            <button onClick={closeModal} className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-300 transition-colors">
                                <X size={20} />
                            </button>
                        </div>
                        <form onSubmit={editingUser ? handleEditUser : handleAddUser} className="p-6 space-y-4">
                            <div>
                                <label className="block text-sm font-medium mb-1 dark:text-slate-300">Name</label>
                                <input
                                    required
                                    type="text"
                                    className="w-full p-2 rounded-lg border dark:bg-slate-800 dark:border-slate-700 dark:text-white"
                                    value={formData.name}
                                    onChange={e => setFormData({ ...formData, name: e.target.value })}
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium mb-1 dark:text-slate-300">Email</label>
                                <input
                                    required
                                    type="email"
                                    className="w-full p-2 rounded-lg border dark:bg-slate-800 dark:border-slate-700 dark:text-white"
                                    value={formData.email}
                                    onChange={e => setFormData({ ...formData, email: e.target.value })}
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium mb-1 dark:text-slate-300">
                                    Password {editingUser && <span className="text-xs text-slate-500">(leave blank to keep current)</span>}
                                </label>
                                <input
                                    required={!editingUser}
                                    type="password"
                                    placeholder={editingUser ? "Leave blank to keep current password" : ""}
                                    className="w-full p-2 rounded-lg border dark:bg-slate-800 dark:border-slate-700 dark:text-white"
                                    value={formData.password}
                                    onChange={e => setFormData({ ...formData, password: e.target.value })}
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium mb-1 dark:text-slate-300">Role</label>
                                <select
                                    className="w-full p-2 rounded-lg border dark:bg-slate-800 dark:border-slate-700 dark:text-white"
                                    value={formData.role}
                                    onChange={e => setFormData({ ...formData, role: e.target.value })}
                                >
                                    <option value="doctor">Doctor</option>
                                    <option value="nurse">Nurse</option>
                                    <option value="receptionist">Receptionist</option>
                                    <option value="admin">Admin</option>
                                </select>
                            </div>
                            <div className="flex gap-2 pt-2">
                                <Button type="button" variant="outline" onClick={closeModal} className="flex-1">
                                    Cancel
                                </Button>
                                <Button type="submit" className="flex-1">
                                    {editingUser ? 'Update User' : 'Create User'}
                                </Button>
                            </div>
                        </form>
                    </div>
                </div>
            )}

            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <div>
                    <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white">Settings</h1>
                    <p className="text-sm sm:text-base text-slate-500 dark:text-slate-400 mt-1 font-medium">Manage application preferences and configurations.</p>
                </div>
                <Button
                    onClick={handleSave}
                    disabled={loading || saved}
                    className={`w-full sm:w-auto bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow-lg shadow-indigo-500/20 border-0 min-w-[140px] transition-all duration-300 ${saved ? "from-emerald-500 to-emerald-600" : ""}`}
                >
                    {loading ? <Loader2 className="animate-spin mr-2 h-4 w-4" /> : saved ? <Check className="mr-2 h-4 w-4" /> : null}
                    {loading ? 'Saving...' : saved ? 'Saved!' : 'Save Changes'}
                </Button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Card>
                    <CardHeader>
                        <div className="flex items-center gap-2">
                            <div className="p-2 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                                <Globe className="h-5 w-5 text-blue-500 dark:text-blue-400" />
                            </div>
                            <CardTitle>General</CardTitle>
                        </div>
                        <CardDescription>Basic system configuration</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <div className="flex items-center justify-between">
                            <div className="space-y-0.5">
                                <label className="text-sm font-bold text-slate-900 dark:text-slate-200">Hospital Name</label>
                                <p className="text-xs text-slate-500 dark:text-slate-400">Display name for reports</p>
                            </div>
                            <input
                                value={hospitalName}
                                onChange={(e) => setHospitalName(e.target.value)}
                                className="border border-slate-200 dark:border-slate-700 rounded-xl px-3 py-2 text-sm w-48 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white focus:ring-2 focus:ring-indigo-500 outline-none transition-all"
                            />
                        </div>
                        <div className="flex items-center justify-between">
                            <div className="space-y-0.5">
                                <label className="text-sm font-bold text-slate-900 dark:text-slate-200">Timezone</label>
                            </div>
                            <select
                                value={timezone}
                                onChange={(e) => setTimezone(e.target.value)}
                                className="border border-slate-200 dark:border-slate-700 rounded-xl px-3 py-2 text-sm w-48 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white focus:ring-2 focus:ring-indigo-500 outline-none transition-all"
                            >
                                <option>UTC-05:00 (Eastern)</option>
                                <option>UTC-08:00 (Pacific)</option>
                                <option>UTC+00:00 (GMT)</option>
                                <option>UTC+01:00 (CET)</option>
                            </select>
                        </div>
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader>
                        <div className="flex items-center gap-2">
                            <div className="p-2 bg-orange-50 dark:bg-orange-900/20 rounded-lg">
                                <Bell className="h-5 w-5 text-orange-500 dark:text-orange-400" />
                            </div>
                            <CardTitle>Notifications</CardTitle>
                        </div>
                        <CardDescription>Alerts and messaging preferences</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <div className="flex items-center justify-between">
                            <span className="text-sm font-bold text-slate-900 dark:text-slate-200">Email Alerts</span>
                            <input
                                type="checkbox"
                                checked={emailAlerts}
                                onChange={(e) => setEmailAlerts(e.target.checked)}
                                className="w-5 h-5 rounded text-indigo-600 focus:ring-indigo-500 border-gray-300 dark:border-slate-600 dark:bg-slate-700 transition-all cursor-pointer"
                            />
                        </div>
                        <div className="flex items-center justify-between">
                            <span className="text-sm font-bold text-slate-900 dark:text-slate-200">SMS Notifications</span>
                            <input
                                type="checkbox"
                                checked={smsAlerts}
                                onChange={(e) => setSmsAlerts(e.target.checked)}
                                className="w-5 h-5 rounded text-indigo-600 focus:ring-indigo-500 border-gray-300 dark:border-slate-600 dark:bg-slate-700 transition-all cursor-pointer"
                            />
                        </div>
                        <div className="flex items-center justify-between">
                            <span className="text-sm font-bold text-slate-900 dark:text-slate-200">Critical Priority Sounds</span>
                            <input
                                type="checkbox"
                                checked={criticalSounds}
                                onChange={(e) => setCriticalSounds(e.target.checked)}
                                className="w-5 h-5 rounded text-indigo-600 focus:ring-indigo-500 border-gray-300 dark:border-slate-600 dark:bg-slate-700 transition-all cursor-pointer"
                            />
                        </div>
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader>
                        <div className="flex items-center gap-2">
                            <div className="p-2 bg-red-50 dark:bg-red-900/20 rounded-lg">
                                <Lock className="h-5 w-5 text-red-500 dark:text-red-400" />
                            </div>
                            <CardTitle>Security</CardTitle>
                        </div>
                        <CardDescription>Password policies and session timers</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <div className="flex items-center justify-between">
                            <div className="space-y-0.5">
                                <label className="text-sm font-bold text-slate-900 dark:text-slate-200">Session Timeout</label>
                                <p className="text-xs text-slate-500 dark:text-slate-400">Auto-logout after inactivity</p>
                            </div>
                            <select
                                value={sessionTimeout}
                                onChange={(e) => setSessionTimeout(e.target.value)}
                                className="border border-slate-200 dark:border-slate-700 rounded-xl px-3 py-2 text-sm w-32 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white focus:ring-2 focus:ring-indigo-500 outline-none transition-all"
                            >
                                <option>15 min</option>
                                <option>30 min</option>
                                <option>1 hour</option>
                                <option>4 hours</option>
                            </select>
                        </div>
                        <div className="pt-2">
                            <Button variant="outline" size="sm" className="w-full text-red-600 border-red-200 hover:bg-red-50 dark:border-red-900/30 dark:bg-red-900/10 dark:hover:bg-red-900/20 dark:text-red-400 transition-colors">Reset All Passwords</Button>
                        </div>
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader>
                        <div className="flex items-center gap-2">
                            <div className="p-2 bg-purple-50 dark:bg-purple-900/20 rounded-lg">
                                <Database className="h-5 w-5 text-purple-500 dark:text-purple-400" />
                            </div>
                            <CardTitle>Integration</CardTitle>
                        </div>
                        <CardDescription>External API connections</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <div className="flex items-center justify-between p-4 border border-slate-100 dark:border-slate-800 rounded-2xl bg-slate-50 dark:bg-slate-800/50">
                            <div className="flex items-center gap-3">
                                <div className="h-2.5 w-2.5 rounded-full bg-emerald-500 shadow-lg shadow-emerald-500/50"></div>
                                <span className="text-sm font-bold text-slate-800 dark:text-white">HIE Network</span>
                            </div>
                            <span className="text-xs font-bold text-emerald-600 dark:text-emerald-400 bg-emerald-100 dark:bg-emerald-900/30 px-2 py-1 rounded-md">Connected</span>
                        </div>
                        <div className="flex items-center justify-between p-4 border border-slate-100 dark:border-slate-800 rounded-2xl bg-slate-50 dark:bg-slate-800/50">
                            <div className="flex items-center gap-3">
                                <div className="h-2.5 w-2.5 rounded-full bg-amber-500 shadow-lg shadow-amber-500/50 animate-pulse"></div>
                                <span className="text-sm font-bold text-slate-800 dark:text-white">Lab Systems</span>
                            </div>
                            <span className="text-xs font-bold text-amber-600 dark:text-amber-400 bg-amber-100 dark:bg-amber-900/30 px-2 py-1 rounded-md">Syncing...</span>
                        </div>
                    </CardContent>
                </Card>
            </div>

            {/* User Management Section - Admin Only */}
            {isAdmin && (
                <Card className="col-span-full">
                    <CardHeader>
                        <div className="flex items-center justify-between">
                            <div>
                                <div className="flex items-center gap-2">
                                    <div className="p-2 bg-indigo-50 dark:bg-indigo-900/20 rounded-lg">
                                        <Users className="h-5 w-5 text-indigo-500 dark:text-indigo-400" />
                                    </div>
                                    <CardTitle>User Management</CardTitle>
                                </div>
                                <CardDescription>Manage system users and their access (Admin Only)</CardDescription>
                            </div>
                            <Button onClick={() => setShowAddModal(true)}>
                                <Plus className="mr-2 h-4 w-4" />
                                Add User
                            </Button>
                        </div>
                    </CardHeader>
                    <CardContent>
                        <div className="overflow-x-auto">
                            <table className="w-full text-sm text-left">
                                <thead className="text-xs text-slate-500 dark:text-slate-400 uppercase bg-slate-50 dark:bg-slate-800/50">
                                    <tr>
                                        <th className="px-4 py-3">ID</th>
                                        <th className="px-4 py-3">Name</th>
                                        <th className="px-4 py-3">Email</th>
                                        <th className="px-4 py-3">Role</th>
                                        <th className="px-4 py-3">Joined</th>
                                        <th className="px-4 py-3">Actions</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {usersLoading ? (
                                        <tr><td colSpan={6} className="text-center py-4">Loading users...</td></tr>
                                    ) : users.map((user) => (
                                        <tr key={user.id} className="border-b border-slate-100 dark:border-slate-800 last:border-0 hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors">
                                            <td className="px-4 py-3 text-slate-500">{user.id}</td>
                                            <td className="px-4 py-3 font-medium text-slate-900 dark:text-slate-200">{user.name}</td>
                                            <td className="px-4 py-3 text-slate-500 dark:text-slate-400">{user.email}</td>
                                            <td className="px-4 py-3">
                                                <span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-indigo-100 text-indigo-800 dark:bg-indigo-900/30 dark:text-indigo-300 capitalize">
                                                    {user.role}
                                                </span>
                                            </td>
                                            <td className="px-4 py-3 text-slate-500 dark:text-slate-400">{user.joined_at}</td>
                                            <td className="px-4 py-3">
                                                <Button
                                                    variant="ghost"
                                                    size="sm"
                                                    onClick={() => openEditModal(user)}
                                                    className="dark:text-slate-300 dark:hover:text-white dark:hover:bg-slate-800"
                                                >
                                                    Edit
                                                </Button>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </CardContent>
                </Card>
            )}
        </div>
    );
};
