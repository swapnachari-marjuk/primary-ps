const makePingpong = () => {
  let number = 0;
  for (let index = 0; index < 20; index++) {
    number++;

    if (number % 3 == 0 && number % 5 == 0) {
      console.log("pingpong");
    }
    if (number % 3 == 0) {
      console.log("Ping");
    } else if (number % 5 == 0) {
      console.log("pong");
    } else {
      console.log(number);
    }
  }
};

makePingpong();
