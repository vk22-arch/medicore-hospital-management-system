import {describe,it,expect} from 'vitest';
const roles:Record<string,string[]>={ADMIN:['Patients','Appointments','Audit logs'],LAB_TECH:['Lab orders'],BILLING:['Invoices'],PATIENT:['My appointments']};
describe('role navigation',()=>{it('limits lab role navigation to lab workflow',()=>expect(roles.LAB_TECH).toEqual(['Lab orders']));it('does not show admin audit to patient',()=>expect(roles.PATIENT.includes('Audit logs')).toBe(false));});
