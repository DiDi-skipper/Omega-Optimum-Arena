import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../services/api';

const Register = () => {
  const [form, setForm] = useState({ name: '', email: '', password: '', role: 'student' });
  const navigate = useNavigate();

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await api.post('/api/auth/register', form);
      localStorage.setItem('token', res.data.token);
      navigate('/dashboard');
    } catch (err) {
      alert(err.response?.data?.msg || 'Registration failed');
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-slate-100">
      <form onSubmit={handleSubmit} className="bg-white p-8 rounded-3xl shadow-lg w-full max-w-md">
        <h2 className="text-3xl font-bold mb-6 text-slate-900">Create your Omega account</h2>
        <input name="name" value={form.name} onChange={handleChange} placeholder="Full name" className="w-full mb-4 p-3 rounded-lg border" required />
        <input name="email" value={form.email} onChange={handleChange} placeholder="Email address" type="email" className="w-full mb-4 p-3 rounded-lg border" required />
        <input name="password" value={form.password} onChange={handleChange} placeholder="Password" type="password" className="w-full mb-4 p-3 rounded-lg border" required />
        <select name="role" value={form.role} onChange={handleChange} className="w-full mb-6 p-3 rounded-lg border">
          <option value="student">Student</option>
          <option value="teacher">Teacher</option>
        </select>
        <button type="submit" className="w-full bg-blue-600 text-white py-3 rounded-xl hover:bg-blue-700 transition">Register</button>
        <p className="mt-4 text-sm text-slate-500">Already have an account? <button type="button" onClick={() => navigate('/login')} className="text-blue-600 underline">Login</button></p>
      </form>
    </div>
  );
};

export default Register;