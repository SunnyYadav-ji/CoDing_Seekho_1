import java.util.Scanner;

 class Account {
       private int bal;
       Account(int b){
        bal=b;
       }
     public boolean isSufficientBal(int wb)
       {
          if(bal >=wb){
            return true;
          }
          else{
            return false;
          }
       }

     public void withdrw(int wb)
       {
         bal=bal-wb;
          System.out.println("Withdrawl Amount is :"+wb);
          System.out.println("Your current Balance is :"+bal);
       }
    
}

/**
 * Customer
 */
 class Customer extends Thread 
 {
  private String name;
  private  Account a1;
  public  Customer(String s1,Account a1)
  {
    name = s1;
    this.a1=a1;
  }

  public void run()
 {
    Scanner s1=new Scanner(System.in);

    synchronized(a1){
      System.out.print(name+" Enter amount to withdraw :");
      int wb=s1.nextInt();
       
      if(a1.isSufficientBal(wb)){
            a1.withdrw(wb);
      }
      else{
         System.out.println("Insufficient Balance :");
      }
    }
       
    
     
  }

 }

public class Sync1 {
    public static void main(String[] args) {
        
       Account a1=new Account(5000);
       Customer c1=new Customer("Raj",a1);
       Customer c2=new Customer("Simran",a1);
       c1.start();
       c2.start();



    }
}
