

// funName();
// function funName(){
//     // console.log("I am in normal func");
// }

// funName2();  // funName2 before initializaton error
// fuction Expression
// let funName2 = function (){
//     // console.log("I am in inside anoynomus function");
// }

// funName2();

// let funName3 =() =>{
//     // console.log("I am inside arrow function");
// }

// funName3();



// function operation(a,b){
// return {add :a+b,sub :a-b,multi :a*b};   // here function return in object

// }
// let {add:Addition, sub , multi}=operation(5,3);
// console.log(Addition);
// console.log(sub);
// console.log(multi);



// function operation(a,b){
// return [a+b,a-b,a*b];    // function return in array

// }
// let [x,y,z]=operation(5,3);
// console.log(x);
// console.log(y);
// console.log(z);


// function add(x,y,...lis){
// let  sum=x+y;
// for(let x of lis) sum +=x;
// return sum;

// }

// let arr = [2,3,5,7,8,53,2,6,789]
// console.log(add(2,3,5,7,8,53,2,6,789));
// console.log(add(...arr));


// function fun(){
//     return ()=>{" hello bhai"};
// }

// let name = "ravi"
// arr = fun()
// console.log(typeof arr);
// console.log(arr);


// function papa_ji(child){
//     console.log("yes");
//     child();
//     console.log("no");
// }

// let chillar =()=>{console.log("i am child")}
// // papa_ji(chillar);


/*
' ' → normal string
" " → normal string
` ` → template literal, where ${name} works.
*/

// let obj ={
//     name :'push ji',
//     greet : function(name){
//         return `hello  goodmorning ${this.name=name} Didi` ;
//     }
// }

// console.log(obj.greet("kalu bhiaya"))
// console.log(obj.name)








