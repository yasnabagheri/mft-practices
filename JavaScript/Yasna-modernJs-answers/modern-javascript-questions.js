/**
 * Exercise 1 – Named Exports
 *
 * Create a new file called mathUtils.js and write the following inside it:
 *
 *   1) Export a constant called PI with the value 3.14159.
 *   2) Export a function called circleArea(radius) that returns
 *      PI * radius * radius.
 *   3) Export a function called squarePerimeter(side) that returns
 *      side * 4.
 *   4) Also declare (but do NOT export directly) a constant called
 *      internalNote = "math helpers". This should NOT be accessible
 *      from outside the module.
 *
 * Then in your main file:
 *   5) Import PI, circleArea, and squarePerimeter using named imports.
 *   6) Log PI.
 *   7) Log circleArea(5).
 *   8) Log squarePerimeter(8).
 */

// Answer (write in your main file after creating mathUtils.js):
// 5)
import { PI, circleArea, squarePerimeter } from "./mathUtils";
// 6)
console.log(PI);
// 7)
console.log(circleArea(5));
// 8)
console.log(squarePerimeter(8));

/**
 * Exercise 2 – Renamed and Grouped Exports
 *
 * Create a new file called userUtils.js and write the following:
 *
 *   1) Declare (but do not export immediately):
 *        - userName = "Hossein"
 *        - userAge  = 23
 *        - userCity = "Tehran"
 *   2) At the bottom of the file, export all three in ONE export
 *      statement using { }.
 *      When exporting userAge, rename it to age.
 *      (just like totalQuantity was exported as totalItems)
 *
 * Then in your main file:
 *   3) Import userName, age, and userCity from userUtils.js.
 *   4) Log all three.
 */

// Answer (write in your main file after creating userUtils.js):
import { userName, age, userCity } from "./userUtils.js";
console.log(userName, age, userCity);

/**
 * Exercise 3 – Default Export and Import *
 *
 * Create a new file called greetings.js and write the following:
 *
 *   1) Export a named constant called language = "JavaScript".
 *   2) Export a DEFAULT function called greetUser(name) that logs:
 *      "Welcome, NAME! Happy coding."
 *
 * Then in your main file:
 *   3) Import the default export as greetUser and the named export
 *      language in the SAME import statement.
 *   4) Also import everything from greetings.js using * as Greetings.
 *   5) Call greetUser("Neda").
 *   6) Log language.
 *   7) Call Greetings.default("Armita") (this is how you call the
 *      default export when using import *).
 */

// Answer (write in your main file after creating greetings.js):
// 3)
import greetUser, { language } from "./greeting.js";
// 4)
import * as greeting from "./greeting.js";
// 5)
greetUser("Neda");
// 6)
console.log(language);
// 7)
greeting.default("Armita");

/**
 * Exercise 4 – Live Bindings
 *
 * Create a new file called counter.js and write the following:
 *
 *   1) Export a variable called count = 0.
 *   2) Export a function called increment() that increases count by 1
 *      and logs: "Count is now: VALUE" (VALUE is the new count).
 *
 * Then in your main file:
 *   3) Import count and increment from counter.js.
 *   4) Log count (should be 0).
 *   5) Call increment() three times.
 *   6) Log count again.
 *      Before running it, write your prediction in a comment:
 *      will count still show 0, or will it show the updated value?
 *      (Hint: ES module exports are LIVE bindings — they always reflect
 *      the current value of the exported variable.)
 */

// Answer (write in your main file after creating counter.js):
// 3)
import { count, increment } from "./counter.js";
// 4)
console.log(count);
// 5)
increment();
increment();
increment();
// 6)
console.log(count);

/**
 * Exercise 5 – ES5 Module Pattern (IIFE)
 *
 * Write an IIFE (immediately invoked function expression) that creates
 * a private inventory module:
 *
 *   - Private variable: items = []
 *   - Private variable: maxCapacity = 10
 *   - Public method: addItem(name, qty) that pushes { name, qty } into
 *     items and logs: "QTY × NAME added."
 *   - Public method: getTotal() that returns the total number of items
 *     summed across all entries (use reduce on items, summing qty).
 *   - Public method: listItems() that logs each item in the format:
 *     "QTY × NAME"
 *   - The returned object should expose ONLY addItem, getTotal, and
 *     listItems — not items or maxCapacity.
 *
 * Store the result in a variable called inventoryModule.
 *
 * 1) Call inventoryModule.addItem("Laptop", 3).
 * 2) Call inventoryModule.addItem("Phone", 5).
 * 3) Call inventoryModule.listItems().
 * 4) Log inventoryModule.getTotal() — should be 8.
 * 5) Try logging inventoryModule.items and inventoryModule.maxCapacity.
 *    Write your prediction in a comment: what will you see?
 */

// Answer:
const inventoryModule = (function () {
  const items = [];
  const maxCapacity = 10;

  const addItem = function (name, qty) {
    items.push({ name, qty });
    console.log(`${qty} x ${name} added.`);
  };

  const getTotal = function () {
    return items.reduce((acc, item) => {
      return acc + item.qty;
    }, 0);
  };

  const listItems = function () {
    items.forEach((item) => {
      console.log(`${item.qty} x ${item.name}`);
    });
  };

  return { addItem, getTotal, listItems };
})();

// 1)
inventoryModule.addItem("Laptop", 3);
// 2)
inventoryModule.addItem("Phone", 5);
// 3)
inventoryModule.listItems();
// 4)
console.log(inventoryModule.getTotal());
// 5) they are private so the are undifined
console.log(inventoryModule.item);
console.log(inventoryModule.maxCapacity);

/**
 * Exercise 6 – Module Pattern: Extending a Module
 *
 * Continue from Exercise 5. The inventoryModule is already defined.
 *
 * 1) Write a second IIFE that takes inventoryModule as an argument
 *    (pass it in when calling the IIFE at the bottom).
 *    Call the result inventoryReporter.
 * 2) Inside it, expose a method called report() that:
 *      - Calls inventoryModule.listItems() to print all items.
 *      - Logs: "Total items in stock: N" (N is inventoryModule.getTotal()).
 * 3) Call inventoryReporter.report().
 */

// Answer:
const inventoryReporter = (function (module) {
  const report = function () {
    module.listItems();

    const total = module.getTotal();
    console.log(`Total items in stock: ${total}`);
  };

  // ۳. برگرداندن متد report
  return {
    report: report,
  };
})(inventoryModule);
// 3)
inventoryReporter.report();

/**
 * Exercise 7 – CommonJS vs ES Modules: Concept Questions
 *
 * Answer each question by writing a short value or keyword in a comment.
 * (These are concept questions — no code to run.)
 *
 * 1) In CommonJS (Node.js), what keyword do you use to import a module?
 *    // Answer: require
 *
 * 2) In CommonJS, what object/property do you use to export from a module?
 *    // Answer: module.exports
 *
 * 3) In ES Modules, what happens if you try to use a named export that
 *    was NOT exported from the source module?
 *    // Answer: syntaxError
 *
 * 4) Can you use top-level await (await outside of any async function)
 *    in a CommonJS file?
 *    // Answer: No (Only possible in ES Modules)
 *
 * 5) What is the difference between a named export and a default export?
 *    Write one key difference in a comment.
 *    // Answer: Named exports require {} and allow multiple exports per file; Default export doesn't use {} and allows only one per
 */

// Answer:
// 1)  Answer: require
// 2) Answer: module.exports
// 3) Answer: syntaxError
// 4) Answer: No (Only possible in ES Modules)
// 5) Answer: Named exports require {} and allow multiple exports per file; Default export doesn't use {} and allows only one per

/**
 * Exercise 8 – Polyfilling: Concept Questions
 *
 * Answer each question in a comment.
 *
 * 1) What problem does polyfilling solve? (one sentence)
 *    // Answer: ___
 *
 * 2) Which npm package is used to polyfill modern JavaScript features
 *    like Array.from, Promise, and Object.assign for older browsers?
 *    // Answer: ___
 *
 * 3) Which npm package is used specifically to polyfill async/await
 *    for older browsers?
 *    // Answer: ___
 *
 * 4) If you write the class field:
 *      greeting = "Hey";
 *    inside a class, what does polyfilling do with this in older
 *    environments that don't support class fields?
 *    // Answer: ___
 */

// Answer:
// 1) Polyfilling provides modern functionality to older browsers that do not natively support it.
// 2) core-js
// 3) regenerator-runtime
// 4) It transforms the class field into a property assigned inside the constructor.

/**
 * Bonus 1 – Predict the Output (Module Execution Order)
 *
 * Imagine you have two files:
 *
 *   --- logger.js ---
 *   console.log("logger.js is running");
 *   export const message = "Hello from logger";
 *
 *   --- main.js ---
 *   import { message } from "./logger.js";
 *   console.log("main.js is running");
 *   console.log(message);
 *
 * In a comment, write the EXACT order the three console.log lines
 * will appear and explain why the module file runs before the main file.
 *
 * // Prediction:
 * // 1st: ___
 * // 2nd: ___
 * // 3rd: ___
 * // Why does the imported module run first? ___
 */

// Answer:
// Prediction:
// 1st: "logger.js is running"
// 2nd: "main.js is running"
// 3rd: "Hello from logger"

// Why does the imported module run first?
// Because ES Modules must resolve and execute all imported dependencies before the main file starts executing.

/**
 * Bonus 2 – Find and Fix the Bug (Module Pattern)
 *
 * Here is a broken module pattern:
 *
 *   const counterModule = (function () {
 *     let count = 0;
 *
 *     return {
 *       increment: function () { count++; },
 *       getCount: count,
 *     };
 *   })();
 *
 *   counterModule.increment();
 *   counterModule.increment();
 *   console.log(counterModule.getCount); // Expected: 2
 *
 * 1) Before running it, write your prediction in a comment:
 *    will getCount show 2, or something else?
 * 2) Run it and check.
 * 3) Fix the bug so getCount always returns the current count.
 *    (Hint: the problem is in how getCount is defined — it captures
 *    the VALUE of count at creation time, not a live reference.)
 */

// Answer:
const counterModule = (function () {
  let count = 0;

  return {
    increment: function () {
      count++;
    },
    getCount: function () {
      return count;
    },
  };
})();
// 1) Prediction:
// It will show 0, not 2.
// Because getCount captured the initial value of count (0) at creation time,
// rather than returning the updated value.
counterModule.increment();
counterModule.increment();
console.log(counterModule.getCount()); // Expected: 2

/**
 * Bonus 3 – Build It: Mini Plugin System Using Module Pattern
 *
 * Combine the ES5 module pattern and the concept of extending modules
 * to build a small plugin system.
 *
 * 1) Create a base module called appCore using an IIFE:
 *      - Private array: plugins = []
 *      - Public method: registerPlugin(name) that pushes name into
 *        plugins and logs: "Plugin 'NAME' registered."
 *      - Public method: listPlugins() that logs all plugin names
 *        or "No plugins registered." if the array is empty.
 *      - Public method: pluginCount() that returns plugins.length.
 *
 * 2) Create a second IIFE called analyticsPlugin that receives appCore
 *    as a parameter. Inside it:
 *      - Call appCore.registerPlugin("Analytics") immediately.
 *      - Expose a method called trackEvent(eventName) that logs:
 *        "Analytics tracked: EVENTNAME"
 *    Pass appCore when calling this IIFE.
 *
 * 3) Create a third IIFE called notificationPlugin that receives
 *    appCore as a parameter. Inside it:
 *      - Call appCore.registerPlugin("Notifications") immediately.
 *      - Expose a method called sendNotification(message) that logs:
 *        "Notification sent: MESSAGE"
 *    Pass appCore when calling this IIFE.
 *
 * 4) Call appCore.listPlugins() — should show both plugins.
 * 5) Log appCore.pluginCount() — should be 2.
 * 6) Call analyticsPlugin.trackEvent("page_view").
 * 7) Call notificationPlugin.sendNotification("Welcome!").
 */

// Answer:
const appCore = (function () {
  const plugins = [];

  const registerPlugin = function (name) {
    plugins.push(name);
    console.log(`Plugin ${name} registered`);
  };

  const listPlugin = function () {
    if (plugins.length === 0) {
      console.log("No plugins registered.");
    } else {
      plugins.forEach((pluginName) => console.log(pluginName));
    }
  };

  const pluginCount = function () {
    return plugins.length;
  };

  return { registerPlugin, listPlugin, pluginCount };
})();

const analyticsPlugin = (function (core) {
  core.registerPlugin("Analytics");

  const trackEvent = function (eventName) {
    console.log(`Analytics tracked: ${eventName}`);
  };

  return { trackEvent };
})(appCore);

const notificationPlugin = (function (core) {
  core.registerPlugin("Notifications");

  const sendNotification = function (message) {
    console.log(`Notification sent: ${message}`);
  };
  return { sendNotification };
})(appCore);

// 4)
appCore.listPlugin();
// 5)
console.log(appCore.pluginCount());
// 6)
analyticsPlugin.trackEvent("page_view");
// 7)
notificationPlugin.sendNotification("Welcome!");
