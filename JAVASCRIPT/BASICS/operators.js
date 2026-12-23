// Arthimatic operators
let x=12;
let y=32;
   // 1st addition
console.log(x+y);
  // second subtraction
console.log(x-y);
  // third division
console.log(x/y);
  // fourth mutliplication
console.log(x*y);
  // fifth modulus
console.log(x%y);// to get reminder of value 
// to store the value 
//console.log(x=y);
// powers 
console.log(x**y);

// relational operators (get the output in boolean true and false ) or comaprision operator 
// equal to (to check qualitiy of two variable )
console.log(x==y); 
// greater equal 
console.log(x>=y);
// less equal 
console.log(x<=y);
// greater
console.log(x>y);
// less
console.log(x<y);
// triple equal to is also check value ,datatypes and strings and all over 
console.log(x===y);
// triple not equal to is also check value and datatype and string and all over
console.log(x!==y)
// not equal 
console.log(x!=y)

// increment and decrement (unary operator )
console.log(x++);// post increment 
console.log(++x);// pre increment 
console.log(x--); // post decrement 
console.log(--x); // pre decrement 


// assignment operator 
console.log(x+=1);
console.log(x-=1);
console.log(x%=x);
x=4;
console.log(x/=2);
console.log(x**=2);// for power
console.log(x*=3);


// logical operatosrs

x=3;
y=5;
let cond1=x<y;

let cond2=x!=y;
// AND OPERATOR &&
console.log(cond1 && cond2);
// OR OPERATOR || 
console.log(cond1 || cond2);
// NOT OPERATOR ! (it complement the value (if true then false and false then true ))
console.log(!(cond1));