// Write a loop that goes from 1 to 100, but stops (using break) when it encounters the first square number (like 4, 9, 16, etc.)
for (let i = 1; i <= 100; i++) {
  console.log(`Checking: ${i}`);

  const checkSquare = Math.sqrt(i);
  if (i > 1 && Number.isInteger(checkSquare)) {
    console.log(` Found square number: ${i}`);
    break;
  }

  console.log(`${i} is not a square number`);
}
