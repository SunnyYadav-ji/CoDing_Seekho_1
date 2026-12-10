




// let arr=[1,2,3,4,5,6,7,8,9];


// creation 
// let array =[1,2,3,4,5,6,7,8];

// console.log(array[1]);
// console.log(typeof array);

//method 2
// let brr =new Array(5);
// brr.length = 7;
// console.log(brr.lenght);
// console.log(typeof brr);
// console.log(brr[6]);


// let crr= new Array(1,2,3,4,5,6)
// console.log(crr.lenght);

//method 3





// let crr =[1,2,3,4,5,6]
// //console.log(drr.length)



// let drr =Array.from(crr)
// console.log(drr.length);

// // Accesssin phase 2-------

// console.timeLog(Boolean([])); //truthy --> true
// console.timeLog([] ==[]); // faalse :: because in js comparsion of object id done 

// let err =drr;
// console.log(err == drr);

// //refrence :: -->

// //   stack refrence 
// // heap :: actual allocation


// //method 1:: index accessing
// console.log(err[0]);
// console.log(err[1]);
// console.log(err[2]);
// console.log(err[3]);
// console.log(err[-1]);         // undefine --> index is not exist
// console.log(err.at[-1]);     //backward indexing

// console.log(err); // this give return array object

// //method 2:: with loops

// for(let i=0;i<err.length;i++){
//     console.log(err[i]);  // each element which is present the index
// }


// for(let element of err){
//     console.log( element);  //
// }




// // Muttability :: insert, Update delete  ********************
// console.log(err);

//    //INSERTION  & DELETION:: Push , Pop :: Both will perform action to  element to the end of index
// err.push("hello");
// console.log(err);

// err.push("Good morning");
// console.log(err);

// err.pop();
// console.log(err);

// console.log(err);
// console.log(err.pop()); // pop method will delete last element and return

// console.log(err);


// // INSERTION &  DELETION :: FROM THE STATE OF ARREY
 
//  //shift (): delete from the start
 
//  err.shift();
//  console.log(err);
//  console.log(err.shift()); 
 
 
//  //unshift (): add at the start

// err.unshift(1);
// console.log(err);

// //let frr =[];
// let frr = new Array();


// frr.unshift(1,2,3,4,5,6);
// console.log(frr);

// //empty vs undefine
// frr.length=10;
// console.log(frr);
// console.log(frr[6]);




// console.log("hi");












