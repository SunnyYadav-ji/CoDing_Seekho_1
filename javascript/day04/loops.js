///1. for loop

let st =1;
let end =100 ;

//let i = st
for(let i = st;i<=end;i++){
   // if(i>end)break;
    console.log(i);
    //i++;
}


// 2 .while loop

let i=10;
while(i<=200){
    console.log('hello ${i}');
    i++;
}


// 3. Do while
 let a=1;
do{
    console.log("hello ${a}");

}while(false);



//4 . for...of

arr =[20,1,3,4,5,8,6,9,7,2] 

for (let x in arr) {
    console.log(' at index ${x} is ${arr[x]}'); 
}
