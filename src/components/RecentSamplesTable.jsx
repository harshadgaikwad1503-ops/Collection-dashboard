export default function RecentSamplesTable({ samples, onStatusUpdate }) {
  const getStatusColor = (status) => {
    switch (status) {
      case 'collected': return 'bg-green-100 text-green-800';
      case 'sent_to_lab': return 'bg-blue-100 text-blue-800';
      case 'pending_pickup': return 'bg-orange-100 text-orange-800';
      case 'rejected': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const handleStatusChange = (sampleId, newStatus) => {
    onStatusUpdate(sampleId, newStatus);
  };

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
      <div className="p-6 border-b border-gray-200">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-lg font-semibold text-gray-800">Recent Samples</h3>
            <p className="text-xs text-blue-600 mt-1">
              🔵 Demo data is included for dashboard demonstration
            </p>
          </div>
          <div className="flex items-center space-x-2">
            <span className="text-sm text-gray-500">
              Total: {samples.length} samples
            </span>
          </div>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead className="bg-gray-50 text-xs text-gray-500 uppercase tracking-wider">
            <tr>
              <th className="p-4">Sample ID</th>
              <th className="p-4">Patient Details</th>
              <th className="p-4">Tests Collected</th>
              <th className="p-4">Collection Info</th>
              <th className="p-4">Center</th>
              <th className="p-4">Priority</th>
              <th className="p-4">Status</th>
            </tr>
          </thead>
          <tbody className="text-sm divide-y divide-gray-200">
            {samples.map((sample) => (
              <tr key={sample.id} className={`hover:bg-gray-50 transition-colors ${sample.isDemoData ? 'bg-blue-50/30' : ''}`}>
                <td className="p-4">
                  <div>
                    <div className="flex items-center space-x-2">
                      <span className="font-semibold text-sl-teal">{sample.id}</span>
                      {sample.isDemoData && (
                        <span className="px-1 py-0.5 bg-blue-100 text-blue-700 text-xs rounded font-medium">DEMO</span>
                      )}
                    </div>
                    <p className="text-xs text-gray-500">APT: {sample.appointmentId}</p>
                  </div>
                </td>
                <td className="p-4">
                  <div>
                    <p className="font-medium text-gray-900">{sample.patientName}</p>
                    <p className="text-xs text-gray-500">Age: {sample.patientAge || 'N/A'}</p>
                    <p className="text-xs text-gray-500">ID: {sample.patientId}</p>
                  </div>
                </td>
                <td className="p-4">
                  <div className="max-w-xs">
                    <span className="text-gray-700 text-sm">{sample.testsCollected}</span>
                  </div>
                </td>
                <td className="p-4">
                  <div>
                    <p className="text-sm text-gray-600">
                      {new Date(sample.collectionDate).toLocaleDateString('en-IN')}
                    </p>
                    <p className="text-xs text-gray-500">{sample.collectionTime || 'N/A'}</p>
                    <p className="text-xs text-gray-500">By: {sample.collectorName || 'Staff'}</p>
                  </div>
                </td>
                <td className="p-4">
                  <div>
                    <span className="text-gray-600 text-sm">{sample.centerName || sample.center}</span>
                    <p className="text-xs text-gray-500 capitalize">{sample.center}</p>
                  </div>
                </td>
                <td className="p-4">
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                    sample.priority === 'critical' ? 'bg-red-100 text-red-800' :
                    sample.priority === 'urgent' ? 'bg-orange-100 text-orange-800' :
                    'bg-green-100 text-green-800'
                  }`}>
                    {sample.priority ? sample.priority.charAt(0).toUpperCase() + sample.priority.slice(1) : 'Normal'}
                  </span>
                </td>
                <td className="p-4">
                  <select
                    value={sample.pickupStatus}
                    onChange={(e) => handleStatusChange(sample.id, e.target.value)}
                    className={`px-2 py-1 rounded-full text-xs font-medium border-0 focus:ring-2 focus:ring-sl-teal ${getStatusColor(sample.pickupStatus)}`}
                  >
                    <option value="collected">Collected</option>
                    <option value="sent_to_lab">Sent to Main Lab</option>
                    <option value="pending_pickup">Pending Pickup</option>
                    <option value="rejected">Rejected</option>
                  </select>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="p-4 bg-gray-50 border-t border-gray-200">
        <div className="flex items-center justify-between text-sm text-gray-600">
          <span>Showing {samples.length} samples</span>
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 bg-green-100 rounded-full"></div>
              <span className="text-xs">Collected</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 bg-blue-100 rounded-full"></div>
              <span className="text-xs">Sent to Lab</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 bg-orange-100 rounded-full"></div>
              <span className="text-xs">Pending Pickup</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}