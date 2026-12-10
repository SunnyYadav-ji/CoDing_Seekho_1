import java.util.Scanner;

public class AToBNumberSystem {
    public static void main(String[] args) {
       Scanner sc = new Scanner(System.in);
       System.out.println("Enter a number and it's base:"); 

       int num = sc.nextInt();
       int base = sc.nextInt();

       System.out.print("Enter the number of base in which you want to convert:");
       int targetBase = sc.nextInt();
       int newNum = 0;




        int pow = 1;
        int decimal=0;
        while(num > 0){
            int last = num % 10;
            decimal = decimal + last * pow;
            pow = pow * base;

           num = num / 10;
        }

        System.out.println(decimal);

         int pow_ = 1;
       
        while(decimal > 0){
            int rem = decimal % targetBase;
            newNum  = newNum + rem * pow_;

            pow_ = pow_ * 10;
            decimal = decimal / targetBase ;
        }

      System.out.println(newNum);
  
    }
}
