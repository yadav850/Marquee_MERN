let modeBtn = document.querySelector("#mode");
let currMode = "Light"; // dark

modeBtn.addEventListener("click",()=> {
    if(currMode === "Light"){
        currMode = "dark";
        document.querySelector(".box").style.backgroundColor = "black";
    }
    else{
        currMode = "Light";
        document.querySelector(".box").style.backgroundColor = "yellow";
    }
    console.log(currMode);
});