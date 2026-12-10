import java.util.Scanner;

public class ABC{

   public  static void checker(int x){
      if(x % 2 == 0){
       System.out.println("it is even number");
      }
      else{
       System.out.println("it is odd nummber");
      }


   }



    public static void main(String[] args) {
      
        
        Scanner sc= new Scanner(System.in);
       System.out.print("Enter a number:");
        int num = sc.nextInt();
       checker(num);

      sc.close();
    }
}