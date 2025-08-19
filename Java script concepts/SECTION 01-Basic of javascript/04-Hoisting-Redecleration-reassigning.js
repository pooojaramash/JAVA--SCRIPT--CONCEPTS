/**
 * Why we use or avoid var?
 * var is considered less safe than let or const due
 * to its function scope and re-declaration ability.
 * 
 */
//Redeclaration and re-assigining//
var data//declaration
data="info1";//assigining
var data;//redeclaration
data="info2";//reassigining
console.log(data);
let a;//declaration
//let a;//
a=12;//assigining
a=98;
console.log(a);
const PI=3.14;
//Hoisting
//console.log(name1);
var name1="pooja";
console.log(name1);

//console.log(name2);
var name2="ramesh";
console.log(name2);

const PPI=3.14;

//Function scope and block scope
/**
 * Function scope:
 * Syntax:
 * function function_name(){
 *   statement;
 * }
 * function_name();-->function call
 * 
 * block scope:
 * function function_name(){
 *    if(condition){
 *      statement;-->block scope
 *    }
 * }
 */

//Hoisting with function
greet();
function greet(){
    console.log("Hello");
}

//Hoisting with function expression
//sayHello();-->its not a function
var sayHello=function(){
    console.log("Function Expression");
}
sayHello();

//Real-Time Example
function processData(){
    if(true){
        console.log(data);//undefined
        var data="Data loaded";
        console.log(data);//data loaded

    }
}
processData();

//Re-Declaratation with function scope
function test(){
    var data1=25;
    var data2=35; //allowed
    console.log(data1); //35
}
test();

//Re-declaration in different scope
let num1=10;
{
    let num1=20;
    console.log(num1);//20
}
console.log(num1);//10

//Reassigning in array using const
const arr=[1,2,3];
arr[0]=10;
console.log(arr); //[10,2,3]

//reassigining properties in const objects
const obj={name:"pooja",age:18};
obj.age=20;
console.log(obj);

//reassigining in loops
let sum=0;
for(i=1;i<=5;i++){
    sum+=i;
}
console.log(sum);

//



