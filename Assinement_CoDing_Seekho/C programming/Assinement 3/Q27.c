#include<stdio.h>

int main(){
	int n;
	printf("Enter a Size :");
	scanf("%d",&n);
	
	for(int i=1;i<=n;i++){
		for(int j=1;j<=i;j++){
			
		if(i%2==0){	
		 printf("%d",j);
		}
		if(j%2==1){
		 printf("*");
		}
    	}
    	printf("\n");
	}
	
	return 0;
}