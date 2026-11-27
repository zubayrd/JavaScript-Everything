// TODO: Create a function called sum. The function will take in a parameter andcalculate all the numbers from 0 -> the parameter. You must check if the parameter is an integer first before any calculation is made. If the parameter is not a number, return a message stating, “The value passed is not a number”. You are NOT allowedtouse methods(!Number.isInteger(n)) or regular expressions(.match(/cat/g)). Makesureto test your code effectively.

function sum(num) {
  try {
    if ((typeof num !== "number", isNaN(num))) {
      throw new Error("The value passed is not a number");
    }

    let total = 0;
    if (num >= 0) {
      for (let i = 0; i <= num; i++) {
        total += i;
      }
    }
    return total;
  } catch (error) {
    console.log(error);
  }
}



// TODO: Create a function called ‘factorial’ that takes in a number as a parameter. The function will print the factorial of the entered number, e.g. factorial(4) ->4*3*2*1 //output 24

function factorial(num2) {
  try {
    if ((typeof num2 !== "number", isNaN(num2))) {
      throw new Error("The value passed is not a number");
    }

    let result = 1;
    for (let i = num2; i > 1; i--) {
      result *= i;
    }
    return result;
  } catch (error) {
    console.log(error);
  }
}



// TODO: Create a function called funkyMath . If this function is called with 2 arguments the function will subtract the first from the second. If the function is called with 3 arguments it will add all 3 numbers together. If the function is called with 4 arguments it will add together argument 1 and 2 , 3 and 4 separately. Then divide them accordingly, eg funkyMath(8,2,3,5) -> 8+2 divided by 3+5 -> 10/8 //output 1,25

function funkyMath(...nums) {
  try {
    // Check if any passed argument is not a number or is NaN
    if (nums.some(n => typeof n !== "number" || isNaN(n))) {
      throw new Error("The value passed is not a number");
    }

    if (nums.length === 2) {
      return nums[1] - nums[0];
    } else if (nums.length === 3) {
      return nums[0] + nums[1] + nums[2];
    } else if (nums.length === 4) {
      let sum1 = nums[0] + nums[1];
      let sum2 = nums[2] + nums[3];
      return sum1 / sum2;
    }
  } catch (error) {
    console.log(error);
  }
}



// TODO: Create a loop that will remove all the odd numbers fromthe array and add them to a new array. Use the current array [1, 2 , 33, 45, 6,44]. Bonus: Make sure to arrange them from smallest to biggest.()

const numbers = [1, 2, 33, 45, 6, 44];
const evenNumbers = [];
const oddNumbers = [];

for (const num of numbers) {
  if (num % 2 !== 0) {
    oddNumbers.push(num)
  } else {
    evenNumbers.push(num)
  }
}

oddNumbers.sort((a, b) => a - b);
evenNumbers.sort((a, b) => a - b);



// TODO: Create an object called ‘me’ with properties of first name, last name, age, favourite colour, dream car

let me = {
  firstName : "Zubayr",
  lastName : "Daniels",
  age : 23,
  favColor : "Blue",
  dreamCar : "Porsche 911 GT3RS"
}

// TODO: Create an object called ‘me’ with properties of first name, last name, age, favourite colour, dream car

me.favFood = "Pizza"

// TODO: . Now delete the age property from the object.

delete me.age;

// Console

console.log(sum(5));
console.log(sum("hello"));
console.log(factorial(4));
console.log(factorial("a"));
console.log(funkyMath(1,5));
console.log(funkyMath(8, 2, 3, 5));
console.log(oddNumbers);
console.log(evenNumbers);
console.log(me)
