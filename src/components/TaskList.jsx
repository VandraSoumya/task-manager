const TaskList = ({ tasks, onEdit, onDelete }) => {
    return (
        <>
            <div>
                <h3>Your tasks</h3>
                {
                    tasks.length === 0 ? (
                        <p>No Tasks Available</p>
                    ) : (
                        <ul>
                            {
                                tasks.map((task, index) => (
                                    <li key={index} style={{ marginBottom: "10px" }}>
                                        <h4>{task.title}</h4>
                                        <p>{task.description}</p>
                                        <button onClick={() => onEdit(index)}>Edit</button>
                                        <button onClick={() => onDelete(index)} style={{ marginLeft: "10px" }}>Delete</button>
                                    </li>
                                ))
                            }
                        </ul>
                    )
                }
            </div>
        </>
    );
};

export default TaskList;
