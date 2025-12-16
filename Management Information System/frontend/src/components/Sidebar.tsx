import { useState, useEffect } from 'react';
import { LayoutDashboard, Users, Activity, CalendarCheck, Building2, CalendarClock, CreditCard, Package, MessageSquare, LogOut, ChevronUp, User } from 'lucide-react';
import { cn } from '../utils/cn';
import { useNavigate, useLocation } from 'react-router-dom';

const SidebarItem = ({ icon: Icon, label, active, onClick, isExpanded }: { icon: any, label: string, active?: boolean, onClick?: () => void, isExpanded?: boolean }) => {
    return (
        <div
            onClick={onClick}
            className={cn(
                "flex items-center gap-3 px-3 py-2.5 rounded-xl cursor-pointer transition-all duration-300 group relative",
                active
                    ? "bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow-md shadow-indigo-200 dark:shadow-none"
                    : "text-slate-500 hover:bg-slate-50 dark:text-slate-400 dark:hover:bg-slate-800/50 dark:hover:text-slate-200"
            )}
            title={!isExpanded ? label : undefined}
        >
            <Icon size={20} className={cn(
                "flex-shrink-0 transition-colors",
                active ? "text-white" : "text-slate-400 group-hover:text-indigo-600 dark:text-slate-500 dark:group-hover:text-slate-300"
            )} />
            <span className={cn(
                "font-medium text-sm tracking-wide whitespace-nowrap transition-opacity duration-300",
                isExpanded ? "opacity-100" : "opacity-0 lg:group-hover:opacity-100 absolute left-14"
            )}>
                {label}
            </span>
        </div>
    );
};

interface SidebarProps {
    isOpen: boolean;
}

export const Sidebar = ({ isOpen }: SidebarProps) => {
    const [showProfileMenu, setShowProfileMenu] = useState(false);
    const [isExpanded, setIsExpanded] = useState(false);
    const navigate = useNavigate();
    const location = useLocation();

    const isActive = (path: string) => location.pathname === path;

    const [user, setUser] = useState<{ name: string, role: string, id?: string } | null>(null);
    const [profilePhoto, setProfilePhoto] = useState<string>('');

    useEffect(() => {
        const storedUser = localStorage.getItem('user');
        if (storedUser) {
            try {
                const userData = JSON.parse(storedUser);
                console.log('[Sidebar] User data:', userData);
                setUser(userData);

                // Fetch profile photo from backend
                if (userData.id) {
                    console.log('[Sidebar] Fetching profile for ID:', userData.id);
                    fetch(`http://localhost/Management%20Information%20System/backend/api/profile.php?id=${userData.id}`)
                        .then(res => res.json())
                        .then(data => {
                            console.log('[Sidebar] Profile data:', data);
                            if (data.profile_photo) {
                                console.log('[Sidebar] Setting photo');
                                setProfilePhoto(data.profile_photo);
                            }
                        })
                        .catch(err => console.error('[Sidebar] Error:', err));
                }
            } catch (e) {
                console.error("Failed to parse user data", e);
            }
        }

        // Listen for profile updates
        const handleProfileUpdate = (event: any) => {
            if (event.detail?.name) {
                setUser(prev => prev ? { ...prev, name: event.detail.name } : null);
            }
            if (event.detail?.profile_photo !== undefined) {
                setProfilePhoto(event.detail.profile_photo);
            }
        };

        window.addEventListener('profileUpdated', handleProfileUpdate);

        return () => {
            window.removeEventListener('profileUpdated', handleProfileUpdate);
        };
    }, []);

    const displayName = user?.name || "Dr. Sarah Smith";
    const displayRole = user?.role || "Chief Coordinator";

    const handleLogout = () => {
        localStorage.removeItem('user'); // Clear user data on logout
        navigate('/login');
    };

    const handleProfileClick = () => {
        navigate('/profile');
        setShowProfileMenu(false); // Close menu after navigation
    };

    return (
        <aside
            className={cn(
                "fixed left-0 top-0 z-40 h-screen bg-white dark:bg-slate-900 border-r border-slate-100 dark:border-slate-800 transition-all duration-300 ease-in-out lg:translate-x-0 flex flex-col group",
                !isOpen && "-translate-x-full lg:hidden",
                isExpanded ? "w-64" : "w-16 hover:w-64"
            )}
            onMouseEnter={() => setIsExpanded(true)}
            onMouseLeave={() => setIsExpanded(false)}
        >
            {/* Logo Area */}
            <div className="h-16 flex items-center px-4 flex-shrink-0 overflow-hidden">
                <div className="flex items-center gap-3 min-w-max">
                    <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center shadow-lg shadow-indigo-200 dark:shadow-none flex-shrink-0">
                        <Activity className="text-white" size={20} />
                    </div>
                    <span className={cn(
                        "text-lg font-bold text-slate-800 dark:text-white tracking-tight whitespace-nowrap transition-opacity duration-300",
                        isExpanded ? "opacity-100" : "opacity-0 lg:group-hover:opacity-100"
                    )}>
                        SVG HOSPITAL
                    </span>
                </div>
            </div>

            {/* Navigation - Scrollable Area */}
            <div className="px-2 space-y-1 flex-1 overflow-y-auto py-4 custom-scrollbar">
                <SidebarItem
                    icon={LayoutDashboard}
                    label="Dashboard"
                    active={isActive('/dashboard')}
                    onClick={() => navigate('/dashboard')}
                    isExpanded={isExpanded}
                />
                <SidebarItem icon={CalendarCheck} label="Appointments" onClick={() => navigate('/admissions')} active={isActive('/admissions')} isExpanded={isExpanded} />
                <SidebarItem icon={Users} label="Patients" onClick={() => navigate('/referrals')} active={isActive('/referrals')} isExpanded={isExpanded} />
                <SidebarItem icon={Building2} label="Departments" onClick={() => navigate('/departments')} active={isActive('/departments')} isExpanded={isExpanded} />
                <SidebarItem icon={CalendarClock} label="Doctors' Schedule" onClick={() => navigate('/schedule')} active={isActive('/schedule')} isExpanded={isExpanded} />
                <SidebarItem icon={CreditCard} label="Payments" onClick={() => navigate('/payments')} active={isActive('/payments')} isExpanded={isExpanded} />
                <SidebarItem icon={Package} label="Inventory" onClick={() => navigate('/inventory')} active={isActive('/inventory')} isExpanded={isExpanded} />
                <SidebarItem icon={MessageSquare} label="Messages" onClick={() => navigate('/messages')} active={isActive('/messages')} isExpanded={isExpanded} />
            </div>

            {/* Profile Section - Fixed at Bottom of Flex Container */}
            <div className="p-2 flex-shrink-0 relative">
                {/* Popup Menu */}
                {showProfileMenu && isExpanded && (
                    <div className="absolute bottom-full left-0 w-full px-2 mb-2 z-50">
                        <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-xl border border-slate-100 dark:border-slate-700 p-2 space-y-1 animate-in slide-in-from-bottom-2 fade-in duration-200">
                            <button
                                onClick={handleProfileClick}
                                className="w-full flex items-center space-x-3 px-3 py-2.5 rounded-xl hover:bg-slate-50 dark:hover:bg-slate-700/50 text-slate-600 dark:text-slate-300 transition-colors"
                            >
                                <User size={18} />
                                <span className="text-sm font-bold">My Profile</span>
                            </button>
                            <button
                                onClick={handleLogout}
                                className="w-full flex items-center space-x-3 px-3 py-2.5 rounded-xl hover:bg-rose-50 dark:hover:bg-rose-900/20 text-rose-600 dark:text-rose-400 transition-colors"
                            >
                                <LogOut size={18} />
                                <span className="text-sm font-bold">Log Out</span>
                            </button>
                        </div>
                    </div>
                )}

                <div
                    onClick={() => setShowProfileMenu(!showProfileMenu)}
                    className={cn(
                        "flex items-center gap-3 p-2 rounded-xl border transition-all duration-200 cursor-pointer select-none overflow-hidden",
                        showProfileMenu
                            ? "bg-indigo-50 dark:bg-indigo-900/20 border-indigo-200 dark:border-indigo-800"
                            : "bg-slate-50 dark:bg-slate-800 border-slate-100 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-700"
                    )}
                >
                    {profilePhoto ? (
                        <img
                            src={profilePhoto}
                            alt="Profile"
                            className="w-8 h-8 rounded-full object-cover border-2 border-white dark:border-slate-600 shadow-sm flex-shrink-0"
                        />
                    ) : (
                        <div className="w-8 h-8 rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center border-2 border-white dark:border-slate-600 shadow-sm flex-shrink-0">
                            <User size={16} className="text-white" />
                        </div>
                    )}
                    <div className={cn(
                        "flex-1 min-w-0 transition-opacity duration-300",
                        isExpanded ? "opacity-100" : "opacity-0 lg:group-hover:opacity-100"
                    )}>
                        <p className="text-xs font-bold text-slate-800 dark:text-white truncate">{displayName}</p>
                        <p className="text-[10px] text-slate-500 dark:text-slate-400 truncate">{displayRole}</p>
                    </div>
                    <ChevronUp
                        size={14}
                        className={cn(
                            "text-slate-400 transition-all duration-300",
                            showProfileMenu ? "rotate-180" : "",
                            isExpanded ? "opacity-100" : "opacity-0 lg:group-hover:opacity-100"
                        )}
                    />
                </div>
            </div>
        </aside>
    );
};
