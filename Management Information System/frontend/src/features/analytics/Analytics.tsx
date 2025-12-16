import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { BarChart, LineChart, Line, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import { Download, Calendar } from 'lucide-react';

const monthlyReferrals = [
    { name: 'Jan', Inbound: 65, Outbound: 28 },
    { name: 'Feb', Inbound: 59, Outbound: 48 },
    { name: 'Mar', Inbound: 80, Outbound: 40 },
    { name: 'Apr', Inbound: 81, Outbound: 19 },
    { name: 'May', Inbound: 56, Outbound: 86 },
    { name: 'Jun', Inbound: 55, Outbound: 27 },
    { name: 'Jul', Inbound: 40, Outbound: 90 },
];

const patientWaitTimes = [
    { time: '08:00', wait: 12 },
    { time: '10:00', wait: 45 },
    { time: '12:00', wait: 30 },
    { time: '14:00', wait: 55 },
    { time: '16:00', wait: 40 },
    { time: '18:00', wait: 25 },
    { time: '20:00', wait: 15 },
];

export const Analytics = () => {
    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-slate-50">Analytics & Reports</h1>
                    <p className="text-slate-500 dark:text-slate-400 mt-1">Detailed insights into hospital operations.</p>
                </div>
                <div className="flex space-x-2">
                    <Button variant="outline">
                        <Calendar className="mr-2 h-4 w-4" />
                        Date Range
                    </Button>
                    <Button>
                        <Download className="mr-2 h-4 w-4" />
                        Export Report
                    </Button>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <Card>
                    <CardHeader>
                        <CardTitle>Referral Volume</CardTitle>
                        <CardDescription>Inbound vs Outbound referrals (Monthly)</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <div className="h-[300px] w-full">
                            <ResponsiveContainer width="100%" height="100%">
                                <BarChart data={monthlyReferrals}>
                                    <CartesianGrid strokeDasharray="3 3" vertical={false} />
                                    <XAxis dataKey="name" />
                                    <YAxis />
                                    <Tooltip />
                                    <Legend />
                                    <Bar dataKey="Inbound" fill="#3b82f6" radius={[4, 4, 0, 0]} />
                                    <Bar dataKey="Outbound" fill="#10b981" radius={[4, 4, 0, 0]} />
                                </BarChart>
                            </ResponsiveContainer>
                        </div>
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader>
                        <CardTitle>ER Wait Times</CardTitle>
                        <CardDescription>Average wait time throughout the day (minutes)</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <div className="h-[300px] w-full">
                            <ResponsiveContainer width="100%" height="100%">
                                <LineChart data={patientWaitTimes}>
                                    <CartesianGrid strokeDasharray="3 3" vertical={false} />
                                    <XAxis dataKey="time" />
                                    <YAxis />
                                    <Tooltip />
                                    <Line type="monotone" dataKey="wait" stroke="#f59e0b" strokeWidth={3} dot={{ r: 4 }} />
                                </LineChart>
                            </ResponsiveContainer>
                        </div>
                    </CardContent>
                </Card>
            </div>
        </div>
    );
};
