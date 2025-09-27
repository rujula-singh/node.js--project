const names = require('./2-names');
const sayHi = require('./3-utilis');
//console.log(names)
const data = require('./4-alternative-flavor')
require('./5-mind-grenade')

sayHi('susan')
sayHi(names.john)
sayHi(names.peter)

const path = require('path');

console.log(path.sep)

const filePath = path.join('/content','subfolder','test.txt')
console.log(filePath)

const base = path.basename(filePath)
console.log(base)

const absolute = path.resolve(__dirname,'content','subfolder','test.txt');
console.log(absolute)
