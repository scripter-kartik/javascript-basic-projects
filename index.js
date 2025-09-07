//<!---While Loop---!>

// let loggedin = true;
// let username;
// let password;  

// do{
//     username = window.prompt(`Enter your username`)
//     password = window.prompt(`Enter your password`)

//     if(username === "myusername" && password === "mypassword"){
//         loggedin = true;
//         console.log(`You are logged in!`)
//     }
//     else{
//         console.log(`Invalid credemtials! please try again`);
//     }
// }while(!loggedin)

//<!---For Loop---!> 

// for(i = 1;i <= 20; i++){
//     if(i = 13){
//         continue;
//     }
//     else{
//         console.log(i)
//     }
// }

//<!---Number Guessing Game---!> 

// const minNum = 1;
// const maxNum = 100;
// const answer =  Math.floor(Math.random()*(maxNum - minNum + 1) + minNum);

// let attempts = 0;
// let guess;
// let running = true;

// while(running){
//     guess = window.prompt(`Guess a number between ${minNum} - ${maxNum}`);
//     guess = Number(guess);
//     if(isNaN(guess)){
//         window.alert(" please enter a valid number");
//     }
//     else if(guess < minNum || guess > maxNum)
//         window.alert(" please enter a valid number");
//     else{
//         attempts++
//         if(guess < answer){
//             window.alert(`TOO LOW! TRY AGAIN!`);
//         }
//         else if(guess > answer){
//             window.alert(`TOO HIGH! TRY AGAIN!`);
//         }
//         else{
//             window.alert(`CORRECT! the answer was ${answer}. It took you ${attempts} attempts`);
//             running = false;
//         }
//     }
// }  

//<!---Function---!>

// function HappyBirthday(username,age){
//     console.log(`Happy Birthday to you!`);
//     console.log(`Happy Birthday to you!`);
//     console.log(`Happy Birthday dear ${username}!`);
//     console.log(`Happy Birthday to you!`);
//     console.log(`You are ${age} years old!`)
// }

// HappyBirthday("kartik",18);
// HappyBirthday("Spongebob", 30);
// HappyBirthday("patrick", 37);

// function add(x,y){
//     return x + y 
// }
// function subtract(x, y){
//     return x - y
// }
// function multiply(x,y){
//     return x*y
// }
// function divide(x,y){
//     return x/y
// }
// function isEven(number){
   
//     return number % 2 === 0 ? true : false ;

// }
// function emailisvalid(email){
//     return email.includes("@") ? true : false
// }
// console.log(add(2,3));
// console.log(subtract(2,3));
// console.log(multiply(2,3));
// console.log(divide(2,3));
// console.log(isEven(16));
// console.log(emailisvalid(`fake@gamil.com`));  



//<!---Variable Scope---!>



// let x = 3

// function2()

// function function1(){
   
//     console.log(x);
// }

// function function2(){

//     console.log(x); 
// }

//<!---Array---!>
// let fruits = ["apple","orange","banana"];

// fruits.push("coconut");
// fruits.pop()
// fruits.unshift("mango");
// fruits.shift();

// console.log(fruits[0]);
// console.log(fruits[1]);
// console.log(fruits[2]);
// console.log(fruits[3]);

// let numOfFruits = fruits.length;
// console.log(numOfFruits)
// let index = fruits.indexOf("orange")
// console.log(index);

// for(let i=0;i < fruits.length ; i++){
//     console.log(fruits[i])
// }

// fruits.sort();

// for(let fruit of fruits){
//     console.log(fruit);
// }

//<!---Spread Operator---!>

// let numbers = [1,2,3,4,5]

// let maximum = Math.max(...numbers);
// console.log(maximum)
// let minimum = Math.min(...numbers);
// console.log(minimum)

// let username = "kartik agarwal";
// let letters = [...username].join("-");
// console.log(letters);

// let fruits = ["apple","orange","banana"];
// let vegetables = ["carrots","celery","potatoes"]
// let foods = [...fruits,...vegetables,"eggs","milk"];
// console.log(foods);


//<!---Rest parameters--!>



// function openFridge(...foods){
// console.log(...foods);
// }
// function getFoods(...foods){
//     return foods;
// }

// const food1 = "pizza";
// const food2 = "hamburger";
// const food3 = "hotdog";
// const food4 = "shushi";
// const food5 = "ramen";

// const foods = getFoods(food1,food2,food3,food4,food5);
// console.log(foods);

// function sum(...numbers){
//     let result = 0;
//     for(let number of numbers){
//           result += number;
//     }
//     return result;
// }

// function getAverage(...numbers){
//     let result = 0;
//     for(let number of numbers){
//           result += number;
//     }
//     return result/numbers.length; 
// }

// const total = getAverage(75,100,85,90,50);

// console.log(total);

// function combineString(...strings){
//     return strings.join(" ");
// }


// const fullName = combineString("Mr.","Spongebob","Squarepants","III")

// console.log(fullName);



//<!---Callbacks---!>



// hello(wait);
// function hello(callback){
//     console.log("Hello!");
//     callback();
// }
// function wait(){
//     console.log("Wait!");
// }
// function leave(){
//     console.log("Leave!");
// }
// function goodbye(){
//     console.log("Goodbye!");
// }

// function sum(callback,x,y){
//     let result = x + y;
//     callback(result);
// }

// function displayConsole(result){
//     console.log(result);
// }
// sum(displayPage, 1,2);

// function displayPage(result){
//     document.getElementById("myH1").textContent = result;
// }


//<!---forEach---!>


// let numbers = [1,2,3,4,5];

// numbers.forEach(cube);

// numbers.forEach(display); 

// function double(element, index, array){
//     array[index] = element*2;
// }
// function triple(element, index, array){
//     array[index] = element*3;
// }
// function square(element,index,array){
//     array[index] = Math.pow(element, 2);
// }
// function cube(element,index,array){
//     array[index] = Math.pow(element, 3);
// }
// function display(element){
//     console.log(element);
// }

// let fruits = ["apple","orange","banana","coconut"];


// fruits.forEach(capitalize);
// fruits.forEach(display);

// function upperCase(element, index, array){
//     array[index] = element.toUpperCase();
// }
// function lowerCase(element, index, array){
//     array[index] = element.toLowerCase();
// }
// function capitalize(element, index, array){
//     array[index] = element.charAt(0).toUpperCase() + element.slice(1);
// }
// function display(element){
//     console.log(element);
// }

//<!---Maps---!>

// const numbers = [1,2,3,4,5];

// const squares = numbers.map(square);
// const cubes = numbers.map(cube);
// console.log(cubes)
// function square(element){
//     return Math.pow(element,2)     
// }
// function cube(element){
//     return Math.pow(element,3)     
// }

// const students = ["spongebob","patrick","squidward","sandy"]

// const studentsLower = students.map(lowerCase);
// console.log(studentsLower);

// function upperCase(element){
//     return element.toUpperCase();
// }
// function lowerCase(element){
//     return element.toLowerCase();
// }

// const dates = ["2024-1-10","2025-2-20","2026-3-30"];

// const formattedDates = dates.map(formatDates);
// console.log(formattedDates);

// function formatDates(element){
//     const parts = element.split("-");
//     return `${parts[1]}/${parts[2]}/${parts[0]}`;
// }


//<!---Filter---!>

// Numbers = [1,2,3,4,5,6,7];
// let evenNums = Numbers.filter(isEven);
// console.log(evenNums);
// let oddNums = Numbers.filter(isOdd);
// console.log(oddNums);

// function isEven(element){
//     return element%2 === 0;
// } 
// function isOdd(element){
//     return element%2 !== 0;
// }

// const ages = [16,17,18,18,19,20,60];

// const adults = ages.filter(isAdult);
// console.log(adults);
// const Child = ages.filter(isChild);
// console.log(Child);

// function isAdult(element){
//     return element >= 18;
// }
// function isChild(element){
//     return element < 18;
// }

// const words = ["apple","orange","banana","kiwi","pomegranate","coconut"];

// const shortWords = words.filter(getShortWords);
// console.log(shortWords);

// function getShortWords(element){
//     return element.length <= 6;
// }


//<!---Reduce---!>


// const prices = [5,30,10,25,15,20];
// const total = prices.reduce(sum);

// console.log(`$${total.toFixed(2)}`);

// function sum(accumulator,element){
//     return accumulator + element;
// }

// function sum

// const grades =[75,50,90,80,65,95];

// const maximum = grades.reduce(toGetMax);
// console.log(maximum);
// const minimum = grades.reduce(toGetMin);
// console.log(minimum);
// function toGetMax(accumulator,Element){
//     return Math.max(accumulator,Element);
// }
// function toGetMin(accumulator,Element){
//     return Math.min(accumulator,Element);
// }


//<!---Function expression---!>


// const hello = function(){
//     console.log("Hello!")
// }

// hello();
// function hello(){
//     console.log("Hello")
// }
// setTimeout(hello,3000);

// setTimeout(function(){
//     console.log("Hello")
// },3000)

// const numbers = [1,2,3,4,5,6];
// const squares  = numbers.map(function(element){
//     return Math.pow(element,2);
// });
// console.log(squares);
// const cubes = numbers.map(function(element){
//     return Math.pow(element,3);
// })
// const evenNums = numbers.filter(function(element){
//     return element % 2 === 0;
// })
// console.log(evenNums);
// const oddNums = numbers.filter(function(element){
//     return element %2 !== 0; 
// })
// console.log(oddNums);
// const total = numbers.reduce(function(accumulator,element){
//     return accumulator + element;
// })
// console.log(total);
// console.log(cubes);


//<!---Arrow function---!>


// (parameters) => some code

// function hello(){
//     console.log("Hello!");
// }
// hello();

// const hello = function(){
//     console.log("Hello!");
// }
// hello();

// const hello = (name,age) => {console.log(`Hello ${name}!`)
//                          console.log(`You are ${age} years old!`)};
// hello("karitk",18);

// setTimeout(function(){
//     console.log("Hello")
// },3000);

// setTimeout(() => console.log("Hello!"),3000)

// const numbers = [1,2,3,4,5,6];

// const squares = numbers.map((Element) => Math.pow(Element,2));
// const cubes = numbers.map((Element) => Math.pow(Element,3));
// const evenNums = numbers.filter((Element) => Element % 2 === 0);
// const oddNums = numbers.filter((Element) => Element % 2 !== 0);
// const total = numbers.reduce((accumulator,Element) =>  accumulator + Element);
// console.log(total);
// console.log(oddNums);
// console.log(cubes);


//<!---JavaScript Objects---!>


// const person1 = {
//     firstName: "Spongebob",
//     lastName: "Squarepants",
//     age: 30,
//     isEmployed: true,
//     sayHello: function(){console.log("Hi! i am Spongebob!")}
// };
// const person2 = {
//     firstName: "Patrick",
//     lastName: "Star",
//     age: 42,
//     isEmployed: false,
//     sayHello: function(){console.log("Hi! i am Patrick!")}
// }
// person1.sayHello();
// console.log(person1.firstName);
// console.log(person1.lastName);
// console.log(person1.age);
// console.log(person1.isEmployed);

// person2.sayHello();
// console.log(person2.firstName);
// console.log(person2.lastName);
// console.log(person2.age);
// console.log(person2.isEmployed);


//<!---What is this---!>


// const person1 = {
//     name: "Spongebob",
//     favFood: "hamburgers",
//     sayHello: function(){console.log(`Hi! i am ${this.name}!`)},
//     eat: function(){console.log(`${this.name} is eating ${this.favFood}`)},
// }
// person1.eat();

// const person2 = {
//     name: "Patrick",
//     favFood: "pizza",
//     sayHello: function(){console.log(`Hi! i am ${this.name}!`)},
//     eat: function(){console.log(`${this.name} is eating ${this.favFood}`)},
// }
// person2.eat();

//'this' does not work with arrow functions 


//<!---Constructor---!>


// function Car(make,model,year,color){
//     this.make = make,
//     this.model = model,
//     this.year = year,
//     this.color = color
//     this.drive = function(){console.log(`You drive the ${this.model}`)};
// }

// const car1 = new Car("Ford","Mustang",2024,"Red");
// const car2 = new Car("Chavrolet","camaro",2025,"Blue");
// const car3 = new Car("Dodge","Charger",2026,"Silver");

// console.log(car1.make);
// console.log(car1.model);
// console.log(car1.year);
// console.log(car1.color);

// console.log(car2.make);
// console.log(car2.model);
// console.log(car2.year);
// console.log(car2.color);

// console.log(car3.make);
// console.log(car3.model);
// console.log(car3.year);
// console.log(car3.color);

// car1.drive();
// car2.drive();
// car3.drive();


//<!---Classes---!>


// class Product{
//     constructor(name,price){
//             this.name = name;
//             this.price = price;
//     }

// displayproduct(){
//     console.log(`Product: ${this.name}`);
//     console.log(`Price: ${this.price.toFixed(2)}`);   
// }
// calculateTotal(salesTax){
//     return this.price + (this.price * salesTax);
// }
// }

// const salesTax = 0.05;

// const product1 = new Product("Shirt",19.99);
// const product2 = new Product("Pants",22.50);
// const product3 = new Product("Uderwear",100.00);

// product3.displayproduct();

// const total = product3.calculateTotal(salesTax);
// console.log(`Total price (with tax): $${total.toFixed(2)}`);


//<!---Static Keyword---!>


// class MathUtil{
//     static PI = 3.14159;

//     static getDiameter(radius){
//         return radius * 2;
//     }
//     static getCircumference(radius){
//         return  2 * this.PI * radius; 
//     }
//     static getArea(radius){
//         return this.PI * radius * radius;
//     }
// }
// console.log(MathUtil.PI);
// console.log(MathUtil.getDiameter(10));
// console.log(MathUtil.getCircumference(10));
// console.log(MathUtil.getArea(10));

// class User{
//     static userCount = 0;

//     constructor(username){
//         this.username = username;
//         User.userCount++;
//     }
//     SayHello(){
//         console.log(`Hello, My username is ${this.username}`)
//     }
//     static getUserCount(){
//         console.log(`There are ${User.userCount} users online`)
//     }
// }

// const user1 = new User("Spongebob");
// const user2 = new User("Patrick");
// const user3 = new User("Sandy");
// user1.SayHello();
// user2.SayHello();
// user3.SayHello();
// User.getUserCount()


//<!---Inheritance---!>


// class Animal{
//     alive = true;
    
//     eat(){
//         console.log(`This ${this.name} is eating`);
//     }
//     sleep(){
//         console.log(`This ${this.name} is sleeping`);
//     }
// }
// class Rabbit extends Animal{
//     name = "rabbit";
//     run(){
//         console.log(`This ${this.name} is running`);
//     }
// }
// class Fish extends Animal{
//     name = "fish";
//     swim(){
//         console.log(`This ${this.name} is swimming`);
//     }
// }
// class Hawk extends Animal{
//     name = "hawk";
//     fly(){
//         console.log(`This ${this.name} is flying`);
//     }
// }

// const rabbit = new Rabbit();
// const fish = new Fish();
// const hawk = new Hawk();


// console.log(hawk.alive);
// hawk.eat();
// hawk.sleep();
// hawk.fly();


//<!---Super keyword---!>


// class Animal{
//     constructor(name,age){
//         this.name = name;
//         this.age = age;
//      }

//     move(speed){
//         console.log(`The ${this.name} moves at a speed of ${speed} mph`);
//     }
// }
// class Rabbit extends Animal{
//     constructor(name,age,runSpeed){
//         super(name,age);
//         this.runSpeed = runSpeed;
//     }
//     run(){
//         console.log(`This ${this.name} can run`);
//         super.move(this.runSpeed);
//     }
// }
// class Fish extends Animal{
//     constructor(name,age,swimSpeed){
//         super(name,age);
//         this.swimSpeed = swimSpeed;
//     }
//     swim(){
//         console.log(`This ${this.name} can swim`);
//         super.move(this.swimSpeed);
//     }
// }
// class Hawk extends Animal{
//     constructor(name,age,flySpeed){
//         super(name,age);
//         this.flySpeed = flySpeed;
//     }
//     fly(){
//         console.log(`This ${this.name} can fly`);
//         super.move(this.flySpeed);
//     }
// }

// const rabbit = new Rabbit("rabbit",1,25);
// const fish = new Fish("fish",2,12);
// const hawk = new Hawk("hawk",3,50);

// rabbit.run();


//<!---Getters and Setters---!>


// class Rectangle{

//     constructor(width,height){
//         this.width = width;
//         this.height = height;
//     }
//     set width(newWidth){
//         if(newWidth > 0){
//             this._width = newWidth;
//         }
//     else{
//         console.error("Width must be a positive number");
//     }
//     }
//     set height(newHeight){
//         if(newHeight > 0){
//             this._height = newHeight;
//         }
//     else{
//         console.error("Height must be a positive number");
//     }
//     }

//     get width(){
//         return `${this._width.toFixed(1)}cm`;
//     }
//     get height(){
//         return `${this._height.toFixed(1)}cm`;
//     }
//     get area(){
//         return `${(this._width * this._height).toFixed(1)}cm^2`;
//     }
// }

// const rectangle = new Rectangle(3,4);

// console.log(rectangle.width);
// console.log(rectangle.height);
// console.log(rectangle.area);

// class Person{
//     constructor(firstName,lastName,age){
//         this.firstName = firstName;
//         this.lastName = lastName;
//         this.age = age;
//     }
//     set firstName(newFirstName){
//     if(typeof newFirstName === "string" && newFirstName.length > 0){
//             this._firstName = newFirstName;
//     }
//     else{
//         console.error("Firstname must be a non-empty string");
//     }
// }
// set lastName(newLastName){
//     if(typeof newLastName === "string" && newLastName.length > 0){
//             this._lastName = newLastName;
//     }
//     else{
//         console.error("Lastname must be a non-empty string");
//     }
// }
// set age(newAge){
//     if(typeof newAge === "number" && newAge >= 0){
//             this._age = newAge;
//     }
//     else{
//         console.error("Age must be a non-negative number");
//     }
// }
// get firstName(){
//     return this._firstName;
// }
// get lastName(){
//     return this._lastName;
// }
// get fullName(){
//     return (this._firstName + " " + this._lastName);
// }
// get age(){
//     return this._age;
// }
// }

// const person = new Person("Spongebob","Squarepants",30);
// console.log(person.firstName);
// console.log(person.lastName);
// console.log(person.fullName);
// console.log(person.age);


//<!---Destructing---!>


// let a = 1;
// let b = 2;
// 
// [a,b] = [b,a];
// 
// console.log(a);
// console.log(b);

// const colors = ["red","green","blue","black","white"];

// [colors[0], colors[4]] = [colors[4], colors[0]];

// console.log(colors);

// const colors = ["red","green","blue","black","white"];

// const [firstColor, secondColor, thirdColor, ...extraColors] = colors;

// console.log(firstColor);
// console.log(secondColor);
// console.log(thirdColor);
// console.log(extraColors);

// const person1 = {
//     firstName: "Spongebob",
//     lastName: "SquarePants",
//     age: 30,
//     job: "Fry Cook",
// }
// const person2 = {
//     firstName: "Patrick",
//     lastName: "Star",
//     age: 34,
// }

// const {firstName,lastName,age,job="unEmployed"} = person2;

// console.log(firstName);
// console.log(lastName);
// console.log(age);
// console.log(job);

// function displayPerson({firstName,lastName,age,job="UnEmployed"}){
//     console.log(`name: ${firstName} ${lastName}`);
//     console.log(`age: ${age}`);
//     console.log(`job: ${job}`)
// }

// const person1 = {
//     firstName: "Spongebob",
//     lastName: "SquarePants",
//     age: 30,
//     job: "Fry Cook",
// }
// const person2 = {
//     firstName: "Patrick",
//     lastName: "Star",
//     age: 34,
// }

// displayPerson(person1);


//<!---Nested Objects---!>


// const person = {
//     fullName: "Spongebob Squarepants",
//     age: 30,
//     isStudent: true,
//     hobbies: ["kerata", "jellyfishing", "cooking"],
//     address: {
//         street: "124 Counch St.",
//         city: "Bikini Bottom",
//         country: "Int. Water"
//     }
    
// }

// console.log(person.fullName);
// console.log(person.age);
// console.log(person.isStudent);
// console.log(person.hobbies[2]);
// console.log(person.address.country);

// for(const property in person.address){
//     console.log(person.address[property]); 
// }

// class Person{
//     constructor(name,age, ...address){
//         this.name = name;
//         this.age = age;
//         this.address = new Address(...address);
//     }
// }

// class Address{
//     constructor(street,city,country){
//         this.street = street;
//         this.city = city;
//         this.country = country;
//     }
// }
// const person1 = new Person("Spongebob",30, "124 Conch St.",
//                                            "Bikini Bottom",
//                                            "Int. Waters");

// const person2 = new Person("patrick", 37, "128 Conch St.",
//                                            "Bikini Bottom",
//                                            "Int. Waters");

// const person3 = new Person("Squidward",45, "126 Conch St.",
//                                            "Bikini Bottom",
//                                            "Int. Waters");
// console.log(person3.address.city);


//<!---Arrays of objects---!>

// const fruits = [{name: "apple", color: "red", calories: 95},
//                 {name: "orange", color: "orange", calories: 45},
//                 {name: "banana", color: "yellow", calories: 105},
//                 {name: "coconut", color: "white", calories: 159},
//                 {name: "pineapple", color: "yellow", calories: 37}];

// fruits.push({name: "grapes", color: "purple", calories: 52});

//--------For each--------

//fruits.forEach(fruit => console.log(fruit.calories));

//--------Map()-----------

// const fruitNames = fruits.map(fruit => fruit.name); 
// const fruitColors = fruits.map(fruit => fruit.color); 
// const fruitCalories = fruits.map(fruit => fruit.calories); 

// console.log(fruitNames);
// console.log(fruitColors);
// console.log(fruitCalories);

//--------Filters()-------

// const yellowFruits = fruits.filter(fruit => fruit.color === "yellow");
// const lowCalFruits = fruits.filter(fruit => fruit.calories < 100);
// const highCalFruits = fruits.filter(fruit => fruit.calories > 100); 
// 
// console.log(highCalFruits);


//--------Reduce()---------

// const maxFruit = fruits.reduce((max, fruit) => 
//                                 fruit.calories > max.calories ?
//                                 fruit: max);

// const minFruit = fruits.reduce((min, fruit) => 
//                                 fruit.calories < min.calories ?
//                                 fruit: min);


// console.log(maxFruit.calories);
// console.log(minFruit.calories);


//<!---Sorting---!>


// let fruits = ["apple", "orange", "banana", "coconut", "pineapple"];

// fruits.sort();

// console.log(fruits);

// let numbers = [1,10,2,9,3,8,4,7,5,6,-1,0];

// numbers.sort((a,b) => b-a);
// console.log(numbers);

// const people = [{name: "Spongebob",age: 30,gpa: 3.0},
//                 {name: "Patrick", age: 37, gpa: 1.5},
//                 {name: "Squiward", age: 51, gpa: 2.5},
//                 {name: "Sandy", age: 27, gpa: 4.0}]

// people.sort((a, b) =>b.name.localeCompare(a.name));

// console.log(people);


//<!---Shuffle an array---!>


// const cards = ['A',2,3,4,5,6,7,8,9,'J','Q','K'];

// shuffle(cards);

// console.log(cards);

// function shuffle(array){
//     for(let i = array.length -1; i > 0; i--){
//         const random = Math.floor(Math.random()*(i + 1));

//         [array[i], array[random]] = [array[random], array[i]];
//     }
// }


//<!---Dates---!>


// const date = new Date();

// const year = date.getFullYear();
// const month = date.getMonth();
// const day = date.getDay();
// const hour = date.getHours();
// const minutes = date.getMinutes();
// const seconds = date.getSeconds();

// console.log(month);
// console.log(year);
// console.log(day);
// console.log(hour);
// console.log(minutes);
// console.log(seconds);

// const date1 = new Date("2023-12-31");
// const date2 = new Date("2023-12-30");

// if(date1 > date2){
//     console.log("HAPPY NEW YEAR!");
// }


//<!---Closures---!>


// function outer(){
   
//     let message = "Hello!";
//     function inner(){
//         console.log(message);
//     }
//     inner();
// }
// outer();

// function createCounter(){

//     let count = 0;

// function increment(){
//     count++;
//     console.log(`count increased to ${count}`);
// }

//     function getCount(){
//         return count;
//     }
//     return {increment,getCount};
// }

// const counter = createCounter();

// counter.increment();
// counter.increment();
// counter.increment();

// console.log(`The current count is ${counter.getCount()}`)

// function createGame(){
// let score = 0;

// function increaseScore(points){
//     score += points;
//     console.log(`+${points} pts.`);
// }

// function decreaseScore(points){
//     score -= points;
//     console.log(`-${points} pts.`);
// }

// function getScore(){
//     return score;
// }
//     return {increaseScore, decreaseScore, getScore};
// }

// const game = createGame();

// game.increaseScore(5);
// game.decreaseScore(3);
// console.log(`The final score is ${game.getScore()} pts.`);


//<!---SetTimeout()---!>


// function sayHello(){
//     window.alert("Hello");
// }

// setTimeout(sayHello,3000)

// setTimeout(function(){window.alert("Hello")},3000)

// const timeoutId = setTimeout(() => window.alert("Hello"),3000);

// clearTimeout(timeoutId);


//<!---ES6 Module---!>


//<!---Asynchronous code---!>


// function func1 (callback){
//     setTimeout(() => {console.log("Task 1");
//                       callback()},3000);
// }

// function func2(){
//     console.log("Task 2");
//     console.log("Task 3");
//     console.log("Task 4");

// }

// func1(func2);


//<!---Error Handling---!>


// try{
//     console.log(x);
// }
// catch(error){
//     console.error(error);
// }
// finally{
//     console.log("this always executes");
// }
// console.log("You have reached the end");

// try{
//     const dividend = Number(window.prompt("Enter a dividend: "));
//     const divisor = Number(window.prompt("Enter a divisor: "));
    
//     if(divisor == 0){
//         throw new Error("You cant divide by zero!");
//     }
//     if (isNaN(dividend) || isNaN(divisor)){
//         throw new Error("Values must be a number!");
//     }

//     const result = dividend / divisor;
//     console.log(result);
// }
// catch(error){
//     console.error(error);
// }

// console.log("You have reached the end!");


//<!---What is the DOM---!>(document object model)


// document.title = "My website";
// document.body.style.backgroundColor = "black"

// console.dir(document);

// const username = "Kartik Agarwal"
// const welcomeMsg = document.getElementById("welcome-msg");

// welcomeMsg.textContent += username === "" ? `Guest` : username ;



//<!---Element selectors---!>


// const myHeading = document.getElementById("my-heading");
// myHeading.style.backgroundColor = "yellow";
// myHeading.style.textAlign = "center";

// console.log(myHeading);

// const fruits = document.getElementsByClassName("fruits");

// for(let fruit of fruits){
//     fruit.style.backgroundColor = "yellow"
// }

// Array.from(fruits).forEach(fruit => {
//     fruit.style.backgroundColor = "yellow";
// });

// const h4Elements = document.getElementsByTagName("h4");
// const liElements = document.getElementsByTagName("li");

// h4Elements[1].style.backgroundColor = "yellow"

// for(let h4Element of h4Elements){
//     h4Element.style.backgroundColor = "yellow";
// }
// for(let liElement of liElements){
//     liElement.style.backgroundColor = "lightgreen"
// }

// Array.from(h4Elements).forEach(h4Elements => {
//     h4Elements.style.backgroundColor = "yellow"
// });
// Array.from(liElements).forEach(liElements => {
//     liElements.style.backgroundColor = "lightgreen"
// });

// const element = document.querySelector(".fruits");

// element.style.backgroundColor = "yellow"

// const foods = document.querySelectorAll("li");

// foods[5].style.backgroundColor = "yellow";

// foods.forEach(food => {
//     food.style.backgroundColor = "yellow";
// });


//<!---DOM Navigation---!>


// const element = document.getElementById("desserts");
// const firstChild = element.firstElementChild;
// firstChild.style.backgroundColor = "yellow";

// const ulElements = document.querySelectorAll("ul");

// ulElements.forEach(ulElement => {
//     const firstChild = ulElement.firstElementChild;
//     firstChild.style.backgroundColor = "yellow"
// })

// const element = document.getElementById("fruits");
// const lastChild = element.lastElementChild;
// lastChild.style.backgroundColor = "yellow"

// const ulElements = document.querySelectorAll("ul");

// ulElements.forEach(ulElement => {
//     const lastChild = ulElement.lastElementChild;
//     lastChild.style.backgroundColor = "yellow"
// });

// const element = document.getElementById("vegetables");
// const nextSibling = element.nextElementSibling;
// nextSibling.style.backgroundColor = "yellow";

// const element = document.getElementById("orange");
// const prevSibling = element.previousElementSibling;
// prevSibling.style.backgroundColor = "yellow";

// const element = document.getElementById("ice cream");
// const parent = element.parentElement;
// parent.style.backgroundColor = "yellow"

// const element = document.getElementById("desserts");
// const children = element.children;

// Array.from(children).forEach(child => {
//     child.style.backgroundColor = "yellow";
// });


//<!---Add & change HTML---!>


//  const newH1 = document.createElement("h1");
 
//  newH1.textContent = "I like pizza!";
//  newH1.id = "myH1";
//  newH1.style.color = "tomato"
//  newH1.style.textAlign = "center";

// //document.body.append(newH1);
// //document.body.prepend(newH1);
// // document.getElementById("box1").append(newH1);

// const box2 = document.getElementById("box2");
// document.body.insertBefore(newH1, box2);


//<!---Moue events---!>


// const myBox = document.getElementById("myBox");
// const myButton = document.getElementById("myButton");

// myButton.addEventListener("click", event => {
//     myBox.style.backgroundColor = "tomato";
//     myBox.textContent = "OUCH! 🤕";
// });

// myButton.addEventListener("mouseover", event =>{
//     myBox.style.backgroundColor = "yellow";
//     myBox.textContent = "Don't do it! 😵";
// });

// myButton.addEventListener("mouseout",event => {
//     myBox.style.backgroundColor = "lightgreen";
//     myBox.textContent = "Click Me 😀";
// })


//<!---Key events---!>


// const myBox = document.getElementById("myBox");

// document.addEventListener("keydown", event => {
//     myBox.textContent = "🙂"
//     myBox.style.backgroundColor = "tomato";
// });

// document.addEventListener("keyup", event => {
//     myBox.textContent = "🙃"
//     myBox.style.backgroundColor = "lightblue";
// });

// const myBox = document.getElementById("myBox");
// const moveAmount = 10;
// let x = 0;
// let y = 0;

// document.addEventListener("keydown", event => {
//     myBox.textContent = "🙂"
//     myBox.style.backgroundColor = "tomato";
// });

// document.addEventListener("keyup", event => {
//     myBox.textContent = "🙃"
//     myBox.style.backgroundColor = "lightblue";
// })

// document.addEventListener("keydown", event => {
    
//     if(event.key.startsWith("Arrow")){

//         switch(event.key){
//             case "ArrowUp":
//                 y -= moveAmount;
//                 break;
//             case "ArrowDown":
//                 y += moveAmount;
//                 break;
//             case "ArrowLeft":
//                 x -= moveAmount;
//                 break;
//             case "ArrowRight":
//                 x += moveAmount;
//                 break
//         }

//         myBox.style.top = `${y}px`
//         myBox.style.left =`${x}px`

//     }
// });


//<!---Node lists---!>


// let buttons = document.querySelectorAll(".myButtons");

// buttons.forEach(button => {
//     button.style.backgroundColor = "green";
//     button.textContent += "😉";
// });

// buttons.forEach(button => {
//     button.addEventListener("click", event => {
//         event.target.style.backgroundColor = "tomato";
//     });
// });

// buttons.forEach(button => {
//     button.addEventListener("mouseover", event => {
//         event.target.style.backgroundColor = "hsl(205, 100%, 40%)";
//     })
// })

// buttons.forEach(button => {
//     button.addEventListener("mouseout", event => {
//         event.target.style.backgroundColor = "hsl(205, 100%, 60%)";
//     })
// })

// const newButton = document.createElement("button");
// newButton.textContent = "Button5";
// newButton.classList = "myButtons";
// document.body.appendChild(newButton);
// buttons = document.querySelectorAll(".myButtons");

// console.log(buttons);

// buttons.forEach(button => {
//     button.addEventListener("click", event => {
//         event.target.remove();
//         console.log(buttons);
//         buttons = document.querySelectorAll(".myButtons");
//         console.log(buttons);
//     })
// })


//<!---Class List---!>


// const myH1 = document.getElementById("myH1");
// const myButton = document.getElementById("myButton");

// myButton.classList.add("enabled");
// myButton.classList.remove("enabled");
// myButton.classList.add("hover");
// myButton.addEventListener("mouseover", event => {
//     event.target.classList.add("hover")
// })
// myButton.addEventListener("mouseout", event => {
//     event.target.classList.remove("hover")
// })

// myButton.addEventListener("mouseover", event => {
//         event.target.classList.toggle("hover")
//      })
// myButton.addEventListener("mouseout", event => {
//         event.target.classList.toggle("hover")
//      })

// myH1.classList.add("enabled");
// myButton.classList.add("enabled");

// myButton.addEventListener("click", event => {

//     if(event.target.classList.contains("disabled")){
//         event.target.textContent += "😠"
//     }
//     else{
//         event.target.classList.replace("enabled", "disabled");
//     }

// });

// myH1.addEventListener("click", event => {

//     if(event.target.classList.contains("disabled")){
//         event.target.textContent += "😠"
//     }
//     else{
//         event.target.classList.replace("enabled", "disabled");
//     }

// });

// let buttons = document.querySelectorAll(".myButtons");

// buttons.forEach(button => {
//     button.classList.add("enabled");
// });

// buttons.forEach(button => {
//     button.addEventListener("mouseover", event => {
//         event.target.classList.toggle("hover");
//     })
// })

// buttons.forEach(button => {
//     button.addEventListener("mouseout", event => {
//         event.target.classList.toggle("hover");
//     })
// })

// buttons.forEach(button => {
//     button.addEventListener("click", event => {

//         if(event.target.classList.contains("disabled")){
//             event.target.textContent += "😠"
//         }
//         else{
//             event.target.classList.replace("enabled", "disabled");
//         }

//         event.target.classList.replace("enabled", "disabled");
//     })
// })


//<!---Callback Hell---!>


// function task1(callback){

//     setTimeout(() => {
//         console.log("task 1 complete");
//         callback();
//     }, 2000);
   
// }
// function task2(callback){
//     setTimeout(() => {
//         console.log("task 2 complete");
//         callback();
//     }, 1000);
// }
// function task3(callback){
//     setTimeout(() => {
//         console.log("task 3 complete");
//         callback();
//     }, 3000);
// }
// function task4(callback){
//     setTimeout(() => {
//         console.log("task 4 complete");
//         callback();
//     }, 1500);
// }

// task1(() => {
//     task2(() => {
//         task3(() => {
//             task4(() => console.log(`All tasks complete!`))
//         })
//     })
// })


//<!---Promises---!>


// function walkDog(callback){

//     setTimeout(() => {
//         console.log("You walk the dog 🐕");
//         callback();
//     },1500);
    
// }

// function cleanKitchen(callback){

//     setTimeout(() => {
//         console.log("You clean the kitchen ");
//         callback();
//     },2500);
// }

// function takeOutTrash(callback){

//     setTimeout(() => {
//         console.log("You  take out the trash ♻️");
//         callback();
//     },500);
// }

// walkDog(() => {
//     cleanKitchen(() => {
//         takeOutTrash(() => console.log("You finish all the chores!"))
//     })
// })

// walkDog(() => {
//     cleanKitchen(() => {
//         takeOutTrash(() => console.log("You finish all the chores!"))
//     })
// })

// function walkDog(){
    
//     return new Promise((resolve, reject) => {
//         setTimeout(() => {

//             const dogWalked = false;

//             if(dogWalked){
//                 resolve("You walk the dog 🐕");
//             }
//             else{
//                 reject("You DIDN'T walk the door");
//             }
            
//         },1500);
//     }) 
    
    
// }

// function cleanKitchen(){

//     return new Promise((resolve, reject) => {
//         setTimeout(() => {
            
//             const kitchenCleaned = true;

//             if(kitchenCleaned){
//                 resolve("You clean the kitchen ");
//             }
//             else{
//                 reject("You DIDN'T clean the kitchen");
//             }

//         },2500);
//     })
// }

// function takeOutTrash(){

//     return new Promise((resolve, reject) => {
//         setTimeout(() => {
           
//             const trashTakenOut = true;

//             if(trashTakenOut){
//                 resolve("You take out the trash ♻️");
//             }
//             else{
//                 reject("You DIDN'T take out the trash");
//             }

//         },500);
//     })
// }

// walkDog().then(value => {console.log(value); return cleanKitchen()})
//          .then(value => {console.log(value); return takeOutTrash()})
//          .then(value => {console.log(value); console.log("You finished all the chores!")})
//          .catch(error => console.error(error));


//<!---Async/Await---!>


// function walkDog(){
    
//     return new Promise((resolve, reject) => {
//         setTimeout(() => {

//             const dogWalked = true;

//             if(dogWalked){
//                 resolve("You walk the dog 🐕");
//             }
//             else{
//                 reject("You DIDN'T walk the door");
//             }
            
//         },1500);
//     }) 
    
    
// }

// function cleanKitchen(){

//     return new Promise((resolve, reject) => {
//         setTimeout(() => {
            
//             const kitchenCleaned = true;

//             if(kitchenCleaned){
//                 resolve("You clean the kitchen ");
//             }
//             else{
//                 reject("You DIDN'T clean the kitchen");
//             }

//         },2500);
//     })
// }

// function takeOutTrash(){

//     return new Promise((resolve, reject) => {
//         setTimeout(() => {
           
//             const trashTakenOut = true;

//             if(trashTakenOut){
//                 resolve("You take out the trash ♻️");
//             }
//             else{
//                 reject("You DIDN'T take out the trash");
//             }

//         },500);
//     })
// }

// async function doChores(){
    
//     try{
//         const walkDogResult = await walkDog();
//     console.log(walkDogResult);

//     const cleanKitchenResult = await cleanKitchen();
//     console.log(cleanKitchenResult);

//     const takeOutTrashResult = await takeOutTrash();
//     console.log(takeOutTrashResult);

//     console.log("You finish all the chores!");
//     }
//     catch(error){
//         console.error(error);
//     }
// }
// doChores()


//<!---JSON files---!>


const names = ["Spongebob", "Patrick", "Squidward", "Sandy"];

const person = {
    "name":"Spongebob",
    "age":30,
    "isEmployed": true,
    "hobbies":["jellyfishing", "karate", "cooking"]

};

const people = [{

    "name":"Spongebob",
    "age":30,
    "isEmployed": true
},
{
    "name":"Patrick",
    "age":34,
    "isEmployed": false
},
{
    
    "name":"Squidward",
    "age":50,
    "isEmployed": true
},
{ 
    "name":"Sandy",
    "age":27,
    "isEmployed": false
}];

const jsonString = JSON.stringify(people);
console.log(jsonString);
console.log(people);