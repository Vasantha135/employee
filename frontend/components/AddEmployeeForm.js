'use client';
import React, { useState } from 'react';
import { useQuery, useMutation } from '@apollo/client';
import client from '../lib/apolloClient';
import { GET_DEPARTMENTS, ADD_EMPLOYEE } from '../graphql/queries';

export default function AddEmployeeForm({ onAdded = () => {} }) {
  const { data: deptData } = useQuery(GET_DEPARTMENTS, { client });
  const [show, setShow] = useState(false);
  const [form, setForm] = useState({ name:'', position:'', department:'', salary:'' });
  const [addEmployee, { loading, error }] = useMutation(ADD_EMPLOYEE, { client, refetchQueries: ['GetAllEmployees', 'GetEmployeesByDepartment'] });

  function validate() {
    if (!form.name.trim()) return 'Name is required';
    if (!form.position.trim()) return 'Position is required';
    if (!form.department) return 'Department is required';
    if (Number.isNaN(Number(form.salary)) || form.salary === '') return 'Salary must be a number';
    return null;
  }

  async function submit(e) {
    e.preventDefault();
    const v = validate();
    if (v) { alert(v); return; }
    await addEmployee({ variables: { name: form.name, position: form.position, department: form.department, salary: Number(form.salary) } });
    setShow(false);
    setForm({ name:'', position:'', department:'', salary:'' });
    onAdded();
  }

  return (
    <div>
      <button onClick={() => setShow(true)} className="bg-indigo-600 text-white px-3 py-1 rounded">Add New Employee</button>

      {show && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/30">
          <div className="bg-white rounded p-6 w-full max-w-md">
            <h3 className="text-lg font-semibold mb-2">Add Employee</h3>
            <form onSubmit={submit} className="space-y-3">
              <div>
                <label className="block text-sm">Name</label>
                <input value={form.name} onChange={e=>setForm({...form, name:e.target.value})} className="w-full border px-2 py-1 rounded" />
              </div>
              <div>
                <label className="block text-sm">Position</label>
                <input value={form.position} onChange={e=>setForm({...form, position:e.target.value})} className="w-full border px-2 py-1 rounded" />
              </div>
              <div>
                <label className="block text-sm">Department</label>
                <select value={form.department} onChange={e=>setForm({...form, department:e.target.value})} className="w-full border px-2 py-1 rounded">
                  <option value="">Select</option>
                  {deptData?.getDepartments?.map(d => <option key={d.id} value={d.name}>{d.name}</option>)}
                </select>
              </div>
              <div>
                <label className="block text-sm">Salary</label>
                <input value={form.salary} onChange={e=>setForm({...form, salary:e.target.value})} className="w-full border px-2 py-1 rounded" />
              </div>

              <div className="flex justify-end gap-2">
                <button type="button" onClick={()=>setShow(false)} className="px-3 py-1 border rounded">Cancel</button>
                <button type="submit" className="px-3 py-1 bg-indigo-600 text-white rounded">{loading ? 'Saving...' : 'Save'}</button>
              </div>
              {error && <div className="text-red-600">{error.message}</div>}
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
