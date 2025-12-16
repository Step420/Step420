import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '../../components/ui/Card';
import { Users, Building2, User } from 'lucide-react';

const departments = [
    { id: 1, name: 'Cardiology', head: 'Dr. Olivia Martinez', staff: 12, floor: '3rd Floor', icon: '❤️' },
    { id: 2, name: 'Neurology', head: 'Dr. Stephen Strange', staff: 8, floor: '4th Floor', icon: '🧠' },
    { id: 3, name: 'General Medicine', head: 'Dr. Petra Winsburry', staff: 24, floor: '1st Floor', icon: '🏥' },
    { id: 4, name: 'Orthopedics', head: 'Dr. Ameena Karim', staff: 10, floor: '2nd Floor', icon: '🦴' },
    { id: 5, name: 'Pediatrics', head: 'Dr. Sarah Connor', staff: 15, floor: '1st Floor (West)', icon: '👶' },
    { id: 6, name: 'Emergency', head: 'Dr. Gregory House', staff: 30, floor: 'Ground Floor', icon: '🚑' },
];

export const Departments = () => {
    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-3xl font-extrabold text-slate-800 dark:text-white tracking-tight">Departments</h1>
                <p className="text-slate-500 dark:text-slate-400 mt-1 font-medium">Overview of hospital departments and heads.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {departments.map((dept) => (
                    <Card key={dept.id} className="hover:shadow-lg transition-shadow duration-300">
                        <CardHeader className="pb-2">
                            <div className="flex justify-between items-start">
                                <div className="text-4xl mb-2">{dept.icon}</div>
                                <span className="bg-indigo-50 text-indigo-700 dark:bg-indigo-900/30 dark:text-indigo-300 text-xs font-bold px-2.5 py-1 rounded-full">{dept.floor}</span>
                            </div>
                            <CardTitle className="text-xl">{dept.name}</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <div className="space-y-3 mt-2">
                                <div className="flex items-center text-sm text-slate-600 dark:text-slate-300">
                                    <User size={16} className="mr-2 text-indigo-500" />
                                    <span className="font-semibold text-slate-700 dark:text-slate-200">Head:</span>
                                    <span className="ml-1">{dept.head}</span>
                                </div>
                                <div className="flex items-center text-sm text-slate-600 dark:text-slate-300">
                                    <Users size={16} className="mr-2 text-indigo-500" />
                                    <span className="font-semibold text-slate-700 dark:text-slate-200">Staff:</span>
                                    <span className="ml-1">{dept.staff} members</span>
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                ))}
            </div>
        </div>
    );
};
