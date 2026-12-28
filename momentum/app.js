function ageInput() {
    const age = parseInt(prompt("How old are you ?"));

    if(Number.isNaN(age)){
        alert("Only numbers are allowed.");
        return ageInput();
    } else {
        return age;
    }
}

console.log(ageInput());