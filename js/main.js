

/// Some

// 1.

// const emails = [
//     {id:1, name:"Dilshod", email:"dilshod@email.com"},
//     {id:1, name:"Maxmud", email:"maxmud@email.com"},
//     {id:1, name:"Alisher", email:"alisher@email.com"},
//     {id:1, name:"Murod", email:"murod!email.com"},
// ]
// const res = emails.some(emails => !emails.email.includes("@"))
// console.log(res);

// 2.

// const year = [
//     {id:1, name:"O'tkan kunlar", years:"1994"},
//     {id:1, name:"Kecha va Kunduz", years:"1999"},
//     {id:1, name:"Yulduzli tunlar", years:"1978"},
//     {id:1, name:"Qizil Tabletka", years:"1998"},
// ]
// const res = year.some(year => year.years < 1990)
// console.log(res);

// 3.

// const list = [
//     {id:1, day:1, temp:10},
//     {id:2, day:2, temp:80},
//     {id:3, day:3, temp:-20},
// ]
// const res = list.some(list => list.temp > 40)
// console.log(res);

// 4.

// const orders = [
//     {id:1, name:"Non", price:200, pay:false},
//     {id:1, name:"rolton", price:50, pay:true},
//     {id:1, name:"chokokrem", price:25, pay:true},
// ]
// const res = orders.some(orders => orders.pay == true)
// console.log(res);

// 5.

// const massage = [
//     {id:1, matn:"fase", langiz:55},
//     {id:1, matn:"lage", langiz:150},
//     {id:1, matn:"book", langiz:98},
// ]
// const res = massage.some(massage => massage.langiz > 100)
// console.log(res);

// Every

// 1.

// const emails = [
//     {id:1, name:"Dilshod", email:"dilshod@email.com"},
//     {id:1, name:"Maxmud", email:"maxmud@email.com"},
//     {id:1, name:"Alisher", email:"alisher@email.com"},
//     {id:1, name:"Murod", email:"murod!email.com"},
// ]
// const res = emails.every(emails => emails.email.includes("@"))
// console.log(res);

// 2.

// const car = [
//     {id:1, name:"monza", year:2016},
//     {id:1, name:"matiz", year:2006},
//     {id:1, name:"orlando", year:2013},
// ]
// const res = car.every(car => car.year > 2010)
// console.log(res);

// 3.

// const orders = [
//     {id:1, name:"Non", price:200, pay:false},
//     {id:1, name:"rolton", price:50, pay:true},
//     {id:1, name:"chokokrem", price:25, pay:true},
// ]
// const res = orders.every(orders => orders.pay == true)
// console.log(res);

// 4.

// const book = [
//     {id:1, saxifa:500},
//     {id:2, saxifa:450},
//     {id:3, saxifa:98},
//     {id:4, saxifa:102},
// ]
// const res = book.every(book => book.saxifa > 100)
// console.log(res);

// 5.

// const massage = [
//     {id:1, matn:"fase", langiz:55},
//     {id:1, matn:"mouse", langiz:150},
//     {id:1, matn:"ir", langiz:98},
// ]
// const res = massage.every(massage => massage.matn.length > 3)
// console.log(res);

// Filter

// 1.

// const bal = [
//     {id:1, name:"alisher", balls:75},
//     {id:2, name:"dilshod", balls:95},
//     {id:3, name:"maxmud", balls:81},
// ]
// const res = bal.filter(bal => bal.balls > 80)
// console.log(res);

// 2.

// const price = [
//     {id:1, name:"non", price:101},
//     {id:1, name:"rolton", price:98},
//     {id:1, name:"nok", price:100},
// ]
// const res = price.filter(price => price.price >= 100)
// console.log(res);

// 3.

// const age = [
//     {id:1, name:"Dilshod", age:17},
//     {id:2, name:"Alisher", age:18},
//     {id:3, name:"Feruza", age:13},
// ]
// const res = age.filter(age => age.age < 18)
// console.log(res);

// 4.

// const orders = [
//     {id:1, done:false},
//     {id:2, done:true},
//     {id:3, done:false},
// ]
// const res = orders.filter(orders => orders.done == false)
// console.log(res);

// 5.

// const orders = [
//     {id:1, soz:"salom"},
//     {id:2, soz:"valeykum"},
//     {id:3, soz:"kechirasiz"},
// ]
// const res = orders.filter(orders => orders.soz.length > 5)
// console.log(res);

// 6.

// const car = [
//     {id:1, name:"monza", year:2015}
//     {id:2, name:"onix", year:2018}
//     {id:3, name:"orlando", year:2015}
// ]
// cosnt res = car.filter(car => car.year == 2015)
// console.log(res);

// 7.

// const list = [
//     {id:1, day:1, temp:10},
//     {id:2, day:2, temp:0},
//     {id:3, day:3, temp:-20},
// ]
// const res = list.filter(list => list.temp < 0)
// console.log(res);

// 8.

// const year = [
//     {id:1, name:"O'tkan kunlar", years:"1994"},
//     {id:2, name:"Kecha va Kunduz", years:"1999"},
//     {id:3, name:"Yulduzli tunlar", years:"2001"},
//     {id:4, name:"Qizil Tabletka", years:"200"},
// ]
// const res = year.filter(year => year.years < 2000)
// console.log(res);

// 9.

// const orders = [
//     {id:1, name:"Non", price:2000000},
//     {id:2, name:"rolton", price:1500000},
//     {id:3, name:"chokokrem", price:250000},
// ]
// const res = orders.filter(orders => orders.price > 1000000)
// console.log(res);

// 10.

// const emails = [
//     {id:1, name:"Dilshod", email:"dilshod@email.com"},
//     {id:1, name:"Maxmud", email:"maxmud@email.com"},
//     {id:1, name:"Alisher", email:"alisher@gmail.com"},
//     {id:1, name:"Murod", email:"murod@gmail.com"},
// ]
// const res = emails.filter(emails => emails.email.includes("gmail"))
// console.log(res);    