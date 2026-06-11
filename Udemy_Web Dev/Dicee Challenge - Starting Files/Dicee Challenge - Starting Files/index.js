//alert("hello");
var randomNumber1 = Math.random();
randomNumber1 = Math.floor(randomNumber1 * 6)+1;
console.log(randomNumber1);

var diceImage = "dice"+ randomNumber1+".png"; //dice1.png or any random image

var diceImagesrc = "images/"+ diceImage; //   complete src href images/dice6.png

var image1 = document.querySelectorAll("img")[0];
image1.setAttribute("src",diceImagesrc);

//for second dice
var randomNumber2 = Math.floor(Math.random()*6)+1;
console.log(randomNumber2);
var randomImagesrc2 = "images/"+"dice"+randomNumber2+".png";
var image2 = document.querySelectorAll("img")[1];
image2.setAttribute("src",randomImagesrc2);

//output
if(randomNumber1 > randomNumber2){
    document.querySelector("h1").innerHTML = "Player 1 wins!👌😁";
}
else if(randomNumber1 < randomNumber2){
    document.querySelector("h1").innerHTML = "Player 2 wins!(●'◡'●)";
}
else{
    document.querySelector("h1").innerHTML = "Draw match!🤔";
}