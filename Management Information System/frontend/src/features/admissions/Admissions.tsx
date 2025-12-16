import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { Stethoscope, ClipboardCheck, UserCheck, AlertTriangle } from 'lucide-react';

const triageQueue = [
    { id: 1, patient: 'Jane Doe', complaint: 'Chest Pain', acuity: 1, waiting: '00:05:00', assigned: 'Dr. Smith' },
    { id: 2, patient: 'Mark Wilson', complaint: 'Compound Fracture', acuity: 2, waiting: '00:12:00', assigned: 'Nurse Ratched' },
    { id: 3, patient: 'Lucy Liu', complaint: 'High Fever', acuity: 3, waiting: '00:25:00', assigned: 'Unassigned' },
    { id: 4, patient: 'John Snow', complaint: 'Frostbite', acuity: 4, waiting: '00:45:00', assigned: 'Unassigned' },
];

const bedAvailability = [
    { type: 'ICU', total: 20, occupied: 18, available: 2 },
    { type: 'ER', total: 50, occupied: 45, available: 5 },
    { type: 'General', total: 200, occupied: 180, available: 20 },
    { type: 'Pediatric', total: 30, occupied: 15, available: 15 },
];

export const Admissions = () => {
    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-slate-50">Triage & Admissions</h1>
                    <p className="text-slate-500 dark:text-slate-400 mt-1">Real-time emergency department and admission management.</p>
                </div>
                <div className="flex space-x-2">
                    <Button variant="outline">Bed Board</Button>
                    <Button>
                        <Stethoscope className="mr-2 h-4 w-4" />
                        Triage Patient
                    </Button>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                {bedAvailability.map((bed, idx) => (
                    <Card key={idx}>
                        <CardContent className="p-4 flex flex-col items-center justify-center text-center">
                            <div className="text-lg font-semibold text-slate-700 dark:text-slate-200">{bed.type}</div>
                            <div className="text-3xl font-bold mt-2 text-slate-900 dark:text-slate-50">{bed.available} / {bed.total}</div>
                            <div className="text-xs text-slate-500 mt-1">Available Beds</div>
                        </CardContent>
                    </Card>
                ))}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <Card className="lg:col-span-2">
                    <CardHeader>
                        <CardTitle>Active Triage Queue</CardTitle>
                        <CardDescription>Patients waiting for initial assessment</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <div className="space-y-4">
                            {triageQueue.map((item) => (
                                <div key={item.id} className="flex items-center justify-between p-4 bg-slate-50 dark:bg-slate-900 rounded-lg border border-slate-200 dark:border-slate-800">
                                    <div className="flex items-center space-x-4">
                                        <div className={`w-10 h-10 rounded-full flex items-center justify-center text-white font-bold
                                            ${item.acuity === 1 ? 'bg-red-500' : item.acuity === 2 ? 'bg-orange-500' : 'bg-green-500'}`}>
                                            {item.acuity}
                                        </div>
                                        <div>
                                            <div className="font-semibold text-slate-900 dark:text-slate-100">{item.patient}</div>
                                            <div className="text-sm text-slate-500">{item.complaint}</div>
                                        </div>
                                    </div>
                                    <div className="flex items-center space-x-6">
                                        <div className="text-right">
                                            <div className="text-xs text-slate-400">Waiting</div>
                                            <div className="font-mono font-medium text-slate-700 dark:text-slate-300">{item.waiting}</div>
                                        </div>
                                        <Button size="sm" variant={item.assigned === 'Unassigned' ? 'outline' : 'ghost'} disabled={item.assigned !== 'Unassigned'}>
                                            {item.assigned === 'Unassigned' ? 'Assign' : item.assigned}
                                        </Button>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader>
                        <CardTitle>Quick Actions</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-2">
                        <Button className="w-full justify-start py-6" variant="outline">
                            <ClipboardCheck className="mr-4 h-5 w-5 text-blue-500" />
                            <div className="text-left">
                                <div className="font-semibold">New Protocol</div>
                                <div className="text-xs font-normal text-slate-500">Launch stroke/trauma pathway</div>
                            </div>
                        </Button>
                        <Button className="w-full justify-start py-6" variant="outline">
                            <UserCheck className="mr-4 h-5 w-5 text-green-500" />
                            <div className="text-left">
                                <div className="font-semibold">Direct Admission</div>
                                <div className="text-xs font-normal text-slate-500">Bypass ER for expected arrival</div>
                            </div>
                        </Button>
                        <Button className="w-full justify-start py-6" variant="outline">
                            <AlertTriangle className="mr-4 h-5 w-5 text-red-500" />
                            <div className="text-left">
                                <div className="font-semibold">Diversion Status</div>
                                <div className="text-xs font-normal text-slate-500">Update ER capacity status</div>
                            </div>
                        </Button>
                    </CardContent>
                </Card>
            </div>
        </div>
    );
};
