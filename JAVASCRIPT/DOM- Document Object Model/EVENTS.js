let btn2=document.querySelector("#btn2");
btn2.onclick =()=>{
  console.log("hello kaku");
}
// to share the detail of an event 
let btn2=(e)=>{
  console.log(e);// share the dir or document of this or object 
  console.log(e.type);// type of event means which is write as a input 
  console.log(e.target);// shows the line of code 
  console.log(e.clientX,e.clientY);
}
/// event listener -> addeventlistener -> helps to print value multiple times in a single element 
// (element or varaible).addeventlistener("event name"),(function);
btn2.addEventListener("click",()=>{
  console.log("hello");
});
let but2=
btn2.addEventListener("click",()=>{
  console.log("hello gourav");
});
// removeeventlistner -> helps to delete the value but having the same memory location
btn2.removeEventListener("click",but2);