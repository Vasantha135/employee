'use client';
import React, { useState } from 'react';
import { useQuery, ApolloProvider } from '@apollo/client';
import client from '../lib/apolloClient';
import { GET_ALL_EMPLOYEES, GET_DEPARTMENTS, GET_EMPLOYEES_BY_DEPT } from '../graphql/queries';
import AddEmployeeForm from '../components/AddEmployeeForm';
import Link from 'next/link';

function HomeContent() {
  const [department, setDepartment] = useState('All');
  const { data: deptData } = useQuery(GET_DEPARTMENTS);
  const { data, loading, error, refetch } = useQuery(
    department === 'All' ? GET_ALL_EMPLOYEES : GET_EMPLOYEES_BY_DEPT,
    { variables: department === 'All' ? {} : { department }, fetchPolicy: 'cache-and-network' }
  );

  React.useEffect(() => { refetch(); }, [department]);

  return (
    <div>
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-3">
          <label className="text-sm text-slate-600">Department</label>
          <select value={department} onChange={e => setDepartment(e.target.value)} className="border rounded px-2 py-1">
            <option value="All">All</option>
            {deptData?.getDepartments?.map(d => <option key={d.id} value={d.name}>{d.name}</option>)}
          </select>
        </div>

        <AddEmployeeForm onAdded={() => refetch()} />
      </div>

      <div className="bg-white rounded shadow overflow-x-auto">
        {loading && <div className="p-4">Loading...</div>}
        {error && <div className="p-4 text-red-600">Error: {error.message}</div>}
        <table className="min-w-full divide-y">
          <thead className="bg-slate-100">
            <tr>
              <th className="px-4 py-3 text-left text-sm font-medium text-slate-700">Name</th>
              <th className="px-4 py-3 text-left text-sm font-medium text-slate-700">Position</th>
              <th className="px-4 py-3 text-left text-sm font-medium text-slate-700">Action</th>
            </tr>
          </thead>
          <tbody>
            {(data?.getAllEmployees || data?.getEmployeesByDepartment || []).map(emp => (
              <tr key={emp.id} className="border-t">
                <td className="px-4 py-3">{emp.name}</td>
                <td className="px-4 py-3">{emp.position}</td>
                <td className="px-4 py-3">
                  <Link href={`/employee/${emp.id}`}><a className="text-indigo-600 hover:underline">View</a></Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default function Page() {
  return (
    <ApolloProvider client={client}>
      <HomeContent />
    </ApolloProvider>
  );
}
