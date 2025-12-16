import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { ChevronLeft, ChevronRight, Calendar as CalendarIcon, Clock, User, Plus } from 'lucide-react';
import { cn } from '../../utils/cn';
import { useArrowKeys } from '../../hooks/useArrowKeys';

interface Appointment {
    id: number;
    doctor: string;
    patient: string;
    time: string;
    type: string;
    date: Date;
}

const appointments: Appointment[] = [
    { id: 1, doctor: 'Dr. Petra Winsburry', patient: 'John Doe', time: '09:00 AM', type: 'Checkup', date: new Date(2025, 11, 15) },
    { id: 2, doctor: 'Dr. Ameena Karim', patient: 'Jane Smith', time: '10:30 AM', type: 'Surgery', date: new Date(2025, 11, 15) },
    { id: 3, doctor: 'Dr. Olivia Martinez', patient: 'Bob Johnson', time: '02:00 PM', type: 'Consultation', date: new Date(2025, 11, 16) },
    { id: 4, doctor: 'Dr. Stephen Strange', patient: 'Alice Brown', time: '11:00 AM', type: 'Follow-up', date: new Date(2025, 11, 18) },
    { id: 5, doctor: 'Dr. Petra Winsburry', patient: 'Charlie Wilson', time: '03:30 PM', type: 'Checkup', date: new Date(2025, 11, 20) },
];

export const DoctorsSchedule = () => {
    const [currentDate, setCurrentDate] = useState(new Date());
    const [selectedDate, setSelectedDate] = useState<Date | null>(null);

    const monthNames = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
    const dayNames = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

    const getDaysInMonth = (date: Date) => {
        const year = date.getFullYear();
        const month = date.getMonth();
        const firstDay = new Date(year, month, 1);
        const lastDay = new Date(year, month + 1, 0);
        const daysInMonth = lastDay.getDate();
        const startingDayOfWeek = firstDay.getDay();

        const days: (Date | null)[] = [];

        // Add empty cells for days before the first day of the month
        for (let i = 0; i < startingDayOfWeek; i++) {
            days.push(null);
        }

        // Add all days of the month
        for (let day = 1; day <= daysInMonth; day++) {
            days.push(new Date(year, month, day));
        }

        return days;
    };

    const getAppointmentsForDate = (date: Date | null) => {
        if (!date) return [];
        return appointments.filter(apt =>
            apt.date.getDate() === date.getDate() &&
            apt.date.getMonth() === date.getMonth() &&
            apt.date.getFullYear() === date.getFullYear()
        );
    };

    const previousMonth = () => {
        setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() - 1, 1));
    };

    const nextMonth = () => {
        setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 1));
    };

    const isToday = (date: Date | null) => {
        if (!date) return false;
        const today = new Date();
        return date.getDate() === today.getDate() &&
            date.getMonth() === today.getMonth() &&
            date.getFullYear() === today.getFullYear();
    };

    const isSelected = (date: Date | null) => {
        if (!date || !selectedDate) return false;
        return date.getDate() === selectedDate.getDate() &&
            date.getMonth() === selectedDate.getMonth() &&
            date.getFullYear() === selectedDate.getFullYear();
    };

    const days = getDaysInMonth(currentDate);
    const selectedAppointments = getAppointmentsForDate(selectedDate);

    // Enable keyboard navigation
    useArrowKeys({
        onLeft: previousMonth,
        onRight: nextMonth
    });

    return (
        <div className="space-y-6">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <div>
                    <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-800 dark:text-white tracking-tight">Doctors' Schedule</h1>
                    <p className="text-sm sm:text-base text-slate-500 dark:text-slate-400 mt-1 font-medium">Manage appointments and availability</p>
                </div>
                <Button className="w-full sm:w-auto">
                    <Plus className="mr-2 h-4 w-4" />
                    New Appointment
                </Button>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Calendar */}
                <Card className="lg:col-span-2">
                    <CardHeader>
                        <div className="flex items-center justify-between">
                            <CardTitle className="text-xl font-bold">
                                {monthNames[currentDate.getMonth()]} {currentDate.getFullYear()}
                            </CardTitle>
                            <div className="flex gap-2">
                                <Button variant="outline" size="sm" onClick={previousMonth}>
                                    <ChevronLeft className="h-4 w-4" />
                                </Button>
                                <Button variant="outline" size="sm" onClick={nextMonth}>
                                    <ChevronRight className="h-4 w-4" />
                                </Button>
                            </div>
                        </div>
                    </CardHeader>
                    <CardContent>
                        {/* Day names */}
                        <div className="grid grid-cols-7 gap-1 mb-2">
                            {dayNames.map(day => (
                                <div key={day} className="text-center text-xs font-bold text-slate-500 dark:text-slate-400 py-2">
                                    {day}
                                </div>
                            ))}
                        </div>

                        {/* Calendar grid */}
                        <div className="grid grid-cols-7 gap-1">
                            {days.map((date, index) => {
                                const dayAppointments = getAppointmentsForDate(date);
                                return (
                                    <div
                                        key={index}
                                        onClick={() => date && setSelectedDate(date)}
                                        className={cn(
                                            "min-h-[80px] p-2 rounded-lg border transition-all cursor-pointer",
                                            date ? "hover:bg-slate-50 dark:hover:bg-slate-800/50" : "bg-slate-50/50 dark:bg-slate-900/50 cursor-default",
                                            isToday(date) && "border-indigo-500 bg-indigo-50 dark:bg-indigo-900/20",
                                            isSelected(date) && "ring-2 ring-indigo-500 bg-indigo-50 dark:bg-indigo-900/30",
                                            !isToday(date) && !isSelected(date) && "border-slate-200 dark:border-slate-800"
                                        )}
                                    >
                                        {date && (
                                            <>
                                                <div className={cn(
                                                    "text-sm font-semibold mb-1",
                                                    isToday(date) ? "text-indigo-600 dark:text-indigo-400" : "text-slate-700 dark:text-slate-300"
                                                )}>
                                                    {date.getDate()}
                                                </div>
                                                {dayAppointments.length > 0 && (
                                                    <div className="space-y-1">
                                                        {dayAppointments.slice(0, 2).map(apt => (
                                                            <div key={apt.id} className="text-[10px] bg-indigo-100 dark:bg-indigo-900/40 text-indigo-700 dark:text-indigo-300 px-1 py-0.5 rounded truncate">
                                                                {apt.time}
                                                            </div>
                                                        ))}
                                                        {dayAppointments.length > 2 && (
                                                            <div className="text-[10px] text-slate-500 dark:text-slate-400">
                                                                +{dayAppointments.length - 2} more
                                                            </div>
                                                        )}
                                                    </div>
                                                )}
                                            </>
                                        )}
                                    </div>
                                );
                            })}
                        </div>
                    </CardContent>
                </Card>

                {/* Appointments List */}
                <Card>
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2">
                            <CalendarIcon className="h-5 w-5" />
                            {selectedDate ? `${monthNames[selectedDate.getMonth()]} ${selectedDate.getDate()}` : 'Select a Date'}
                        </CardTitle>
                    </CardHeader>
                    <CardContent>
                        {selectedDate ? (
                            selectedAppointments.length > 0 ? (
                                <div className="space-y-3">
                                    {selectedAppointments.map(apt => (
                                        <div key={apt.id} className="p-3 bg-slate-50 dark:bg-slate-800/50 rounded-lg border border-slate-200 dark:border-slate-700">
                                            <div className="flex items-start justify-between mb-2">
                                                <span className="text-xs font-semibold text-indigo-600 dark:text-indigo-400 bg-indigo-100 dark:bg-indigo-900/40 px-2 py-1 rounded">
                                                    {apt.type}
                                                </span>
                                            </div>
                                            <div className="space-y-2">
                                                <div className="flex items-center gap-2 text-sm">
                                                    <User className="h-4 w-4 text-slate-400" />
                                                    <span className="font-medium text-slate-700 dark:text-slate-300">{apt.doctor}</span>
                                                </div>
                                                <div className="flex items-center gap-2 text-sm text-slate-600 dark:text-slate-400">
                                                    <Clock className="h-4 w-4 text-slate-400" />
                                                    {apt.time}
                                                </div>
                                                <div className="text-sm text-slate-600 dark:text-slate-400">
                                                    Patient: {apt.patient}
                                                </div>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            ) : (
                                <div className="text-center py-8 text-slate-500 dark:text-slate-400">
                                    <CalendarIcon className="h-12 w-12 mx-auto mb-2 opacity-50" />
                                    <p className="text-sm">No appointments scheduled</p>
                                </div>
                            )
                        ) : (
                            <div className="text-center py-8 text-slate-500 dark:text-slate-400">
                                <CalendarIcon className="h-12 w-12 mx-auto mb-2 opacity-50" />
                                <p className="text-sm">Click on a date to view appointments</p>
                            </div>
                        )}
                    </CardContent>
                </Card>
            </div>
        </div>
    );
};
