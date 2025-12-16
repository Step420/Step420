import { Card, CardContent } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { CheckCircle, Clock, AlertCircle, FileText, Download } from 'lucide-react';

const invoices = [
    { id: 'INV-001', patient: 'John Doe', amount: 450.00, status: 'Paid', date: 'Oct 24, 2023' },
    { id: 'INV-002', patient: 'Sarah Connor', amount: 120.50, status: 'Pending', date: 'Oct 25, 2023' },
    { id: 'INV-003', patient: 'Ellen Ripley', amount: 890.00, status: 'Overdue', date: 'Oct 20, 2023' },
    { id: 'INV-004', patient: 'Marty McFly', amount: 55.00, status: 'Paid', date: 'Oct 26, 2023' },
    { id: 'INV-005', patient: 'Tony Stark', amount: 25000.00, status: 'Paid', date: 'Oct 26, 2023' },
];

export const Payments = () => {
    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <div>
                    <h1 className="text-3xl font-extrabold text-slate-800 dark:text-white tracking-tight">Payments & Invoices</h1>
                    <p className="text-slate-500 dark:text-slate-400 mt-1 font-medium">Manage hospital billing and financial records.</p>
                </div>
                <Button className="bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-xl px-4 py-2 flex items-center shadow-lg shadow-indigo-200 dark:shadow-none">
                    <FileText size={18} className="mr-2" /> New Invoice
                </Button>
            </div>

            <Card className="overflow-hidden">
                <CardContent className="p-0">
                    <table className="w-full text-left text-sm">
                        <thead className="bg-slate-50 dark:bg-slate-800/50 text-slate-500 dark:text-slate-400 font-bold uppercase text-xs">
                            <tr>
                                <th className="px-6 py-4">Invoice ID</th>
                                <th className="px-6 py-4">Patient</th>
                                <th className="px-6 py-4">Amount</th>
                                <th className="px-6 py-4">Date</th>
                                <th className="px-6 py-4">Status</th>
                                <th className="px-6 py-4 text-right">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                            {invoices.map((inv) => (
                                <tr key={inv.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors">
                                    <td className="px-6 py-4 font-bold text-slate-800 dark:text-white">{inv.id}</td>
                                    <td className="px-6 py-4 font-medium text-slate-600 dark:text-slate-300">{inv.patient}</td>
                                    <td className="px-6 py-4 font-bold text-slate-800 dark:text-white">${inv.amount.toFixed(2)}</td>
                                    <td className="px-6 py-4 text-slate-500 font-medium">{inv.date}</td>
                                    <td className="px-6 py-4">
                                        <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-bold ${inv.status === 'Paid' ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-400' :
                                            inv.status === 'Pending' ? 'bg-amber-100 text-amber-700 dark:bg-amber-500/10 dark:text-amber-400' :
                                                'bg-rose-100 text-rose-700 dark:bg-rose-500/10 dark:text-rose-400'
                                            }`}>
                                            {inv.status === 'Paid' && <CheckCircle size={12} />}
                                            {inv.status === 'Pending' && <Clock size={12} />}
                                            {inv.status === 'Overdue' && <AlertCircle size={12} />}
                                            {inv.status}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4 text-right">
                                        <button className="p-2 text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 dark:hover:bg-indigo-900/20 rounded-lg transition-colors">
                                            <Download size={18} />
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </CardContent>
            </Card>
        </div>
    );
};
