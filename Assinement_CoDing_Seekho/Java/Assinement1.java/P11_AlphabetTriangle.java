public class P11_AlphabetTriangle {
    public static void main(String[] args) {
        int n=5;

        for(int i=1;i<=n;i++){
            for(char j='A';j<=(char)('A'-1+i);j++){
             System.out.print(j+" ");
            }
            System.out.println();
        }
        

    }
}
