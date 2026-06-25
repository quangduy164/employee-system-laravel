import { useState, useEffect } from 'react';
import { getEmployees, createEmployee, updateEmployee, deleteEmployee } from './api';

function App() {
  const [employees, setEmployees] = useState([]);
  const [name, setName] = useState('');
  const [editId, setEditId] = useState(null);
  const [editName, setEditName] = useState('');

  const fetchEmployees = async () => {
    const res = await getEmployees();
    setEmployees(res.data);
  };

  useEffect(() => {
    fetchEmployees();
  }, []);

  const handleCreate = async (e) => {
    e.preventDefault();
    if (!name.trim()) return;
    await createEmployee(name.trim());
    setName('');
    fetchEmployees();
  };

  const handleUpdate = async (e) => {
    e.preventDefault();
    if (!editName.trim()) return;
    await updateEmployee(editId, editName.trim());
    setEditId(null);
    setEditName('');
    fetchEmployees();
  };

  const handleDelete = async (id) => {
    if (!confirm('Xác nhận xóa nhân viên?')) return;
    await deleteEmployee(id);
    fetchEmployees();
  };

  const startEdit = (emp) => {
    setEditId(emp.id);
    setEditName(emp.name);
  };

  const cancelEdit = () => {
    setEditId(null);
    setEditName('');
  };

  return (
    <div style={{ maxWidth: 600, margin: '40px auto', fontFamily: 'sans-serif' }}>
      <h1>Employee Management</h1>

      <form onSubmit={handleCreate} style={{ marginBottom: 20 }}>
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Tên nhân viên"
          style={{ padding: 8, width: 300, marginRight: 8 }}
        />
        <button type="submit" style={{ padding: '8px 16px' }}>Thêm</button>
      </form>

      <table style={{ width: '100%', borderCollapse: 'collapse' }}>
        <thead>
          <tr style={{ borderBottom: '2px solid #333' }}>
            <th style={{ textAlign: 'left', padding: 8 }}>ID</th>
            <th style={{ textAlign: 'left', padding: 8 }}>Tên</th>
            <th style={{ textAlign: 'right', padding: 8 }}>Hành động</th>
          </tr>
        </thead>
        <tbody>
          {employees.map((emp) => (
            <tr key={emp.id} style={{ borderBottom: '1px solid #ddd' }}>
              <td style={{ padding: 8 }}>{emp.id}</td>
              <td style={{ padding: 8 }}>
                {editId === emp.id ? (
                  <form onSubmit={handleUpdate} style={{ display: 'inline' }}>
                    <input
                      type="text"
                      value={editName}
                      onChange={(e) => setEditName(e.target.value)}
                      style={{ padding: 4, width: 200 }}
                    />
                    <button type="submit" style={{ marginLeft: 4 }}>Lưu</button>
                    <button type="button" onClick={cancelEdit} style={{ marginLeft: 4 }}>Hủy</button>
                  </form>
                ) : (
                  emp.name
                )}
              </td>
              <td style={{ padding: 8, textAlign: 'right' }}>
                {editId !== emp.id && (
                  <>
                    <button onClick={() => startEdit(emp)} style={{ marginRight: 4 }}>Sửa</button>
                    <button onClick={() => handleDelete(emp.id)}>Xóa</button>
                  </>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {employees.length === 0 && <p>Chưa có nhân viên nào.</p>}
    </div>
  );
}

export default App;
