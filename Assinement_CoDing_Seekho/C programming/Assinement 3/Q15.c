#include<stdio.h>

int main(){
	int n;
	printf("Enter the Size  :");
	scanf("%d",&n);
	
	for(int i=1;i<=n;i++){
		for(int j=n-i;j>=1;j--){
			printf(" ");
		}
		for(int j=1;j<=2*i-1;j++){
			if(j<=i){
			printf("%d",j);
			}
			
		}
		for(int j=2*i-1;j>=1;j--){
			if(j>i){
			printf("%d",j-i);
			}
			
		}
		printf("\n");
	}
	
	return 0;
	
}