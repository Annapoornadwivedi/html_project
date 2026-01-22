// 1️⃣ CALLBACK EXAMPLE
function callbackExample(callback) {
  setTimeout(() => {
    callback("Callback executed");
  }, 1000);
}

callbackExample(function(message) {
  console.log(message);
});


// 2️⃣ PROMISE EXAMPLE
function promiseExample() {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      resolve("Promise resolved");
    }, 2000);
  });
}

promiseExample()
  .then(result => {
    console.log(result);
  })
  .catch(error => {
    console.log(error);
  });


// 3️⃣ ASYNC / AWAIT EXAMPLE
function asyncExample() {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve("Async/Await completed");
    }, 3000);
  });
}

async function runAsync() {
  let result = await asyncExample();
  console.log(result);
}

runAsync();
