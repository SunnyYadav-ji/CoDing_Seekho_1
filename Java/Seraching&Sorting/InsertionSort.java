public class InsertionSort {
    public static void main(String[] args) {
        int arr[] = {23,34,56,6};

        sorting(arr);
          for(int x:arr){
            System.out.print(x+" ");
          }

    }

    public static void sorting(int arr[]) 
    {
        for(int i=arr.length-2;i>=0;i--)
        {
            for(int j=i+1;j<arr.length;j++)
          {
            if(arr[j] < arr[j-1])
            {
              int t = arr[j];
              arr[j] = arr[j-1];
              arr[j-1] = t;
            }   
          } 
        }    
        

    }
}
