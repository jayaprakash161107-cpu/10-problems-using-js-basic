
//     Even and Odd Counte


// const num = (number) => {
  
//    if(num % 2 === 0){
//     return "even"
//    }
//    else{
//     return "odd"
//    }

// }
//    console.log(num(6));
   


//     Find the Largest Number


// const mark = [21 ,32 ,54 ,12 ,234]

// let biggest = [0];

// for(i= 0 ; i < mark.length ; i++){                        
//     if(mark[i] > biggest)                                                                 
//         biggest = mark[i] ;
    
// }

// console.log(biggest);




//Find the Smallest Number



// const mark = [12,213,213,4,21,12];


// let smallest = mark[0] ;

// for(i = 0 ;  i < mark.length ;i++){


//     if(mark[i] < smallest)
//         smallest = mark[i]
// }
     
// console.log(smallest);



//          Sum of Array Elements

//  const mark = [12,213,213,4,21,12];

//  const total = mark.reduce ((sum , mark) => sum + mark , 0)


// console.log(total);



//     Reverse an Array number



// function reversnumber (num){
//     if(num >= 0 && num <= 0){
//         return num ;
//     }
//      let reversnum = 0;
//     while (num != 0) {
//         reversnum = reversnum * 10 + (num % 10) ;
//        num =  Math.floor (num / 10) ;
        
//     }

//      return reversnum ;
// }

// console.log(reversnumber(123));





// function reversnumber  (num){

//      if(num >= 0 && num <= 0){
//            return num ;
//      }
//       let reversnum = 0 ;
//       while (num != 0) {
//         reversnum = reversnum * 10 + (num % 10)
//         num =  Math.floor (num / 10)
//       }    

//       return reversnum ;
// }

// console.log(reversnumber(2345));



//    Count Positive and Negative Numbers


// let numbers = [10, -5, 20, -8, 0, 15];


// for( let i = 0 ;i < numbers.length ; i++){
       

   
// let num = numbers[i]; 

//  if(num > 0){
//     console.log("pasitive");
//  }
//    else if(num < 0){
//     console.log("negative");
    
//    } 
//     else{
//         console.log(" zero");
        
//     }
 
// }







//   Student Marks Object


// let student = {
//     name: "Bala",
//     tamil: 80,
//     english: 75,
//     maths: 90
// };


// let total = (student.tamil + student.english + student.maths);

// let average = total / 3 ;

// average = Math.floor(average )

// let grade ;


// if(average >= 90 && average <= 100){
//     grade = "A"
// }
// else if(average >=80 && average <= 90){
//     grade ="B"
// }
// else if(average >=60 && average <= 80){
//     grade = "C"
// }
// else if(average >=50 && average <= 60){
//     grade = "D"
// }
// else{
//     grade = "FAIL"
// }


// console.log("Name:", student.name);
// console.log("Total:", total);
// console.log("Average:", average);
// console.log("Grade:", grade);




//         Find a Person by Name



// let students = [
//     { name: "Bala", age: 20 },
//     { name: "Kumar", age: 21 },
//     { name: "Arun", age: 19 }
// ];


// let serchname = "Arun"

// for(let i = 0 ; i < students.length ; i++ ){


//     if(students[i].name === serchname){
//   console.log("Name:",  students[i].name)
// console.log("Age:",  students[i].age);

// }


// }



//      Number Frequency


// let numbers = [2, 4, 2, 5, 4, 2, 6];


// let frequency =  {};


// for(let i = 0 ;i < numbers.length ; i++){

//     let num = numbers[i]; 

// if(frequency[num]){
//    frequency [num]++;
// }
// else{
//     (frequency[num]) = 1 ;
// }
// }
// console.log(frequency);




//   Simple Shopping Bill



// let products = [
//     { name: "Pen", price: 10, quantity: 3 },
//     { name: "Book", price: 50, quantity: 2 },
//     { name: "Bag", price: 500, quantity: 1 }
// ];


// let totalbill = 0;

// for(let i = 0 ;i < products.length ; i++){

//     let product = products[i];

//     let itemtotal = (product.price * product.quantity) 

//     totalbill = totalbill + itemtotal ;
// }
// console.log("Totalbill:", totalbill);













