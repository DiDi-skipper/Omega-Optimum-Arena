import { Link, useNavigate } from 'react-router-dom';

const NavBar = () => {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem('token');
    navigate('/login');
  };

  return (
    <nav className="bg-white shadow-sm rounded-3xl p-4 mb-6 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
      <div>
        <h1 className="text-xl font-bold">Omega Optimum Arena</h1>
        <p className="text-sm text-slate-500">AI-powered exam prep and study dashboard</p>
      </div>
      <div className="flex flex-wrap items-center gap-3">
        <Link to="/dashboard" className="px-4 py-2 rounded-2xl bg-slate-100 hover:bg-slate-200">Dashboard</Link>
        <Link to="/courses" className="px-4 py-2 rounded-2xl bg-slate-100 hover:bg-slate-200">Courses</Link>
        <Link to="/exams" className="px-4 py-2 rounded-2xl bg-slate-100 hover:bg-slate-200">Exams</Link>
        <button onClick={handleLogout} className="px-4 py-2 rounded-2xl bg-blue-600 text-white hover:bg-blue-700">Logout</button>
      </div>
    </nav>
  );
};

export default NavBar;