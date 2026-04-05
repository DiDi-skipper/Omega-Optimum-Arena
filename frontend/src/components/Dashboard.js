import { useEffect, useState } from 'react';
import api from '../services/api';
import NavBar from './NavBar';

const Dashboard = () => {
  const [user, setUser] = useState(null);

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const res = await api.get('/api/auth/profile');
        setUser(res.data);
      } catch (err) {
        console.error(err);
      }
    };
    fetchUser();
  }, []);

  return (
    <div className="min-h-screen bg-slate-100 p-6">
      <div className="max-w-6xl mx-auto">
        <NavBar />
        <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-200">
          <h1 className="text-3xl font-bold mb-4">Omega Optimum Arena Dashboard</h1>
          <p className="text-slate-600 mb-6">Access courses, practice exams, and personalized learning tools from one secure workspace.</p>
          {user ? (
            <div className="grid gap-6 md:grid-cols-2">
              <div className="rounded-3xl border border-slate-200 p-6 bg-slate-50">
                <h2 className="text-xl font-semibold mb-3">Profile</h2>
                <p className="text-slate-700">Name: <strong>{user.name}</strong></p>
                <p className="text-slate-700">Email: <strong>{user.email}</strong></p>
                <p className="text-slate-700">Role: <strong>{user.role}</strong></p>
              </div>
              <div className="rounded-3xl border border-slate-200 p-6 bg-slate-50">
                <h2 className="text-xl font-semibold mb-3">Quick Start</h2>
                <p className="text-slate-700">Explore AI-powered revision courses or begin a timed practice exam to track your performance.</p>
              </div>
            </div>
          ) : (
            <p>Loading profile...</p>
          )}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;