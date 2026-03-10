function handleEasterEgg() {
  var modal = document.getElementById("easter-egg-modal");
  if (!modal) {
    modal = createEasterEggModal();
  }


  var input = modal.querySelector("input");
  var resultDiv = modal.querySelector(".easter-egg-result");
  input.value = "";
  resultDiv.textContent = "";
  resultDiv.style.backgroundColor = "";

  modal.classList.add("open");
  input.focus();
}

function createEasterEggModal() {
  var modal = document.createElement("div");
  modal.id = "easter-egg-modal";
  modal.className = "modal";
  modal.innerHTML = `
    <div class="modal-dialog" role="dialog" aria-modal="true" aria-labelledby="easter-egg-title">
        <button type="button" class="modal-close" aria-label="Stäng">×</button>
      <div class="modal-body">
        <p>Älskar du pingviner?</p>
        <form class="easter-egg-form">
          <input type="text" placeholder="Skriv ditt svar här" autocomplete="off" required />
          <button type="submit">Skicka</button>
        </form>
        <div class="easter-egg-result" aria-live="polite"></div>
      </div>
    </div>
  `;


  modal.addEventListener("click", function (event) {
    if (event.target === modal) {
      closeModal(modal);
    }
  });


  modal.querySelector(".modal-close").addEventListener("click", function () {
    closeModal(modal);
  });


  modal
    .querySelector(".easter-egg-form")
    .addEventListener("submit", function (event) {
      event.preventDefault();

      var answer = modal.querySelector("input").value.trim().toLowerCase();
      var resultDiv = modal.querySelector(".easter-egg-result");

      if (answer === "ja") {
        document.body.style.backgroundColor = "#23c739";
        resultDiv.textContent = "Noot Noot! Du älskar pingviner!";
        resultDiv.style.backgroundColor = "#23c739";
        nootNoot();
      } else {
        document.body.style.backgroundColor = "#df3140";
        resultDiv.textContent = "Hur kan du inte älska pingviner? :(";
        resultDiv.style.backgroundColor = "#df3140";
       
      }
      
     
    });

  document.body.appendChild(modal);
  return modal;
}

function closeModal(modal) {
  modal.classList.remove("open");
}

function nootNoot() {

  var audio = document.getElementById("noot");
  if (audio) {
    audio.play();
  } else {
  
    new Audio("noot.mp3").play();
  }
}
