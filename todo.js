let input = document.querySelector("input");
let btn = document.querySelector("button");
let ul = document.querySelector("ul");

btn.addEventListener("click", function (e) {
  let item = document.createElement("li");
  item.innerText = input.value;
  let btnElement = document.createElement("button");
  btnElement.innerText = "delete";
  btnElement.classList.add("delete");
  item.appendChild(btnElement);
  ul.appendChild(item);
  console.log("clicked");
  input.value = " ";
});

// this part wont work for button created from javasript it work for already written html button
// let dlt = document.querySelectorAll(".delete");
// for(dlt of dlt){
//     dlt.addEventListener("click",function(e){
//         let par = this.parentElement;
//         console.log(par)
//         par.remove();
//     })
// }

ul.addEventListener("click", function (e) {
  if (e.target.nodeName === "BUTTON") {
    let parent = e.target.parentElement;
    parent.remove();
    console.log("deleted");
  }
});
function updateClock() {
  const time = new Date().toLocaleTimeString();
  document.getElementById("clock").innerText = time;
}

setInterval(updateClock, 1000);
updateClock();
