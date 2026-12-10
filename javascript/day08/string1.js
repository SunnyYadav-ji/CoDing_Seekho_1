// let name ="xyz";
// let st ="kuch bhi name ";
// let st ='kuch bhi '
// let st ='kuch bhi ${name}';
// console.log(st);

// let arr =["apple","banana",'orange',"papaya"];
// arr[0] = arr[0] +'a'
// arr[0].charAt.charAt(0).toUpperCase();
// console.log(arr)


// console.log(typeof arr)
// console.log(typeof arr[0])


//Accessing

// let st = "Coding Seekho" ;
// console.log(st[0])
// console.log(st[1])
// console.log(st[2])
// console.log(st[3])
// console.log(st[4])
// console.log(st[5])
// console.log(st[6])
// console.log(st[7])

// for(let ch of st){
//     console.log(ch);
// }


// for(let i=0 ;i<st.length; i++){
//     // console.log(st[i]);
//     // console.log(st.charAt(i));
//     // console.log(st.charCodeAt(i));
// }



//     immutable  :: we can't the change the inplace, 
// it will always assing a new memory space for the update value         //




//    Seaching    //


// let st = "Coding Seekho Seekho Seekho" ;
// console.log(st.includes("S"))
// console.log(st.indexOf("Seekho"))
// console.log(st.lastIndexOf("Seekho"))
// console.log(st.at(-1))
// console.log(st.startsWith("h"))
// console.log(st.endsWith("Seekho"))




// slicing 

// let newSt = st.slice(2,15);
// console.log(newSt)

// let name = "Coding Seekho"
// let newname = "Coding Seekho"

// console.log(name==newname)
// console.log('5'>'55') // falsee :: we will always compare unicode
// console.log('apple'<'banana') // true


// let x ='5'+1
// console.log(x)
// console.log(typeof x)









// repeate 

//*
//** 
//***
// ****
// ***** 

//  console.log("*".repeat(4))


//   for(let i =1 ; i<6 ; i++){
//     console.log("*".repeat(i));
//   }



// toUpperCase ||// toLowerCase :: they don't change just return 

// {  // toLowerCase 
  
//     let name = "Coding Seekho" ;
//     console.log(name.toLowerCase());
//     console.log(name);

//     name = name.toLowerCase;
//     console.log(name);
// }

// { // toUpperCase 

//     let name = "Coding Seekho" ;
//     console.log(name.toUpperCase());
//     console.log(name);

    
//     name = name.toUpperCase;
//     console.log(name);

// }

// { // toUpperCase ||// toLowerCase
//     let name = "Coding Seekho" ;
//     console.log(name);

//     console.log(name.toUpperCase());
//     console.log(name);

//     name = name.toLowerCase;
//     console.log(name);
// }



// trim -->>

{
//    let name = "  Coding Seekho    ";
// //    console.log(name.trim().repeat(2));

// //    name =name.trim();
// //    console.log(name.repeat(2));

// //    name =name.trimStart();
// //    console.log(name.repeat(2));

// //    name =name.trimEnd();
// //    console.log(name.repeat(2));


}








//replace -->>
// {
//   {
//     let name = "Coding Seekho Coding Coding";

//     // console.log(name.replace("Coding","CoDing"));
//     // console.log(name.replaceAll("Coding","CoDing"));
//     console.log(name);


//  }

// // {
    
// //     let name = "Coding Seekho Coding";

    
// //     // console.log(name.replace("Coding","").trim());
// //     // console.log(name.replaceAll("Coding","").trim());
// //     // console.log(name);

// // }

// // console.log(Boolean("")) // false
// // console.log(Boolean("abcdd")) //true
// // console.log(Boolean([])) // true
// }

//isEmpty






// substring , substr -->>

{
    let name = "Coding Seekho";
    // console.log(name.slice(7))
    // console.log(name.substring(1,7))

//       split  //
    //puri reverse
    console.log(name.split("").reverse().join(","))
    //each word reverse
    let arr = name.split(" ");  // ["Coding" , "Seekho"]
    for(let i=0; i<arr.length ;i++){
    arr[i] = arr[i].split("").reverse().join("");
    
    }    
    //["gnidoC" ,"ohkeeS"]


 for(let i=0; i<arr.length ;i++){
    arr[i] = arr[i][0].toUpperCase() + arr[i].slice(1).toLowerCase();
    
    }  




    name = arr.join(" ")
    //Gnidoc Ohkees

     console.log(name);
    // starting char of each word should be capital

     


}



// concat :: addition of two string  //
// match ::

{
    let first = "Coding";
    let last = "Seekho" ;
    
    first = first.concat(" ",last);
    console.log(first.match("Coding")); // 

}
//padStart :: add padding  //
let age ='26';
console.log(age.padStart(5))






// number to string

{
    let a=55.5;
    let b = String(a);
    console.log(typeof b);
    console.log(b);
}
// string to number

{
    let a=55.5;
    let b = String(a);
    
    // let c = Number(b);
    let c = parseInt("542a" ,10);
     console.log(typeof c);
    console.log(c);
}




// toCharArray
// name.remove(h)













