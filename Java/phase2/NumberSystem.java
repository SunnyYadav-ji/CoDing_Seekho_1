import java.util.Scanner;

public class NumberSystem {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);

         int n = sc.nextInt();
         int product  = 1 ;
         
         if(n == 0){
            System.out.println("Product is zero");
           return ;
         }

        while(n > 0){
          int last = n % 10;
          if(last == 0){
            System.out.println("Product is zero");
           return ;
         }
          
           n = n / 10;

            product = product * last;
        }

     System.out.println("product = " + product);
      





        //FIND THE SUM OF DIGITS OF A NUMBER
        // int n = sc.nextInt();
        // int sum = 0;

        // while(n != 0){
        //  int last = n % 10;
        //  n = n /10;

        // sum = sum + last ;
        // }

        // System.out.println("Sum ="+sum);
    }

}
