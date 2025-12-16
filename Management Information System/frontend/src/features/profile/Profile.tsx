import { useState, useEffect, useRef } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { User, Camera, Mail, Phone, MapPin, Briefcase, Calendar, Loader2, Check, X, Building2, Trash2 } from 'lucide-react';

interface ProfileData {
    id: string;
    name: string;
    email: string;
    role: string;
    phone?: string;
    address?: string;
    department?: string;
    specialty?: string;
    profile_photo?: string;
    joined_at?: string;
}

export const Profile = () => {
    const fileInputRef = useRef<HTMLInputElement>(null);
    const [loading, setLoading] = useState(false);
    const [saving, setSaving] = useState(false);
    const [saved, setSaved] = useState(false);
    const [photoPreview, setPhotoPreview] = useState<string>('');
    const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);

    const [profileData, setProfileData] = useState<ProfileData>({
        id: '',
        name: '',
        email: '',
        role: '',
        phone: '',
        address: '',
        department: '',
        specialty: '',
        profile_photo: '',
        joined_at: ''
    });

    const [editData, setEditData] = useState<ProfileData>(profileData);

    useEffect(() => {
        fetchProfile();
    }, []);

    const fetchProfile = async () => {
        setLoading(true);
        try {
            const storedUser = localStorage.getItem('user');
            console.log('[Profile] Stored user:', storedUser);
            if (storedUser) {
                const user = JSON.parse(storedUser);
                console.log('[Profile] User ID:', user.id);

                // Fetch full profile from backend
                const res = await fetch(`http://localhost/Management%20Information%20System/backend/api/profile.php?id=${user.id}`);
                const data = await res.json();
                console.log('[Profile] Fetched data:', data);

                if (data) {
                    setProfileData(data);
                    setEditData(data);
                    if (data.profile_photo) {
                        console.log('[Profile] Setting photo preview');
                        setPhotoPreview(data.profile_photo);
                    } else {
                        console.log('[Profile] No photo in data');
                    }
                }
            }
        } catch (error) {
            console.error('[Profile] Error fetching profile:', error);
        } finally {
            setLoading(false);
        }
    };

    const handlePhotoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            // Validate file size (max 5MB)
            if (file.size > 5 * 1024 * 1024) {
                alert('File size must be less than 5MB');
                return;
            }

            // Validate file type
            if (!file.type.startsWith('image/')) {
                alert('Please select an image file');
                return;
            }

            const reader = new FileReader();
            reader.onloadend = () => {
                const base64String = reader.result as string;
                setPhotoPreview(base64String);
                setEditData({ ...editData, profile_photo: base64String });
            };
            reader.readAsDataURL(file);
        }
    };

    const handleDeletePhoto = () => {
        setShowDeleteConfirm(true);
    };

    const confirmDeletePhoto = () => {
        setPhotoPreview('');
        setEditData({ ...editData, profile_photo: '' });
        setShowDeleteConfirm(false);
    };

    const cancelDeletePhoto = () => {
        setShowDeleteConfirm(false);
    };

    const handleSave = async () => {
        // Validate required fields
        if (!editData.name || editData.name.trim() === '') {
            alert('Name is required');
            return;
        }
        setSaving(true);
        try {
            const res = await fetch('http://localhost/Management%20Information%20System/backend/api/profile.php', {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(editData)
            });

            if (res.ok) {
                await res.json();
                setProfileData(editData);
                setSaved(true);

                // Update localStorage
                const storedUser = localStorage.getItem('user');
                if (storedUser) {
                    const user = JSON.parse(storedUser);
                    user.name = editData.name;
                    localStorage.setItem('user', JSON.stringify(user));
                }

                // Dispatch custom event to notify sidebar to refresh
                window.dispatchEvent(new CustomEvent('profileUpdated', {
                    detail: {
                        name: editData.name,
                        profile_photo: editData.profile_photo
                    }
                }));

                setTimeout(() => setSaved(false), 2000);
            } else {
                const errorData = await res.json();
                alert(errorData.message || 'Failed to save profile. Please try again.');
            }
        } catch (error) {
            console.error('Error saving profile:', error);
            alert('Failed to save profile. Please try again.');
        } finally {
            setSaving(false);
        }
    };

    const handleReset = () => {
        setEditData(profileData);
        setPhotoPreview(profileData.profile_photo || '');
    };

    if (loading) {
        return (
            <div className="flex items-center justify-center h-96">
                <Loader2 className="h-8 w-8 animate-spin text-indigo-600" />
            </div>
        );
    }

    return (
        <div className="space-y-6">
            {/* Delete Photo Confirmation Modal */}
            {showDeleteConfirm && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
                    <div className="bg-white dark:bg-slate-900 w-full max-w-md rounded-2xl shadow-2xl border border-slate-200 dark:border-slate-800 overflow-hidden">
                        <div className="p-6 space-y-4">
                            <div className="flex items-center gap-3">
                                <div className="p-3 bg-red-100 dark:bg-red-900/20 rounded-full">
                                    <Trash2 className="w-6 h-6 text-red-600 dark:text-red-400" />
                                </div>
                                <div>
                                    <h3 className="font-bold text-lg dark:text-white">Delete Profile Photo</h3>
                                    <p className="text-sm text-slate-500 dark:text-slate-400">Are you sure you want to remove your profile photo?</p>
                                </div>
                            </div>
                            <div className="flex gap-3 pt-2">
                                <Button
                                    onClick={cancelDeletePhoto}
                                    variant="outline"
                                    className="flex-1"
                                >
                                    Cancel
                                </Button>
                                <Button
                                    onClick={confirmDeletePhoto}
                                    className="flex-1 bg-red-600 hover:bg-red-700 text-white border-0"
                                >
                                    <Trash2 className="mr-2 h-4 w-4" />
                                    Delete
                                </Button>
                            </div>
                        </div>
                    </div>
                </div>
            )}

            {/* Header */}
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <div>
                    <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white">My Profile</h1>
                    <p className="text-sm sm:text-base text-slate-500 dark:text-slate-400 mt-1 font-medium">Update your personal information and profile photo</p>
                </div>
                <div className="flex gap-2">
                    <Button
                        onClick={handleReset}
                        variant="outline"
                        className="w-full sm:w-auto"
                    >
                        <X className="mr-2 h-4 w-4" />
                        Reset
                    </Button>
                    <Button
                        onClick={handleSave}
                        disabled={saving || saved}
                        className={`w-full sm:w-auto bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow-lg shadow-indigo-500/20 border-0 min-w-[140px] transition-all duration-300 ${saved ? "from-emerald-500 to-emerald-600" : ""}`}
                    >
                        {saving ? <Loader2 className="animate-spin mr-2 h-4 w-4" /> : saved ? <Check className="mr-2 h-4 w-4" /> : null}
                        {saving ? 'Saving...' : saved ? 'Saved!' : 'Save Changes'}
                    </Button>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Profile Photo Card */}
                <Card className="lg:col-span-1">
                    <CardHeader>
                        <CardTitle>Profile Photo</CardTitle>
                        <CardDescription>Upload or remove your photo</CardDescription>
                    </CardHeader>
                    <CardContent className="flex flex-col items-center space-y-4">
                        <div className="relative group">
                            <div className="w-40 h-40 rounded-full overflow-hidden border-4 border-indigo-100 dark:border-indigo-900/30 shadow-xl">
                                {photoPreview ? (
                                    <img
                                        src={photoPreview}
                                        alt="Profile"
                                        className="w-full h-full object-cover"
                                    />
                                ) : (
                                    <div className="w-full h-full bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center">
                                        <User className="w-20 h-20 text-white" />
                                    </div>
                                )}
                            </div>
                            <>
                                <button
                                    onClick={() => fileInputRef.current?.click()}
                                    className="absolute bottom-2 right-2 p-3 bg-indigo-600 rounded-full text-white shadow-lg hover:bg-indigo-700 transition-all duration-200 hover:scale-110"
                                    title="Upload photo"
                                >
                                    <Camera className="w-5 h-5" />
                                </button>
                                {photoPreview && (
                                    <button
                                        onClick={handleDeletePhoto}
                                        className="absolute bottom-2 left-2 p-3 bg-red-600 rounded-full text-white shadow-lg hover:bg-red-700 transition-all duration-200 hover:scale-110"
                                        title="Delete photo"
                                    >
                                        <Trash2 className="w-5 h-5" />
                                    </button>
                                )}
                            </>
                        </div>
                        <input
                            ref={fileInputRef}
                            type="file"
                            accept="image/*"
                            onChange={handlePhotoChange}
                            className="hidden"
                        />
                        <p className="text-xs text-slate-500 dark:text-slate-400 text-center">
                            Click the camera icon to upload a new photo<br />
                            {photoPreview && 'Click the trash icon to remove your photo'}
                            {photoPreview && <br />}
                            (Max 5MB, JPG, PNG, or GIF)
                        </p>
                    </CardContent>
                </Card>

                {/* Personal Information Card */}
                <Card className="lg:col-span-2">
                    <CardHeader>
                        <CardTitle>Personal Information</CardTitle>
                        <CardDescription>Your basic profile details</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            {/* Name */}
                            <div className="space-y-2">
                                <label className="flex items-center gap-2 text-sm font-bold text-slate-700 dark:text-slate-300">
                                    <User className="w-4 h-4 text-indigo-500" />
                                    Full Name
                                </label>
                                <input
                                    type="text"
                                    value={editData.name}
                                    onChange={(e) => setEditData({ ...editData, name: e.target.value })}
                                    className="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white focus:ring-2 focus:ring-indigo-500 outline-none transition-all"
                                    placeholder="Enter your full name"
                                />
                            </div>

                            {/* Email */}
                            <div className="space-y-2">
                                <label className="flex items-center gap-2 text-sm font-bold text-slate-700 dark:text-slate-300">
                                    <Mail className="w-4 h-4 text-indigo-500" />
                                    Email Address
                                </label>
                                <p className="px-4 py-2.5 rounded-xl bg-slate-100 dark:bg-slate-800/30 text-slate-500 dark:text-slate-400">
                                    {profileData.email || 'Not set'}
                                </p>
                                <p className="text-xs text-slate-500 dark:text-slate-400">Email cannot be changed here</p>
                            </div>

                            {/* Phone */}
                            <div className="space-y-2">
                                <label className="flex items-center gap-2 text-sm font-bold text-slate-700 dark:text-slate-300">
                                    <Phone className="w-4 h-4 text-indigo-500" />
                                    Phone Number
                                </label>
                                <input
                                    type="tel"
                                    value={editData.phone || ''}
                                    onChange={(e) => setEditData({ ...editData, phone: e.target.value })}
                                    className="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white focus:ring-2 focus:ring-indigo-500 outline-none transition-all"
                                    placeholder="Enter your phone number"
                                />
                            </div>

                            {/* Role */}
                            <div className="space-y-2">
                                <label className="flex items-center gap-2 text-sm font-bold text-slate-700 dark:text-slate-300">
                                    <Briefcase className="w-4 h-4 text-indigo-500" />
                                    Role
                                </label>
                                <p className="px-4 py-2.5 rounded-xl bg-slate-100 dark:bg-slate-800/30 text-slate-500 dark:text-slate-400 capitalize">
                                    {profileData.role || 'Not set'}
                                </p>
                            </div>

                            {/* Department */}
                            <div className="space-y-2">
                                <label className="flex items-center gap-2 text-sm font-bold text-slate-700 dark:text-slate-300">
                                    <Building2 className="w-4 h-4 text-indigo-500" />
                                    Department
                                </label>
                                <input
                                    type="text"
                                    value={editData.department || ''}
                                    onChange={(e) => setEditData({ ...editData, department: e.target.value })}
                                    className="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white focus:ring-2 focus:ring-indigo-500 outline-none transition-all"
                                    placeholder="Enter your department"
                                />
                            </div>

                            {/* Specialty */}
                            <div className="space-y-2">
                                <label className="flex items-center gap-2 text-sm font-bold text-slate-700 dark:text-slate-300">
                                    <Briefcase className="w-4 h-4 text-indigo-500" />
                                    Specialty
                                </label>
                                <input
                                    type="text"
                                    value={editData.specialty || ''}
                                    onChange={(e) => setEditData({ ...editData, specialty: e.target.value })}
                                    className="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white focus:ring-2 focus:ring-indigo-500 outline-none transition-all"
                                    placeholder="Enter your specialty"
                                />
                            </div>

                            {/* Address */}
                            <div className="space-y-2 md:col-span-2">
                                <label className="flex items-center gap-2 text-sm font-bold text-slate-700 dark:text-slate-300">
                                    <MapPin className="w-4 h-4 text-indigo-500" />
                                    Address
                                </label>
                                <textarea
                                    value={editData.address || ''}
                                    onChange={(e) => setEditData({ ...editData, address: e.target.value })}
                                    rows={3}
                                    className="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white focus:ring-2 focus:ring-indigo-500 outline-none transition-all resize-none"
                                    placeholder="Enter your address"
                                />
                            </div>

                            {/* Joined Date */}
                            {profileData.joined_at && (
                                <div className="space-y-2 md:col-span-2">
                                    <label className="flex items-center gap-2 text-sm font-bold text-slate-700 dark:text-slate-300">
                                        <Calendar className="w-4 h-4 text-indigo-500" />
                                        Member Since
                                    </label>
                                    <p className="px-4 py-2.5 rounded-xl bg-slate-100 dark:bg-slate-800/30 text-slate-500 dark:text-slate-400">
                                        {new Date(profileData.joined_at).toLocaleDateString('en-US', {
                                            year: 'numeric',
                                            month: 'long',
                                            day: 'numeric'
                                        })}
                                    </p>
                                </div>
                            )}
                        </div>
                    </CardContent>
                </Card>
            </div>
        </div>
    );
};
