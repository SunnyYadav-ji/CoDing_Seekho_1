public class F03_LargestOfThree {
         static int findMax(int a,int b,int c){
            if(a>b && a>c){
                return a;
            }
            else if(b>a && b>c){
                return b;
            }
            else{
                return c;
            }
         }
    
    public static void main(String[] args) {
        int Largest = findMax(10, -5, 9);

        System.out.println("Largest = "+Largest);

    }
}
