// map = Automatically return krta hai value ko agr hum scope ke ander likhe tb return krna pdega

const myNums = [1,2,3,4,5,6,7,8,9,10]

// const nums = myNums.map( (num) => { return num + 10} )

// console.log(nums)

//CHAINING

const newNums = myNums
.map( (num) => num * 10)
.map( (num)=> num + 10 )
.filter( (num) => num >=40)

console.log(newNums)