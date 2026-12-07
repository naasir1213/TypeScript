let employeeName:string="Naasir";
let employeeAge:number=35;
let employeeSalary:number=5000;
let isEmployeeActive:boolean=true;

console.log("Employee Name:", employeeName);
console.log("Employee Age:", employeeAge);
console.log("Employee Salary:", employeeSalary);
console.log("Employee Active:", isEmployeeActive);
console.log("**************")
//Type Inference
// let employename="Naasir";
// let employeAge=30;
// employename="Mohammad";
// //employeAge="Thirty";
// console.log(employename);
// console.log(employeAge);

let employeeeName:string="Zohaan";
employeeeName="Nouman"
const employeeId:number=5;
 
let experience:number=2;
experience=3;
let isActive:boolean=false;
const department="IT";
console.log(employeeeName);
console.log(employeeId);
console.log(experience);
console.log(isActive);
console.log(department);
console.log("**************")

//Any-Disables typescript's type checking for that variable

let employeeDetails:any="Naasir";
employeeDetails=35;
employeeDetails=true;
console.log(employeeDetails)
console.log("**************")

//Unknown-Unknown is a type-safe counterpart of any. You can assign any value to unknown,
//  but you cannot access any properties or methods on an unknown value without first asserting or narrowing its type.
//Unknown can hold any value,but Typescript requires we to check the type before performing operations that depend on it.
let employeeData:unknown="Naasir";
if (typeof employeeData==="string"){
    console.log(employeeData.toUpperCase());
}
/*
any vs unknown
Feature	any	unknown
Accepts any value	Yes	Yes
Type checking required before operations	No	Yes
Type safety	Low	Better
Recommended	Avoid where possible	Prefer when type is uncertain
Why should we prefer unknown over any?

Because unknown forces us to validate the data type before using the value, 
reducing unexpected errors.
*/
