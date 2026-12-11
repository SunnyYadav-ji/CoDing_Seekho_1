import java.util.Scanner;

public class F10_MiniCalculator {
    static double add(double a,double b){
        return a+b;
    }
    static double subtractor(double a,double b){
      if(a>b){
          return a-b;
      }
      else{
        return b-a;
      }
    }
     static double multiply(double a,double b){
        return a*b;
     }

     static double divide(double a,double b){
        return a/b;
     }

    public static void main(String[] args) {
        
        Scanner sc=new Scanner(System.in);

        int a=sc.nextInt();
        char x=sc.next().charAt(0);
        int b=sc.nextInt();

        switch(x){
            case '+':System.out.println("Result = "+add(a, b));
                   break;
            case '-':System.out.println("Result = "+subtractor(a, b));
                   break;
            case '*':System.out.println("Result = "+multiply(a, b));
                   break;
            case '/':if(b==0){  System.out.println("Error : Division by zero!"); return ; }
                System.out.println("Result = "+divide(a, b));
                 break;
            default:
                System.out.println("Invalid ! Operator");
               break;
        }


    }
}
