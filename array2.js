let sevenArray = Array(7);
sevenArray.fill("Hello");
console.log(sevenArray);

sevenArray.fill("Hi",1,3);
console.log(sevenArray);

let myArray = Array(5);
for (i = 0; i < myArray.length; i ++){
    myArray[i] = i*10;
}
console.log(myArray);