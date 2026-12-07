let employeeName:string="Mohammad";
let employeeAge:number=30;
let isActive:boolean=true;
let employeeDetails:any="Naasir";
let apiResponse:unknown="success";
 employeeDetails=25;
 console.log("Employee Name:",employeeName);
 console.log("Employee Age:",employeeAge);
 console.log("Employee Active:",isActive);
 if(typeof apiResponse==="string"){
    console.log("API Response:",apiResponse.toUpperCase());
 }

 console.log("***************")

 //Real World example
 let response:unknown={
    name:"Naasir",
    age:35
 };
 //Before accessing the employee name, we should validate the response structure.
 if(typeof response==="object" && response!==null && "name" in response){
    console.log(response.name);
 }
 console.log("*************")
 /*
 const: Once a variable is declared using const, we cannot reassign it or redeclare it in the same scope.
let: We can reassign its value, but we cannot redeclare it in the same scope.
const prevents reassignment, but it does not make objects or arrays immutable.
*/
//Example
const employee={

    name:"Nouman"

};
employee.name="Mohammad"
console.log(employee)
//The object property can change, but the employee variable cannot be assigned a completely new object.

/*
null and undefined
null --> undefined--> void
Type-->Meaning -->	Example
null-->	Intentionally empty value	let name = null
undefined-->	Value not assigned	let age: number \| undefined
void-->	Function does not return a value	function greet(): void
*/

//Example-undefined
let employeeNamee:string|undefined;
console.log(employeeNamee);

//Example-null
let employe:string|null=null;
console.log(employe);

//Example-void
function greet():void{
console.log("Welcome to TypeScript");
}
greet();

/*
Difference between null and undefined
null: We intentionally assign an empty value.
undefined: A variable has not been assigned a value.
let employeeName: string | null = null;
let employeeAge: number | undefined;
console.log(employeeName); // null
console.log(employeeAge);  // undefined