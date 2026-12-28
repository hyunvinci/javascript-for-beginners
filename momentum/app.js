const calculator = {
    result: undefined,
    add: function (a, b) {
        this.result = a+b
        console.log(a+'+'+b+'='+this.result);
    },
    minus: function (a, b) {
        this.result = a-b
        console.log(a+'-'+b+'='+this.result);
    },
    multiply: function (a, b) {
        this.result = a*b
        console.log(a+'x'+b+'='+this.result);
    },
    division: function (a, b) {
        this.result = a/b
        console.log(a+'÷'+b+'='+this.result);
    },
    power: function (a, b) {
        this.result = a**b
        console.log(a+'**'+b+'='+this.result);
    }
}

calculator.add(3,4);
calculator.minus(3,4);
calculator.multiply(3,4);
calculator.division(3,4);
calculator.power(3,4);