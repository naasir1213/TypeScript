let employeeName:string="Zaid";
const employeeId:number=35;
let employeeStatus:boolean=true;
const employeeDepartment="Quality Engineering";
let employeeInformation:any="Naasir";
     employeeInformation=35;
     employeeInformation=true;
let apiResponse:unknown="SUCCESS";
console.log("Employee Name:",employeeName);
console.log("Employee ID:",employeeId);
console.log("Employee Status:",employeeStatus);
console.log("Department:",employeeDepartment)
if(typeof apiResponse==="string"){
    console.log(apiResponse.toUpperCase());
}
function displayEmployee():void{
    console.log("Welcome to Employee");
}

displayEmployee();