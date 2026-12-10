
// function fun(){
    
//     var a=8;
//     console.log(a);
// }

// // fun();

// function fun2(){
//      console.log("i am inside function 2");

//     function fun3(){
//         console.log(' i am inside function3');
//      }

//  fun3();
// }


// fun2()



///////         closure   ////////



let bankbalance =0;
function SBI(){
    return {
        deposite: function(amount){
            bankbalance += amount;
          console.log("your updated amount is "+bankbalance);
        },
        Withdrwal: function(amount){
            if(bankbalance < amount){
                console.log("bankbalance is insufficient amount!");
                return ;
            }
            bankbalance -= amount;
            console.log("your remaining amount is "+bankbalance);
        }

    }
    
}
acc = new SBI(100);
acc.deposite(500);
acc.Withdrwal(100);









