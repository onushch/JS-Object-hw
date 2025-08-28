function checkNullOrUndefined(obj) {
  console.log('checkNullOrUndefined:', obj === null || obj === undefined);
}
checkNullOrUndefined(null);
checkNullOrUndefined(undefined);
checkNullOrUndefined({});

function isEmptyObject(obj) {
  console.log('isEmptyObject:', Object.keys(obj).length === 0);
}
isEmptyObject({});
isEmptyObject({a:1});

function sortObjects(arr, prop, order = 'asc') {
  const sorted = [...arr].sort((a, b) => {
    if (order === 'asc') return a[prop] > b[prop] ? 1 : -1;
    else return a[prop] < b[prop] ? 1 : -1;
  });
  console.log(`sortObjects by ${prop} (${order}):`, sorted);
}

const products = [
  {name: 'Apple', price: 20},
  {name: 'Banana', price: 10},
  {name: 'Orange', price: 15}
];
sortObjects(products, 'price', 'asc');
sortObjects(products, 'price', 'desc');

function printObjectProps(obj) {
  console.log('printObjectProps:');
  for (let key in obj) {
    if (obj.hasOwnProperty(key)) {
      console.log(`${key}: ${obj[key]}`);
    }
  }
}
printObjectProps({name: 'Ilya', age: 21, city: 'Rivne'});
