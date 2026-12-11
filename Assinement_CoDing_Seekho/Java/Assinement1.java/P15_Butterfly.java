public class P15_Butterfly {
    public static void main(String[] args) {
        int n=4;

        for(int i=1;i<=n;i++){
         for(int j=1;j<=2*n;j++){
            if(i>=j || j>2*n-i)
              System.out.print("*");
            else
               System.out.print(" "); 
         }
         System.out.println();

        }
        for(int i=n-1;i>=1;i--){
         for(int j=1;j<=2*n;j++){
            if(i>=j || j>2*n-i)
              System.out.print("*");
            else
               System.out.print(" "); 
         }
         System.out.println();

        }


    }
}
