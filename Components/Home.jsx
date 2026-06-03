import React from 'react'


function Home() {
  return (
    <div className="min-h-screen bg-gray-100">
      <div className="bg-white shadow p-4 flex justify-between">
        <h1 className="text-2xl font-bold text-purple-600">
          EduPath AI
        </h1>

        <button className="bg-purple-500 text-white px-4 py-2 rounded">
          Logout
        </button>
      </div>

      <div className="p-6">
        <h2 className="text-3xl font-bold mb-6">
          Welcome Back 👋
        </h2>

        <div className="grid md:grid-cols-3 gap-4">
          <div className="bg-white p-5 rounded-lg shadow">
            <h3 className="font-bold">Courses</h3>
            <p className="text-3xl mt-2">12</p>
          </div>

          <div className="bg-white p-5 rounded-lg shadow">
            <h3 className="font-bold">Completed</h3>
            <p className="text-3xl mt-2">8</p>
          </div>

          <div className="bg-white p-5 rounded-lg shadow">
            <h3 className="font-bold">Progress</h3>
            <p className="text-3xl mt-2">75%</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Home;