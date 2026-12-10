console.log("hello 1");// call stack 1

setTimeout(()=>{
    console.log("i am inside set time out")
},0)

function fun(name){
    console.log(" I am inside fun function")
    return `hello ${name}setInterval, test paper ka thoda hint de dijiye`
}


for(var  i=0;i<4;i++){
    console.log("i am inside set time out>>",i)


    setTimeout(()=>{
console.log("i am inside set time out", i);
},2000);


}



function call(name){
    
    console.log(" I am inside call function")

    setTimeout(()=>{
    console.log("i am inside set time out call");
    },1000);
    
    let message = fun(name);
    
    console.log(message);
    
}

call("Ujjwal sir");  // call stack 2

console.log(" aree sir kuch bata dijiye");  // call stack 3







