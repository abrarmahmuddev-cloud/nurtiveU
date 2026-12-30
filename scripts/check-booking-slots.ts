import { strict as assert } from 'node:assert';
import { generateSlotsForDhakaDate } from '../src/bookingAvailability.ts';
for (const day of ['2027-01-03','2027-01-04','2027-01-05','2027-01-06','2027-01-07','2027-01-08','2027-01-09']) {
 const slots=generateSlotsForDhakaDate(day); assert.equal(slots.length,12,day);
 assert.equal(new Date(slots[0].start).toLocaleTimeString('en-GB',{timeZone:'Asia/Dhaka',hour:'2-digit',minute:'2-digit',hour12:false}),'11:00');
 assert.equal(new Date(slots.at(-1)!.start).toLocaleTimeString('en-GB',{timeZone:'Asia/Dhaka',hour:'2-digit',minute:'2-digit',hour12:false}),'19:15');
 assert.equal(new Date(slots.at(-1)!.end).toLocaleTimeString('en-GB',{timeZone:'Asia/Dhaka',hour:'2-digit',minute:'2-digit',hour12:false}),'20:00');
}
const slots=generateSlotsForDhakaDate('2027-01-03');
const local=(iso:string,tz:string)=>new Intl.DateTimeFormat('en-CA',{timeZone:tz,year:'numeric',month:'2-digit',day:'2-digit',hour:'2-digit',minute:'2-digit',hourCycle:'h23'}).format(new Date(iso));
assert.equal(local(slots[0].start,'Etc/GMT+5'),'2027-01-03, 00:00'); assert.equal(local(slots[0].start,'Etc/GMT-9'),'2027-01-03, 14:00');
assert.equal(local(slots.at(-1)!.start,'Etc/GMT+5'),'2027-01-03, 08:15'); assert.equal(local(slots.at(-1)!.start,'Etc/GMT-9'),'2027-01-03, 22:15');
assert.equal(local(generateSlotsForDhakaDate('2027-01-02').at(-1)!.start,'Etc/GMT-14'),'2027-01-03, 03:15');
console.log(slots.map(s=>`${new Date(s.start).toISOString()} | Dhaka ${new Date(s.start).toLocaleTimeString('en-GB',{timeZone:'Asia/Dhaka',hour:'2-digit',minute:'2-digit',hour12:false})}-${new Date(s.end).toLocaleTimeString('en-GB',{timeZone:'Asia/Dhaka',hour:'2-digit',minute:'2-digit',hour12:false})}`).join('\n'));
