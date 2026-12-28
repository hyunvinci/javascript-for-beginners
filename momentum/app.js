const calculator = {
    plus: function (a, b) {
        return a+b;
    },
    minus: function (a, b) {
        return a-b;
    },
    multiply: function (a, b) {
        return a*b;
    },
    division: function (a, b) {
        return a/b;
    },
    power: function (a, b) {
        return a**b;
    }
}

let result = 0;

for (let i = 0; i < Object.keys(calculator).length; i++) {
    result = calculator[Object.keys(calculator)[i]](
        i + 10,
        i === 0 ? i + 4 : result
    );

    console.log(result);
}