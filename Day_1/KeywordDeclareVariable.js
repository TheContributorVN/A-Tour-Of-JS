console.log("Learn about var - let - const keyword in JS");

/* -------------------------------------------------------------- */

// # let : Sử dụng để khai báo một biến có thể được gán lại giá trị

let score = 9.5;
console.log(score);
score = 10;
console.log(score);

// # const : Sử dụng để khai báo một biến không thể thay đổi gía trị sau khi gán giá trị
// Luôn phải gán giá trị cho biến được khai báo bằng từ khoá const khi mà khai báo biến

const PI = 3.14152;
// PI = 3.13153; -> Error
console.log(PI);

// # var: Từ khoá được dùng để khai báo biến trước ES6 về cơ bản hoạt động như let nhưng có một số
// vấn đề liên quan đến phạm vi sẽ tìm hiểu sau
// Không nên dùng var nữa kể từ ES6 thay vào đó là nên dùng let và const
