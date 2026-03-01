import React, { createContext, useState, useEffect } from 'react';
import { Preferences } from '@capacitor/preferences';

export interface Task {
  id: string;
  title: string;
  description: string;
  deadline: string;
  priority: 'High' | 'Medium' | 'Low';
  category: string;
  photoUri?: string;
}

interface TaskContextType {
  tasks: Task[];
  addTask: (task: Task) => void;
  deleteTask: (id: string) => void;
  updateTask: (task: Task) => void;
}

export const TaskContext = createContext<TaskContextType>({} as TaskContextType);

export const TaskProvider: React.FC<{children: React.ReactNode}> = ({ children }) => {
  const [tasks, setTasks] = useState<Task[]>([]);

  // Load data dari Local Storage saat aplikasi dibuka
  useEffect(() => {
    const loadTasks = async () => {
      const { value } = await Preferences.get({ key: 'tasks' });
      if (value) setTasks(JSON.parse(value));
    };
    loadTasks();
  }, []);

  // Simpan otomatis ke Local Storage setiap kali ada perubahan data
  useEffect(() => {
    Preferences.set({ key: 'tasks', value: JSON.stringify(tasks) });
  }, [tasks]);

  const addTask = (task: Task) => setTasks([...tasks, task]);
  const deleteTask = (id: string) => setTasks(tasks.filter(t => t.id !== id));
  const updateTask = (updatedTask: Task) => 
    setTasks(tasks.map(t => t.id === updatedTask.id ? updatedTask : t));

  return (
    <TaskContext.Provider value={{ tasks, addTask, deleteTask, updateTask }}>
      {children}
    </TaskContext.Provider>
  );
};