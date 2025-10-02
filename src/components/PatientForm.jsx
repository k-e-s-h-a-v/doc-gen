import { useForm } from '@tanstack/react-form';
import { useState, useEffect } from 'react';

function PatientForm() {
  const [sheetNames, setSheetNames] = useState([]);
  useEffect(() => {
    setSheetNames([]); // fallback: no template
  }, []);

  const form = useForm({
    defaultValues: {
      document_types: [],
      card_number: '',
      patient_name: '',
      mob_no: '',
      address: '',
      diagnosis: '',
      remarks: '',
      age: '',
      sex: '',
      opd_reg_no: '',
      opd_reg_date: '',
      doa: '',
      dos: '',
      dod: '',
    },
    onSubmit: async ({ value }) => {
      alert('Submit pressed. Dexie/template logic is disabled.');
    },
  });

  return (
    <form onSubmit={form.handleSubmit} className="space-y-4">
      <div className="mb-4">
        <label className="block mb-2 font-semibold">Document Types (Sheets from Template)</label>
        <div className="flex flex-wrap gap-4">
          {sheetNames.length === 0 ? (
            <span className="text-gray-400">No template uploaded</span>
          ) : (
            sheetNames.map(sheet => (
              <label key={sheet} className="flex items-center gap-2">
                <input
                  type="checkbox"
                  checked={form.state?.values?.document_types?.includes(sheet)}
                  onChange={e => {
                    const selected = form.state?.values?.document_types || [];
                    if (selected.includes(sheet)) {
                      form.setFieldValue('document_types', selected.filter(t => t !== sheet));
                    } else {
                      form.setFieldValue('document_types', [...selected, sheet]);
                    }
                  }}
                  className="accent-light-accent3 dark:accent-dark-accent3"
                />
                <span>{sheet}</span>
              </label>
            ))
          )}
        </div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block mb-1">Card Number</label>
          <input className="border px-2 py-1 rounded w-full bg-white dark:bg-dark-bg text-black dark:text-white"
            value={form.state?.values?.card_number || ''}
            onChange={e => form.setFieldValue('card_number', e.target.value)} />
        </div>
        <div>
          <label className="block mb-1">Patient Name</label>
          <input className="border px-2 py-1 rounded w-full bg-white dark:bg-dark-bg text-black dark:text-white"
            value={form.state?.values?.patient_name || ''}
            onChange={e => form.setFieldValue('patient_name', e.target.value)} />
        </div>
        <div>
          <label className="block mb-1">Mobile Number</label>
          <input className="border px-2 py-1 rounded w-full bg-white dark:bg-dark-bg text-black dark:text-white"
            value={form.state?.values?.mob_no || ''}
            onChange={e => form.setFieldValue('mob_no', e.target.value)} />
        </div>
        <div>
          <label className="block mb-1">Address</label>
          <input className="border px-2 py-1 rounded w-full bg-white dark:bg-dark-bg text-black dark:text-white"
            value={form.state?.values?.address || ''}
            onChange={e => form.setFieldValue('address', e.target.value)} />
        </div>
        <div>
          <label className="block mb-1">Diagnosis</label>
          <input className="border px-2 py-1 rounded w-full bg-white dark:bg-dark-bg text-black dark:text-white"
            value={form.state?.values?.diagnosis || ''}
            onChange={e => form.setFieldValue('diagnosis', e.target.value)} />
        </div>
        <div>
          <label className="block mb-1">Remarks</label>
          <input className="border px-2 py-1 rounded w-full bg-white dark:bg-dark-bg text-black dark:text-white"
            value={form.state?.values?.remarks || ''}
            onChange={e => form.setFieldValue('remarks', e.target.value)} />
        </div>
        <div>
          <label className="block mb-1">Age</label>
          <input className="border px-2 py-1 rounded w-full bg-white dark:bg-dark-bg text-black dark:text-white"
            value={form.state?.values?.age || ''}
            onChange={e => form.setFieldValue('age', e.target.value)} />
        </div>
        <div>
          <label className="block mb-1">Sex</label>
          <input className="border px-2 py-1 rounded w-full bg-white dark:bg-dark-bg text-black dark:text-white"
            value={form.state?.values?.sex || ''}
            onChange={e => form.setFieldValue('sex', e.target.value)} />
        </div>
        <div>
          <label className="block mb-1">OPD Reg No</label>
          <input className="border px-2 py-1 rounded w-full bg-white dark:bg-dark-bg text-black dark:text-white"
            value={form.state?.values?.opd_reg_no || ''}
            onChange={e => form.setFieldValue('opd_reg_no', e.target.value)} />
        </div>
        <div>
          <label className="block mb-1">OPD Reg Date</label>
          <input type="date" className="border px-2 py-1 rounded w-full bg-white dark:bg-dark-bg text-black dark:text-white"
            value={form.state?.values?.opd_reg_date || ''}
            onChange={e => form.setFieldValue('opd_reg_date', e.target.value)} />
        </div>
        <div>
          <label className="block mb-1">Date of Admission (DOA)</label>
          <input type="date" className="border px-2 py-1 rounded w-full bg-white dark:bg-dark-bg text-black dark:text-white"
            value={form.state?.values?.doa || ''}
            onChange={e => form.setFieldValue('doa', e.target.value)} />
        </div>
        <div>
          <label className="block mb-1">Date of Surgery (DOS)</label>
          <input type="date" className="border px-2 py-1 rounded w-full bg-white dark:bg-dark-bg text-black dark:text-white"
            value={form.state?.values?.dos || ''}
            onChange={e => form.setFieldValue('dos', e.target.value)} />
        </div>
        <div>
          <label className="block mb-1">Date of Discharge (DOD)</label>
          <input type="date" className="border px-2 py-1 rounded w-full bg-white dark:bg-dark-bg text-black dark:text-white"
            value={form.state?.values?.dod || ''}
            onChange={e => form.setFieldValue('dod', e.target.value)} />
        </div>
      </div>
      <button
        type="submit"
        className="mt-6 w-full px-4 py-2 rounded font-semibold shadow-md border transition-colors duration-200
          bg-light-accent3 text-white border-light-accent3
          dark:bg-dark-accent2 dark:text-yellow-200 dark:border-dark-accent2
          hover:bg-light-accent2 hover:text-black hover:border-light-accent2
          dark:hover:bg-dark-accent3 dark:hover:text-yellow-300 dark:hover:border-dark-accent3"
      >
        Submit
      </button>
    </form>
  );
}

export default PatientForm;
