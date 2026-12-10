
obj = {
    name : "Coding Seekho" ,
    age : 100 ,
    contact : 9810123546,
    address : {
        city : "Lucknow" ,
        pin : 12121
    }
}


// [12,8,2,3,3,4,4,5]
// loop over the object 

// for( let item of Object.entries(obj)){
//     console.log(item[0])
//     console.log(item[1])
         
// }

// console.log(obj.name);
// console.log(obj["name"]);
// console.log(Object.keys(obj));
// console.log(Object.values(obj));
// console.log(Object.entries(obj));



for( let x in obj){
    // console.log(x)
    // console.log(obj.x);
    // console.log(obj[x]);
         
}


// Object.keys(obj) ::: create a array
// Object.values(obj) :: create a array
// Object.entries(obj) :: create a array


/////////////////////////// copy //////////////////////////////
 
////////method 1

// obj2 = { ...obj}
// obj2.name =" Coding Seekho   sab ka sathi "
// obj2.age = 1000;
// obj2.address ={ ciy:"lucknow", pincode : 12021000 }

////// Method 2 


// obj2 = Object.assign(obj); // shallow copy
// obj2 = Object.assign({},obj); //

// obj2.name =" Coding Seekho   sab ka sathi "
// obj2.age = 1000;
// obj2.address.city = "Pune";


///////method 3

// obj2 = {...Object.entries(obj)}

// obj2['3'][1].city = "pune";

// console.log(obj)
// console.log(obj2)




////// method 4

// obj2 = Object.clone(obj)

// obj2.age = 1000;
// obj2.address.city = "Pune";

[x,y,...z] = [...obj]
console.logx(x)
console.log(y)
console.log(z)


// console.log(obj)
// console.log(obj2)

//  deep copy
// method  1
obj2 = structuredClone(obj);
// obj2.age = 1000;
// obj2.address.city = "Pune";

//method 2
arr =[1,2,3,4,4]
// console.log(typeof JSON.stringify(arr));
// obj2 = new Object(JSON.stringify(obj))
obj2 =JSON.parse(JSON.stringify(obj))

obj2.age = 1000;
obj2.address.city = "Pune";

console.log(obj);
console.log(obj2);
console.log(typeof obj2);
