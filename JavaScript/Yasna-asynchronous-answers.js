/**
 * Exercise 1 – Creating and Consuming a Promise
 *
 * 1) Create a Promise called coinFlip. Inside the executor:
 *      - If Math.random() >= 0.5, resolve with "Heads!"
 *      - Otherwise reject with a new Error("Tails!")
 * 2) Consume coinFlip with .then() and .catch():
 *      - .then() logs the result.
 *      - .catch() logs: "Error: " + error.message
 * 3) Run the code a few times to see both outcomes.
 */

// Answer:
// const coinFlip = new Promise(function (resolve, reject) {
//   if (Math.random() >= 0.5) {
//     resolve("Heads!");
//   } else {
//     reject(new Error("Tails!"));
//   }
// });
// coinFlip
//   .then((result) => console.log(result))
//   .catch((error) => console.log("Error: " + error.message));

/**
 * Exercise 2 – Promisifying setTimeout (the wait function)
 *
 * 1) Write a function called wait that takes one parameter (seconds)
 *    and returns a new Promise that resolves (with no value) after
 *    the given number of seconds using setTimeout.
 * 2) Chain .then() calls to log these messages, each 1 second apart:
 *      "1 second passed."
 *      "2 seconds passed."
 *      "3 seconds passed."
 *    (Each .then() should return wait(1) to chain to the next one.)
 */

// Answer:
// const wait = function (seconds) {
//   return new Promise(function (resolve) {
//     setTimeout(resolve, seconds * 1000);
//   });
// };
// wait(1)
//   .then(() => {
//     console.log("1 second passed.");
//     return wait(1);
//   })
//   .then(() => {
//     console.log("2 second passed.");
//     return wait(1);
//   })
//   .then(() => {
//     console.log("3 seconds passed.");
//     return wait(1);
//   });

/**
 * Exercise 3 – Promise.resolve and Promise.reject
 *
 * 1) Create an immediately resolved Promise with the value
 *    "Task done!" and log the result using .then().
 * 2) Create an immediately rejected Promise with a new Error
 *    "Task failed!" and log the error message using .catch().
 */

// Answer:
// Promise.resolve("Task done!").then((result) => console.log(result));
// Promise.reject(new Error("Task failed")).catch((error) =>
//   console.log(error.message),
// );

/**
 * Exercise 4 – .then / .catch / .finally Chain
 *
 * Write a function called fetchScore that takes one parameter (score).
 * It returns a Promise that:
 *   - Resolves with "Pass" if score >= 50.
 *   - Rejects with a new Error("Fail") if score < 50.
 *
 * 1) Call fetchScore(75) and chain:
 *      .then()    → logs "Result: Pass"
 *      .catch()   → logs "Error: " + error.message
 *      .finally() → logs "Check complete."
 * 2) Call fetchScore(30) and chain the same handlers.
 * 3) Before running step 2, write your prediction in a comment:
 *    which handlers will run?
 */

// Answer:
// const fetchScore = function (score) {
//   return new Promise(function (resolve, reject) {
//     if (score >= 50) {
//       resolve("Pass");
//     } else {
//       reject(new Error("Fail"));
//     }
//   });
// };
// fetchScore(75)
//   .then((result) => console.log("Result :" + result))
//   .catch((error) => console.log("Error: " + error.message))
//   .finally(() => console.log("Check complete"));

// fetchScore(30)
//   .then((result) => console.log("Result :" + result))
//   .catch((error) => console.log("Error: " + error.message))
//   .finally(() => console.log("Check complete"));

// 3) my guess => error will run

/**
 * Exercise 5 – Chaining Promises
 *
 * Write a function called delayedDouble that takes a number (n) and
 * returns a Promise that resolves with n * 2 after 500ms.
 *
 * 1) Chain three calls so each result feeds into the next:
 *      delayedDouble(2) → delayedDouble(result) → delayedDouble(result)
 * 2) At the end of the chain, log the final value.
 *    (Start with 2; the expected final value is 16.)
 */

// Answer:
// const delayedDouble = function (n) {
//   return new Promise(function (resolve, reject) {
//     setTimeout(function () {
//       resolve(n * 2);
//     }, 500);
//   });
// };
// delayedDouble(2)
//   .then((result) => {
//     return delayedDouble(result);
//   })
//   .then((result) => {
//     return delayedDouble(result);
//   })
//   .then((result) => {
//     console.log(result);
//   });

/**
 * Exercise 6 – Error Handling in Promise Chains
 *
 * Write a function called riskyTask that takes a number (attempt) and
 * returns a Promise that:
 *   - Resolves with "Success on attempt ATTEMPT" if attempt === 2.
 *   - Rejects with a new Error("Failed on attempt ATTEMPT") otherwise.
 *
 * 1) Call riskyTask(1) and handle it with .then(), .catch(), .finally().
 *    Log each result or error in the appropriate handler.
 *    .finally() logs: "Task finished."
 * 2) Call riskyTask(2) and use the same handlers.
 */

// Answer:
// const riskyTask = function (attempt) {
//   return new Promise(function (resolve, reject) {
//     if (attempt === 2) {
//       resolve(`Success on attempt ${attempt}`);
//     } else {
//       reject(new Error(`Failed on attempt ${attempt}`));
//     }
//   });
// };
// riskyTask(1)
//   .then((result) => console.log(result))
//   .catch((error) => console.log(error.message))
//   .finally(() => console.log("Task finished."));

// riskyTask(2)
//   .then((result) => console.log(result))
//   .catch((error) => console.log(error.message))
//   .finally(() => console.log("Task finished."));

/**
 * Exercise 7 – Async/Await: Basic
 *
 * Write an async function called getGreeting that:
 *   - Awaits a Promise that resolves with "Hello, world!" after 1 second
 *     (use the wait function from Exercise 2, or create a new inline
 *     Promise with setTimeout).
 *   - Logs the greeting after awaiting.
 *
 * 1) Call getGreeting().
 * 2) Log "This runs before getGreeting finishes." AFTER calling
 *    getGreeting() — confirm it appears BEFORE "Hello, world!" in the
 *    console.
 */

// Answer:
// const getGreeting = async function () {
//   const greeting = await new Promise((resolve) =>
//     setTimeout(function () {
//       resolve("Hello, world!");
//     }, 1000),
//   );
//   console.log(greeting);
// };
// // 1)
// getGreeting();
// // 2)
// console.log("This runs before getGreeting finishes.");

/**
 * Exercise 8 – Async/Await with try/catch
 *
 * Write an async function called checkAge that takes a number (age).
 * Inside it:
 *   - Use try/catch to wrap all code.
 *   - Await a Promise that:
 *       resolves with "Access granted." if age >= 18.
 *       rejects with a new Error("Access denied. Too young.") if age < 18.
 *   - In the try block, log the resolved value.
 *   - In the catch block, log: "Caught: " + error.message
 *
 * 1) Call checkAge(20).
 * 2) Call checkAge(15).
 */

// Answer:
// const checkAge = async function (age) {
//   try {
//     const accessResult = await new Promise((resolve, reject) => {
//       if (age >= 18) {
//         resolve("Access granted.");
//       } else {
//         reject(new Error("Access denied. Too young."));
//       }
//     });
//     console.log(accessResult);
//   } catch (error) {
//     console.log("Caught: " + error.message);
//   }
// };
// // 1)
// checkAge(20);
// checkAge(15);

/**
 * Exercise 9 – Returning a Value from an Async Function
 *
 * Write an async function called getSquare that takes a number (n) and:
 *   - Awaits a Promise that resolves with n * n after 500ms.
 *   - Returns the result.
 *
 * 1) Call getSquare(6).
 * 2) Since getSquare returns a Promise, use .then() to log the result.
 * 3) Also consume getSquare(9) using async/await inside an immediately
 *    invoked async function (IIFE):
 *      (async function () {
 *        const result = await getSquare(9);
 *        console.log(result);
 *      })();
 */

// Answer:
const getSquare = async function (n) {
  const squared = await new Promise((resolve) => {
    setTimeout(() => {
      resolve(n * n);
    }, 500);
  });
  return squared;
};
// 2)
getSquare(6).then((result) => console.log(result));
// 3)
(async function () {
  const result = await getSquare(9);
  console.log(result);
})();

/**
 * Exercise 10 – Promise.all
 *
 * Write three functions that each return a Promise resolving with a
 * string after a short delay:
 *   - taskA(): resolves "Task A done" after 300ms
 *   - taskB(): resolves "Task B done" after 100ms
 *   - taskC(): resolves "Task C done" after 200ms
 *
 * 1) Use Promise.all to run all three in parallel.
 * 2) Log the array of results when all three finish.
 * 3) Then add a fourth function taskD() that rejects with a new Error
 *    "Task D failed" after 150ms.
 *    Pass taskA(), taskB(), taskC(), taskD() to Promise.all.
 *    Use .catch() to log: "Promise.all failed: " + error.message
 *    Before running it, write your prediction in a comment: what happens?
 */

// Answer:
const taskA = function () {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve("Task A done");
    }, 300);
  });
};
const taskB = function () {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve("Task B done");
    }, 100);
  });
};
const taskC = function () {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve("Task C done");
    }, 200);
  });
};
// 3)
const taskD = function () {
  return new Promise(function (_, reject) {
    setTimeout(() => {
      reject(new Error("Task D failed"));
    }, 150);
  });
};

Promise.all([taskA(), taskB(), taskC()])
  .then((results) => console.log(results))
  .catch((error) => console.log("Error: " + error.message));

// 3)
Promise.all([taskA(), taskB(), taskC(), taskD()])
  .then((results) => console.log(results))
  .catch((error) => console.log("Promise.all failed : " + error.message));

/**
 * Exercise 11 – Promise.race and Promise.allSettled
 *
 * Use the same taskA, taskB, taskC functions from Exercise 10.
 *
 * 1) Use Promise.race with all three. Log the result.
 *    Before running it, write your prediction in a comment:
 *    which task will win the race?
 * 2) Add taskD() (rejects after 150ms) from Exercise 10 as a fourth
 *    task. Use Promise.allSettled with all four tasks and log each
 *    result: if fulfilled, log the value; if rejected, log the error.
 */

// Answer:
// 1) taskB will win the race
Promise.race([taskA(), taskB(), taskC()]).then((winner) => console.log(winner));
// 2)
Promise.allSettled([taskA(), taskB(), taskC(), taskD()]).then(
  (setteledResult) => {
    setteledResult.forEach((result) => {
      if (result.status === "fulfilled") {
        console.log(result.value);
      } else {
        console.log(result.reason.message);
      }
    });
  },
);
/**
 * Exercise 12 – Promise.any
 *
 * Write three functions:
 *   - failA(): rejects with new Error("A failed") after 100ms
 *   - failB(): rejects with new Error("B failed") after 200ms
 *   - successC(): resolves "C succeeded" after 300ms
 *
 * 1) Use Promise.any with all three. Log the result.
 *    Before running it, write your prediction in a comment:
 *    what will be logged?
 * 2) Now make all three fail: replace successC with failC() that
 *    rejects with new Error("C failed") after 300ms.
 *    Use Promise.any with all three and add .catch() to log the error.
 *    Before running it, write your prediction in a comment.
 */

// Answer:
const failA = () => {
  return new Promise((_, reject) => {
    setTimeout(() => {
      reject(new Error("A failed"));
    }, 100);
  });
};
const failB = () => {
  return new Promise((_, reject) => {
    setTimeout(() => {
      reject(new Error("B failed"));
    }, 200);
  });
};
const successC = () => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve("C succeeded");
    }, 300);
  });
};
// 1) my guess => successC will log
Promise.any([failA(), failB(), successC()]).then((result) =>
  console.log(result),
);
// 2) My prediction: Since A, B, and C all reject,
// Promise.any will move directly to the .catch() block.
const failC = () => {
  return new Promise((_, reject) => {
    setTimeout(() => {
      reject(new Error("C failed"));
    }, 300);
  });
};
Promise.any([failA(), failB(), failC()])
  .then((result) => console.log(result))
  .catch((error) => console.log(error.message));

/**
 * Bonus 1 – Predict the Output (Event Loop)
 *
 * Look at this code. Do NOT run it yet.
 * In a comment, write the exact order you expect the four lines
 * to be logged (1st, 2nd, 3rd, 4th).
 *
 *   console.log("A");
 *   setTimeout(() => console.log("B"), 0);
 *   Promise.resolve("C").then((v) => console.log(v));
 *   console.log("D");
 *
 * After writing your prediction, run the code and check.
 */

// Answer:
// 1st: A
// 2nd: D
// 3rd: C
// 4th: B
console.log("A");
setTimeout(() => console.log("B"), 0);
Promise.resolve("C").then((v) => console.log(v));
console.log("D");

/**
 * Bonus 2 – Find and Fix the Bug (async/await)
 *
 * Here is broken async code:
 *
 *   async function loadData() {
 *     const result = Promise.resolve("Data loaded");
 *     console.log(result);
 *   }
 *   loadData();
 *
 * 1) Before running it, write your prediction in a comment:
 *    what will console.log print — the string, or something else?
 * 2) Run it and check.
 * 3) Fix the function so console.log actually prints "Data loaded"
 *    (add the missing keyword).
 */

// Answer:
async function loadData() {
  const result = await Promise.resolve("Data loaded");
  console.log(result);
}
loadData();
// 1) it will return a promise
// 3) I added await before promise

/**
 * Bonus 3 – Build It: Async Task Pipeline
 *
 * Combine async/await, try/catch, and Promise combinators.
 *
 * Write these helper functions (all return Promises):
 *   - fetchUser(id): resolves { id, name: "User_ID" } after 200ms
 *     (replace ID with the actual id value in the name).
 *     Rejects with new Error("User not found") if id <= 0.
 *   - fetchPosts(userId): resolves an array
 *     ["Post 1 by USER", "Post 2 by USER"] after 300ms
 *     (replace USER with userId).
 *   - fetchComments(postTitle): resolves
 *     ["Comment on: TITLE"] after 100ms
 *     (replace TITLE with postTitle).
 *
 * 1) Write an async function called loadUserData(id) that:
 *      - Awaits fetchUser(id) and logs the user.
 *      - Awaits fetchPosts(user.id) and logs the posts.
 *      - Awaits Promise.all to fetch comments for ALL posts in parallel.
 *      - Logs all comments.
 *      - Wraps everything in try/catch and logs errors if any.
 *
 * 2) Call loadUserData(1) — all steps should succeed.
 * 3) Call loadUserData(-1) — the catch block should handle the error.
 */

// Answer:
const fetchUser = function (id) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (id <= 0) {
        reject(new Error("User not found"));
      } else {
        resolve({ id: id, name: `User_${id}` });
      }
    }, 200);
  });
};

const fetchPosts = function (userId) {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve([`Post 1 by ${userId}`, `Post 2 by ${userId}`]);
    }, 300);
  });
};

const fetchComments = function (postTitle) {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve([`Comment on: ${postTitle}`]);
    }, 100);
  });
};
// 1)
const loadUserData = async function (id) {
  try {
    const userData = await fetchUser(id);
    console.log(userData);

    const userPosts = await fetchPosts(userData.id);
    console.log(userPosts);

    const commentPromises = userPosts.map((userPosts) =>
      fetchComments(userPosts),
    );
    console.log(commentPromises);

    const allComments = await Promise.all(commentPromises);
    console.log("All Comments:", allComments);
  } catch (error) {
    console.log("Error" + error.message);
  }
};

// 2)
loadUserData(1);
setTimeout(() => {
  console.log("--- Now testing error ---");
  loadUserData(-1);
}, 2000);
