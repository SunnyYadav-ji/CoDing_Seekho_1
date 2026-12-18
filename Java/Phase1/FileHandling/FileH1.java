import java.io.*;
class FileH1
{
   public static void main(String args[])throws IOException
   {
   
     
	 FileOutputStream f1=new FileOutputStream("b.txt",true);
	 String s1="Akurdi";
	 
	 char ch[]=s1.toCharArray();
	 for(int i=0;i<ch.length;i++){	 
	   f1.write(ch[i]);
	 }
	 
	 f1.close();
	 
	 /*FileInputStream f2=new FileInputStream("b.txt");
	 
	 int k;
	 while((k=f2.read())!=-1)
	 {
	 System.out.print((char)k); 
	 }*/
	 
	 //File f1=new File("b.txt");
	 /*f1.createNewFile();
	 System.out.println(f1.canWrite());
     System.out.println(f1.exists());
     System.out.print(f1.length());  */
	 
	 
   }
}