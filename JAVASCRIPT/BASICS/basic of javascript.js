  // value to get output of users

  console.log("Hello Gourav"); /* for show the output */
  alert("HElLO USER"); /* for pop up */

  /*  PRIMITIVE DATA TYPES */
  let fullname = "GOurav"; /* string */
  console.log(fullname);

  let age = 18; /* Integer (Number) */
  console.log(age);

  let score = 91.09; /* float (Number) */
  console.log(score);

  let isgourav = true; /* Boolean */
  console.log(isgourav);
  let k=null;
  console.log(k);
  // bigint is also a data type and last it show 'n'
  let kk=BigInt("123");
  console.log(kk);
  // symbol is also a data type 
  let l=Symbol("dewfew");
  console.log(l);
  // typeof() is used to check the data types 
  typeof(l);
       
  /* VARIABLES*/

  /* ecma script 6 is full form of ES6 that is produced in 2015 */
      /* let , const and var */
      let name="hello";// re-declared and re-use of stored the value.
      const x=2323;// having not changed and not declared the value of variable.
      var y=3243;// var is use to re-declared and re-use and last stored value is print .

// NON PRIMITIVE DATA TYPES OR OBJECTS 
const student ={
  name:"Gourav",
  age:18,
  cgpa:9.5,
  ispass:true,
}
// print object type 
console.log(student.name);// Ist method
console.log(student["name"]);// IInd method 
// using second method to adjust key : value
student["age"]+=1;
console.log(student.age);

console.log(student);
console.log(typeof (student.age));

// STRINGS 
// strings print having differnet method ("",'',``). this three are the method to print a string
// IST method 
let  string="It's ";
string+=" Gourav ";
console.log(string);
// IInd method 
let strings='hello ';
strings+='gourav';
console.log(strings);
// third method 
let stringg=`hello sheru `;// this is used to print multiple value in a single string with using 1 and 2 method .
stringg+=`bhai`;
console.log(stringg);
