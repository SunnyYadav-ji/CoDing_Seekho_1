public class F04_EvenOrOdd {
    static boolean isEven(int n){
        if(n%2==0){
         return  true;
        }
        return false;
       
    }

    public static void main(String[] args) {
        int n=10;
      
        if(isEven(n)){
         System.out.println(n +" is Even");
        }else{
            System.out.println(n +" is Odd");
        }
    }
}
