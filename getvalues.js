function getValues(array, key) {
  return array.map(obj => obj[key]);
}
console.log(getValues(students21, "marks"));
