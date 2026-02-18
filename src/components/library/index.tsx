import React from 'react';

export const SymptomLogger = () => (
  <div className="p-4 border rounded-lg bg-blue-50 border-blue-200 shadow-sm my-2">
    <h3 className="font-bold text-blue-800 mb-2">Symptom Logger</h3>
    <div className="space-y-2">
      <input type="text" placeholder="What are you feeling?" className="w-full p-2 border rounded" />
      <div className="flex gap-2">
        <select className="p-2 border rounded">
          <option>Mild</option>
          <option>Moderate</option>
          <option>Severe</option>
        </select>
        <button className="bg-blue-600 text-white px-4 py-2 rounded">Log</button>
      </div>
    </div>
  </div>
);

export const DatePicker = () => (
    <div className="p-4 border rounded-lg bg-green-50 border-green-200 shadow-sm my-2">
      <h3 className="font-bold text-green-800 mb-2">Schedule Appointment</h3>
      <input type="date" className="w-full p-2 border rounded" />
      <button className="mt-2 w-full bg-green-600 text-white px-4 py-2 rounded">Confirm Date</button>
    </div>
);
