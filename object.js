// 1. creare an object named student with properties name, age, course, and marks, Display all the property values using a loop.
let student={
    name:"mounika",
    age:18,
   course:"ECE",
    marks:88,
}
console.log(student);
console.log(student.age);
console.log(student.name);
console.log(student.course);
console.log(student.marks);

// 2. Create an object named employee with properties id, name, and salary, Add a new property called department update the salary, and display the updated object.
let employee={
    id:1613,
    name:"Pandu" ,
    salary:40000,
}
employee.department='HR';
employee.salary=80000;
console.log(employee);

//3. Create an object named student with properties name, age, and address. The address property should contain city,state,and pincode. Display the city and state. 
let student1={
    name:'mouni',
    age:44,
    address:{
        state:'telangana',
        city:'hyderabad',
        pincode:28766,
    }
}
console.log(student1.address.city);
console.log(student1.address.state);

//4. Create an object containing five subjects as keys and their marks as values. Find the highest and lowest marks.
    let subjects={
        maths:44,
        physics:88,
        chemistry:77,
        english:66,
        hindi:22,
       
    };
    let Marks=Object.values(subjects);

    console.log("highest:",Math.max(...Marks));
    console.log("lowest:",Math.min(...Marks));
    
//5. Create an object named product with properties productName, price, and quantity. Calculate the total cost and check whether the price property exists.
     let product={
        productname:"laptop",
        price:40000,
        quality:2,
     }
     let total=product.price+product.price;
     console.log("total cost:",total);
     console.log("price exists:","price" in product)

//6. Create an object with five employee names as keys and their salaries as values. Calculate the total salary of all employees.
       let employee={
        mouni:40000,
        pandu:30000,
        siri:88000,
        sandya:20000,
       }
       let total=employee.mouni+employee.pandu+employee.siri+employee.sandya;
       console.log("total salary:",total);

//7. Create an object named student with properties name, age, and course. Extract all values using object destructuring.
let student2={
    name:'mou',
    age:20,
    course:'python',
}
let {name,age,course}=student2;
console.log(age);
console.log(course);
console.log(name);

//8. Create an object containing five properties. Display all keys using Object.keys(), all values using Object.values(), and key-value pairs using Object.entries().
   let student4={
    name:"mouniiiiiiii",
    age:20,
    city:"hyderabad",
    branch:'ECE',
    marks:99,

   }
   console.log(student4);
   console.log(Object.keys(student4));
   console.log(Object.values(student4));
   console.log(Object.entries(student4));

//9. Create an object named calculator with two number properties and a method to perform addition, subtraction, multiplication, and division.
   let calculator={
    num1:20,
    num2:40,

    add:function()
    {
        return this.num1+this.num2;
    },
    sub:function()
   {
    return this.num1-this.num2;
   },
   mul:function()
   {
    return this.num1*this.num2;
   },
   div:function()
   {
    return this.num1/this.num2;
   }
}
console.log(calculator.add());
console.log(calculator.sub());
console.log(calculator.mul());
console.log(calculator.div());
    
// 10. Create an object named student with the following structure:
// - name
// - age
// - marks (nested object containing Python, JavaScript, and SQL marks) 
let student3={
    name:'moun',
    age:77,
    marks:{
        python:22,
        javascript:66,
        sql:88,
    }
}
console.log("name:",student3.name);
console.log("age:",student3.age);
console.log("python:",student3.marks.python);
console.log("javascript:",student3.marks.javascript);
console.log("sql:",student3.marks.sql);


