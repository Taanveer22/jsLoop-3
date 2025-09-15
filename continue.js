// ex 01
for(let i = 1; i<= 10; i++){
  if(i % 2 === 0){
    continue;
  }
  console.log(i);
}
console.log('after continue statement');

for(let j = 11; j>= 1; j--){
  if(j % 2 === 1){
    continue;
  }
  console.log(j);
}
console.log('after continue statement');