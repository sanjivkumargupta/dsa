find the maximum element

// let arr = [3, 7, 2, 9, 5]
// let max = -1;
// for (let item of arr) {
//   if (item > max)
//     max = item
// }
// console.log(max)


Find the minimum element in an array

// let arr = [3, 7, 2, 9, 5]
// let min = Infinity;
// for (let item of arr) {
//   if (item < min)
//     min = item

// }
// console.log(min)


Find the sum of all elements in an array

// let arr = [4, 5, 6, 1]
// const sumOfArray = arr.reduce((acc, el) => {
//   return acc + el
// }, 0)
// console.log(sumOfArray)


// //another way
// let sum = 0
// for (let item of arr) {
//   sum = sum + item
// }
// console.log(sum)

Given an array, reverse it in place(without using extra array or reverse() method)

// let arr = [4, 5, 6, 1];
// let left = 0;
// let right = arr.length - 1;

// while (left < right) {
//   [arr[left], arr[right]] = [arr[right], arr[left]]; // swap
//   left++;
//   right--;
// }

// console.log(arr)

find all pairs of numbers whose sum is equal to a target.

// let arr = [1, 2, 3, 4, 5];
// let target = 5;
// let result = [];

// for (let i = 0; i < arr.length; i++) {
//   for (let j = i + 1; j < arr.length; j++) {  
//     if (arr[i] + arr[j] === target) {
//       result.push([arr[i], arr[j]]);
//     }
//   }
// }

// console.log(result); 


Find the subarray with the maximum sum(Kadane’s Algorithm).

