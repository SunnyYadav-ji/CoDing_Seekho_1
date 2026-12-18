import java.io.IOException;

public class Execption3 {
    public static void main(String[] args) throws IOException
    {
 
        try
        {

            throw new IOException();
        }
        catch(IOException i1)
        {
          System.out.println(i1.getMessage());
        }


        
        
       
        
      

    }
}
