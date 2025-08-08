alert("Wellcome to the Guesing Game");

var secretNum = Math.floor(Math.random() * 10 ) + 1;

var userNumber = +prompt("Guess the number 1 to 10")

if(secretNum === userNumber){
 document.writeln("secretNum ", " is " ,secretNum , "  " ," UserNumber ", " is " ,secretNum , "<br/>");
    
 document.writeln("<h3>You Win The Game</h3>");
}
else if(secretNum !== userNumber){
 document.writeln("Secret Number ", " is " ,secretNum , "  " ," User Number ", " is " ,userNumber ,  "<br/>");
 document.writeln("<h3>Better Luck Next Time</h3>");
}
else{
 document.writeln("invalid");
   
}