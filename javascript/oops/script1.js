// obj = {
//     "name":"Coding seekho",

//     greet :function(){
//         console.log(`helllo ${this.name}`);
//     }
// }


// // obj.greet();#his will direct to obj object

// // let x = obj.greet;
// // x() // from here undefine value of name is printed

// // construtor function
// function coding(x,y){
//     this.name = x;
//     this.age = y;
// }

// let obj1 = new coding("pune",2);
// console.log(obj1.name);
// console.log(obj1.age);
// let obj2 = new coding("lucknow",0.5);
// console.log(obj2.name);AAA
// console.log(obj2.age);


// // factory function  ::

// function func(name , age){



//     return{
//         name,
//         age,
//         greet:function(){
//             console.log(`hello %{this.name}`);
//         }
 
//     }
// }

// let obj3 = func("pune",4);
// console.log(obj3.name);
// console.log(obj3.age);
// obj3.greet();

// let obj4 = func("Lucknow",100);
// console.log(obj4.name);
// console.log(obj4.age);
// obj4.greet();


// console.log(obj4.toString(),"***");

// obj4.hello();
// Object.prototype




// OOPs:: way of programming , in which every keeps around the objects

// class student{
//   // it is called when the object is created
//   //it used to initilized 
//     constructor(name,age){
//         this.name = name;
//         this.age = age;
//     }


//     greet(){
//        console.log(`hello ${this.name}`);
//        console.log(`hello ${this.age}`);
//       }
// }

// // method 
 

// st1 = new student("pune",100);
// st1.greet()
// st2 = new student("lucknow",1000);
// st1.greet()


// function outer() {
//     let x = 10;

//     return function inner() {
//         console.log(x);
//     };
// }

// let fn = outer();

// fn();



// function function(){


//      return greet;
// }


// a1 = function();
// a2 = function();

// console.log(a1.greet === a2.greet)



/// INheritance 

// class Animal{
//     constructor(n){
//          this.name = n

//     }

//     greet(){
//         // console.log(this.name);

//         return this.name
//     }
// }

// ani = new Animal("elephant");

// class Breed extends Animal{
//     //    construtor(name){
//     //     // this.name = name;
//     //     super(name);
//     //    }
//     cost(){
//         console.log("bahut mahega");
//     }

// }

// // d1 = new Dog();
// // d1.name = "tommy";
// // d1 = new Dog("tommy");
// // console.log(d1.greet())

// class Dog extends Breed{
  
//     eat(){
//         console.log("eat a roti in day");
//     }
// }




// d1 = new Dog();
// d1.name = "German"
// console.log(d1.greet());






// Abstraction *******************************************************

// class gpay(){

//     pay(){

//     this.#receiverVAlidation();
//     this.#receiverVAlidation();
//     }
//     #receiverValidation(){
        
//     }

//     #detductFromMyAccout(){

//     }

  



// }



/// polymorphism

// class a{
//     greet(){
//         console.log("hello ji");

//     }
//     add(a,b){
//       let   sum = a +b;
//         return sum;
//     }
//     add(...a){
//       let   sum = 0;
//       for(let x of a){
//         sum += x;
//       }
//         return sum;
//     }
    
// }

// class b extends a{
//     greet(){ //method overridding
//         console.log("hello ");
//     }
// }

// b1= new b();
// b1.greet();
// console.log(b1.add(7,1,2,4,5,7));




