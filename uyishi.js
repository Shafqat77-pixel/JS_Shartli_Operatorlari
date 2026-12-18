
// uyishi-1
// let a = 5;
// let b = 10;
// if (a > 3 && b < 5) {
//   console.log("A");
// } else {
//   console.log("B");
// }


// uyishi-2
// let x = 7;
// if (x > 5 || x < 0) {
//   console.log("1");
// }
// if (!(x > 5)) {
//   console.log("2");
// } else {
//   console.log("3");
// }


// uyishi-3
// let temp = 25;
// if (temp < 0) {
//   console.log("Muz");
// } else if (temp < 15) {
//   console.log("Sovuq");
// } else if (temp < 30) {
//   console.log("Iliq");
// } else {
//   console.log("Issiq");
// }


// uyishi-4
// console.log(!true || false && true);          
// console.log(10 >= 10 && 5 !== "5");           
// console.log(!(3 > 2) || (4 < 1 || 2 === 2));  



// uyishi-5
let number = 5; 
if (number > 0) {
  console.log("Musbat");
} else if (number < 0) {
  console.log("Manfiy");
} else {
  console.log("Nol");
}

// uyiishi-6
let score = 95; 
if (score < 0 || score > 100) {
  console.log("Noto'g'ri ball");
} else if (score >= 90) {
  console.log("A");
} else if (score >= 80) {
  console.log("B");
} else if (score >= 70) {
  console.log("C");
} else if (score >= 60) {
  console.log("D");
} else {
  console.log("F");
}

// uyishi-7
let age = 18;
let hasTicket = true;
if (age >= 16 && hasTicket) {
  console.log("Xush kelibsiz");
} else if (!hasTicket) {
  console.log("Chipta kerak");
} else {
  console.log("Yosh yetarli emas");
}



// uyishi-8
let day = "Saturday";
let isHoliday = false;
if (day === "Saturday" || day === "Sunday" || isHoliday) {
  console.log("Dam olish kuni");
} else {
  console.log("Ish kuni");
}

// uyishi-9
let username = "ali";
let password = "abc12345";
if (password.length >= 8 && password !== username && password !== "12345678") {
  console.log("Parol qabul qilindi");
} else {
  console.log("Parol zaif");
}







// uyishi-11: Ikki xato
// Xato 1: shartda "=" (qiymat berish) o'rniga "===" (solishtirish) kerak.
// Xato 2: "||" o'rniga "&&" kerak, chunki yosh ham, guvohnoma ham bo'lishi shart.
// (Qo'shimcha: if blokidan keyingi ";" olib tashlanadi, aks holda else xato beradi.)
{
  let age = 20;
  let hasLicense = true;
  if (age >= 18 && hasLicense === true) {
    console.log("Haydash mumkin");
  } else {
    console.log("Haydash mumkin emas");
  }
}
