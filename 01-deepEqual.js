const obj1 = {
  a: {
    b: 1,
  },
};

const obj2 = {
  a: {
    b: 2,
  },
};

const obj3 = {
  a: {
    b: 1,
  },
};

function deepEqual(obj1, obj2) {
  function _deepEqual(obj1, obj2, path) {
    if (obj1 === obj2) return;

    if (typeof obj1 !== typeof obj2) {
      throw new Error(
        `Не совпадение по пути: ${path}: разные типы (${typeof obj1} и ${typeof obj2})`
      );
    }

    if (
      obj1 === null ||
      obj2 === null ||
      typeof obj1 !== "object" ||
      typeof obj2 !== "object"
    ) {
      const bothNaN =
        typeof obj1 === "number" &&
        isNaN(obj1) &&
        typeof obj2 === "number" &&
        isNaN(obj2);
      if (!bothNaN) {
        throw new Error(
          `Не совпадение по пути: ${path}: разные значения (${obj1} и ${obj2})`
        );
      }
      return;
    }

    const isArrayObj1 = Array.isArray(obj1);
    const isArrayObj2 = Array.isArray(obj2);
    if (isArrayObj1 !== isArrayObj2) {
      throw new Error(
        "Не совпадение по пути: ${path}: один массив, другой объект"
      );
    }

    if (isArrayObj1 && isArrayObj2) {
      if (obj1.length !== obj2.length) {
        throw new Error(
          "Не совпадение по пути: ${path}: разные длины массивов (${obj1.length} и ${obj2.length})"
        );
      }
      for (let i = 0; i < obj1.length; i++) {
        _deepEqual(obj1[i], obj2[i], `${path}[${i}]`);
      }
      return;
    }

    const obj1Keys = Object.keys(obj1);
    const obj2Keys = Object.keys(obj2);

    if (obj1Keys.length !== obj2Keys.length) {
      throw new Error(
        "Не совпадение по пути: ${path}: разные количество свойств: (${obj1Keys.length} и ${obj2Keys.length})"
      );
    }

    for (const key of obj2Keys) {
      if (!obj1.hasOwnProperty(key)) {
        throw new Error(
          `Не совпадение по пути: ${path}: свойство ${key} отсутствует в obj1`
        );
      }
      _deepEqual(obj1[key], obj2[key], `${path}.${key}`);
    }
  }
  _deepEqual(obj1, obj2, "$");
}

deepEqual(obj1, obj1);
// OK

deepEqual(obj1, obj2);
// Error: a.b

deepEqual(obj1, obj3);
// OK
