import java.util.Scanner; 

public class PrimeSumArray {
         static  int sumCal = 0;  
     
      public static void main(String[] args) {
        Scanner sc=new Scanner(System.in);

        System.out.print("Size of array:");
        int l=sc.nextInt();

        int []arr = new int[l];
        int st=0;
        int end=l;

        System.out.print("Now Enter"+l+"Elements in array");
        funcEntry(st,end,arr);
        
        
        primeSumFinder(st,end,arr);

        System.out.println("Sum = "+sumCal);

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

    public static void primeSumFinder(int s,int en,int []arr) {
      if(s==en) return ;

      if(checkPrime(arr[s])){
        System.out.println("yes");
        sumCal+=arr[s];
        }
      else{
        System.out.println("no");
        }
       primeSumFinder( s+1, en, arr);
        
    }


    public static boolean checkPrime(int x) {
        
        for(int i=2;i*i<=x;i++){
           if(x%i==0) return false;
           
        }
        return true;

    }


    }   
