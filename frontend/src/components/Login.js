import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../services/api';

const Login = () => {
  const [form, setForm] = useState({ email: '', password: '' });
  const navigate = useNavigate();

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await api.post('/api/auth/login', form);
      localStorage.setItem('token', res.data.token);
      navigate('/dashboard');
    } catch (err) {
      alert(err.response?.data?.msg || 'Login failed');
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-slate-100">
      <form onSubmit={handleSubmit} className="bg-white p-8 rounded-3xl shadow-xl w-full max-w-md">
        <h2 className="text-3xl font-bold mb-6 text-slate-900">Welcome back</h2>
        <input name="email" value={form.email} onChange={handleChange} type="email" placeholder="Email" className="w-full mb-4 p-3 rounded-2xl border border-slate-300" required />
        <input name="password" value={form.password} onChange={handleChange} type="password" placeholder="Password" className="w-full mb-6 p-3 rounded-2xl border border-slate-300" required />
        <button type="submit" className="w-full bg-blue-600 text-white py-3 rounded-2xl hover:bg-blue-700 transition">Login</button>
        <p className="mt-4 text-sm text-slate-500">
          New here? <button type="button" onClick={() => navigate('/register')} className="text-blue-600 underline">Create account</button>
        </p>
      </form>
    </div>
  );
};

export default Login;