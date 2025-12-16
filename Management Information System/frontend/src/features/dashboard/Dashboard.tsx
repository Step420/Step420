import { useState, useEffect } from 'react';
import { Button } from '../../components/ui/Button';
import { Users, FileText, BedDouble, Calendar as CalendarIcon, ChevronRight, MoreHorizontal } from 'lucide-react';
import { AreaChart, Area, XAxis, Tooltip, ResponsiveContainer, BarChart, Bar, Legend, PieChart, Pie, Cell } from 'recharts';
import { useArrowKeys } from '../../hooks/useArrowKeys';

interface DashboardStats {
    totalPatients: { value: number; change: string; trend: string };
    totalUsers: { value: number; change: string; trend: string };
    pendingReferrals: { value: number; change: string; trend: string };
    totalReferrals: { value: number; change: string; trend: string };
    recentActivity: any[];
}

// Mock Data
const patientOverviewData = [
    { name: '4 Jul', child: 40, adult: 24, elderly: 24 },
    { name: '5 Jul', child: 30, adult: 13, elderly: 22 },
    { name: '6 Jul', child: 20, adult: 58, elderly: 22 },
    { name: '7 Jul', child: 27, adult: 39, elderly: 20 },
    { name: '8 Jul', child: 18, adult: 48, elderly: 21 },
    { name: '9 Jul', child: 23, adult: 38, elderly: 25 },
    { name: '10 Jul', child: 34, adult: 43, elderly: 21 },
];

const revenueData = [
    { name: 'Sun', income: 400, expense: 240 },
    { name: 'Mon', income: 300, expense: 139 },
    { name: 'Tue', income: 200, expense: 580 },
    { name: 'Wed', income: 278, expense: 390 },
    { name: 'Thu', income: 189, expense: 480 },
    { name: 'Fri', income: 239, expense: 380 },
    { name: 'Sat', income: 349, expense: 430 },
];

const departmentData = [
    { name: 'Emergency', value: 35, color: '#0f172a' }, // Dark Slate (Matches WellNest dark accent)
    { name: 'General', value: 28, color: '#6366f1' },   // Indigo
    { name: 'Internal', value: 20, color: '#94a3b8' },  // Slate-400
];

const doctors = [
    { name: 'Dr. Petra Winsburry', role: 'General Medicine', status: 'Available', color: 'bg-emerald-100 text-emerald-600' },
    { name: 'Dr. Ameena Karim', role: 'Orthopedics', status: 'Unavailable', color: 'bg-rose-100 text-rose-600' },
    { name: 'Dr. Olivia Martinez', role: 'Cardiology', status: 'Available', color: 'bg-emerald-100 text-emerald-600' },
];

const StatCard = ({ icon: Icon, label, value, subtext, trend, trendColor }: any) => (
    <div className="bg-white dark:bg-slate-900 p-6 rounded-[2rem] shadow-sm hover:shadow-md transition-shadow group">
        <div className="flex justify-between items-start mb-4">
            <div className={`p-3 rounded-2xl bg-indigo-50 dark:bg-indigo-900/20 text-indigo-600 dark:text-indigo-400`}>
                <Icon size={24} />
            </div>
            <div className={`px-2.5 py-1 rounded-full text-xs font-bold ${trendColor === 'green' ? 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400' : 'bg-rose-100 text-rose-700 dark:bg-rose-900/30 dark:text-rose-400'}`}>
                {trend}
            </div>
        </div>
        <div>
            <h3 className="text-3xl font-extrabold text-slate-800 dark:text-white mb-1">{value}</h3>
            <p className="text-sm font-bold text-slate-500 dark:text-slate-400">{label}</p>
            <p className="text-xs text-slate-400 mt-2 font-medium">{subtext}</p>
        </div>
    </div>
);

export const Dashboard = () => {
    const [stats, setStats] = useState<DashboardStats | null>(null);
    const [loading, setLoading] = useState(true);
    const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
    const [currentMonth, setCurrentMonth] = useState(new Date().getMonth());
    const [currentYear, setCurrentYear] = useState(new Date().getFullYear());
    const [isScheduleExpanded, setIsScheduleExpanded] = useState(true);

    useEffect(() => {
        const fetchStats = async () => {
            try {
                const response = await fetch('http://localhost/Management%20Information%20System/backend/api/stats.php');
                const data = await response.json();
                setStats(data);
            } catch (error) {
                console.error('Failed to fetch stats:', error);
            } finally {
                setLoading(false);
            }
        };

        fetchStats();
        // Refresh stats every 30 seconds
        const interval = setInterval(fetchStats, 30000);
        return () => clearInterval(interval);
    }, []);

    // Close dropdown when clicking outside
    useEffect(() => {
        const handleClickOutside = () => setActiveDropdown(null);
        if (activeDropdown) {
            document.addEventListener('click', handleClickOutside);
            return () => document.removeEventListener('click', handleClickOutside);
        }
    }, [activeDropdown]);

    const toggleDropdown = (id: string, e: React.MouseEvent) => {
        e.stopPropagation();
        setActiveDropdown(activeDropdown === id ? null : id);
    };

    const DropdownMenu = ({ id, options }: { id: string; options: { label: string; onClick: () => void }[] }) => (
        <div className="relative">
            <button
                onClick={(e) => toggleDropdown(id, e)}
                className="p-2 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg transition-colors"
            >
                <MoreHorizontal size={16} className="text-slate-400" />
            </button>
            {activeDropdown === id && (
                <div className="absolute right-0 mt-2 w-48 bg-white dark:bg-slate-800 rounded-xl shadow-lg border border-slate-200 dark:border-slate-700 py-2 z-50 animate-in fade-in slide-in-from-top-2 duration-200">
                    {options.map((option, index) => (
                        <button
                            key={index}
                            onClick={() => {
                                option.onClick();
                                setActiveDropdown(null);
                            }}
                            className="w-full px-4 py-2 text-left text-sm text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors"
                        >
                            {option.label}
                        </button>
                    ))}
                </div>
            )}
        </div>
    );

    // Month navigation functions
    const monthNames = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];

    const previousMonth = () => {
        if (currentMonth === 0) {
            setCurrentMonth(11);
            setCurrentYear(currentYear - 1);
        } else {
            setCurrentMonth(currentMonth - 1);
        }
    };

    const nextMonth = () => {
        if (currentMonth === 11) {
            setCurrentMonth(0);
            setCurrentYear(currentYear + 1);
        } else {
            setCurrentMonth(currentMonth + 1);
        }
    };

    const getDaysInMonth = (month: number, year: number) => {
        return new Date(year, month + 1, 0).getDate();
    };

    // Enable keyboard navigation for calendar
    useArrowKeys({
        onLeft: previousMonth,
        onRight: nextMonth
    });

    // Custom tooltip for revenue chart
    const CustomRevenueTooltip = ({ active, payload }: any) => {
        if (active && payload && payload.length) {
            return (
                <div className="bg-white dark:bg-slate-800 p-3 rounded-xl shadow-lg border border-slate-200 dark:border-slate-700">
                    <p className="text-xs font-bold text-slate-600 dark:text-slate-300 mb-2">{payload[0].payload.name}</p>
                    {payload.map((entry: any, index: number) => (
                        <div key={index} className="flex items-center gap-2 mb-1">
                            <div
                                className="w-3 h-3 rounded-full"
                                style={{ backgroundColor: entry.color }}
                            />
                            <span className="text-xs font-semibold" style={{ color: entry.color }}>
                                {entry.name}: ${entry.value}
                            </span>
                        </div>
                    ))}
                </div>
            );
        }
        return null;
    };

    // Custom tooltip for Patient Overview bar chart
    const CustomBarTooltip = ({ active, payload }: any) => {
        if (active && payload && payload.length) {
            return (
                <div className="bg-white dark:bg-slate-800 p-3 rounded-xl shadow-lg border border-slate-200 dark:border-slate-700">
                    <p className="text-xs font-bold text-slate-600 dark:text-slate-300 mb-2">{payload[0].payload.name}</p>
                    {payload.map((entry: any, index: number) => (
                        <div key={index} className="flex items-center gap-2 mb-1">
                            <div
                                className="w-3 h-3 rounded-sm"
                                style={{ backgroundColor: entry.fill }}
                            />
                            <span className="text-xs font-semibold" style={{ color: entry.fill }}>
                                {entry.dataKey}: {entry.value}
                            </span>
                        </div>
                    ))}
                </div>
            );
        }
        return null;
    };

    // Custom tooltip for Pie chart
    const CustomPieTooltip = ({ active, payload }: any) => {
        if (active && payload && payload.length) {
            return (
                <div className="bg-white dark:bg-slate-800 p-3 rounded-xl shadow-lg border border-slate-200 dark:border-slate-700">
                    <div className="flex items-center gap-2">
                        <div
                            className="w-4 h-4 rounded-full"
                            style={{ backgroundColor: payload[0].payload.color }}
                        />
                        <span className="text-xs font-bold" style={{ color: payload[0].payload.color }}>
                            {payload[0].name}: {payload[0].value}%
                        </span>
                    </div>
                </div>
            );
        }
        return null;
    };

    if (loading) {
        return (
            <div className="flex items-center justify-center h-96">
                <div className="text-slate-500 dark:text-slate-400">Loading dashboard...</div>
            </div>
        );
    }

    return (
        <div className="space-y-6 font-sans pb-10">
            {/* Top Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <StatCard
                    icon={Users}
                    label="Total Patients"
                    value={stats?.totalPatients.value.toString() || "0"}
                    subtext="Registered in system"
                    trend={stats?.totalPatients.change || "+0%"}
                    trendColor={stats?.totalPatients.trend === 'up' ? 'green' : 'red'}
                />
                <StatCard
                    icon={FileText}
                    label="Total Referrals"
                    value={stats?.totalReferrals.value.toString() || "0"}
                    subtext="All time referrals"
                    trend={stats?.totalReferrals.change || "+0%"}
                    trendColor={stats?.totalReferrals.trend === 'up' ? 'green' : 'red'}
                />
                <StatCard
                    icon={BedDouble}
                    label="Pending Referrals"
                    value={stats?.pendingReferrals.value.toString() || "0"}
                    subtext="Awaiting processing"
                    trend={stats?.pendingReferrals.change || "+0%"}
                    trendColor={stats?.pendingReferrals.trend === 'down' ? 'green' : 'red'}
                />
                <StatCard
                    icon={CalendarIcon}
                    label="System Users"
                    value={stats?.totalUsers.value.toString() || "0"}
                    subtext="Active staff members"
                    trend={stats?.totalUsers.change || "+0%"}
                    trendColor={stats?.totalUsers.trend === 'up' ? 'green' : 'red'}
                />
            </div>

            {/* Main Content Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Left Column (Charts & Lists) */}
                <div className="lg:col-span-2 space-y-6">
                    {/* Charts Row */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {/* Patient Overview (Bar) */}
                        <div className="bg-white dark:bg-slate-900 p-8 rounded-[2.5rem] shadow-sm">
                            <div className="flex justify-between items-center mb-6">
                                <h3 className="font-bold text-lg text-slate-800 dark:text-white">Patient Overview</h3>
                                <Button variant="ghost" size="sm" className="text-xs bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 rounded-lg">Last 8 Days</Button>
                            </div>
                            <div className="h-[200px] w-full">
                                <ResponsiveContainer width="100%" height="100%">
                                    <BarChart data={patientOverviewData} barCategoryGap="20%">
                                        <XAxis dataKey="name" fontSize={10} tickLine={false} axisLine={false} tick={{ fill: '#94a3b8' }} />
                                        <Tooltip content={<CustomBarTooltip />} />
                                        <Legend iconType="circle" fontSize={10} wrapperStyle={{ fontSize: '10px', paddingTop: '10px' }} />
                                        <Bar
                                            dataKey="child"
                                            stackId="a"
                                            fill="#009150"
                                            radius={[0, 0, 4, 4]}
                                            isAnimationActive={true}
                                            animationBegin={0}
                                            animationDuration={800}
                                            animationEasing="ease-out"
                                        />
                                        <Bar
                                            dataKey="adult"
                                            stackId="a"
                                            fill="#E86100"
                                            isAnimationActive={true}
                                            animationBegin={100}
                                            animationDuration={800}
                                            animationEasing="ease-out"
                                        />
                                        <Bar
                                            dataKey="elderly"
                                            stackId="a"
                                            fill="#D10047"
                                            radius={[4, 4, 0, 0]}
                                            isAnimationActive={true}
                                            animationBegin={200}
                                            animationDuration={800}
                                            animationEasing="ease-out"
                                        />
                                    </BarChart>
                                </ResponsiveContainer>
                            </div>
                        </div>

                        {/* Revenue/Hospital Activity (Enhanced Area Chart) */}
                        <div className="bg-white dark:bg-slate-900 p-8 rounded-[2.5rem] shadow-sm">
                            <div className="flex justify-between items-center mb-6">
                                <h3 className="font-bold text-lg text-slate-800 dark:text-white">Revenue</h3>
                                <div className="flex space-x-2">
                                    <span className="text-[10px] font-bold px-3 py-1 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-md shadow-md shadow-indigo-500/20">Week</span>
                                </div>
                            </div>
                            <div className="mb-4">
                                <span className="text-2xl font-extrabold text-slate-800 dark:text-white">$1,495</span>
                                <span className="text-xs text-emerald-500 ml-2 font-bold">+12.5%</span>
                            </div>
                            <div className="h-[150px] w-full">
                                <ResponsiveContainer width="100%" height="100%">
                                    <AreaChart data={revenueData}>
                                        <defs>
                                            <linearGradient id="colorIncome" x1="0" y1="0" x2="0" y2="1">
                                                <stop offset="5%" stopColor="#6366f1" stopOpacity={0.3} />
                                                <stop offset="95%" stopColor="#6366f1" stopOpacity={0} />
                                            </linearGradient>
                                            <linearGradient id="colorExpense" x1="0" y1="0" x2="0" y2="1">
                                                <stop offset="5%" stopColor="#ef4444" stopOpacity={0.2} />
                                                <stop offset="95%" stopColor="#ef4444" stopOpacity={0} />
                                            </linearGradient>
                                        </defs>
                                        <XAxis
                                            dataKey="name"
                                            fontSize={10}
                                            tickLine={false}
                                            axisLine={false}
                                            tick={{ fill: '#94a3b8' }}
                                        />
                                        <Tooltip content={<CustomRevenueTooltip />} />
                                        <Area
                                            type="monotone"
                                            dataKey="income"
                                            stroke="#6366f1"
                                            strokeWidth={3}
                                            fillOpacity={1}
                                            fill="url(#colorIncome)"
                                        />
                                        <Area
                                            type="monotone"
                                            dataKey="expense"
                                            stroke="#ef4444"
                                            strokeWidth={2}
                                            fillOpacity={1}
                                            fill="url(#colorExpense)"
                                            strokeDasharray="5 5"
                                        />
                                    </AreaChart>
                                </ResponsiveContainer>
                            </div>
                        </div>
                    </div>

                    {/* Bottom Row */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        {/* Donut Chart */}
                        <div className="bg-white dark:bg-slate-900 p-6 rounded-[2.5rem] shadow-sm flex flex-col items-center">
                            <div className="w-full flex justify-between items-center mb-2">
                                <h3 className="font-bold text-slate-800 dark:text-white">Overview</h3>
                                <DropdownMenu
                                    id="overview"
                                    options={[
                                        { label: 'View Details', onClick: () => console.log('View Details') },
                                        { label: 'Export Data', onClick: () => console.log('Export') },
                                        { label: 'Refresh', onClick: () => window.location.reload() }
                                    ]}
                                />
                            </div>
                            <div className="h-[160px] w-full relative">
                                <ResponsiveContainer width="100%" height="100%">
                                    <PieChart>
                                        <Tooltip content={<CustomPieTooltip />} />
                                        <Pie data={departmentData} innerRadius={50} outerRadius={70} paddingAngle={2} dataKey="value">
                                            {departmentData.map((entry, index) => (
                                                <Cell key={`cell-${index}`} fill={entry.color} strokeWidth={0} />
                                            ))}
                                        </Pie>
                                    </PieChart>
                                </ResponsiveContainer>
                                <div className="absolute inset-0 flex flex-col items-center justify-center">
                                    <span className="text-xl font-extrabold text-slate-800 dark:text-white">1,890</span>
                                    <span className="text-[10px] text-slate-400">Total</span>
                                </div>
                            </div>
                            <div className="w-full space-y-2 mt-2">
                                {departmentData.map((item) => (
                                    <div key={item.name} className="flex justify-between items-center text-xs">
                                        <div className="flex items-center gap-2">
                                            <div className="w-2 h-2 rounded-full" style={{ backgroundColor: item.color }}></div>
                                            <span className="text-slate-500">{item.name}</span>
                                        </div>
                                        <span className="font-bold">{item.value}%</span>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Doctors Schedule */}
                        <div className="bg-white dark:bg-slate-900 p-6 rounded-[2.5rem] shadow-sm md:col-span-2">
                            <div className="flex justify-between items-center mb-6">
                                <h3 className="font-bold text-slate-800 dark:text-white">Doctors' Schedule</h3>
                                <DropdownMenu
                                    id="doctors"
                                    options={[
                                        { label: 'View All Doctors', onClick: () => console.log('View All') },
                                        { label: 'Add New Doctor', onClick: () => console.log('Add Doctor') },
                                        { label: 'Manage Schedule', onClick: () => console.log('Manage') }
                                    ]}
                                />
                            </div>
                            <div className="space-y-4">
                                {doctors.map((doc, i) => (
                                    <div key={i} className="flex items-center justify-between p-2 hover:bg-slate-50 dark:hover:bg-slate-800/50 rounded-xl transition-colors">
                                        <div className="flex items-center gap-3">
                                            <div className="w-10 h-10 rounded-full bg-slate-200 dark:bg-slate-700 flex items-center justify-center overflow-hidden">
                                                <Users size={18} className="text-slate-500" />
                                            </div>
                                            <div>
                                                <h4 className="text-sm font-bold text-slate-800 dark:text-white">{doc.name}</h4>
                                                <p className="text-xs text-slate-500">{doc.role}</p>
                                            </div>
                                        </div>
                                        <div className="text-right">
                                            <span className={`text-[10px] font-bold px-2 py-1 rounded-md ${doc.color}`}>
                                                {doc.status}
                                            </span>
                                            <p className="text-[10px] text-slate-400 mt-1">09:00 AM - 12:00 PM</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>

                {/* Right Sidebar (Schedule) */}
                <div className="space-y-6">
                    <div className="bg-white dark:bg-slate-900 p-6 rounded-[2.5rem] shadow-sm transition-all duration-300">
                        <div className="flex justify-between items-center mb-8">
                            <h3 className="font-bold text-lg text-slate-800 dark:text-white">
                                {monthNames[currentMonth]} {currentYear}
                            </h3>
                            <div className="flex gap-2">
                                <Button
                                    variant="ghost"
                                    size="icon"
                                    className="h-6 w-6"
                                    onClick={previousMonth}
                                >
                                    <ChevronRight className="rotate-180" size={14} />
                                </Button>
                                <Button
                                    variant="ghost"
                                    size="icon"
                                    className="h-6 w-6"
                                    onClick={nextMonth}
                                >
                                    <ChevronRight size={14} />
                                </Button>
                            </div>
                        </div>

                        {/* Calendar Grid */}
                        <div className="grid grid-cols-7 text-center text-xs gap-y-4 mb-8">
                            {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(d => <span key={d} className="text-slate-400">{d}</span>)}
                            {Array.from({ length: getDaysInMonth(currentMonth, currentYear) }, (_, i) => i + 1).map((d) => {
                                const today = new Date();
                                const isToday = d === today.getDate() && currentMonth === today.getMonth() && currentYear === today.getFullYear();
                                return (
                                    <div
                                        key={d}
                                        className={`h-8 w-8 flex items-center justify-center rounded-full cursor-pointer transition-all ${isToday
                                            ? 'bg-[#0f172a] text-white shadow-lg shadow-slate-400'
                                            : 'text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800'
                                            }`}
                                    >
                                        {d}
                                    </div>
                                );
                            })}
                        </div>

                        <div className={`border-t border-slate-100 dark:border-slate-800 transition-all duration-300 ${isScheduleExpanded ? 'pt-6' : 'pt-4'}`}>
                            <div
                                className={`flex justify-between items-center cursor-pointer ${isScheduleExpanded ? 'mb-4' : ''}`}
                                onClick={() => setIsScheduleExpanded(!isScheduleExpanded)}
                            >
                                <h4 className="font-bold text-slate-800 dark:text-white">Today's Schedule</h4>
                                <Button
                                    size="icon"
                                    className="h-6 w-6 rounded-lg bg-[#0f172a] text-white hover:bg-slate-700 transition-colors"
                                    onClick={(e) => {
                                        e.stopPropagation();
                                        setIsScheduleExpanded(!isScheduleExpanded);
                                    }}
                                >
                                    <ChevronRight
                                        className={`transition-transform duration-300 ${isScheduleExpanded ? '-rotate-90' : 'rotate-90'}`}
                                        size={12}
                                    />
                                </Button>
                            </div>

                            {isScheduleExpanded && (
                                <div className="space-y-4 mt-4 animate-in slide-in-from-top-2 duration-300">
                                    <div className="p-4 bg-indigo-50 dark:bg-indigo-900/20 rounded-2xl border-l-4 border-indigo-500">
                                        <h5 className="font-bold text-sm text-indigo-900 dark:text-indigo-100">Morning Staff Meeting</h5>
                                        <p className="text-xs text-indigo-600/80 mt-1 dark:text-indigo-300">09:00 AM - 09:30 AM</p>
                                    </div>
                                    <div className="p-4 bg-emerald-50 dark:bg-emerald-900/20 rounded-2xl border-l-4 border-emerald-500">
                                        <h5 className="font-bold text-sm text-emerald-900 dark:text-emerald-100">Patient Consultation</h5>
                                        <p className="text-xs text-emerald-600/80 mt-1 dark:text-emerald-300">10:00 AM - 12:00 PM</p>
                                        <p className="text-xs font-medium text-emerald-700 mt-2">General Medicine</p>
                                    </div>
                                    <div className="p-4 bg-sky-50 dark:bg-sky-900/20 rounded-2xl border-l-4 border-sky-500">
                                        <h5 className="font-bold text-sm text-sky-900 dark:text-sky-100">Surgery - Orthopedics</h5>
                                        <p className="text-xs text-sky-600/80 mt-1 dark:text-sky-300">01:00 PM - 03:00 PM</p>
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </div >
    );
};
