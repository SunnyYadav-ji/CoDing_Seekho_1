import java.util.Scanner;

public class day01 {
    public static void main(String[] args) {
        int [] arr=new int[5];
        int [] brr={2,2,2,2,2,2,2,2,2,2,2,2};

        System.out.println(arr.length);
        System.out.println(brr.length);
        Scanner sc=new Scanner(System.in);

        System.out.println("Enter the values in array"+arr.length+"times");

         for(int i=0;i<arr.length;i++){
           
          arr[i]=sc.nextInt();
            
         }
             
        // System.out.println("arrays values:");
        //  for(int i=0;i<arr.length;i++){
        //   System.out.println(arr[i]);
            
        //  }
        
         int sum = 0;
         int product = 1;
         int min=Integer.MAX_VALUE;
         int max=Integer.MIN_VALUE;
           
         for(int i=0;i<arr.length;i++){
             
            sum+=arr[i];
            product*=arr[i];
             
            if(min > arr[i]){
                min = arr[i];
            }
            if(max < arr[i]){
                
                max= arr[i];
            }

         }


         System.out.println("Sum = "+sum);
         System.out.println("Product = " +product);
         System.out.println("Min = "+min);
         System.out.println("Max = "+max);

    }
}
