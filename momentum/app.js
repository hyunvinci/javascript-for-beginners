const player = {
    name: "mackgoo",
    sayHello: function (otherPersonsName) {
        console.log("hello! "+otherPersonsName+" nice to meet you!");
    },
};

console.log(player.name);
player.sayHello("Aro");
player.sayHello("Mackgoo");