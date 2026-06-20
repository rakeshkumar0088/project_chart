function Dashboard({ employees }) {

    const map = {};

    employees.forEach(emp => {map[emp.department] =(map[emp.department] || 0) + 1;});

    const counts = employees.reduce((acc, emp) => {
        const department = emp.department || "Unknown";
        acc[department] = (acc[department] || 0) + 1;
        return acc;
    }, {});

    const chartData = Object.entries(counts);

    return (
        <div>
            <h2>Employees By Department</h2>
            {chartData.length === 0 ? (
                <p>No employees available yet.</p>
            ) : (
                <table border="1" style={{ width: '100%', maxWidth: 600, marginTop: 12 }}>
                    <thead>
                        <tr>
                            <th>Department</th>
                            <th>Count</th>
                        </tr>
                    </thead>
                    <tbody>
                        {chartData.map(([department, count]) => (
                            <tr key={department}>
                                <td>{department}</td>
                                <td>{count}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            )}
        </div>

    );
}

export default Dashboard;