function maskEmail(email) {
  let atIndex = email.indexOf("@");
  
  let username = email.slice(0, atIndex);
  let domain = email.slice(atIndex);
  
  let firstChar = username[0];
  let lastChar = username[username.length - 1];
  
  let maskedMiddle = "*".repeat(username.length - 2);
  
  return firstChar + maskedMiddle + lastChar + domain;
}

let email = "apple.pie@example.com";



console.log(maskEmail(email));