public class F05_Factorial {
    static int factorial(int n){
        if(n==0) return 1;
        int fac=1;
     for(int i=1;i<=n;i++){
        fac*=i;
     }
        return fac;
    }

    public static void main(String[] args) {
        int n=1;
        int factorial = factorial(n);
        System.out.println("Factorial = "+factorial);

    }
}
