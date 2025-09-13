//1
// let lowerLimit = parseInt(prompt("Enter the lower number: "));
// let upperLimit = parseInt(prompt("Enter the upper number: "));
// let sum = 0;
// if(lowerLimit > upperLimit || lowerLimit == upperLimit)
// {
//     alert("Try again!")
// }
// for(;lowerLimit <= upperLimit; lowerLimit++)
// {
//     sum += lowerLimit;
// }
// alert("Sum is: " + sum);
//2
// let number = parseInt(prompt("Enter the first number: "));
// let number2 = parseInt(prompt("Enter the second number: "));
// let maxNod = 1;
// let minNumber;
// if(number < number2)
// {
//     minNumber = number;
// }
// else
// {
//     minNumber = number2;
// }
// for(;minNumber >= 1;minNumber--)
// {
//     if((number % minNumber == 0) && (number2 % minNumber == 0))
//     {
//         maxNod = minNumber;
//         break;
//     }
// }
// alert("NOD: " + maxNod);
//3
// let number = parseInt(prompt("Enter the number: "));
// let dividers = "";
// for(let check = 1; check <= number;check++)
// {
//     if(number % check == 0)
//     {
//         dividers += String(check) + " ";
//     }
// }
// alert("All dividers for your number: " + dividers);
//4
// let number = parseFloat(prompt("Enter the number: "));
// let count = 0;
// while(number > 0)
// {
//     number =(number - (number % 10)) / 10;
//     count++;
// }
// alert("Number of digits in the entered number: " + count);
//5
// let positiveCount = 0;
// let negativeCount = 0;
// let zeroCount = 0;
// let evenCount = 0;
// let oddCount = 0;
// let check = 0;
// do {
//     check++;
//     let number = parseInt(prompt("Enter the " + (check) + " number: "));
//     if (number == 0) {
//         zeroCount++;
//     }
//     else if (number < 0) {
//         negativeCount++;
//     }
//     else if (number > 0) {
//         positiveCount++;
//     }

//     if (number % 2 === 0) {
//         evenCount++;
//     }
//     else if (number % 2 !== 0) {
//         oddCount++;
//     }

// } while (check < 10)
// alert("Positive numbers: " + positiveCount + " \nNegative numbers: " + negativeCount + " \nZero numbers: " + zeroCount + " \nEven numbers: " + evenCount + " \nOdd numbers: " + oddCount);
//6
// let isDone = false;
// let result;
// do {
//     let number = parseFloat(prompt("Enter the first number: "));
//     let number2 = parseFloat(prompt("Enter the second number: "));
//     let choice = prompt("What do you want to do\n ( + , - , * , / ): ")
//     switch (choice) {
//         case "+":
//             result = number + number2;
//             alert("The answer is: " + result);
//             break;
//         case "-":
//             result = number - number2;
//             alert("The answer is: " + result);
//             break;
//         case "*":
//             result = number * number2;
//             alert("The answer is: " + result);
//             break;
//         case "/":
//             if (number2 === 0) {
//                 alert("You cant divide on zero!");
//                 break;
//             }
//             else {
//                 result = number / number2;
//                 alert("The answer is: " + result);
//                 break;
//             }
//         default:
//             alert("Try again!");
//             break;
//     }
//     let check = prompt("Do you want to continue( yes / no ): ");
//     if (check === "yes") {
//         isDone = false;
//     }
//     else if (check === "no") {
//         isDone = true;
//     }

// } while (!isDone)
// alert("Programme is done!");
//7
//не зрозумів як треба було виконати
//8
// let dayCount = 1;
// do{
//     let dayName;
//     if(dayCount === 1)
//     {
//         dayName = "Monday";
//     }
//     else if(dayCount === 2)
//     {
//         dayName = "Tuesday";
//     }
//     else if(dayCount === 3)
//     {
//         dayName = "Wednesday";
//     }
//     else if(dayCount === 4)
//     {
//         dayName = "Thursday";
//     }
//     else if(dayCount === 5)
//     {
//         dayName = "Friday";
//     }
//     else if(dayCount === 6)
//     {
//         dayName = "Saturday";
//     }
//     else if(dayCount === 7)
//     {
//         dayName = "Sunday";
//     }
//     alert("Day of the week: " + dayName);
//     if(dayCount === 7)
//     {
//         dayCount = 1
//     }
//     else
//     {
//         dayCount++;
//     }

// }while(confirm("Want to see the next day?"))
//9
// for(let column = 2; column <= 9; column++)
// {
//     alert("Multiplication table for: " + column);
//     for(let line = 1;line <= 10;line++)
//     {
//         alert(column + " * " + line + " = " + (column * line));
//     }
// }
//10
let min = 0;
let max = 100;
do {
    let mid = Math.round((min + max) / 2);
    let answer = prompt("Your number > " + mid + " :enter(>)\n" + "Your number < " + mid + " :enter(<)\n" + "Your number == " + mid + " :enter(=)");
    if (answer == "=") {
        alert("Your number was: " + mid);
        break;
    }
    else if (answer == "<") {
        max = mid - 1;
    }
    else if (answer == ">") {
        min = mid + 1;
    }
    else {
        alert("Error!Try again!")
    }

} while (min <= max)

