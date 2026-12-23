let student =["helli","hello","munna bhai"];// format to make a array  here key replace with index but work is same and it is work on non primitive data types 
for(let i of student){
  console.log(i);
}
// to calculate size or length
let v=student.length;// property 
console.log(v);
console.log(student);
// push pop to string concat
student.push("fefe");
console.log(student);
student.pop();
console.log(student);
let str=[1,2,3,4,5];
console.log(str.toString());
let vtr=[6,7];
console.log(str.concat(vtr));


// shift -> add element in start
// unshift -> remove element from the start
console.log(str.unshift("scnks"));
console.log(str.shift());
// slice and splice
console.log(str.slice(1,2));// slice the array // work as a copy of array make 

console.log(str.splice)// splice(starts,how much elements delete , replace elemenet wanna to chnge)
console.log(str.splice(2,2,3));



// ques 
let arr=[34,23,43,54,65];
let sum=0;
let count =0;
for(let i of arr){
  sum+=i;
  count++;
}

console.log(sum/count);

// ques
let arrr=[250,645,300,900,50];

for(let i=0;i<arrr.length;i++){
  arrr[i]=arrr[i]-(arrr[i]/10);
}
console.log(arrr);