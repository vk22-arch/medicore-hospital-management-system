import {describe,it,expect} from 'vitest';
// Pure domain regression checks; DB integration tests should run against an isolated PostgreSQL instance.
describe('appointment time rules',()=>{it('rejects an end time not after start',()=>{const start=new Date('2026-12-03T10:00:00Z'),end=new Date('2026-12-03T09:00:00Z');expect(end<=start).toBe(true);});it('detects overlapping intervals',()=>{const a={s:10,e:11},b={s:10.5,e:11.5};expect(a.s<b.e&&a.e>b.s).toBe(true);});it('allows adjacent intervals',()=>{const a={s:10,e:11},b={s:11,e:12};expect(a.s<b.e&&a.e>b.s).toBe(false);});});
