let count = 0;
let list = [];
const todoList = document.getElementById("todoList");
const countText = document.getElementById("counterText");
remaining(list);
function listTodo(list){
    //console.log(todoList);
    todoList.innerHTML = "";
    list.forEach((element, index) => {
        let click = 0;
        if(!element.done){
            let li = document.createElement('li');
            const text = document.createElement("span");
            text.textContent = element.text;
            const actions = document.createElement("div");
            const deleteButton = document.createElement("button");
            deleteButton.textContent = "X";
            deleteButton.addEventListener("click", () => {
                list.splice(index,1);
                listTodo(list);
                remaining(list);
            });
            const doneButton = document.createElement("button");
            doneButton.textContent = "✓";
            doneButton.addEventListener("click", () => {
                if(click < 1){
                    console.log(element.text +" done");
                    element.done = true;
                    try {
                        actions.removeChild(deleteButton);
                    } catch (error) {
                        
                    }
                    li.style.backgroundColor = 'lightgreen';
                    list.splice(index,1);
                    remaining(list);
                    click += 1;
            }

            });
            actions.appendChild(deleteButton);
            actions.appendChild(doneButton);
            li.appendChild(text);
            li.appendChild(actions);
            todoList.appendChild(li);
        }
    });
}
function add(){
    //console.log("button clicked");
    let name = document.getElementById('activity').value;
    if(name.trim() === ""){
        alert("Action name can not be empty!");
        return;
    }
    let card = {
        text: name,
        done: false
    };
    list.push(card);
    listTodo(list);
    document.getElementById('activity').value = "";
    remaining(list);

}
function remaining(list){
    count = list.filter(t => !t.done).length;
    countText.textContent = `Currently ${count} unfinished todo(s).`;
}