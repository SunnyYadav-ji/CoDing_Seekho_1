public class MergeSort {
    public static void main(String[] args) {
        int arr1[] = {2,2,3,4,5,5,6,6,7,7,8,8,9,9};
        int arr2[] = {3,3,3,4,4,5,5,5,6,6,6,7,7,7,8,8,9,80,81,82,88,99,99,110};

        int []result = new int[arr1.length+arr2.length];
        
        for(int i=0; i< arr1.length;i++){
            result[i] = arr1[i];
        }

        for(int j=0; j< arr2.length;j++){
            result[arr1.length+j] = arr2[j];
        }

        sorting(result);

         for(int x:result){
            System.out.print(x+" ");
          }

    }

    public static void sorting(int result[]) {
         for(int i=0;i< result.length;i++)
        {   int minIdx = i;

          for(int j=i+1;j<result.length;j++)
            {
             if(result[minIdx] > result[j])
            {
                  minIdx = j;
             }

            }
            
          if(minIdx != i)
            {
              int t= result[i];
              result[i]=result[minIdx];
              result[minIdx]=t;
            }  
           
        }

    }
}
