import { useState, useEffect } from 'react';
import './App.css';
import { supabase } from './supabase';
import EmployeeForm from './components/EmployeeForm';
import EmployeeList from './components/EmployeeList';
import Dashboard from './components/Dashboard';

function App() {
  const [employees, setEmployees] = useState([]);

  useEffect(() => {
    loadEmployees();
  }, []);

  async function loadEmployees() {
    const { data, error } = await supabase
      .from('employee')
      .select('*')
      .order('id');

    if (error) {
      console.log(error);
      return;
    }

    setEmployees(data || []);
  }

  return (
    <div>
      <h1>Employee Management</h1>
      <EmployeeForm loadEmployees={loadEmployees} />
      <EmployeeList employees={employees} loadEmployees={loadEmployees} />
      <Dashboard employees={employees} />
    </div>
  );
}

export default App;
