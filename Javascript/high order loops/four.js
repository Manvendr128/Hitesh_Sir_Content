// FOR EACH = koi bhi return nhi krta hai

// const coding = ["js","cpp","java","ruby"];

// const values = coding.forEach((item)=>{
//   // console.log(item);
//   return item
// })

// console.log(values); // undefined de rha hai

//FILTER  = Value return krta hai

const myNums = [1,2,3,4,5,6,7,8,9,10];

// const newNums = myNums.filter( (num) => num > 4)

const newNums = myNums.filter( (num) => {
  return num > 4
}) // scope use return keyword use krna pdega

console.log(newNums);

const nums = []

myNums.forEach( (num) => {
  if(num > 4){
    nums.push(num)
  }
})

console.log(nums)

