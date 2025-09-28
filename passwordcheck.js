// Make sure to install readline-sync: npm install readline-sync
const readlineSync = require("readline-sync");

function isValidPassword(password) {
  const hasUppercase = /[A-Z]/.test(password);
  const hasNumber = /[0-9]/.test(password);
  const hasMinLength = password.length >= 8;

  return hasUppercase && hasNumber && hasMinLength;
}

let password;

do {
  password = readlineSync.question("Enter your password: ");

  if (!isValidPassword(password)) {
    console.log(
      "Password does not meet requirements. Make sure it is at least 8 characters long, contains at least one uppercase letter, and at least one number."
    );
  }
} while (!isValidPassword(password));

console.log("Password is valid! You have been successful.");
