// basic of function 
// first know function is initialize and declared by using function keyword and then name of variable and then work
// function variable_name(calling variable){  task_perform  }
function myfunction(){
console.log("here we perform task");
}
myfunction();// calling the function 



// multiple time calling fuction OR think like a recursion

function myfunction(x){
    if(x<=0) return ;
 console.log("here we perform task");
    myfunction(x-1);
};
myfunction(3);// calling the function 

// arrow function
const arrow=(a,b)=>{
  console.log(a*b);

};
arrow(2,4);

// for each loop arrow function  (value,idx,array inner)
let arr=[1,2,3,4];
arr.forEach((val) =>{
  console.log(val);
});

//filter array
let newarr=arr.filter((value)=>{
return value%2==0
});

// reduce 
let newarrr=arr.reduce((res,cur)=>{
return res+cur;
});
console.log(newarrr);


// ques
function sum(x,y){
return x+y;
}
let x=sum(3,5);
console.log(x);