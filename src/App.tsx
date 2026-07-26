import {useMemo, useRef, useState} from "react";
import type {TaskList} from "./types/Task"
import useTasks from "./hooks/useTasks";

function App() {
  const [tasks, setTasks] = useTasks()
  const newTaskRef = useRef<HTMLInputElement>(null)

  const remainingTask = useMemo(() => tasks.filter((task)=> !task.completed).length, [tasks])

  const handleAddTask = () => {
    const text = newTaskRef.current?.value;
    if (!text) return;
    setTasks(prev=> [...prev, {id:prev.length + 1, completed: false, text}]);

    newTaskRef.current!.value= ''
  }

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      handleAddTask();
    }
  }

  const handleTaskCompletion = (id: number) => {
    setTasks(prevTasks => prevTasks.map(task => task.id === id ? { ...task, completed: !task.completed } : task));
};

  const handleTaskDeletion = (id: number) => {
    setTasks(prevTasks => prevTasks.filter(task => task.id !== id));
};

  return (
<div className="max-w-xl mx-auto mt-20 p-4 flex flex-col gap-6">
  
  <h1 className="text-4xl font-bold text-gray-800 text-center">Todo List</h1>
  
  <div className="w-full flex gap-3">
    <input ref={newTaskRef} onKeyDown={handleKeyDown}
    
      className="flex-1 border-2 border-gray-300 rounded-lg py-3 px-4 text-lg focus:outline-none focus:border-gray-600 transition-colors" 
      type="text" 
      placeholder="Add a new task" 
    />
    <button onClick={handleAddTask} className="bg-gray-800 hover:bg-gray-900 transition-colors rounded-lg text-white px-6 text-2xl font-bold shadow-md cursor-pointer">
      +
    </button>
  </div>

  <div className="flex flex-col gap-3">
    {tasks.map((task) => (
      <div 
        key={task.id}
        className="border border-gray-200 p-4 rounded-xl flex justify-between items-center shadow-sm hover:shadow-md transition-shadow bg-white" 
      >
        <div  onClick={()=> handleTaskCompletion(task.id)} className="flex items-center gap-3" >
          <input type="checkbox" className="w-5 h-5 cursor-pointer accent-gray-800" checked={task.completed} readOnly />
          <span className={`text-lg font-medium cursor-pointer select-none ${task.completed ? 'line-through text-gray-400' : 'text-gray-700'}`}>
            {task.text}
          </span>
        </div>
        
        <button onClick={() => handleTaskDeletion(task.id)} className="text-red-500 hover:text-red-700 hover:bg-red-50 p-2 rounded-lg transition-colors">
          <svg  xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" >
            <path d="M3 6h18"></path>
            <path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"></path>
            <path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"></path>
          </svg>
        </button>
      </div>
    ))}
  </div>

  <div className="text-gray-500 text-lg font-semibold mt-2">
    Remaining tasks: {remainingTask}
  </div>

</div>
  )
}

export default App
