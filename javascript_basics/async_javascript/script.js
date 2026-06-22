/* Asynchronous JavaScript examples */

console.log("A");

setTimeout(() => {
  console.log("B - timeout macrotask");
}, 0);

Promise.resolve().then(() => {
  console.log("C - promise microtask");
});

console.log("D");

function fakeApi(name, delay, shouldFail = false) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (shouldFail) {
        reject(new Error(`${name} failed`));
        return;
      }

      resolve(`${name} success`);
    }, delay);
  });
}

async function runAsyncExamples() {
  try {
    const user = await fakeApi("user", 20);
    console.log(user); // user success
  } catch (error) {
    console.log(error.message);
  }

  const parallelResults = await Promise.all([
    fakeApi("profile", 10),
    fakeApi("settings", 15),
  ]);

  console.log(parallelResults); // [ "profile success", "settings success" ]

  const settledResults = await Promise.allSettled([
    fakeApi("orders", 10),
    fakeApi("payments", 10, true),
  ]);

  console.log(settledResults.map((result) => result.status)); // [ "fulfilled", "rejected" ]

  const fastest = await Promise.race([
    fakeApi("slow", 30),
    fakeApi("fast", 5),
  ]);

  console.log(fastest); // fast success
}

function withTimeout(promise, timeoutMs) {
  const timeout = new Promise((_, reject) => {
    setTimeout(() => {
      reject(new Error("Request timed out"));
    }, timeoutMs);
  });

  return Promise.race([promise, timeout]);
}

runAsyncExamples().then(() => {
  return withTimeout(fakeApi("quick request", 5), 50);
}).then((result) => {
  console.log(result); // quick request success
});

/*
Event loop interview examples

These examples use delayed starts so each output group is easier to read.
*/

function printTitle(title) {
  console.log(`\n${title}`);
}

setTimeout(() => {
  printTitle("Example 1: Promise vs timer");

  console.log("Start");

  setTimeout(() => {
    console.log("Timeout");
  }, 0);

  Promise.resolve().then(() => {
    console.log("Promise");
  });

  console.log("End");

  // Output: Start, End, Promise, Timeout
}, 100);

setTimeout(() => {
  printTitle("Example 2: Nested timer inside promise");

  console.log("A");

  setTimeout(() => {
    console.log("B");
  }, 0);

  Promise.resolve().then(() => {
    console.log("C");

    setTimeout(() => {
      console.log("D");
    }, 0);
  });

  Promise.resolve().then(() => {
    console.log("E");
  });

  console.log("F");

  // Output: A, F, C, E, B, D
}, 200);

setTimeout(() => {
  printTitle("Example 3: async function and await");

  async function test() {
    console.log("A");

    await Promise.resolve();

    console.log("B");
  }

  console.log("C");

  test();

  console.log("D");

  // Output: C, A, D, B
}, 300);

setTimeout(() => {
  printTitle("Example 4: await and promise order");

  console.log("1");

  setTimeout(() => {
    console.log("2");
  }, 0);

  async function run() {
    console.log("3");

    await null;

    console.log("4");
  }

  run();

  Promise.resolve().then(() => {
    console.log("5");
  });

  console.log("6");

  // Output: 1, 3, 6, 4, 5, 2
}, 400);

setTimeout(() => {
  printTitle("Example 5: microtask inside timer");

  console.log("A");

  setTimeout(() => {
    console.log("B");

    Promise.resolve().then(() => {
      console.log("C");
    });
  }, 0);

  setTimeout(() => {
    console.log("D");
  }, 0);

  console.log("E");

  // Output: A, E, B, C, D
}, 500);

setTimeout(() => {
  printTitle("Example 6: nested microtasks");

  console.log("Start");

  Promise.resolve().then(() => {
    console.log("Promise 1");

    Promise.resolve().then(() => {
      console.log("Promise 2");
    });
  });

  Promise.resolve().then(() => {
    console.log("Promise 3");
  });

  console.log("End");

  // Output: Start, End, Promise 1, Promise 3, Promise 2
}, 600);

setTimeout(() => {
  printTitle("Example 7: promise chaining");

  Promise.resolve()
    .then(() => {
      console.log("A");
      return "B";
    })
    .then((value) => {
      console.log(value);
    });

  // Output: A, B
}, 700);

setTimeout(() => {
  printTitle("Example 8: thrown error skips next then");

  Promise.resolve()
    .then(() => {
      throw new Error("Failed");
    })
    .then(() => {
      console.log("Success");
    })
    .catch((error) => {
      console.log(error.message);
    });

  // Output: Failed
}, 800);

setTimeout(() => {
  printTitle("Example 9: catch can recover");

  Promise.reject("Error")
    .catch((error) => {
      console.log(error);
      return "Recovered";
    })
    .then((value) => {
      console.log(value);
    });

  // Output: Error, Recovered
}, 900);

setTimeout(() => {
  printTitle("Example 10: catch can rethrow");

  Promise.reject("Error")
    .catch((error) => {
      console.log(error);
      throw new Error("Still failed");
    })
    .then(() => {
      console.log("Success");
    })
    .catch((error) => {
      console.log(error.message);
    });

  // Output: Error, Still failed
}, 1000);

setTimeout(() => {
  printTitle("Example 11: async function returns a promise");

  async function test() {
    return 10;
  }

  test().then((value) => {
    console.log(value);
  });

  // Output: 10
}, 1100);

setTimeout(() => {
  printTitle("Example 12: Promise.allSettled");

  Promise.allSettled([
    fakeApi("user", 10),
    fakeApi("orders", 10, true),
  ]).then((results) => {
    console.log(results.map((result) => result.status));
  });

  // Output: [ "fulfilled", "rejected" ]
}, 1200);
