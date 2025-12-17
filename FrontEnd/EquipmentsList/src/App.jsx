import { useState, useEffect } from 'react';
import './App.css';

const API = 'http://localhost:5000/api/equipment';

function App() {
  const [equipment, setEquipment] = useState([]);
  const [form, setForm] = useState({
    id: null,
    name: '',
    type: '',
    status: '',
    last_cleaned: ''
  });
  const [editing, setEditing] = useState(false);

  useEffect(() => {
    fetch(API)
      .then(res => res.json())
      .then(setEquipment);
  }, []);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const save = () => {
    if (!form.name || !form.type || !form.status || !form.last_cleaned) {
      alert('All fields required');
      return;
    }

    const method = editing ? 'PUT' : 'POST';
    const url = editing ? `${API}/${form.id}` : API;

    fetch(url, {
      method,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(form)
    }).then(() => {
      setForm({ id: null, name: '', type: '', status: '', last_cleaned: '' });
      setEditing(false);
      window.location.reload();
    });
  };

  const cancelEdit = () => {
    setForm({ id: null, name: '', type: '', status: '', last_cleaned: '' });
    setEditing(false);
  };

  return (
    <div className="container">
      <h2>Equipment Manager</h2>

      {/* ===== FORM ROW ===== */}
      <div className="form-row">
        <input
          name="name"
          placeholder="Name"
          value={form.name}
          onChange={handleChange}
        />

        <select name="type" value={form.type} onChange={handleChange}>
          <option value="">Type</option>
          <option>Machine</option>
          <option>Vessel</option>
          <option>Tank</option>
          <option>Mixer</option>
        </select>

        <select name="status" value={form.status} onChange={handleChange}>
          <option value="">Status</option>
          <option>Active</option>
          <option>Inactive</option>
          <option>Under Maintenance</option>
        </select>

        <input
          type="date"
          name="last_cleaned"
          value={form.last_cleaned}
          onChange={handleChange}
        />

        <button onClick={save}>
          {editing ? 'Update' : 'Add'}
        </button>

        {editing && (
          <button className="cancel-btn" onClick={cancelEdit}>
            Cancel
          </button>
        )}
      </div>

      {/* ===== TABLE ===== */}
      <table>
        <thead>
          <tr>
            <th>Name</th>
            <th>Type</th>
            <th>Status</th>
            <th>Last Cleaned Date</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {equipment.map(e => (
            <tr key={e.id}>
              <td>{e.name}</td>
              <td>{e.type}</td>
              <td>{e.status}</td>
              <td>{e.last_cleaned}</td>
              <td>
                <button
                  onClick={() => {
                    setForm(e);
                    setEditing(true);
                  }}
                >
                  Edit
                </button>
                <button
                  onClick={() =>
                    fetch(`${API}/${e.id}`, { method: 'DELETE' })
                      .then(() => window.location.reload())
                  }
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default App;
