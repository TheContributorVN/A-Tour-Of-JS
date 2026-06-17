console.log("Learn Data Types");

/* ------------------------------ */

// Trong JS thì có 2 loại kiểu dữ liệu là Object Type và kiểu nguyên thuỷ
// Trước tiên cần nắm về kiểu dữ liệu nguyên thuỷ trong JS
// Trong Js thì có 7 kiểu dữ liệu nguyên thuỷ là:
// + Boolean
// + Number
// + String
// + Undefined
// + Null
// + Symbol
// + Big Int
/* ------------------------------ */

// # Number: Kiểu dữ liệu số dùng để biểu diễn cho số nguyên và số thực trong JS
// let intNumber = 10;
// let floatNumber = 10.5;
// console.log(intNumber, floatNumber);

// # String: Kiểu dữ liệu dùng để biểu diễn các gía trị chuỗi kí tự trong JS
// String được đặt trong cặp dấu nháy '' hoặc ""
// let string = "String Data Type";
// console.log(string);

// # Boolean: Kiểu dữ liệu biểu diễn giá trị logic đúng hoặc sai trong JS
// Chỉ có thể là 1 trong 2 giá trị là true hoặc false

// let isLikeJs = true;
// console.log(isLikeJs);

// # Undefined: Kiểu dữ liệu biểu diễn cho một biến được khai báo nhưng chưa được gán gía trị

// let undefinedVariable;
// console.log(undefinedVariable);

// # Null: Giá trị mặc định được dùng để biểu diễn cho một giá trị không có dữ liệu trong JS
// let nullVariable = null;
// console.log(nullVariable);

// # Symbol: Được định nghĩa trong ES5 dùng để biểu diễn một giá trị duy nhất và không thể thay đổi
// trong JS
// let symbolVariable = Symbol("Symbol");
// console.log(symbolVariable);

// # Big Int: Được định nghĩa trong ES2020 dùng để biểu diễn các sô nguyên lớn mà kiểu Number không thể
// biểu diễn được trong JS
// let bigIntVariable = 999999999999999999999999999999999;
// console.log(bigIntVariable);

// Dynamic Typing trong JS
// Trong Javascript khi khai báo một biến thì ta không cần phải xác định kiểu dữ liệu cho biến đó mà
// JS sẽ tự nhận diện kiểu của biến khi một giá trị được lưu vào biến
// Trong JS thì giá trị có kiểu chứ không được hiểu theo nghĩa là biến có kiểu tức là ta nên hiểu là
// giá trị có kiểu và biến chỉ lưu trữ giá trị có kiểu đó

/* ---------------------------------- */

// # Comment in JS
// Khi ta comment một dòng mã hoặc một đoạn mã thì JS sẽ bỏ qua và không thực thì các dòng lệnh đó
// Có 2 kiểu comment trong JS là:
//      + Comment một dòng lệnh sử dụng //
//      + Comment nhiều dòng với các dòng nằm trong cặp dấu này /**/

/* ---------------------------------- */

// # Kiểm tra kiểu của giá trị được lưu trong biến
// Sử dụng toán tử typeof <Gía trị/ Biến>

console.log(typeof "Diễm");
