import java.util.Scanner;

public class ArrayRecursion {
    public static void main(String[] args) {
        Scanner sc=new Scanner(System.in);

        System.out.print("Size of array:");
        int l=sc.nextInt();

        int []arr = new int[l];
        int st=0;
        int end=l;

        System.out.print("Now Enter"+l+"Elements in array");
        funcEntry(st,end,arr);
        // for(int i=0;i<l;i++){
        //    arr[i]=sc.nextInt();
        // }

        // for(int x:arr){
        //     System.out.print(x+" ");
        // }
        System.out.println("Ab recurrsion se element print hoga");
        
        funcPrint1(st, end, arr);


    }

    public static void funcEntry(int s,int en,int []arr){
       if(s == en) return ;
       Scanner sc=new Scanner(System.in);

       arr[s] = sc.nextInt();
       funcEntry( s+1, en, arr);
    }
     
     public static void funcPrint1(int s,int en,int []arr){
          if(s == en) return ;
        
          System.out.println(arr[s]+"_");
 
          
          funcPrint1( s+1, en, arr);
     }

}
