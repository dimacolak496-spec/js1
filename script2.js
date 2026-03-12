function printArray(array) {
  if (!Array.isArray(array)) throw new TypeError("Первый аргумент должен быть массивом");
  for (let i = 0; i < array.length; i++) {
    console.log(`Element ${i}: value ${array[i]}`);
  }
}

function printArray1(array) {
  if (!Array.isArray(array)) throw new TypeError("Первый аргумент должен быть массивом");
  for (let i = 0; i < array.length; i++) {
    console.log(`${i}: ${array[i]}`);
  }
}

function forEach(array, callback) {
  if (!Array.isArray(array)) throw new TypeError("Первый аргумент должен быть массивом");
  if (typeof callback !== "function") throw new TypeError("Второй аргумент должен быть функцией");
  for (let i = 0; i < array.length; i++) {
    callback(array[i], i, array);
  }
}

function map(array, callback) {
  if (!Array.isArray(array)) throw new TypeError("Первый аргумент должен быть массивом");
  if (typeof callback !== "function") throw new TypeError("Второй аргумент должен быть функцией");
  const result = [];
  for (let i = 0; i < array.length; i++) {
    result.push(callback(array[i], i, array));
  }
  return result;
}

function filter(array, callback) {
  if (!Array.isArray(array)) throw new TypeError("Первый аргумент должен быть массивом");
  if (typeof callback !== "function") throw new TypeError("Второй аргумент должен быть функцией");
  const result = [];
  for (let i = 0; i < array.length; i++) {
    if (callback(array[i], i, array)) {
      result.push(array[i]);
    }
  }
  return result;
}

function find(array, callback) {
  if (!Array.isArray(array)) throw new TypeError("Первый аргумент должен быть массивом");
  if (typeof callback !== "function") throw new TypeError("Второй аргумент должен быть функцией");
  for (let i = 0; i < array.length; i++) {
    if (callback(array[i], i, array)) {
      return array[i];
    }
  }
  return undefined;
}

function some(array, callback) {
  if (!Array.isArray(array)) throw new TypeError("Первый аргумент должен быть массивом");
  if (typeof callback !== "function") throw new TypeError("Второй аргумент должен быть функцией");
  for (let i = 0; i < array.length; i++) {
    if (callback(array[i], i, array)) {
      return true;
    }
  }
  return false;
}

function every(array, callback) {
  if (!Array.isArray(array)) throw new TypeError("Первый аргумент должен быть массивом");
  if (typeof callback !== "function") throw new TypeError("Второй аргумент должен быть функцией");
  for (let i = 0; i < array.length; i++) {
    if (!callback(array[i], i, array)) {
      return false;
    }
  }
  return true;
}

function reduce(array, callback, initialValue) {
  if (!Array.isArray(array)) throw new TypeError("Первый аргумент должен быть массивом");
  if (typeof callback !== "function") throw new TypeError("Второй аргумент должен быть функцией");

  let accumulator;
  let startIndex;

  if (initialValue !== undefined) {
    accumulator = initialValue;
    startIndex = 0;
  } else {
    if (array.length === 0) return undefined;
    accumulator = array[0];
    startIndex = 1;
  }

  for (let i = startIndex; i < array.length; i++) {
    accumulator = callback(accumulator, array[i], i, array);
  }
  return accumulator;
}
