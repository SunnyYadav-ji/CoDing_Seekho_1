

// create --->>
// access -->> dot vs []  ::mutable or immutable

//1.Literals
obj = {
    name : "Coding Seekho" ,
    age :20 ,
    address : {
        city:"delhi" ,
        pin :" 803203"
    }
}

// console.log( obj.address.city);
// console.log( obj.address.pin);
// console.log( obj.name);
// console.log(typeof obj.name);
// console.log(typeof obj.age);
// console.log( obj.age);
// console.log( obj["age"]);


// 2.Object Constructor

obj2=new Object();
obj2.name="sunny"

// console.log(typeof obj2);
// console.log(obj.address);



// 3. functions

function students(name ,age) {
   this.n = name ;   //this.parament = value
   this.name = name ;   //this.parament = value
   this.age = age ;

//    console.log(this.n);
//    console.log(this.name);
//    console.log(this.age);
    
}

st = new students("Sunny" , 1000);
st = new students("funny" , 1);

//    console.log(typeof st);
//    console.log(st);



let obj3 = {
    name : "push ji",
    age :100 ,
    address:{
        city :"Lucknow" ,
        pincode : "100"
    }

}

// console.log(obj3);
// delete obj3.name;
// console.log(obj3);





// let [z,x,...c]=[1,2,23,43,4,5,1]

//   console.log(z)
//   console.log(x)
//   console.log(c)

// let {name = "sunny" ,age:newage,x = 10}=obj3;
//   console.log(name);
//   console.log(newname);
//   console.log(newage);
//   console.log(x);


// console.log({}  == {})  // false


// ujjwal kumar  sithntha