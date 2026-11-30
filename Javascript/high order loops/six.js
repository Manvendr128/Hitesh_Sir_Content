//Reduce Method (MDN)

const myNums = [1,2,3,4]

const intialValue = 0;

const total = myNums.reduce((acc,currval) => 
  {
  console.log(`acc : ${acc} and currval :${currval}`)
  acc + currval 
},0)

console.log(total)

