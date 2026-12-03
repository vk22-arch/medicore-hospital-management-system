export type Role = 'ADMIN'|'RECEPTIONIST'|'DOCTOR'|'NURSE'|'LAB_TECH'|'BILLING'|'PATIENT';
export interface AuthUser { id:string; email:string; full_name:string; role:Role; }
declare global { namespace Express { interface Request { user?: AuthUser; requestId?: string; } } }
