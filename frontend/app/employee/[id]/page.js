'use client';

import React from 'react';
import { useQuery } from '@apollo/client';
import client from '../../../lib/apolloClient';
import { GET_EMPLOYEE_DETAILS } from '../../../graphql/queries';
import { useParams } from 'next/navigation';
import Link from 'next/link';

export default function EmployeeDetails() {
  const params = useParams();
  const id = params?.id;

  const { data, loading, error } = useQuery(GET_EMPLOYEE_DETAILS, {
    variables: { id },
    client,
    skip: !id, // prevents running query before id is available
  });

  if (loading) return <div className="text-gray-500 animate-pulse">Loading employee details...</div>;
  if (error) return <div className="text-red-600">Error: {error.message}</div>;
  if (!data?.getEmployeeDetails) return <div>Employee not found</div>;

  const e = data.getEmployeeDetails;

  return (
    <div className="max-w-2xl mx-auto p-4">
      <div className="mb-4">
        {/* ✅ Fixed Next.js Link usage */}
        <Link href="/" className="text-indigo-600 hover:underline">
          ← Back
        </Link>
      </div>

      <div className="bg-white rounded-2xl shadow p-6">
        <h2 className="text-2xl font-semibold mb-2">{e.name}</h2>
        <p className="text-sm text-slate-600 mb-4">
          {e.position} • {e.department}
        </p>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <div className="text-xs text-slate-500">Department</div>
            <div className="font-medium">{e.department}</div>
          </div>
          <div>
            <div className="text-xs text-slate-500">Salary</div>
            <div className="font-medium">₹{e.salary?.toLocaleString?.() ?? e.salary}</div>
          </div>
        </div>
      </div>
    </div>
  );
}
