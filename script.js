const taskForm = document.getElementById("taskForm");
const taskContainer = document.getElementById("taskContainer");

let tasks=[];

taskForm.addEventListener("submit" , (e) => {
    e.preventDefault();

    const title = document.getElementById("taskTitle").value.trim();
    const category = document.getElementById("taskCategory").value;
    const dueDate = document.getElementById("taskDate").value;

    const newTask = {
        title , 
        category , 
        dueDate, 
        completed : false
    } ;

    tasks.push(newTask);

    renderTask();

    taskForm.reset();
    
});

function renderTask ()
{
    taskContainer.innerHTML = '';

    if (tasks.length === 0) {
    taskContainer.innerHTML =
      '<p class="text-center text-muted">No tasks added yet.</p>';
    return;
    }

    tasks.forEach((task) => {
        const card = document.createElement('div');
        card.innerHTML = `
        <div class="col-md-4 mb-4">
            <div class="card shadow-sm border-primary">
                <div class="card-body">
                    <h5 class="card-title">${task.title}</h5>
                    <p class="card-text mb-1"><span class="badge bg-info text-dark">${task.category}</span></p>
                    <p class="card-text"><small class="text-muted">Due: ${task.dueDate}</small></p>
                    <div class="d-flex justify-content-between mt-3">
                        <button class="btn btn-outline-success btn-sm" data-id="${task.id}">Complete</button>
                        <button class="btn btn-outline-warning btn-sm data-id="${task.id}"">Edit</button>
                        <button class="btn btn-outline-danger btn-sm data-id="${task.id}"">Delete</button>
                    </div>
                </div>
            </div>
        </div>`

        taskContainer.appendChild(card);
    })
}