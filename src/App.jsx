import Sidebar from './components/Sidebar';
import Header from './components/Header';
import './App.css'
import StatCard from './components/statCard';
import TaskList from './components/TaskList';
import { useState,useEffect} from 'react';


function App() {
    const[tasks,setTasks]=useState(()=>{
      const saveTasks= localStorage.getItem("taskflow-tasks");
      if (saveTasks){
        try{
          return JSON.parse(saveTasks);
        }
        catch {return [{id : 1 , title : "Learn React",completed : false},{id:2, title:"Build TaskFlow UI",completed:true}];}
      }
      return [{id : 1 , title : "Learn React",completed : false},{id:2, title:"Build TaskFlow UI",completed:true}]
    });

    useEffect(()=>{
      localStorage.setItem("taskflow-tasks",JSON.stringify(tasks));
    } ,[tasks]);

    const totalTasks=tasks.length;
    const completedTasks=tasks.filter((task)=>task.completed).length;
    const ActiveTasks=tasks.filter((task)=>!task.completed).length;
    const progressPercentage=totalTasks=== 0 
    ?0
    : Math.round((completedTasks / totalTasks)*100);
    
  return (
  <div className="min-h-screen bg-slate-200 md:flex">
    <Sidebar/>
    <main className="min-w-0 flex-1">
      <Header/>
      <section className="p-4 sm:p-6 lg:p-8">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
          <div>
        <h2 className="mb-6 text-2xl font-bold text-slate-900">Overview</h2>
        <p className="mt-1 text-sm text-slate-500">Here's your tasks</p>
        </div>
        <span className="rounded-lg bg-blue-50 px-3 py-2 text-sm font-medium text-blue-500">Live Overview</span>
        </div>
        <div className="dashboard-grid grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">
          <StatCard 
          title="Total Projects"
          value={totalTasks}
          description="Across your workspace"
          color="blue"
          />
          <StatCard
          title="Active Tasks"
          value={ActiveTasks}
          description="Task currently in progress"
          color="green"
          />
          <StatCard
          title="Task completed"
          value={completedTasks}
          description="Tasks completed"
          color="orange"
          />
        </div>
       <div className="mt-8 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
      <div className="mb-4 flex items-center justify-between">
    <div>
      <h2 className="text-lg font-bold text-slate-800">
        Overall Progress
      </h2>

      <p className="mt-1 text-sm text-slate-500">
        Track your task completion
      </p>
    </div>

    <span className="text-2xl font-bold text-blue-600">
      {progressPercentage}%
    </span>
  </div>

  <div className="h-3 overflow-hidden rounded-full bg-slate-100">
    <div
      className="h-full rounded-full bg-gradient-to-r from-blue-500 to-purple-500 transition-all duration-700 ease-out"
      style={{ width: `${progressPercentage}%` }}
    />
  </div>

  <p className="mt-3 text-sm text-slate-500">
    {completedTasks} of {totalTasks} tasks completed
  </p>
</div>
        <TaskList tasks={tasks} setTasks={setTasks}/>
      </section>
      
    </main>
  </div>
  );
}

export default App
