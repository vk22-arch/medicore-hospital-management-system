import bcrypt from 'bcryptjs';
import {pool} from './db';
export async function seedDemoUsers(){
 const hash=await bcrypt.hash('MediCore!2026',10);
 const users=[['MediCore Admin','admin@medicore.local','ADMIN','General Medicine'],['Riya Reception','reception@medicore.local','RECEPTIONIST',null],['Dr. Arjun Demo','doctor@medicore.local','DOCTOR','General Medicine'],['Nurse Demo','nurse@medicore.local','NURSE','General Medicine'],['Lab Technician','lab@medicore.local','LAB_TECH','Laboratory'],['Billing Officer','billing@medicore.local','BILLING',null],['Patient Demo','patient@medicore.local','PATIENT',null]] as const;
 for(const [name,email,role,dept] of users){ await pool.query(`INSERT INTO users(full_name,email,password_hash,role,department_id) VALUES($1,$2,$3,$4,(SELECT id FROM departments WHERE name=$5)) ON CONFLICT(email) DO UPDATE SET password_hash=EXCLUDED.password_hash`,[name,email,hash,role,dept]); }
 await pool.query(`INSERT INTO patients(user_id,patient_number,first_name,last_name,date_of_birth,phone,email) SELECT id,'MC-DEMO-001','Sam','Patient','1998-04-12','9000000001','patient@medicore.local' FROM users WHERE email='patient@medicore.local' ON CONFLICT(patient_number) DO NOTHING`);
}
