import { useState } from 'react';
import { usePatients } from '../context/PatientContext';

export default function Reports() {
  const { reports, updateReportStatus } = usePatients();
  const [selectedReport, setSelectedReport] = useState(null);
  const [filters, setFilters] = useState({
    dateRange: 'today',
    center: 'all',
    status: 'all'
  });

  const getStatusColor = (status) => {
    switch (status) {
      case 'completed': return 'bg-green-100 text-green-800';
      case 'in_progress': return 'bg-blue-100 text-blue-800';
      case 'pending': return 'bg-yellow-100 text-yellow-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusText = (status) => {
    switch (status) {
      case 'completed': return 'Completed';
      case 'in_progress': return 'In Progress';
      case 'pending': return 'Pending';
      default: return status;
    }
  };

  const filteredReports = reports.filter(report => {
    const dateMatch = filters.dateRange === 'all' || 
      (filters.dateRange === 'today' && report.reportDate === new Date().toISOString().split('T')[0]) ||
      (filters.dateRange === 'week' && new Date(report.reportDate) >= new Date(Date.now() - 7 * 24 * 60 * 60 * 1000));
    
    const centerMatch = filters.center === 'all' || report.center === filters.center;
    const statusMatch = filters.status === 'all' || report.status === filters.status;
    
    return dateMatch && centerMatch && statusMatch;
  });

  const handleStatusChange = (reportId, newStatus) => {
    updateReportStatus(reportId, newStatus);
  };

  const generatePDF = (report) => {
    // Simulate PDF generation
    alert(`PDF report generated for ${report.patientName} (${report.id})`);
  };

  const sendEmail = (report) => {
    // Simulate email sending
    alert(`Report emailed to patient: ${report.patientName}`);
  };

  return (
    <div className="min-h-screen bg-slate-50 p-6">
      <div className="max-w-7xl mx-auto">
        <div className="mb-6">
          <h2 className="text-2xl font-bold text-gray-800">Reports Management</h2>
          <p className="text-sm text-gray-500">View, generate and manage patient reports</p>
        </div>

        {/* Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
            <div className="flex items-center">
              <div className="p-2 bg-blue-100 rounded-lg">
                <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Total Reports</p>
                <p className="text-2xl font-semibold text-gray-900">{reports.length}</p>
              </div>
            </div>
          </div>
          
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
            <div className="flex items-center">
              <div className="p-2 bg-green-100 rounded-lg">
                <svg className="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Completed</p>
                <p className="text-2xl font-semibold text-gray-900">{reports.filter(r => r.status === 'completed').length}</p>
              </div>
            </div>
          </div>
          
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
            <div className="flex items-center">
              <div className="p-2 bg-yellow-100 rounded-lg">
                <svg className="w-6 h-6 text-yellow-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">In Progress</p>
                <p className="text-2xl font-semibold text-gray-900">{reports.filter(r => r.status === 'in_progress').length}</p>
              </div>
            </div>
          </div>
          
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
            <div className="flex items-center">
              <div className="p-2 bg-orange-100 rounded-lg">
                <svg className="w-6 h-6 text-orange-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L3.732 16.5c-.77.833.192 2.5 1.732 2.5z" />
                </svg>
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Pending</p>
                <p className="text-2xl font-semibold text-gray-900">{reports.filter(r => r.status === 'pending').length}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Filters */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 mb-6">
          <h3 className="text-lg font-semibold text-gray-800 mb-4">Filter Reports</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Date Range</label>
              <select
                value={filters.dateRange}
                onChange={(e) => setFilters(prev => ({ ...prev, dateRange: e.target.value }))}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-sl-teal"
              >
                <option value="all">All Time</option>
                <option value="today">Today</option>
                <option value="week">This Week</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Center</label>
              <select
                value={filters.center}
                onChange={(e) => setFilters(prev => ({ ...prev, center: e.target.value }))}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-sl-teal"
              >
                <option value="all">All Centers</option>
                <option value="main">Main Centre</option>
                <option value="north">North Branch</option>
                <option value="south">South Branch</option>
                <option value="east">East Branch</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Status</label>
              <select
                value={filters.status}
                onChange={(e) => setFilters(prev => ({ ...prev, status: e.target.value }))}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-sl-teal"
              >
                <option value="all">All Status</option>
                <option value="completed">Completed</option>
                <option value="in_progress">In Progress</option>
                <option value="pending">Pending</option>
              </select>
            </div>
          </div>
        </div>

        {/* Reports Table */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
          <div className="p-6 border-b border-gray-200">
            <h3 className="text-lg font-semibold text-gray-800">Patient Reports</h3>
          </div>
          
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead className="bg-gray-50 text-xs text-gray-500 uppercase tracking-wider">
                <tr>
                  <th className="p-4">Report ID</th>
                  <th className="p-4">Patient Details</th>
                  <th className="p-4">Tests</th>
                  <th className="p-4">Report Date</th>
                  <th className="p-4">Center</th>
                  <th className="p-4">Status</th>
                  <th className="p-4">Actions</th>
                </tr>
              </thead>
              <tbody className="text-sm divide-y divide-gray-200">
                {filteredReports.map((report) => (
                  <tr key={report.id} className="hover:bg-gray-50 transition-colors">
                    <td className="p-4">
                      <span className="font-semibold text-sl-teal">{report.id}</span>
                    </td>
                    <td className="p-4">
                      <div>
                        <p className="font-medium text-gray-900">{report.patientName}</p>
                        <p className="text-xs text-gray-500">ID: {report.patientId}</p>
                        <p className="text-xs text-gray-500">Sample: {report.sampleId}</p>
                      </div>
                    </td>
                    <td className="p-4">
                      <span className="text-gray-700">{report.tests}</span>
                    </td>
                    <td className="p-4">
                      <span className="text-gray-600">
                        {new Date(report.reportDate).toLocaleDateString('en-IN')}
                      </span>
                    </td>
                    <td className="p-4">
                      <span className="text-gray-600 capitalize">{report.center}</span>
                    </td>
                    <td className="p-4">
                      <select
                        value={report.status}
                        onChange={(e) => handleStatusChange(report.id, e.target.value)}
                        className={`px-2 py-1 rounded-full text-xs font-medium border-0 focus:ring-2 focus:ring-sl-teal ${getStatusColor(report.status)}`}
                      >
                        <option value="pending">Pending</option>
                        <option value="in_progress">In Progress</option>
                        <option value="completed">Completed</option>
                      </select>
                    </td>
                    <td className="p-4">
                      <div className="flex items-center space-x-2">
                        {report.status === 'completed' ? (
                          <>
                            <button
                              onClick={() => setSelectedReport(report)}
                              className="bg-sl-teal hover:bg-sl-teal/90 text-white px-3 py-1 rounded text-xs font-medium transition-colors"
                            >
                              View
                            </button>
                            <button
                              onClick={() => generatePDF(report)}
                              className="bg-blue-600 hover:bg-blue-700 text-white px-3 py-1 rounded text-xs font-medium transition-colors"
                            >
                              PDF
                            </button>
                            <button
                              onClick={() => sendEmail(report)}
                              className="bg-green-600 hover:bg-green-700 text-white px-3 py-1 rounded text-xs font-medium transition-colors"
                            >
                              Email
                            </button>
                          </>
                        ) : (
                          <span className="text-xs text-gray-400">Report not ready</span>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Report Modal */}
        {selectedReport && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
            <div className="bg-white rounded-xl shadow-xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
              <div className="p-6 border-b border-gray-200">
                <div className="flex items-center justify-between">
                  <h3 className="text-xl font-semibold text-gray-800">
                    Medical Report - {selectedReport.patientName}
                  </h3>
                  <button
                    onClick={() => setSelectedReport(null)}
                    className="text-gray-400 hover:text-gray-600"
                  >
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </button>
                </div>
              </div>
              
              <div className="p-6">
                <div className="mb-6">
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div>
                      <p><strong>Patient ID:</strong> {selectedReport.patientId}</p>
                      <p><strong>Sample ID:</strong> {selectedReport.sampleId}</p>
                      <p><strong>Report ID:</strong> {selectedReport.id}</p>
                    </div>
                    <div>
                      <p><strong>Report Date:</strong> {new Date(selectedReport.reportDate).toLocaleDateString('en-IN')}</p>
                      <p><strong>Tests:</strong> {selectedReport.tests}</p>
                      <p><strong>Center:</strong> {selectedReport.center}</p>
                    </div>
                  </div>
                </div>

                {selectedReport.results && (
                  <div className="space-y-6">
                    {Object.entries(selectedReport.results).map(([testName, results]) => (
                      <div key={testName} className="border border-gray-200 rounded-lg p-4">
                        <h4 className="font-semibold text-gray-800 mb-3">{testName}</h4>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                          {Object.entries(results).map(([parameter, value]) => (
                            <div key={parameter} className="flex justify-between items-center py-2 border-b border-gray-100">
                              <span className="text-gray-600">{parameter}:</span>
                              <span className="font-medium text-gray-900">{value}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                )}

                <div className="mt-6 pt-4 border-t border-gray-200 flex justify-end space-x-3">
                  <button
                    onClick={() => generatePDF(selectedReport)}
                    className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg font-medium transition-colors"
                  >
                    Download PDF
                  </button>
                  <button
                    onClick={() => sendEmail(selectedReport)}
                    className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg font-medium transition-colors"
                  >
                    Email Report
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}