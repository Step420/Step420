import { Card, CardContent } from '../../components/ui/Card';
import { Package } from 'lucide-react';

const inventory = [
    { id: 1, name: 'Paracetamol 500mg', category: 'Medicine', stock: 500, unit: 'Tablets', status: 'In Stock', lastUpdated: '10 mins ago' },
    { id: 2, name: 'Surgical Masks', category: 'Equipment', stock: 1200, unit: 'Units', status: 'In Stock', lastUpdated: '1 hour ago' },
    { id: 3, name: 'Disposable Syringes', category: 'Equipment', stock: 45, unit: 'Units', status: 'Low Stock', lastUpdated: '2 hours ago' },
    { id: 4, name: 'Amoxicillin 250mg', category: 'Medicine', stock: 0, unit: 'Capsules', status: 'Out of Stock', lastUpdated: '1 day ago' },
    { id: 5, name: 'Bandages', category: 'Supplies', stock: 200, unit: 'Rolls', status: 'In Stock', lastUpdated: '3 days ago' },
];

export const Inventory = () => {
    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-3xl font-extrabold text-slate-800 dark:text-white tracking-tight">Inventory</h1>
                <p className="text-slate-500 dark:text-slate-400 mt-1 font-medium">Track medical supplies and equipment levels.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {inventory.map((item) => (
                    <Card key={item.id} className="relative overflow-hidden group hover:shadow-lg transition-all duration-300">
                        {/* Status Strip */}
                        <div className={`absolute left-0 top-0 bottom-0 w-1.5 ${item.status === 'In Stock' ? 'bg-emerald-500' :
                            item.status === 'Low Stock' ? 'bg-amber-500' : 'bg-rose-500'
                            }`}></div>

                        <CardContent className="p-6 pl-8">
                            <div className="flex justify-between items-start mb-4">
                                <div className={`p-3 rounded-2xl ${item.status === 'In Stock' ? 'bg-emerald-50 dark:bg-emerald-900/10 text-emerald-600' :
                                    item.status === 'Low Stock' ? 'bg-amber-50 dark:bg-amber-900/10 text-amber-600' : 'bg-rose-50 dark:bg-rose-900/10 text-rose-600'
                                    }`}>
                                    <Package size={24} />
                                </div>
                                <span className={`text-xs font-bold px-2.5 py-1 rounded-full ${item.status === 'In Stock' ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-400' :
                                    item.status === 'Low Stock' ? 'bg-amber-100 text-amber-700 dark:bg-amber-500/10 dark:text-amber-400' : 'bg-rose-100 text-rose-700 dark:bg-rose-500/10 dark:text-rose-400'
                                    }`}>
                                    {item.status}
                                </span>
                            </div>

                            <h3 className="text-lg font-bold text-slate-800 dark:text-white mb-1">{item.name}</h3>
                            <p className="text-sm text-slate-500 font-medium mb-4">{item.category}</p>

                            <div className="flex justify-between items-end">
                                <div>
                                    <p className="text-3xl font-extrabold text-slate-800 dark:text-white">{item.stock}</p>
                                    <p className="text-xs text-slate-400 font-medium">{item.unit}</p>
                                </div>
                                <p className="text-[10px] text-slate-400 font-medium">Updated: {item.lastUpdated}</p>
                            </div>
                        </CardContent>
                    </Card>
                ))}
            </div>
        </div>
    );
};
