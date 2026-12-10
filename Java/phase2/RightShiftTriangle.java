public class RightShiftTriangle {
    public static void main(String[] args) {
        
        int n = 5;

        //for(int i = 1;i <= n;i++){
          int i =1;

          while(i<=n){
        //space
            for(int  s=1;s<=n-i;s++){
                System.out.print("  ");
            }
            //patern
            for(int j=1; j<=i;j++){
                System.out.print("* ");
            }
            //linebreak
            System.out.println();
            i++;
        }



    }
}
