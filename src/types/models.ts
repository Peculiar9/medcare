// Core data models for the Medical Record System

export interface Patient {
  id: string;
  firstName: string;
  lastName: string;
  dob: string; // ISO date
  gender: 'male' | 'female' | 'other';
  phone?: string;
  email?: string;
  address?: string;
  nextOfKin?: {
    name: string;
    relation: string;
    phone?: string;
  };
  allergies?: string[];
  chronicConditions?: string[];
  identifiers?: {
    system: string;
    value: string;
  }[];
  createdAt: string;
  updatedAt?: string;
}

export interface Encounter {
  id: string;
  patientId: string;
  providerId: string;
  providerName: string;
  date: string;
  type: 'consultation' | 'follow-up' | 'emergency' | 'routine';
  chiefComplaint: string;
  diagnosis?: string;
  notes?: string;
  vitalSigns?: VitalSigns;
  status: 'in-progress' | 'completed' | 'cancelled';
}

export interface VitalSigns {
  temperature?: number;
  bloodPressureSystolic?: number;
  bloodPressureDiastolic?: number;
  heartRate?: number;
  respiratoryRate?: number;
  oxygenSaturation?: number;
  weight?: number;
  height?: number;
}

export interface Prescription {
  id: string;
  patientId: string;
  encounterId: string;
  medication: string;
  dosage: string;
  frequency: string;
  duration: string;
  instructions?: string;
  prescribedBy: string;
  prescribedDate: string;
  status: 'active' | 'completed' | 'cancelled' | 'dispensed';
}

export interface LabTest {
  id: string;
  patientId: string;
  encounterId: string;
  testName: string;
  testType: string;
  requestedBy: string;
  requestedDate: string;
  completedDate?: string;
  results?: string;
  status: 'pending' | 'in-progress' | 'completed' | 'cancelled';
  normalRange?: string;
}

export interface Appointment {
  id: string;
  patientId: string;
  patientName: string;
  providerId: string;
  providerName: string;
  date: string;
  time: string;
  type: string;
  status: 'scheduled' | 'checked-in' | 'in-progress' | 'completed' | 'cancelled';
  notes?: string;
}

export interface Referral {
  id: string;
  patientId: string;
  fromFacility: string;
  toFacility: string;
  reason: string;
  status: 'pending' | 'accepted' | 'rejected' | 'completed';
  createdBy: string;
  createdDate: string;
  notes?: string;
}

export interface User {
  id: string;
  email: string;
  name: string;
  role: 'admin' | 'doctor' | 'nurse' | 'lab-officer' | 'pharmacist' | 'receptionist';
  facilityId?: string;
  active: boolean;
}

export type AppRole = User['role'];
