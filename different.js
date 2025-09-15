// give me the list of numbers from 1 to 30 divisible by 5
for(let i = 1; i <=30 ; i++){
  console.log(i);
  if(i % 5 === 0){
    console.log('divisible by 5 ', i);
  }
}

// give me the list of numbers from 1 to 30 divisible by 5 or 3
for(let i = 1; i<= 30; i++){
  console.log(i);
  if(i % 5 === 0 || i % 3 === 0){
    console.log('divisible by 5 or 3 ', i);
  }
}

// give me the list of numbers from 1 to 30 divisible by 5 and 3 both
for(let i = 1 ; i<=30; i++){
  console.log(i);
  if(i % 5 === 0 && i % 3 === 0){
    console.log('divisible by 5 and 3 both ', i);
  }
}

// give me the total of numbers from 1 to 30 divisible by 3 
let total = 0;
for(let i = 1; i<=30; i++){
  console.log(i);
  if(i % 3 === 0){
    console.log('divisible by 3 ', i);
    total = total + i;
    console.log('total ', total);
  }
}

console.log('final total is : ', total);