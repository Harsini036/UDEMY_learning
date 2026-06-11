//using for loops to iterate through all buttons having class 'drum'\
var numberOfDrums = document.querySelectorAll(".drum").length;


//for listening to the buttons on the website pressed
for(var i=0;i<numberOfDrums;i++){
    document.querySelectorAll(".drum")[i].addEventListener("click",handleClick);
    // function handleClick(){
    //     alert("First button on the scrn is pressed!");
    // }
    // function handleClick(){
    //     var audio = new Audio("sounds/tom-1.mp3");
    //     audio.play();
    // }
    function handleClick(){
        // console.log(this.innerHTML);
        // this.style.color = "white";
        var buttonLetter = this.innerHTML;

        makeSound(buttonLetter);
        flashButton(buttonLetter);
    }
   
}

//for listening to the keypad key pressed

addEventListener("keydown",function(event){
    //console.log(event.key);
    makeSound(event.key);
    flashButton(event.key);
})

function makeSound(key){
    switch (key) {
        case 'w':
            var audio = new Audio("sounds/tom-1.mp3");
            audio.play();
            break;
        
        case 'a':
            var audio = new Audio("sounds/tom-2.mp3");
            audio.play();
            break;
        case 's':
            var audio = new Audio("sounds/tom-3.mp3");
            audio.play();
            break;  
        case 'd':
                var audio = new Audio("sounds/tom-4.mp3");
                audio.play();
                break;
        case 'j':
            var audio = new Audio("sounds/snare.mp3");
            audio.play();
            break; 
        case 'k':
                var audio = new Audio("sounds/crash.mp3");
                audio.play();
                break; 
        case 'l':
            var audio = new Audio("sounds/kick-bass.mp3");
            audio.play();
            break;  
        default:
            console.log(buttonLetter);
            break;
    }

}

//to make a flash when we press the key
function flashButton(key){
    var activeButton = document.querySelector("."+key); // document.querySelector(".w") -> returns button with class w
    activeButton.classList.add("pressed");

    setTimeout(function(){
        activeButton.classList.remove("pressed");
    }, 100);
}