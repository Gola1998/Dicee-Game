
// random number generation 

var randomNumber1 = Math.floor((Math.random() * 6) ) + 1;
console.log(randomNumber1);

var randomNumber2 = Math.floor((Math.random() * 6) ) + 1;
console.log(randomNumber2);


// random dice image


document.querySelector("img.img1").setAttribute("src","./images/dice" + randomNumber1 +  ".png");
document.querySelector("img.img2").setAttribute("src","./images/dice" + randomNumber2 +  ".png");


// wining player 

if(randomNumber1 > randomNumber2){
    document.querySelector("h1").innerHTML = "Player 1 won!";
} 

else if(randomNumber2 > randomNumber1){
    document.querySelector("h1").innerHTML = "Player 2 won!";
} 

else {
     document.querySelector("h1").innerHTML = "Draw!";
}