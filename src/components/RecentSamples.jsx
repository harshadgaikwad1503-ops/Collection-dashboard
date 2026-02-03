export default function RecentSamples() {
  const samples = [
    { id: 'APPT001', name: 'John Doe', test: 'CBC', status: 'Sent to Main Lab', dot: 'bg-blue-600' },
    { id: 'APPT002', name: 'Sita Patel', test: 'Liver Function Test', status: 'Collected', dot: 'bg-green-600' },
    { id: 'APPT003', name: 'Raj Kumar', test: 'Blood Culture', status: 'Sent to Main Lab', dot: 'bg-blue-600' },
    { id: 'APPT004', name: 'Anita Singh', test: 'Lipid Profile', status: 'Pickup Scheduled', dot: 'bg-orange-500' },
    { id: 'APPT005', name: 'Michael Lee', test: 'Thyroid Panel', status: 'Pickup Scheduled', dot: 'bg-red-600' },
  ];

  return (
    <div className="bg-white border rounded shadow-sm">
      <div className="bg-[#eaedf2] p-3 font-bold text-gray-700 border-b">Recent Samples Collected</div>
      <table className="w-full text-left">
        <thead className="bg-gray-50 text-xs text-gray-500 uppercase font-bold border-b">
          <tr>
            <th className="p-4">Appointment ID</th>
            <th className="p-4">Patient Name</th>
            <th className="p-4">Tests Collected</th>
            <th className="p-4">Pickup Status</th>
          </tr>
        </thead>
        <tbody>
          {samples.map((s, i) => (
            <tr key={i} className="border-b hover:bg-gray-50">
              <td className="p-4 font-medium text-gray-600">{s.id}</td>
              <td className="p-4">{s.name}</td>
              <td className="p-4">{s.test}</td>
              <td className="p-4 flex items-center gap-2">
                <span className={`w-3 h-3 ${s.dot} rounded-sm`}></span>
                <span className="font-bold text-gray-700">{s.status}</span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}