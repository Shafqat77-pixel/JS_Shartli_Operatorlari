// ---M1---
// let a = 1
// let b = 2
// let c = 3

// if (a > b && a < c) {
//     console.log(`Ortacha son bu ${a}`)
    
// } else if (b > a && b < c) {
//     console.log(`Ortacha son bu ${b}`);
// } else {
//     console.log(`Ortacha son bu ${c}`);
// }





// ---M2---
// let a = 5
// let b = 5
// let d = 8

// if (a === b || a === d || d === b) {
//     console.log("Teng yonli uchburchak")
    
// }





// ---M3---
// let a = 1
// let b = -3
// let c = 2
// let d = b * b - 4 * a * c

 
// if (d > 0) {
//     console.log(`2-ta ildiz`)
    
// } else if (d === 0) {
//     console.log("Bitta ildiz")
    
// } else {
//     console.log("Ildiz yo'q");
    
// }





// ---M4---
// .........





// ---M5---
// let yil = 1900
// if (yil % 4 === 0 && yil % 100 !==0 || yil % 400 === 0) {
//     console.log("Kabilsa yili");
    
// } else {
//     console.log("Kabilsa yili emas");
    
// }




// ---M6---
// let kWh = 250;
// let total;
// if (kWh <= 100) {
//   total = kWh * 450;
// } else if (kWh <= 200) {
//   total = 100 * 450 + (kWh - 100) * 600;
// } else {
//   total = 100 * 450 + 100 * 600 + (kWh - 200) * 800;
// }
// console.log(total + " so'm"); 



// ---M7---
// {
//   let salary = 5000000;
//   let net;
//   if (salary <= 3000000) {
//     net = salary;                
//   } else if (salary <= 7000000) {
//     net = salary - salary * 0.12; 
//   } else {
//     net = salary - salary * 0.18; 
//   }
//   console.log(net + " so'm"); 
// }

// ---M8---
// {
//   let amount = 120000;
//   let km = 18;
//   let price;
//   if (amount > 200000) {
//     price = 0; // bepul
//   } else if (km <= 5) {
//     price = 10000;
//   } else if (km <= 15) {
//     price = 20000;
//   } else {
//     price = 20000 + (km - 15) * 1500;
//   }
//   console.log(price + " so'm"); 
// }

// ---M9---
// {
//   let weight = 72;
//   let height = 1.75;
//   let bmi = weight / (height * height);
//   let holat;
//   if (bmi < 18.5) {
//     holat = "Vazn yetishmovchiligi";
//   } else if (bmi < 25) {
//     holat = "Me'yoriy vazn";
//   } else if (bmi < 30) {
//     holat = "Ortiqcha vazn";
//   } else {
//     holat = "Semizlik";
//   }
//   console.log(holat + " (" + bmi.toFixed(2) + ")"); 
// }

// ---M10---
// {
//   let hours = 5;
//   let total;
//   if (hours <= 1) {
//     total = 0; 
//   } else if (hours <= 3) {
//     total = (hours - 1) * 5000;
//   } else {
//     total = 2 * 5000 + (hours - 3) * 8000;
//   }
//   if (hours > 10) {
//     total = total * 0.9; 
//   }
//   console.log(total + " so'm"); 
// }