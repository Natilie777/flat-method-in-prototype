"use strict";
const MyArray = function (...args) {
  this.length = 0;
  for (let i = 0; i < args.length; i++) {
    this[i] = args[i];
    this.length++;
  }
};
MyArray.prototype.myOwnFlat = function (depth) {
  let arr = this;

  let newArray = [];
  for (let i = 0; i < arr.length; i++) {
    if (!Array.isArray(arr[i])) {
      newArray.push(arr[i]);
    } else {
      if (depth === 0) {
        newArray.push(arr[i]);
      } else {
        let recursionResult = MyArray.prototype.myOwnFlat.call(
          arr[i],
          depth - 1,
        );
        for (let h = 0; h < recursionResult.length; h++) {
          newArray.push(recursionResult[h]);
        }
      }
    }
  }

  return newArray;
};
const array = new MyArray([1, [2, [3, 5], 12], 9, [27]]);
let array2 = array.myOwnFlat(3);
console.log(array2);
