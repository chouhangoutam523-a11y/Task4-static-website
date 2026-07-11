// Weather API Key
const apiKey = "cf1335362eff1b059eae2dc28bd6acef";

// Weather Function
function getWeather(){

    let city =
    document.getElementById("city").value;

    fetch(
`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`
    )

    .then(response => response.json())

    .then(data => {

        if(data.cod != 200){
            alert("Invalid City");
            return;
        }

        document.getElementById(
            "weatherResult"
        ).innerHTML =

        `
        <h2>${data.name}</h2>

        <p>🌡 ${data.main.temp} °C</p>

        <p>💧 ${data.main.humidity}%</p>

        <p>💨 ${data.wind.speed} km/h</p>
        `;
    })

    .catch((error)=>{

        alert("Error fetching data");

    });

}



// Add Task
function addTask(){

    let task =
    document.getElementById(
        "taskInput"
    ).value;

    if(task==""){
        return;
    }

    let tasks =
    JSON.parse(
        localStorage.getItem("tasks")
    ) || [];

    tasks.push(task);

    localStorage.setItem(
        "tasks",
        JSON.stringify(tasks)
    );

    showTasks();

    document.getElementById(
        "taskInput"
    ).value="";
}



// Show Tasks
function showTasks(){

    let tasks =
    JSON.parse(
        localStorage.getItem("tasks")
    ) || [];

    let list =
    document.getElementById(
        "taskList"
    );

    list.innerHTML="";

    tasks.forEach((task,index)=>{

        let li =
        document.createElement("li");

        li.innerHTML =
        `
        ${task}
        <button onclick="deleteTask(${index})">
        Delete
        </button>
        `;

        list.appendChild(li);

    });

}



// Delete Task
function deleteTask(index){

    let tasks =
    JSON.parse(
        localStorage.getItem("tasks")
    ) || [];

    tasks.splice(index,1);

    localStorage.setItem(
        "tasks",
        JSON.stringify(tasks)
    );

    showTasks();
}


showTasks();