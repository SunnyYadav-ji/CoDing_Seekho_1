public class InvertedRightShiftRightAngleTriangle {
 
    public static void main(String[] args) {
        int n = 5;

        for(int i = 1;i <=n; i++){
            //Pattern
            for(int j=1; j<=n - i + 1;j++){
             System.out.print("* ");
            }
            //Line Break
            System.out.println();

        }
    }
}
