import java.util.Scanner;

public class ProductofDigits {
       public static void main(String[] args) {
        // int n = 27307;
        int n=40502;
        // Scanner sc=new Scanner();
        // int n=sc.nextInt();
        int m= n;

        int product = 1;
        int zeroCount = 0;

        while(n > 0){
            int last =n % 10;
            if(last == 0) zeroCount++;
           
            if(last != 0) {
                product *= last;
            }
           n = n /10;

        }
        n = m;

       while(n > 0){
        int last = n % 10;
        if(last == 0 && zeroCount == 1 ){
        System.out.println(product);   
       }
       else if( zeroCount >= 1){
        System.out.println(0);
       }
       else{
        System.out.println(product/last);
       } 
     
       n = n /10;
    }

    }
}
