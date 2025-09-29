import React from 'react';

const AdminSSOConsole: React.FC = () => {
  return (
    <div className="p-6">
      <div className="mb-6">
        <h1 className="text-2xl font-semibold text-gray-900">SSO Admin Console</h1>
        <p className="text-gray-600">Review and approve organization SSO client requests, manage scopes and environment access.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          <section className="bg-white shadow rounded-lg p-4">
            <div className="flex items-center justify-between mb-3">
              <h2 className="text-lg font-medium">Pending Approvals</h2>
              <input
                placeholder="Search requests..."
                className="border rounded px-3 py-1 text-sm focus:outline-none focus:ring-2 focus:ring-green-500"
              />
            </div>
            <div className="text-sm text-gray-500">
              No pending requests. New organization SSO requests will appear here.
            </div>
          </section>

          <section className="bg-white shadow rounded-lg p-4">
            <h2 className="text-lg font-medium mb-3">Recently Approved</h2>
            <div className="text-sm text-gray-500">No recent approvals.</div>
          </section>
        </div>

        <aside className="space-y-6">
          <section className="bg-white shadow rounded-lg p-4">
            <h3 className="font-medium mb-2">Actions</h3>
            <ul className="space-y-2 text-sm">
              <li><button className="w-full bg-green-600 hover:bg-green-700 text-white rounded px-3 py-2">Create Sandbox Client</button></li>
              <li><button className="w-full bg-gray-100 hover:bg-gray-200 rounded px-3 py-2">View Policies</button></li>
            </ul>
          </section>

          <section className="bg-white shadow rounded-lg p-4">
            <h3 className="font-medium mb-2">Documentation</h3>
            <p className="text-sm text-gray-600">See SDK and integration guides in the Developer Console docs.</p>
          </section>
        </aside>
      </div>
    </div>
  );
};

export default AdminSSOConsole;
