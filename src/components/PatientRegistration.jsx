import { useState } from 'react';
import { usePatients } from '../context/PatientContext';

export default function PatientRegistration() {
  const { patients, addPatient } = usePatients();
  
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    age: '',
    gender: '',
    phone: '',
    email: '',
    address: '',
    tests: [],
    priority: 'normal',
    center: 'main'
  });

  const availableTests = [
    'CBC', 'Lipid Profile', 'Thyroid Panel', 'Liver Function Test', 
    'Kidney Function Test', 'Cardiac Markers', 'HbA1c', 'Iron Studies',
    'Vitamin D', 'Vitamin B12', 'PSA', 'Pregnancy Test'
  ];

  const centers = [
    { value: 'main', label: 'SilverLeaf Main Centre' },
    { value: 'north', label: 'SilverLeaf North Branch' },
    { value: 'south', label: 'SilverLeaf South Branch' },
    { value: 'east', label: 'SilverLeaf East Branch' }
  ];

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleTestChange = (test) => {
    setFormData(prev => ({
      ...prev,
      tests: prev.tests.includes(test)
        ? prev.tests.filter(t => t !== test)
        : [...prev.tests, test]
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Add patient using context
    const newPatient = addPatient(formData);
    
    // Reset form
    setFormData({
      firstName: '',
      lastName: '',
      age: '',
      gender: '',
      phone: '',
      email: '',
      address: '',
      tests: [],
      priority: 'normal',
      center: 'main'
    });

    alert(`✅ Patient registered successfully!\n\n👤 ${formData.firstName} ${formData.lastName}\n📋 Tests: ${formData.tests.join(', ')}\n📊 Report will be generated automatically and appear in the Reports section.`);
  };

  return (
    <div className="min-h-screen bg-slate-50 p-6">
      <div className="max-w-7xl mx-auto">
        <div className="mb-6">
          <h2 className="text-2xl font-bold text-gray-800">Patient Registration</h2>
          <p className="text-sm text-gray-500">Register new patients and schedule sample collections</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Registration Form */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <h3 className="text-lg font-semibold text-gray-800 mb-6">New Patient Registration</h3>
            
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">First Name</label>
                  <input
                    type="text"
                    name="firstName"
                    value={formData.firstName}
                    onChange={handleInputChange}
                    required
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-sl-teal"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Last Name</label>
                  <input
                    type="text"
                    name="lastName"
                    value={formData.lastName}
                    onChange={handleInputChange}
                    required
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-sl-teal"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Age</label>
                  <input
                    type="number"
                    name="age"
                    value={formData.age}
                    onChange={handleInputChange}
                    required
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-sl-teal"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Gender</label>
                  <select
                    name="gender"
                    value={formData.gender}
                    onChange={handleInputChange}
                    required
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-sl-teal"
                  >
                    <option value="">Select Gender</option>
                    <option value="male">Male</option>
                    <option value="female">Female</option>
                    <option value="other">Other</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Phone Number</label>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleInputChange}
                  required
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-sl-teal"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-sl-teal"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Address</label>
                <textarea
                  name="address"
                  value={formData.address}
                  onChange={handleInputChange}
                  rows="3"
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-sl-teal"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Tests Required</label>
                <div className="grid grid-cols-2 gap-2">
                  {availableTests.map(test => (
                    <label key={test} className="flex items-center space-x-2">
                      <input
                        type="checkbox"
                        checked={formData.tests.includes(test)}
                        onChange={() => handleTestChange(test)}
                        className="rounded border-gray-300 text-sl-teal focus:ring-sl-teal"
                      />
                      <span className="text-sm text-gray-700">{test}</span>
                    </label>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Priority</label>
                  <select
                    name="priority"
                    value={formData.priority}
                    onChange={handleInputChange}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-sl-teal"
                  >
                    <option value="normal">Normal</option>
                    <option value="urgent">Urgent</option>
                    <option value="critical">Critical</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Collection Center</label>
                  <select
                    name="center"
                    value={formData.center}
                    onChange={handleInputChange}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-sl-teal"
                  >
                    {centers.map(center => (
                      <option key={center.value} value={center.value}>
                        {center.label}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <button
                type="submit"
                className="w-full bg-sl-teal text-white py-2 px-4 rounded-lg hover:bg-sl-teal/90 transition-colors font-medium"
              >
                Register Patient
              </button>
            </form>
          </div>

          {/* Registered Patients List */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <h3 className="text-lg font-semibold text-gray-800 mb-6">Recently Registered Patients</h3>
            
            {patients.length === 0 ? (
              <div className="text-center py-8">
                <div className="text-gray-400 text-4xl mb-4">👥</div>
                <p className="text-gray-500">No patients registered yet</p>
              </div>
            ) : (
              <div className="space-y-4 max-h-96 overflow-y-auto">
                {patients.map(patient => (
                  <div key={patient.id} className="border border-gray-200 rounded-lg p-4">
                    <div className="flex items-center justify-between mb-2">
                      <h4 className="font-medium text-gray-900">
                        {patient.firstName} {patient.lastName}
                      </h4>
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                        patient.priority === 'critical' ? 'bg-red-100 text-red-800' :
                        patient.priority === 'urgent' ? 'bg-orange-100 text-orange-800' :
                        'bg-green-100 text-green-800'
                      }`}>
                        {patient.priority}
                      </span>
                    </div>
                    <div className="text-sm text-gray-600 space-y-1">
                      <p>ID: {patient.id}</p>
                      <p>Age: {patient.age} • Gender: {patient.gender}</p>
                      <p>Phone: {patient.phone}</p>
                      <p>Tests: {patient.tests.join(', ')}</p>
                      <p>Center: {centers.find(c => c.value === patient.center)?.label}</p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}