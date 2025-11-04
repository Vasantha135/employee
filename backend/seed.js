
import dotenv from 'dotenv';
dotenv.config();
import { connectDB } from './db.js';

async function seed() {
  const db = await connectDB();
  await db.collection('employees').deleteMany({});
  await db.collection('departments').deleteMany({});

  const departments = [
    { name: 'Engineering', floor: 5 },
    { name: 'HR', floor: 2 },
    { name: 'Marketing', floor: 3 }
  ];
  await db.collection('departments').insertMany(departments);

  const employees = [
    { name: 'Asha Rao', position: 'Software Engineer', department: 'Engineering', salary: 65000 },
    { name: 'Karan Mehta', position: 'Senior Developer', department: 'Engineering', salary: 85000 },
    { name: 'Priya Singh', position: 'HR Manager', department: 'HR', salary: 70000 },
    { name: 'Rahul Verma', position: 'Marketing Specialist', department: 'Marketing', salary: 58000 },
    { name: 'Leena Thomas', position: 'Recruiter', department: 'HR', salary: 52000 }
  ];
  await db.collection('employees').insertMany(employees);

  console.log('✅ Seed complete');
  process.exit(0);
}

seed().catch(err => { console.error(err); process.exit(1); });
