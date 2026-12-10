
let dada = document.querySelector('#dada');
let papa = document.querySelector('papa');
let btn = document.querySelector('#btn');
let child = document.querySelector('#child');

btn.addEventListener('click',fun);
// btn.addEventListener('click',()=>{console.log('no')});
// btn.removeEventListener('click',fun);
btn.addEventListener('click',fun);

let counter=0;


function fun(){
  console.log('yes');
}


// console.log([] == []);


// btn.onclick = ()=>{
//      console.log(`counter1= ${counter++}`);
// }

// btn.addEventListener('click',(event_object)=>{
  
//     console.log(`counter= ${counter++}`); //string literal || format string
//     console.log(event_object);
// });



// btn.addEventListener('click',hello);

// function hello(event_object){
//   console.log(`counter= ${counter++}`); //string literal || format string
//   console.log(event_object.target);
//   console.log(event_object.currentTarget);
// }



// child.addEventListener('click',hello4);

// function hello4(event_object){
//   console.log(`counter4= ${counter++}`); //string literal || format string
//   console.log(event_object.target);
//   console.log(event_object.currentTarget);
//   event_object.stopProgation();
// }



// dada.addEventListener('click',hello1);
// function hello1(event_object){
//   console.log(`counter1= ${counter++}`); //string literal || format string
//   console.log(event_object.target);
//   console.log(event_object.currentTarget);
// }


// papa.addEventListener('click',hello2);

//   function hello2(event_object){
//     console.log(`counter2= ${counter++}`); //string literal || format string
//     console.log(event_object.target);
//     console.log(event_object.currentTarget);
// }



