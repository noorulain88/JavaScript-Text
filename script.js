
function addTask() {
  var inputBox = document.getElementById("message");
  var input = inputBox.value;
  if (input == "") {
    alert("please filled input");
  }

  var li = document.createElement("li");
  li.textContent = input;
   var list=document.getElementById("chat-list")
list.appendChild(li)
  inputBox.value = ""; 
}




 













// var unorderList=document.getElementById("message-container")
// var createlist=document.createElement('li')
// createlist.setAttribute("id","listValue")
// var inputValue=document.getElementById("user-data").value
// var attechedValues=document.createTextNode(inputValue)
// createlist.appendChild(attechedValues)
// unorderList.appendChild(createlist)
// document.getElementById("message-container").value=""









