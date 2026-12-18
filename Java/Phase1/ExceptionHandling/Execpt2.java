import java.util.Scanner;

public class Execpt2 {

    public static void main(String[] args) {
         Scanner s1=new Scanner(System.in);
         System.out.println("Enter amount to send:");
         int cb=1000;
         int wb=s1.nextInt();

         try
         {
            if(cb<wb){
                 throw new ArithmeticException("Insufficient Balance");
            }
            cb=cb -wb;
            System.out.println("Money Sent");
            System.out.println("Current Balance"+cb);
            
        }
        catch(ArithmeticException a1)
        {
            System.out.println(a1.getMessage());
            System.out.println("Current Balance"+cb);
         }
        
    }
}





