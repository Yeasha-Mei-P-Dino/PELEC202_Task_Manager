import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { addTask } from './store/taskSlice';

function App() {
  const [taskInput, setTaskInput] = useState('');

  const tasks = useSelector((state) => state.tasks);
  const dispatch = useDispatch();

  const handleAddTask = (e) => {
    e.preventDefault();

    if (taskInput.trim() === '') return;

    dispatch(addTask(taskInput));
    setTaskInput('');
  };

  return (
    <div className="min-h-screen bg-emerald-50 flex items-center justify-center p-6">
      <div className="w-full max-w-md bg-white rounded-3xl shadow-2xl overflow-hidden border-t-8 border-violet-600">

        <div className="bg-violet-600 p-8 text-center">
          <h1 className="text-3xl font-bold text-white">
            Task Master
          </h1>

          <p className="text-emerald-200 text-sm mt-1">
            Organize your goals
          </p>
        </div>

        <div className="p-8">

          <form onSubmit={handleAddTask} className="flex gap-2 mb-8">

            <input
              type="text"
              placeholder="Add a new task..."
              className="flex-1 px-4 py-3 rounded-xl border-2 border-emerald-100 focus:border-violet-400 outline-none"
              value={taskInput}
              onChange={(e) => setTaskInput(e.target.value)}
            />

            <button
              type="submit"
              className="bg-emerald-500 hover:bg-emerald-600 text-white font-bold px-6 py-3 rounded-xl"
            >
              Add
            </button>

          </form>

          <div className="space-y-3">

            {tasks.length === 0 ? (
              <p className="text-center text-gray-400 italic">
                No tasks yet
              </p>
            ) : (
              tasks.map((task) => (
                <div
                  key={task.id}
                  className="p-4 bg-violet-50 rounded-xl"
                >
                  {task.text}
                </div>
              ))
            )}

          </div>
        </div>
      </div>
    </div>
  );
}

export default App;