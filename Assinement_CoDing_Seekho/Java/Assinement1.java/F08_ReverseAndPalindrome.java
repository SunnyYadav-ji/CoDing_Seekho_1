public class F08_ReverseAndPalindrome {
      
    static int revrseNumber(int n){
         int num=n;
         int rev=0;
         while (num != 0) {
           int last = num %10;
           rev =rev*10+last;
          num = num / 10;
         }
         return  rev;
    }

    public static void main(String[] args) {
        int n=14841;

      System.out.println("Reverse :"+n);
      if(n==revrseNumber(n)){
          System.out.print("Palindrome");
      }
      else{
        System.out.println("Not Palindrome");
      }

    }
}
