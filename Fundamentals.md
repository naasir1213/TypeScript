What is TypeScript?
TypeScript is a programming language developed by Microsoft. It is built on top of JavaScript and adds features such as static typing.

In simple terms:
- JavaScript allows variables to hold different types of values.
- TypeScript allows you to define what type of value a variable should hold.
- TypeScript identifies many programming mistakes before your code executes.
- TypeScript code is compiled into JavaScript before execution.

Example:

JavaScript:

let age=30;
age="Thirty" //Allowed

TypeScript:

let age:number=30;
age="Thirty" ->Type error

Why do we need TypeScript for Playwright?
Imagine we are developing a Playwright automation framework with 100 TestCases

We might have:
-->Multiple page objects.
-->Reusable functions.
-->Test data.
-->API response objects.
-->Fixtures.
-->Authentication details.

Without Proper Types,Incorrect values will travel through our application and create difficult to debug problems
Typescript helps catches of these issues easier.

JavaScript vs TypeScript

Feature -->	JavaScript -->	TypeScript
Typing  -->	Dynamic	   -->  Static type checking
Type annotations-->	No	-->Yes
Compilation-->	Not required	-->Transpilation to JS
Interfaces	-->No native interfaces-->	Yes
Type checking	-->Mostly runtime -->	Mostly development/compile time
Error detection	-->Often runtime	-->Many errors caught earlier

TypeScript architecture
Understand this flow carefully.
TypeScript source file

app.ts

TypeScript Compiler (tsc)

Type checking + JavaScript generation

JavaScript output
app.js

JavaScript Runtime

Node.js or browser

Program execution

Remember these three terms:
1. .ts – TypeScript source file.
2. tsc – TypeScript compiler.
3. .js – JavaScript output file.

Variables and datatypes
JavaScript and TypeScript both supports:
->let
->Const
->var
Keyword	Description

let ->	Value can be reassigned
const -> 	Cannot be reassigned
var	-> Function-scoped; older declaration style

TypeScript
-------------
let employeeName="Naasir"
empoloyeeName="Mohammad"

const employeeId=101;
//employeeId=102; //Error

 Type annotation
 -----------------
 A type annotation explicitly tells typescript what type of value a variable should hold
 
 Syntax:
 ---------
 let variablename:datatype=value;

 Examples:

 let employeeName:String="Naasir";

 let employeeAge:number=35;
 
 let isEmployeeActive:boolean=true;

 What happens when we assign the wrong type?
 let employeeAge:number=35
 employeeAge="ThirtyFive";  //Here we will get the Type error

 Type Inference
 --------------
 let employeeName="Naasir";
 let employeeAge=35;
 let isActive=true;

 We haven't explicitly declared the datatype of a variable
 so It automatically infers them from the assigned values.
--------------------------------------------------------------------
 What is the difference between Type annotation and Type inference?
 --------------------------------------------------------------------
->Type annotation:We explicitly specify the type
->Type inference:Typescript automatically determines the type

