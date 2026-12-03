import {describe,it,expect} from 'vitest';import bcrypt from 'bcryptjs';
describe('credential hashing',()=>{it('verifies a password hash',async()=>{const hash=await bcrypt.hash('test-password',4);expect(await bcrypt.compare('test-password',hash)).toBe(true);expect(await bcrypt.compare('wrong-password',hash)).toBe(false);});});
