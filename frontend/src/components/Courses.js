import { useEffect, useState } from 'react';
import api from '../services/api';

const Courses = () => {
  const [courses, setCourses] = useState([]);

  useEffect(() => {
    const load = async () => {
      try {
        const res = await api.get('/api/courses');
        setCourses(res.data);
      } catch (err) {
        console.error(err);
      }
    };
    load();
  }, []);

  return (
    <div className="min-h-screen bg-slate-100 p-6">
      <div className="max-w-5xl mx-auto">
        <h1 className="text-3xl font-bold mb-6">Learning Paths</h1>
        <div className="grid gap-5 lg:grid-cols-2">
          {courses.map((course) => (
            <div key={course._id} className="bg-white p-6 rounded-3xl shadow-sm border border-slate-200">
              <h2 className="text-xl font-semibold mb-2">{course.title}</h2>
              <p className="text-slate-600 mb-3">{course.subject} · {course.level}</p>
              <p className="text-slate-700 mb-4">{course.description}</p>
              <div className="flex flex-wrap gap-2">
                {course.tags?.map((tag) => (
                  <span key={tag} className="text-sm bg-blue-100 text-blue-700 px-3 py-1 rounded-full">{tag}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Courses;