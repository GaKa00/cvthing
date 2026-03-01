

function handleEasterEgg() {
   var message = prompt("Vad kan pingviner inte göra?");

   if (message.toLowerCase() === "flyga") {
         var resultDiv = document.getElementById('easter-egg-result');
            resultDiv.textContent = "Rätt! Pingviner kan inte flyga.";
            resultDiv.style.backgroundColor = 'green';
   } else {
       resultDiv.textContent = "Fel! Försök igen.";
       resultDiv.style.backgroundColor = 'red';
   }
}



function nootNoot() {
   // play from hidden audio element if present
   var audio = document.getElementById('noot');
   if (audio) {
       audio.play();
   } else {
       // fallback
       new Audio('noot.mp3').play();
   }
}