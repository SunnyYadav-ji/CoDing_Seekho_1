/* 1 sep -2026
update
access - searching

sorting
slice vs splice

destructing

speard
flattern ::
*/


// let arr=[1,2,6,5,4,8,100,2] ;

// arr[0]=1000
// console.log(arr);

// all those values which are  put in arr -->
// for(let i=0;i< arr.length;i++){
//     arr[i]=arr[i]**2;
// }


// console.log(arr);


//   topic 1:: Searching  :: indexof /lastIndexof()    //

// console.log(arr.indexOf(6)); //if the val is present 
// console.log(arr.lastIndexOf(6));// same as above ones
// console.log(arr.includes(6));//it will return true or false
// console.log(arr.some(6));//






// console.log(arr.findLast());
// console.log(arr.findLastIndex());



//         Topic 3: sorting       //

// 1,2,3,4,5,6,7 = yes Ascending order
// 1,1,2,2,3,5  =yes non-decreasing


// 9,8,7,6,5,4,2 =yes descending
//  9,9,8,8,7,6,5,5,4,2 =yes non-increasing


// let brr =['mango','apple','banana','aa']
// let brr =[ 1,2,3,6,7,9,10,100,6,12,5,'a']

// console.log(brr);
// brr.sort() // laxcographical 
// brr.sort((a,b)=>a-b)  //

// console.log(brr);


//     Topic :: slice vs splice     //

//  slice :: slice(statusbar,end) // st os included & end is excluded

// let crr = [1,2,3,4,5,6,7,8,10,0,2];


// let drr =crr.slice();
// let drr =crr.slice(2);
// let drr = crr.slice(2,6);


// drr[0]=100
// console.log(drr);
// console.log(crr);


// splice :: it is work over the original array or ( it will mutate )

// splice(stIdx,deleteCount,items,items items ,items)


// let err =[86,6,3,4,6,8,4,2,22]

// err.splice(3,2,"mukesh ji","bhupendar ji")

// console.log(err);




// Topic    destructing  //
// let frr=[1,2,3,5,6,7,8,8]

// const[x,...y] = frr; // ... rest operaters
// console.log(x);
// console.log(y);

// console.log(...frr);  // ...spread operaters


let grr =[1,2,3,4,6,[2,3,[2,3,4,5,6,7],5,6],[1,223,4,5]]

// console.log(grr);
// console.log(grr.flat());
// console.log(grr.flat(1));
// console.log(...grr.flat(Infinity));












