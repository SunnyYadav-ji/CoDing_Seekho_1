import java.util.Scanner;

public class AnumberToDecimal {
        public static void main(String[] args) {

         Scanner sc = new Scanner(System.in);
         System.out.print("Enter a number and it's base: ");
         

        int binary = sc.nextInt();
        int base = sc.nextInt();

        int pow = 1;
        int decimal=0;



        while(binary > 0){
            int last = binary % 10;
            decimal = decimal + last * pow;
            pow = pow * base;
           binary = binary / 10;
        }



     System.out.println("Decimal = "+ decimal);

    }
}
