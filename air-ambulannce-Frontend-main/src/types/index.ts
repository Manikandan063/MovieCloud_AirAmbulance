export type AcuityLevel = 'critical' | 'urgent' | 'stable';

export type BookingStatus =
    | 'requested'
    | 'clinical_review'
    | 'dispatch_review'
    | 'airline_confirmed'
    | 'crew_assigned'
    | 'in_transit'
    | 'completed'
    | 'cancelled';

export type Gender = 'male' | 'female' | 'other';

export interface Patient {
    id: string;
    name: string;
    dob: string; // ISO Date string YYYY-MM-DD
    gender: Gender;
    weight: number;
    diagnosis?: string;
    acuityLevel: AcuityLevel;
    allergies?: string;
    createdAt?: string;
    status?: string;
    approvedAt?: string;
    approvalNotes?: string;
}

export interface Hospital {
    id: string;
    name: string;
    address: string;
    levelOfCare: string;
    icuCapacity: number;
    coordinates?: { lat: number; lng: number };
    contactPerson?: string;
    email?: string;
    phone?: string;
}

export interface Booking {
    id: string;
    patientId: string;
    originHospitalId: string;
    destinationHospitalId: string;
    status: BookingStatus;
    urgency: 'routine' | 'urgent' | 'emergency';
    preferredPickupWindow: string;
    requiredEquipment?: string[];
    timeline: Array<{
        id: string;
        event: string;
        user: string;
        timestamp: string;
        details?: string;
    }>;
    approvals?: Array<{
        id: string;
        type: string;
        status: 'approved' | 'rejected';
        approvedBy: string;
        approvedAt: string;
        notes?: string;
    }>;
    requestedAt?: string;
    estimatedFlightTime?: number;

    // Optional expanded fields for UI convenience
    patient?: { name: string };
    originHospital?: { name: string };
    destinationHospital?: { name: string };
}
