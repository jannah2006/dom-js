document.querySelector("#form-valid").addEventListener("submit", function(event){
    var work = document.querySelector("#work").value;
    var result = document.querySelector("#result");

    if(work == ""){
        alert("Please enter a valid work");
        event.preventDefault();
    }else{
    var myLi = document.createElement("li");
    myLi.innerHTML = work;
    result.append(myLi);
    document.querySelector("#work").value = "";
    event.preventDefault();
    var delBtn = document.createElement("button");
    delBtn.textContent = "Delete";
    delBtn.classList.add("btn", "btn-danger", "btn-sm", "ml-2");
    delBtn.addEventListener("click", function(){
    myLi.remove();
});
    myLi.appendChild(delBtn);
    }
});