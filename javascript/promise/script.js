const pr = new Promise((res,rej)=>{

    setTimeout(()=>{
        res("yes ji khajana mil gaya");
    },1000);


    // rej("Bhag bhai police aayi hai");
})
console.log(pr);

// pr.then((message)=>{
//   console.log(message);

// }).catch((message)=>{
//     console.log(message);
// })

const pr1 = new Promise((res,rej)=>{
    
    setTimeout(()=>{
       res("hi ");
        console.log("i'm in inside pr1");
    },2000);

});

console.log(pr1);

const pr2 = new Promise(()=>{
    
    setTimeout(()=>{

        console.log("i'm in inside pr2");
    },1000);

});

console.log(pr2);


///// what is promise ////
//Object
//it will return a settle state ----> resolve ,PromiseRejectEvent
// it wil use to avoid the problem of callback hell or priamid of doom





