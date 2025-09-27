
//console.log(__dirname);
// setTimeout(()=>{
//     console.log('hello world')
// },1000)

// setInterval(()=>{
//     console.log('hey there!')
// },1000)

//Modules --> Encapsulated code (only share minimum)
//local
const secret = 'SUPER SECRET'
//share
const john = 'john'
const peter = 'peter'

console.log(module)
module.exports = {john,peter}
