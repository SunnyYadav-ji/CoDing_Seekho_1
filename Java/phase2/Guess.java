import java.util.Scanner;

public class Guess {
    public static void main(String[] args){
        int n = 76;
        Scanner sc = new Scanner(System.in);
        
        while(true){
            int guess = sc.nextInt();
            int y = sc.nextInt();

            if(n == guess){
                System.out.println("we won the game"+" "+y);
                break;
            }
            else if(n > guess){
               System.out.println("Increase your number"+" "+y);
            }
            else{
               System.out.println("Decrease your number"+" "+y);
            }

        }

    }
}
