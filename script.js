function addItem(){

let type=document.getElementById("type").value;
let item=document.getElementById("item").value;
let place=document.getElementById("place").value;
let contact=document.getElementById("contact").value;

let imageInput=document.getElementById("image");
let file=imageInput.files[0];

if(item==""){
alert("Enter item name");
return;
}

let reader=new FileReader();

reader.onload=function(e){

let div=document.createElement("div");
div.className="item";

div.innerHTML=
"<b>"+type+"</b><br>"+
"Item: "+item+"<br>"+
"Location: "+place+"<br>"+
"Contact: "+contact+"<br>"+
"<img src='"+e.target.result+"'><br>"+
"<button onclick='markReceived(this)'>Mark as Received</button>"+
"<p class='status'>Status: Not Claimed</p>";

document.getElementById("list").appendChild(div);

}

if(file){
reader.readAsDataURL(file);
}

}
function markReceived(btn){

let itemDiv = btn.parentElement;
let status = itemDiv.querySelector(".status");

status.innerHTML = "Status: Item Received by Owner";
status.style.color = "green";

btn.remove();

}