const $ = document
const addTodoBtn = $.querySelector("#add_btn")
const modal = $.querySelector(".modal")
const closeModalBtn = $.querySelector(".close-modal")
const todoIpute = $.querySelector("#todo_input")
const todoSubmit = $.querySelector("#todo_submit")
const todoStatus = $.querySelector(".status")
const noStatus = $.querySelector("#no_status")

// seied in function ha ro to HTML tarif kardam va inja estefade kardam
function dragStart(event){
    event.dataTransfer.setData("element",event.target.id)
}

function dropAble(){
    let elementClass = event.dataTransfer.getData("element")
    event.target.append(document.getElementById(elementClass))
}

function dragOver(event){
    event.preventDefault()
}

// hamon Button Model hatesh ke Element misaze ba (((((key Enter ham mitony)))))
todoSubmit.addEventListener("click",function(){
    todoGenerator()
    todoIpute.value = ""
    todoIpute.focus()
})

// in function k Modal ro visiable mikone
addTodoBtn.addEventListener("click",function(){
    modal.style.top = 15+"%" 
    todoIpute.focus()
})

// Button hastesh ke Modal ro Hidden mikone
closeModalBtn.addEventListener("click",function(){
    modal.style.top = -50+"%"
})

// in ro set kardam ta rahat ba key Enter betony Element dorost kone
window.addEventListener("keydown",function(event){
    if (event.key === "Enter") {
        todoGenerator()
        todoIpute.value = ""
    }
})

// in function Element haro dorost mikone
function todoGenerator(){
    noStatus.insertAdjacentHTML("beforeend",`<div id= "${todoIpute.value}" class="todo" draggable="true" ondragstart="dragStart(event)">${todoIpute.value}<span class="close" onclick= "removeTodoElement(event)">&times;</span></div>`)
}

// ba in ham mitony Todo mad nazar ro delete kony va nokte dare ((((((to function todoGenerator bare tage Span ba class="close" ye event onclick set kardam))))))
function removeTodoElement(event){
    event.target.parentElement.remove()
}

