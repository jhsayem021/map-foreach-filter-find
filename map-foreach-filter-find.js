const users = [
    { id: 1, name: 'Alice', age: 28 },
    { id: 2, name: 'Bob', age: 34 },
    { id: 3, name: 'Charlie', age: 22 },
    { id: 4, name: 'David', age: 19},
    { id: 5, name: 'Eve', age: 25 },
    { id: 6, name: 'Frank', age: 30 }
]
// map to get an array of user any keys values operations or somthing else
const userNames = users.map(user => user.name) 
console.log('User Names:', userNames)

// filter to get users using specific condition and give an array of objects.
const adultUsers = users.filter(user => user.age >= 23)
console.log('Adult Users:', adultUsers)

// forEach to iterate over each user and print their details
users.forEach(user => {
    console.log(`User ID: ${user.id}, Name: ${user.name}, Age: ${user.age}`)
})  

// find to get a specific first one data from array
const userCharlie = users.find(user => user.name === 'Charlie')
console.log('Found User:', userCharlie)