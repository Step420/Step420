import { useState } from 'react';
import { Card } from '../../components/ui/Card';
import { Search, MoreVertical, Phone, Video, Send } from 'lucide-react';

const contacts = [
    { id: 1, name: 'Dr. Sarah Smith', role: 'Chief Coordinator', time: '12 min', message: 'Please review the latest lab results.', avatar: 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&q=80&w=100&h=100', online: true },
    { id: 2, name: 'Nurse Joy', role: 'Head Nurse', time: '1 hour', message: 'Inventory for Ward A is low.', avatar: 'https://images.unsplash.com/photo-1594824476967-48c8b964273f?auto=format&fit=crop&q=80&w=100&h=100', online: false },
    { id: 3, name: 'Dr. House', role: 'Diagnostician', time: '3 hours', message: 'Patient needs an MRI scan immediately.', avatar: 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&q=80&w=100&h=100', online: true },
    { id: 4, name: 'Admin Support', role: 'System', time: '1 day', message: 'Server maintenance scheduled for 10 PM.', avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&q=80&w=100&h=100', online: false },
];

export const Messages = () => {
    const [selectedContact, setSelectedContact] = useState(contacts[0]);
    const [messageInput, setMessageInput] = useState('');

    return (
        <div className="h-[calc(100vh-8rem)] flex gap-6 font-sans">
            {/* Sidebar List */}
            <Card className="w-1/3 flex flex-col overflow-hidden bg-white dark:bg-slate-900 shadow-sm border border-slate-100 dark:border-slate-800 rounded-[2rem]">
                <div className="p-6 border-b border-slate-100 dark:border-slate-800">
                    <h2 className="text-2xl font-bold text-slate-800 dark:text-white mb-4">Messages</h2>
                    <div className="relative">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
                        <input
                            type="text"
                            placeholder="Search contacts..."
                            className="w-full bg-slate-50 dark:bg-slate-800 text-sm font-medium pl-10 pr-4 py-3 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-100 dark:focus:ring-indigo-900 transition-all dark:text-white"
                        />
                    </div>
                </div>
                <div className="flex-1 overflow-y-auto p-4 space-y-2">
                    {contacts.map((contact) => (
                        <div
                            key={contact.id}
                            onClick={() => setSelectedContact(contact)}
                            className={`flex items-start gap-3 p-3 rounded-xl cursor-pointer transition-all ${selectedContact.id === contact.id ? 'bg-indigo-50 dark:bg-indigo-900/20' : 'hover:bg-slate-50 dark:hover:bg-slate-800/50'
                                }`}
                        >
                            <div className="relative">
                                <img src={contact.avatar} alt={contact.name} className="w-10 h-10 rounded-full object-cover" />
                                {contact.online && <span className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-emerald-500 border-2 border-white dark:border-slate-900 rounded-full"></span>}
                            </div>
                            <div className="flex-1 min-w-0">
                                <div className="flex justify-between items-center mb-0.5">
                                    <h4 className={`text-sm font-bold truncate ${selectedContact.id === contact.id ? 'text-indigo-900 dark:text-indigo-100' : 'text-slate-800 dark:text-white'}`}>{contact.name}</h4>
                                    <span className="text-[10px] text-slate-400">{contact.time}</span>
                                </div>
                                <p className={`text-xs truncate ${selectedContact.id === contact.id ? 'text-indigo-700/80 dark:text-indigo-300/80 font-medium' : 'text-slate-500'}`}>
                                    {contact.message}
                                </p>
                            </div>
                        </div>
                    ))}
                </div>
            </Card>

            {/* Chat Area */}
            <Card className="flex-1 flex flex-col overflow-hidden bg-white dark:bg-slate-900 shadow-sm border border-slate-100 dark:border-slate-800 rounded-[2rem]">
                <div className="p-6 border-b border-slate-100 dark:border-slate-800 flex justify-between items-center">
                    <div className="flex items-center gap-4">
                        <img src={selectedContact.avatar} alt={selectedContact.name} className="w-10 h-10 rounded-full object-cover" />
                        <div>
                            <h3 className="text-lg font-bold text-slate-800 dark:text-white">{selectedContact.name}</h3>
                            <p className="text-xs text-slate-500 font-medium">{selectedContact.online ? 'Online' : 'Offline'}</p>
                        </div>
                    </div>
                    <div className="flex items-center gap-2">
                        <button className="p-2 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-full text-slate-400 hover:text-indigo-600 transition-colors">
                            <Phone size={20} />
                        </button>
                        <button className="p-2 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-full text-slate-400 hover:text-indigo-600 transition-colors">
                            <Video size={20} />
                        </button>
                        <button className="p-2 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-full text-slate-400 hover:text-indigo-600 transition-colors">
                            <MoreVertical size={20} />
                        </button>
                    </div>
                </div>

                <div className="flex-1 bg-slate-50/50 dark:bg-black/20 p-6 overflow-y-auto">
                    {/* Mock Messages */}
                    <div className="flex flex-col gap-4">
                        <div className="self-end max-w-[70%]">
                            <div className="bg-indigo-600 text-white px-4 py-3 rounded-2xl rounded-tr-sm shadow-sm">
                                <p className="text-sm">Hello doctor, are the lab reports ready?</p>
                            </div>
                            <span className="text-[10px] text-slate-400 mt-1 block text-right">09:12 AM</span>
                        </div>
                        <div className="self-start max-w-[70%]">
                            <div className="bg-white dark:bg-slate-800 px-4 py-3 rounded-2xl rounded-tl-sm shadow-sm border border-slate-100 dark:border-slate-700">
                                <p className="text-sm text-slate-800 dark:text-white">{selectedContact.message}</p>
                            </div>
                            <span className="text-[10px] text-slate-400 mt-1 block">09:14 AM</span>
                        </div>
                    </div>
                </div>

                <div className="p-4 bg-white dark:bg-slate-900 border-t border-slate-100 dark:border-slate-800">
                    <form className="flex items-center gap-2" onSubmit={(e) => { e.preventDefault(); setMessageInput(''); }}>
                        <input
                            type="text"
                            placeholder="Type a message..."
                            className="flex-1 bg-slate-50 dark:bg-slate-800 text-sm font-medium px-4 py-3 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-100 dark:focus:ring-indigo-900 transition-all dark:text-white"
                            value={messageInput}
                            onChange={(e) => setMessageInput(e.target.value)}
                        />
                        <button type="submit" className="bg-indigo-600 hover:bg-indigo-700 text-white p-3 rounded-xl transition-colors shadow-lg shadow-indigo-200 dark:shadow-none">
                            <Send size={18} />
                        </button>
                    </form>
                </div>
            </Card>
        </div>
    );
};
