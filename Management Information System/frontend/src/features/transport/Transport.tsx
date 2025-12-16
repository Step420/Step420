import { Card, CardContent, CardHeader, CardTitle } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { MapPin, Truck, Phone, Clock, AlertCircle } from 'lucide-react';

const ambulances = [
    { id: 'AMB-01', status: 'In Transit', location: 'Main St / 4th Ave', patient: 'John Doe', destination: 'City General', eta: '12 min', type: 'ALS' },
    { id: 'AMB-02', status: 'Available', location: 'Station 1', patient: '-', destination: '-', eta: '-', type: 'BLS' },
    { id: 'AMB-03', status: 'Dispatched', location: 'Hwy 101 NB', patient: 'Jane Smith', destination: 'Trauma Center', eta: '25 min', type: 'MICU' },
];

export const Transport = () => {
    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-slate-50">Transport Coordination</h1>
                    <p className="text-slate-500 dark:text-slate-400 mt-1">Live ambulance tracking and dispatch management.</p>
                </div>
                <Button>
                    <Truck className="mr-2 h-4 w-4" />
                    Dispatch Unit
                </Button>
            </div>

            {/* Map Placeholder */}
            <Card className="h-96 bg-slate-100 dark:bg-slate-900 overflow-hidden relative group">
                <div className="absolute inset-0 flex items-center justify-center text-slate-400">
                    <div className="text-center">
                        <MapPin size={48} className="mx-auto mb-4 opacity-50" />
                        <p>Interactive GPS Map Integration</p>
                        <p className="text-sm">(Google Maps / OpenStreetMaps API)</p>
                    </div>
                </div>
                {/* Simulated Map Markers */}
                <div className="absolute top-1/4 left-1/3 p-2 bg-red-500 text-white rounded-full shadow-lg animate-bounce">
                    <Truck size={16} />
                </div>
                <div className="absolute bottom-1/3 right-1/4 p-2 bg-blue-500 text-white rounded-full shadow-lg">
                    <Truck size={16} />
                </div>
            </Card>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {ambulances.map((amb) => (
                    <Card key={amb.id} className="border-l-4 border-l-blue-500 hover:shadow-md transition-shadow">
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium">
                                Unit {amb.id}
                                <span className="ml-2 text-xs font-normal text-slate-500 px-2 py-0.5 bg-slate-100 dark:bg-slate-800 rounded-full">{amb.type}</span>
                            </CardTitle>
                            {amb.status === 'In Transit' ? <Clock className="h-4 w-4 text-orange-500" /> :
                                amb.status === 'Available' ? <Truck className="h-4 w-4 text-green-500" /> :
                                    <AlertCircle className="h-4 w-4 text-red-500" />}
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold mb-1">{amb.status}</div>
                            <p className="text-xs text-slate-500 dark:text-slate-400 mb-4">
                                <MapPin className="inline w-3 h-3 mr-1" />
                                {amb.location}
                            </p>
                            <div className="space-y-1 text-sm">
                                <div className="flex justify-between">
                                    <span className="text-slate-500">Patient:</span>
                                    <span className="font-medium">{amb.patient}</span>
                                </div>
                                <div className="flex justify-between">
                                    <span className="text-slate-500">Destination:</span>
                                    <span className="font-medium">{amb.destination}</span>
                                </div>
                                <div className="flex justify-between text-blue-600 dark:text-blue-400 font-semibold">
                                    <span>ETA:</span>
                                    <span>{amb.eta}</span>
                                </div>
                            </div>
                            <div className="mt-4 flex space-x-2">
                                <Button size="sm" variant="outline" className="w-full">
                                    <Phone className="w-3 h-3 mr-2" />
                                    Contact
                                </Button>
                                <Button size="sm" className="w-full">Track</Button>
                            </div>
                        </CardContent>
                    </Card>
                ))}
            </div>
        </div>
    );
};
