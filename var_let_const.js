
// Đoạn 1
// console.log(x); // Dự đoán: undefined (hoisting)
var x = 5;

// Đoạn 2
// console.log(y); // Dự đoán: ReferenceError (TDZ)
let y = 10;

// Đoạn 3
const z = 15;
// z = 20; // Dự đoán: TypeError (không thể gán lại cho const)
console.log(z);

// Đoạn 4
const arr = [1, 2, 3];
arr.push(4);
console.log(arr); // Dự đoán: [1, 2, 3, 4]

// Đoạn 5
let a = 1;
{
    let a = 2;
    console.log("Trong block:", a); // Dự đoán: 2
}
console.log("Ngoài block:", a); // Dự đoán: 1
