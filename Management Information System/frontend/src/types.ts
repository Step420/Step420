// Domain Types

export interface Referral {
    id: string;
    patientId: string;
    sourceHospitalId: string;
    targetHospitalId: string;
    priority: 'low' | 'medium' | 'high' | 'critical';
    status: 'received' | 'triage' | 'decision' | 'accepted' | 'rejected' | 'admitted';
    createdAt: string;
    diagnosis?: string;
    attachments: string[]; // URLs to files
}

export interface Patient {
    id: string;
    mrn: string; // Medical Record Number
    firstName: string;
    lastName: string;
    dob: string;
    gender: 'male' | 'female' | 'other';
    metadata: Record<string, any>;
}

export interface Admission {
    id: string;
    referralId: string;
    wardId: string;
    bedId: string;
    admissionDate: string;
    status: 'active' | 'discharged' | 'transferred';
}

export interface Bed {
    id: string;
    wardId: string;
    number: string;
    type: 'general' | 'icu' | 'isolation';
    isOccupied: boolean;
}
