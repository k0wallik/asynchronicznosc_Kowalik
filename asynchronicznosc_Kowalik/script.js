// 1
function helloWorld() {
    setTimeout(() => {
      console.log("Hello World!");
    }, 3000);
  }
  
  helloWorld();

  // 2

  function readName(obj) {
    try {
      if (!obj || typeof obj.name !== "string") {
        throw new Error("Brak właściwości 'name' lub niepoprawny typ!");
      }
      console.log(`Imię: ${obj.name}`);
    } catch (error) {
      console.error("Błąd:", error.message);
    }
  }
  
  readName({ name: "Ala" });
  
  readName({ surname: "Kowalska" });
  
// 3

function checkNumber(num, callback) {
    if (typeof num !== "number") {
      return callback("To nie jest liczba!");
    }
  
    if (num % 2 === 0) {
      callback(null, "Liczba jest parzysta");
    } else {
      callback(null, "Liczba jest nieparzysta");
    }
  }
  
  // Testy
  checkNumber(4, (err, result) => {
    if (err) console.error(err);
    else console.log(result);
  });
  
  checkNumber(7, (err, result) => {
    if (err) console.error(err);
    else console.log(result);
  });

  
  // 4
  
  function randomTask() {
    return new Promise((resolve, reject) => {
      const success = Math.random() < 0.5;
  
      setTimeout(() => {
        if (success) {
          resolve("Sukces");
        } else {
          reject("Niepowodzenie");
        }
      }, 1000);
    });
  }
  
  async function runTask() {
    try {
      const result = await randomTask();
      console.log(result);
    } catch (error) {
      console.error(error);
    }
  }
  
  runTask();
  