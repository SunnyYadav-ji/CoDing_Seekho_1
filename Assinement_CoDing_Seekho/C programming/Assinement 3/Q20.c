#include<stdio.h>

int main(){
	int n;
	printf("Enter the Size :");
	scanf("%d",&n);
	
	for(int i=1;i<=n;i++){
		for(int j=n-i;j>=1;j--){
			printf(" ");
		}
		for(int j=0;j<i;j++){
			printf("%c",'A'+j);
		}
		printf("\n");
	}
	
	return 0;
	
}