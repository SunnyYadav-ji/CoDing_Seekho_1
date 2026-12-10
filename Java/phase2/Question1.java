import java.util.Scanner;

public class Question1 {

    public static void main(String[] args) {
      Scanner sc= new Scanner(System.in);
       
      System.out.print("Enter M:");
       int m=sc.nextInt();
      System.out.print("Enter N:");
        int n=sc.nextInt(); 

      for(int i=1;i<=m;i++){
             for(int j=1;j<=n;j++){
                  if(i==1 || i==m || j==2 || j==n-1){
                     System.out.print("*");
                   }else{
                    System.out.print(" ");
                   }
             }
             System.out.println();
       } 
     
    }
}

