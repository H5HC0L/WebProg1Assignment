const connString = "http://localhost:3000/cats";
let weblist = document.getElementById('list');
let catList = [];
const noElementMsg = "No element with the specified parameter(s)";
const noElementDisplay = document.getElementById("noElementDiv");
document.addEventListener("DOMContentLoaded", () =>{
    get(0);
});
function get(filterType,name,origin){
    fetch(connString)
    .then(response => response.json())
    .then(data => {
        catList = data;
        //console.log("success");
        switch (filterType){
            case 0:
                printList(catList);
                break;
            case 1: 
                namePrintList(catList,name);
                break;
            case 2:
                originPrintList(catList,origin);
                break;
            case 3: 
                bothPrintList(catList,name,origin);
                break;
            default: console.log("Error print");
        }
    })
    .catch(error => {
        console.error("Get fail: ",error);
    });
}
function deleteById(id){
    return fetch(`${connString}/${id}`, {
        method: "DELETE"
    })
    .then(response => {
        if(!response.ok){
            throw new Error("Delete fail");
        }
        console.log("Deleted: ",id);
    })
    .catch(error =>{
        console.error("Error:",error);
    });
}
function namePrintList(list, nameFilter){
    weblist.innerHTML = "";
    noElementDisplay.innerHTML = "";
    let counter = 0;
    list.forEach(element => {
        if(element.name == nameFilter){
            let li = document.createElement('li');
            const id = document.createElement('span');
            id.textContent = element.id;
            const name = document.createElement('span');
            name.textContent = element.name;
            const origin = document.createElement('span');
            origin.textContent = element.origin;
            const size = document.createElement('span');
            size.textContent = element.length;
            const deleteB = document.createElement('button');
            deleteB.textContent = 'X';
            deleteB.addEventListener("click", () =>{
                deleteById(element.id)
                .then(() => {
                    get(1,element.name,"");
                });
            });
            li.appendChild(id);
            li.appendChild(name);
            li.appendChild(origin);
            li.appendChild(size);
            li.appendChild(deleteB);
            weblist.appendChild(li);
            ++counter;
        }
    });
    if(counter < 1){
            let msg = document.createElement("p");
            msg.className = "msg";
            msg.textContent = noElementMsg;
            noElementDisplay.appendChild(msg);
        }
}
function originPrintList(list, originFilter){
    weblist.innerHTML = "";
    noElementDisplay.innerHTML = "";
    let counter = 0;
    list.forEach(element => {
        if(element.origin == originFilter){
            let li = document.createElement('li');
            const id = document.createElement('span');
            id.textContent = element.id;
            const name = document.createElement('span');
            name.textContent = element.name;
            const origin = document.createElement('span');
            origin.textContent = element.origin;
            const size = document.createElement('span');
            size.textContent = element.length;
            const deleteB = document.createElement('button');
            deleteB.textContent = 'X';
            deleteB.addEventListener("click", () =>{
                deleteById(element.id)
                .then(() => {
                    get(2,"",element.origin);
                });
            });
            li.appendChild(id);
            li.appendChild(name);
            li.appendChild(origin);
            li.appendChild(size);
            li.appendChild(deleteB);
            weblist.appendChild(li);
            ++counter;
        }
    });
    if(counter < 1){
            let msg = document.createElement("p");
            msg.className = "msg";
            msg.textContent = noElementMsg;
            noElementDisplay.appendChild(msg);
        }
}
function bothPrintList(list, nameFilter, originFilter){
    weblist.innerHTML = "";
    noElementDisplay.innerHTML = "";
    let counter = 0;
    list.forEach(element => {
        if(element.origin == originFilter && element.name == nameFilter){
            let li = document.createElement('li');
            const id = document.createElement('span');
            id.textContent = element.id;
            const name = document.createElement('span');
            name.textContent = element.name;
            const origin = document.createElement('span');
            origin.textContent = element.origin;
            const size = document.createElement('span');
            size.textContent = element.length;
            const deleteB = document.createElement('button');
            deleteB.textContent = 'X';
            deleteB.addEventListener("click", () =>{
                deleteById(element.id)
                .then(() => {
                    get(3,element.name,element.origin);
                });
            });
            li.appendChild(id);
            li.appendChild(name);
            li.appendChild(origin);
            li.appendChild(size);
            li.appendChild(deleteB);
            weblist.appendChild(li);
            ++counter;
        }
    });
    if(counter < 1){
            let msg = document.createElement("p");
            msg.className = "msg";
            msg.textContent = noElementMsg;
            noElementDisplay.appendChild(msg);
         }
}
function printList(list){
    weblist.innerHTML = "";
    noElementDisplay.innerHTML = "";
    let counter = 0;
    list.forEach(element => {
        let li = document.createElement('li');
        const id = document.createElement('span');
        id.textContent = element.id;
        const name = document.createElement('span');
        name.textContent = element.name;
        const origin = document.createElement('span');
        origin.textContent = element.origin;
        const size = document.createElement('span');
        size.textContent = element.length;
        const deleteB = document.createElement('button');
        deleteB.textContent = 'X';
        deleteB.addEventListener("click", () =>{
            deleteById(element.id)
            .then(() => {
                get(0,"","");
            });
        });
        li.appendChild(id);
        li.appendChild(name);
        li.appendChild(origin);
        li.appendChild(size);
        li.appendChild(deleteB);
        weblist.appendChild(li);
        ++counter;
    });
    if(counter < 1){
            let msg = document.createElement("p");
            msg.className = "msg";
            msg.textContent = noElementMsg;
            noElementDisplay.appendChild(msg);
        }
}
function filter(){
    weblist.innerHTML = "";
    let nameF = document.getElementById("name").value;
    let originF = document.getElementById("origin").value;
    if(nameF === "" && originF ===""){
        //console.log("trying nofilter");
        get(0,"","");
        //console.log("success nofilter");
    }
    else if(nameF != "" && originF ==""){
        get(1,nameF,"");
    }
    else if(nameF == "" && originF != ""){
        //console.log("trying originFilter");
        get(2,"",originF);
    }
    else{
        get(3,nameF,originF);
    }
    document.getElementById("name").value = "";
    document.getElementById("origin").value = "";
}

