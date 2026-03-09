sum=0
for(let i=1; i<=20 ; i++){
if(i%2==0){
console.log(i);
}
else{
sum+=i;
}
}
let media = sum/10
console.log(`La media dei numeri dispari è ${media}`);
