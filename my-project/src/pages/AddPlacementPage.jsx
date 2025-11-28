import React, { useState, useEffect } from 'react';
import axios from '../api/axios';
import { useParams } from 'react-router-dom';

export default function AddOrEditPlacement({ isEdit }) {
  const { id } = useParams();
  const [data, setData] = useState({ title:'', date:'', company:'', location:'', package:'', eligibility:'', deadline:'', description:'' });

  useEffect(() => {
    if (isEdit) {
      axios.get('/placements').then(res => {
        const rec = res.data.placements.find(p => p.id === +id);
        if (rec) setData(rec);
      });
    }
  }, [isEdit]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const url = isEdit ? `/placements/${id}` : '/placements';
    const method = isEdit ? axios.put : axios.post;
    await method(url, data);
    window.location.href = '/admin-dashboard/view-placements';
  };

  return (
    <div>
      <h2 className="text-xl font-bold">{isEdit ? 'Edit' : 'Add'} Placement</h2>
      <form onSubmit={handleSubmit} className="space-y-2 mt-4">
        {['title','date','company','location','package','eligibility','deadline','description'].map(field => (
          <div key={field}>
            <label className="block">{field.charAt(0).toUpperCase() + field.slice(1)}</label>
            <input
              className="border p-1 w-full"
              type={field==='date'||field==='deadline'?'date':'text'}
              value={data[field]} required={field!=='description'}
              onChange={e => setData({ ...data, [field]: e.target.value })}
            />
          </div>
        ))}
        <button className="bg-blue-600 text-white px-4 py-2">{isEdit ? 'Update' : 'Add'}</button>
      </form>
    </div>
  );
}
