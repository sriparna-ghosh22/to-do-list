var todos = [];

function add(){    
    var getInputVal = document.getElementById("todoText").value;

    if(!getInputVal){
        alert("Please enter a todo name.");
        return;
    }

    todos.push({
        todo_name: getInputVal,
        isCompleted: false,
        created_at: new Date()
    });

    document.getElementById("todoText").value = "";
    printData();
}

function deleteFun(index){
    todos.splice(index, 1);
    printData();
}

function editFun(index) {
    var newVal = prompt("Edit your todo:", todos[index].todo_name);
    if (newVal && newVal.trim()) {
        todos[index].todo_name = newVal.trim();
        todos[index].created_at = new Date(); // update time to now (optional)
        printData();
    }
}

function timeAgo(date) {
    const seconds = Math.floor((new Date() - date) / 1000);
    if (seconds < 60) return `${seconds}s ago`;
    const minutes = Math.floor(seconds / 60);
    if (minutes < 60) return `${minutes}m ago`;
    const hours = Math.floor(minutes / 60);
    if (hours < 24) return `${hours}h ago`;
    const days = Math.floor(hours / 24);
    return `${days}d ago`;
}

function printData(){
    var newHtml = "";

    for(var i = 0; i < todos.length; i++){
        const timeDisplay = timeAgo(todos[i].created_at);
        newHtml += `
        <div class="each_todos">
            <input type="checkbox" id="each_todos_check_${i}">
            <label for="each_todos_check_${i}">${todos[i].todo_name} 
            <small>Created: ${timeDisplay}</small></label>
            <button class="edit" onclick="editFun(${i})">Edit</button>
            <button class="delete" onclick="deleteFun(${i})">Delete</button>
        </div>`;
    }

    document.getElementById("todos").innerHTML = newHtml;
}
  
  