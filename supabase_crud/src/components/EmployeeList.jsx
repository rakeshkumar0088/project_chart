import { supabase } from "../supabase";

function EmployeeList({
    employees,
    loadEmployees
}) {

    async function deleteEmployee(id) {

        await supabase
            .from("employee")
            .delete()
            .eq("id", id);

        loadEmployees();
    }

    return (

        <div>

            <h2>Employee List</h2>

            <table border="1">

                <thead>
                    <tr>
                        <th>ID</th>
                        <th>Name</th>
                        <th>Department</th>
                        <th>Salary</th>
                        <th>Action</th>
                    </tr>
                </thead>

                <tbody>

                    {
                        employees.map(emp => (

                            <tr key={emp.id}>

                                <td>{emp.id}</td>
                                <td>{emp.name}</td>
                                <td>{emp.department}</td>
                                <td>{emp.salary}</td>

                                <td>
                                    <button
                                        onClick={() =>
                                            deleteEmployee(emp.id)
                                        }
                                    >
                                        Delete
                                    </button>
                                </td>

                            </tr>

                        ))
                    }

                </tbody>

            </table>

        </div>

    );
}

export default EmployeeList;