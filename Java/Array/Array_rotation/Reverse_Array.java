public class Reverse_Array {
    public static void main(String[] args) {
        int arr[]={1,2,3,4,5,6,7};

        //Task 1 
    //print the array in reverse order
    // for(int i=arr.length -1;i>=0;i--){
    //     System.out.print(arr[i] +" ");
    // }
    
    // System.out.println("Reverse order");
    
    //Task -2 Method 1

    // int [] brr=new int[arr.length];
    // int j=0;
    // for(int i=arr.length - 1;i>=0;i--){
    //       brr[j]=arr[i];
    //       j++;
    // }
    
    // for(int x:brr){
    //     System.out.print(x +" ");
    // }

    // Task -2 Method 2

     int st = 0;
     int end = arr.length-1;
     
      while( st<= end){
        int t = arr[st];
        arr[st] = arr[end];
        arr[end] =t;
        st++;
        end--;
      }
     
      for(int x:arr){
        System.out.print(x+" ");
      }
   
    
    }
}
