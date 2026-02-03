import { createContext, useContext, useState, useEffect } from 'react';

const PatientContext = createContext();

export const usePatients = () => {
  const context = useContext(PatientContext);
  if (!context) {
    throw new Error('usePatients must be used within a PatientProvider');
  }
  return context;
};

export const PatientProvider = ({ children }) => {
  const [patients, setPatients] = useState([]);
  const [reports, setReports] = useState([]);

  // Load data from localStorage on mount
  useEffect(() => {
    const savedPatients = localStorage.getItem('silverleaf_patients');
    const savedReports = localStorage.getItem('silverleaf_reports');
    
    if (savedPatients) {
      setPatients(JSON.parse(savedPatients));
    }
    
    if (savedReports) {
      setReports(JSON.parse(savedReports));
    } else {
      // Initialize with demo reports
      const demoReports = generateDemoReports();
      setReports(demoReports);
    }
  }, []);

  // Save to localStorage whenever data changes
  useEffect(() => {
    localStorage.setItem('silverleaf_patients', JSON.stringify(patients));
  }, [patients]);

  useEffect(() => {
    localStorage.setItem('silverleaf_reports', JSON.stringify(reports));
  }, [reports]);

  const generateDemoReports = () => {
    return [
      {
        id: 'RPT001',
        patientName: 'Rajesh Kumar',
        patientId: 'PID600001',
        sampleId: 'DEMO500001',
        tests: 'CBC, Lipid Profile, HbA1c',
        reportDate: '2026-02-02',
        status: 'completed',
        center: 'main',
        results: {
          'CBC': {
            'Hemoglobin': '14.2 g/dL (Normal: 12-16)',
            'WBC Count': '7,200/μL (Normal: 4,000-11,000)',
            'Platelet Count': '250,000/μL (Normal: 150,000-450,000)',
            'RBC Count': '4.5 million/μL (Normal: 4.2-5.4)'
          },
          'Lipid Profile': {
            'Total Cholesterol': '180 mg/dL (Normal: <200)',
            'HDL Cholesterol': '45 mg/dL (Normal: >40)',
            'LDL Cholesterol': '110 mg/dL (Normal: <100)',
            'Triglycerides': '120 mg/dL (Normal: <150)'
          },
          'HbA1c': {
            'HbA1c': '5.8% (Normal: <5.7%)',
            'Average Blood Sugar': '120 mg/dL',
            'Risk Category': 'Prediabetic'
          }
        }
      },
      {
        id: 'RPT002',
        patientName: 'Priya Sharma',
        patientId: 'PID600002',
        sampleId: 'DEMO500002',
        tests: 'Thyroid Panel, Vitamin D',
        reportDate: '2026-02-02',
        status: 'completed',
        center: 'north',
        results: {
          'Thyroid Panel': {
            'TSH': '2.1 mIU/L (Normal: 0.27-4.2)',
            'Free T3': '3.2 pg/mL (Normal: 2.0-4.4)',
            'Free T4': '1.4 ng/dL (Normal: 0.93-1.7)'
          },
          'Vitamin D': {
            '25-OH Vitamin D': '32 ng/mL (Normal: 30-100)',
            'Status': 'Sufficient'
          }
        }
      }
    ];
  };

  const addPatient = (patientData) => {
    const newPatient = {
      ...patientData,
      id: `PID${Date.now()}`,
      registrationDate: new Date().toISOString(),
    };

    setPatients(prev => [newPatient, ...prev]);

    // Automatically generate a report for the new patient
    const newReport = generateReportForPatient(newPatient);
    setReports(prev => [newReport, ...prev]);

    return newPatient;
  };

  const generateReportForPatient = (patient) => {
    const reportId = `RPT${Date.now()}`;
    const sampleId = `SID${Date.now()}`;
    
    // Simulate processing time - some reports are completed, others are pending
    const statuses = ['completed', 'in_progress', 'pending'];
    const randomStatus = statuses[Math.floor(Math.random() * statuses.length)];
    
    const report = {
      id: reportId,
      patientName: `${patient.firstName} ${patient.lastName}`,
      patientId: patient.id,
      sampleId: sampleId,
      tests: patient.tests.join(', '),
      reportDate: new Date().toISOString().split('T')[0],
      status: randomStatus,
      center: patient.center,
      results: randomStatus === 'completed' ? generateMockResults(patient.tests) : null
    };

    return report;
  };

  const generateMockResults = (tests) => {
    const mockResults = {
      'CBC': {
        'Hemoglobin': `${(12 + Math.random() * 4).toFixed(1)} g/dL (Normal: 12-16)`,
        'WBC Count': `${Math.floor(4000 + Math.random() * 7000)}/μL (Normal: 4,000-11,000)`,
        'Platelet Count': `${Math.floor(150000 + Math.random() * 300000)}/μL (Normal: 150,000-450,000)`,
        'RBC Count': `${(4.2 + Math.random() * 1.2).toFixed(1)} million/μL (Normal: 4.2-5.4)`
      },
      'Lipid Profile': {
        'Total Cholesterol': `${Math.floor(150 + Math.random() * 100)} mg/dL (Normal: <200)`,
        'HDL Cholesterol': `${Math.floor(35 + Math.random() * 25)} mg/dL (Normal: >40)`,
        'LDL Cholesterol': `${Math.floor(80 + Math.random() * 60)} mg/dL (Normal: <100)`,
        'Triglycerides': `${Math.floor(80 + Math.random() * 120)} mg/dL (Normal: <150)`
      },
      'Thyroid Panel': {
        'TSH': `${(0.5 + Math.random() * 3.5).toFixed(1)} mIU/L (Normal: 0.27-4.2)`,
        'Free T3': `${(2.0 + Math.random() * 2.4).toFixed(1)} pg/mL (Normal: 2.0-4.4)`,
        'Free T4': `${(0.9 + Math.random() * 0.8).toFixed(1)} ng/dL (Normal: 0.93-1.7)`
      },
      'Liver Function Test': {
        'ALT (SGPT)': `${Math.floor(10 + Math.random() * 40)} U/L (Normal: 7-56)`,
        'AST (SGOT)': `${Math.floor(10 + Math.random() * 30)} U/L (Normal: 10-40)`,
        'Total Bilirubin': `${(0.3 + Math.random() * 0.9).toFixed(1)} mg/dL (Normal: 0.3-1.2)`
      },
      'Kidney Function Test': {
        'Serum Creatinine': `${(0.7 + Math.random() * 0.6).toFixed(1)} mg/dL (Normal: 0.7-1.3)`,
        'BUN': `${Math.floor(7 + Math.random() * 13)} mg/dL (Normal: 7-20)`,
        'eGFR': `>${Math.floor(60 + Math.random() * 40)} mL/min/1.73m²`
      },
      'Cardiac Markers': {
        'Troponin I': `${(0.01 + Math.random() * 0.03).toFixed(2)} ng/mL (Normal: <0.04)`,
        'CK-MB': `${(1 + Math.random() * 4).toFixed(1)} ng/mL (Normal: 0-6.3)`,
        'Total CK': `${Math.floor(30 + Math.random() * 170)} U/L (Normal: 30-200)`
      },
      'HbA1c': {
        'HbA1c': `${(4.5 + Math.random() * 2).toFixed(1)}% (Normal: <5.7%)`,
        'Average Blood Sugar': `${Math.floor(80 + Math.random() * 60)} mg/dL`,
        'Risk Category': Math.random() > 0.7 ? 'Prediabetic' : 'Normal'
      },
      'Iron Studies': {
        'Serum Iron': `${Math.floor(60 + Math.random() * 110)} μg/dL (Normal: 60-170)`,
        'TIBC': `${Math.floor(250 + Math.random() * 200)} μg/dL (Normal: 250-450)`,
        'Ferritin': `${Math.floor(15 + Math.random() * 135)} ng/mL (Normal: 15-150)`
      },
      'Vitamin D': {
        '25-OH Vitamin D': `${Math.floor(20 + Math.random() * 60)} ng/mL (Normal: 30-100)`,
        'Status': Math.random() > 0.5 ? 'Sufficient' : 'Deficient'
      },
      'Vitamin B12': {
        'Vitamin B12': `${Math.floor(200 + Math.random() * 700)} pg/mL (Normal: 200-900)`,
        'Status': 'Normal'
      },
      'PSA': {
        'Total PSA': `${(0.5 + Math.random() * 3).toFixed(1)} ng/mL (Normal: <4.0)`,
        'Free PSA': `${(0.1 + Math.random() * 0.8).toFixed(1)} ng/mL`
      },
      'Pregnancy Test': {
        'Beta hCG': Math.random() > 0.8 ? 'Positive (>25 mIU/mL)' : 'Negative (<5 mIU/mL)',
        'Result': Math.random() > 0.8 ? 'Pregnant' : 'Not Pregnant'
      }
    };

    const results = {};
    tests.forEach(test => {
      if (mockResults[test]) {
        results[test] = mockResults[test];
      }
    });

    return results;
  };

  const updateReportStatus = (reportId, newStatus) => {
    setReports(prev => prev.map(report => {
      if (report.id === reportId) {
        const updatedReport = { ...report, status: newStatus };
        
        // If status is changed to completed and no results exist, generate them
        if (newStatus === 'completed' && !report.results) {
          const patient = patients.find(p => p.id === report.patientId);
          if (patient) {
            updatedReport.results = generateMockResults(patient.tests);
          }
        }
        
        return updatedReport;
      }
      return report;
    }));
  };

  const value = {
    patients,
    reports,
    addPatient,
    updateReportStatus,
    generateMockResults
  };

  return (
    <PatientContext.Provider value={value}>
      {children}
    </PatientContext.Provider>
  );
};