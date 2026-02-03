import { useState, useEffect } from 'react';
import SummaryCards from './SummaryCards';
import DashboardStats from './DashboardStats';
import RecentSamplesTable from './RecentSamplesTable';

export default function Dashboard() {
  const [samples, setSamples] = useState([]);

  // Load demo data on component mount
  useEffect(() => {
    const demoData = generateDemoData();
    setSamples(demoData);
  }, []);

  // Generate demo data that's always shown on dashboard
  const generateDemoData = () => {
    const demoPatients = [
      { name: 'Rajesh Kumar', age: 45, tests: 'CBC, Lipid Profile, HbA1c', status: 'sent_to_lab', center: 'main', priority: 'normal' },
      { name: 'Priya Sharma', age: 32, tests: 'Thyroid Panel, Vitamin D', status: 'collected', center: 'north', priority: 'normal' },
      { name: 'Amit Singh', age: 58, tests: 'Cardiac Markers, Troponin', status: 'sent_to_lab', center: 'main', priority: 'critical' },
      { name: 'Sunita Patel', age: 28, tests: 'Iron Studies, CBC', status: 'pending_pickup', center: 'south', priority: 'normal' },
      { name: 'Vikram Mehta', age: 41, tests: 'Liver Function, Bilirubin', status: 'collected', center: 'east', priority: 'urgent' }
    ];
    
    return demoPatients.map((patient, index) => {
      const today = new Date();
      const collectionDate = new Date(today);
      // Spread samples across today with different times
      const hours = 9 + index; // 9 AM, 10 AM, 11 AM, 12 PM, 1 PM
      const minutes = index * 15; // 15-minute intervals
      collectionDate.setHours(hours, minutes, 0, 0);
      
      return {
        id: `DEMO${(500001 + index).toString().padStart(6, '0')}`,
        appointmentId: `APT${(5001 + index).toString()}`,
        patientId: `PID${(600001 + index).toString().padStart(6, '0')}`,
        patientName: patient.name,
        patientAge: patient.age,
        testsCollected: patient.tests,
        pickupStatus: patient.status,
        priority: patient.priority,
        collectionDate: collectionDate.toISOString(),
        collectionTime: collectionDate.toLocaleTimeString('en-US', { 
          hour: '2-digit', 
          minute: '2-digit',
          hour12: true 
        }),
        center: patient.center,
        centerName: getCenterName(patient.center),
        collectorName: getRandomCollector(),
        isDemoData: true
      };
    });
  };

  const getCenterName = (center) => {
    const centerNames = {
      'main': 'SilverLeaf Main Centre',
      'north': 'SilverLeaf North Branch',
      'south': 'SilverLeaf South Branch',
      'east': 'SilverLeaf East Branch'
    };
    return centerNames[center] || 'SilverLeaf Centre';
  };

  const getRandomCollector = () => {
    const collectors = [
      'Dr. Amit Sharma', 'Nurse Priya Patel', 'Tech Raj Kumar', 
      'Dr. Sarah Wilson', 'Nurse Lisa Chen', 'Tech Mike Johnson',
      'Dr. Anita Singh', 'Nurse Emma Davis', 'Tech David Brown'
    ];
    return collectors[Math.floor(Math.random() * collectors.length)];
  };

  const updateSampleStatus = (sampleId, newStatus) => {
    setSamples(prev => prev.map(sample => 
      sample.id === sampleId 
        ? { ...sample, pickupStatus: newStatus }
        : sample
    ));
  };

  return (
    <div className="min-h-screen bg-slate-50 p-6">
      <div className="max-w-7xl mx-auto">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-2xl font-bold text-gray-800">Collection Center Dashboard</h2>
            <p className="text-sm text-gray-500">Manage patient registrations and sample collections</p>
          </div>
        </div>

        <SummaryCards samples={samples} />
        
        <DashboardStats />
        
        {/* Main Content */}
        <div className="mb-8">
          <RecentSamplesTable 
            samples={samples}
            onStatusUpdate={updateSampleStatus}
          />
        </div>
      </div>
    </div>
  );
}