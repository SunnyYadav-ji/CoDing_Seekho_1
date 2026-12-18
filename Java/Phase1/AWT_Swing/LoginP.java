import java.awt.*;
import java.awt.event.*;
import javax.swing.*;

class LoginP extends JFrame
{    
    JLabel l1,l2,l3,l4;
	JTextField t1,t2;
	JButton b1,b2,b3;
	
    LoginP(String s1){
        super(s1);
    }
    LoginP(){
        
    }

    void setComponentts()
    {
     
	  l1=new JLabel("LOGIN");
	  l2=new JLabel("Username");
	  l3=new JLabel("Password");
	  l4=new JLabel();
	  t1=new JTextField();
	  t2=new JTextField();
	  b1=new JButton("Sign in");
	  b2=new JButton("Clear");
	  b3=new JButton("Add");
	  setLayout(null);
	  l1.setBounds(200,50,100,30);
	  l2.setBounds(100,200,100,30);
	  l3.setBounds(100,350,100,30);
	  l4.setBounds(100,600,100,30);
	  t1.setBounds(400,200,100,30);
	  t2.setBounds(400,350,100,30);
	  b1.setBounds(200,500,100,30);
      b2.setBounds(350,500,100,30);  
	  b3.setBounds(500,500,100,30);
	  
	  add(l1);
	  add(l2);
	  add(l3);
	  add(l4);
	  add(t1);
	  add(t2);
	  add(b1);
	  add(b2);
	  add(b3);
	  
	  
	  
	  b1.addActionListener(new Log());
	  b2.addActionListener(new Clear());
      b3.addActionListener(new Add());
      b3.addMouseListener(new Mou());

 
	 
    }

    public static void main(String[] args) 
    {
        
      LoginP  p1=new LoginP("Welcome To Coding Seekho");
       p1.setVisible(true);
       p1.setSize(700,700);
	   p1.setComponentts();
       p1.setDefaultCloseOperation(JFrame.EXIT_ON_CLOSE);

    }
	
	class Log implements ActionListener
	{
		public void actionPerformed(ActionEvent e1) 
		{
			String s1=t1.getText();
			String s2=t2.getText();
			if(s1.equals("admin") && s2.equals("12345") )
			{
				l4.setText("Login Succesful");
				
			}
			else
			{
				l4.setText("Login UnSuccesful");
			}
			
			
		}
	}
	
	class Clear implements ActionListener
	{
		public void actionPerformed(ActionEvent e1) 
		{
			t1.setText("");
			t2.setText("");
			l4.setText("");
			
			
		}
	}
	
	class Add implements ActionListener
	{
		public void actionPerformed(ActionEvent e1) 
		{
			  try
			  {
				 int x=Integer.parseInt(t1.getText());
			     int y=Integer.parseInt(t2.getText());
			    int z=x+y;
			
			    l4.setText("Addition is"+z);
			  }
			  catch(Exception e2)
			  {
				  l4.setText("Wrong Input");
			  }
			
		}
	}
	
	class Mou implements MouseListener
	{
	  public void mouseExited(MouseEvent e1)
		{
			
		}	
			
		public void mouseEntered(MouseEvent e2)
		 {
		    Cursor c1=new Cursor(Cursor.CROSSHAIR_CURSOR);
			b3.setCursor(c1);
		 }	
		 
		public void mouseReleased(MouseEvent e3)
         {
			
         }	

         public void mousePressed(MouseEvent e4)
		 {
			 
			 b3.setBackground(Color.RED);
			 
		 }			 
		 
		 public void mouseClicked(MouseEvent e5)
		 {
			 
		 }	 
		
	}
	
	
}