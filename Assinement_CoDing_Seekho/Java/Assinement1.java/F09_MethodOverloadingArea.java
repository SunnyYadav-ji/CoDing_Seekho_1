public class F09_MethodOverloadingArea {
    static void area(int side){
         System.out.println("Area of Circle = "+side*side);
    }
    static void area(int length,int breadth){
       System.out.println("Area of Circle = "+length*breadth);
    }
    static void area(double radius){
      System.out.println("Area of Circle = "+3.14*radius*radius);
    }

    public static void main(String[] args) {
        area(5.00);
        area(5,10);
        area(5);

    }
}
