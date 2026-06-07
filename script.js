const recommendations = {
  lavanda: {
    name: "Vela Relajante de Lavanda",
    copy:
      "Disfruta de un momento de tranquilidad con nuestra vela de lavanda. Su aroma suave ayuda a reducir el estrés, promover la relajación y crear un ambiente armonioso en tu hogar.",
    url: "https://wa.me/593985068058?text=Hola%2C%20quiero%20hacer%20un%20pedido%20de%20la%20Vela%20Relajante%20de%20Lavanda%20de%20Aroma%20Luz%20Eco%2E",
    audio: "Audios/Audio Lavanda.mp3", // Reemplaza con tu URL de audio
  },
  naranja: {
    name: "Vela de Naranja Dulce",
    copy:
      "Una vela cítrica y refrescante para elevar el ánimo, disminuir la sensación de cansancio y favorecer un ambiente positivo.",
    url: "https://wa.me/593985068058?text=Hola%2C%20quiero%20hacer%20un%20pedido%20de%20la%20Vela%20de%20Naranja%20Dulce%20de%20Aroma%20Luz%20Eco%2E",
    audio: "Audios/Audio Naranja.mp3", // Reemplaza con tu URL de audio
  },
  romero: {
    name: "Vela de Romero",
    copy:
      "Su aroma herbal ayuda a mantener la mente activa y enfocada durante el estudio, el trabajo o la lectura.",
    url: "https://wa.me/593985068058?text=Hola%2C%20quiero%20hacer%20un%20pedido%20de%20la%20Vela%20de%20Romero%20de%20Aroma%20Luz%20Eco%2E",
    audio: "Audios/Audio Romero.mp3", // Reemplaza con tu URL de audio
  },
  manzanilla: {
    name: "Vela de Manzanilla",
    copy:
      "Su aroma suave favorece la relajación, ayuda a disminuir las tensiones del día y promueve equilibrio emocional.",
    url: "https://wa.me/593985068058?text=Hola%2C%20quiero%20hacer%20un%20pedido%20de%20la%20Vela%20de%20Manzanilla%20de%20Aroma%20Luz%20Eco%2E",
    audio: "Audios/Audio Manzanilla.mp3", // Reemplaza con tu URL de audio
  },
  vainilla: {
    name: "Vela de Vainilla",
    copy:
      "Crea un ambiente cálido y relajante que favorece el descanso y contribuye a una experiencia de sueño más placentera.",
    url: "https://wa.me/593985068058?text=Hola%2C%20quiero%20hacer%20un%20pedido%20de%20la%20Vela%20de%20Vainilla%20de%20Aroma%20Luz%20Eco%2E",
    audio: "Audios/Audio Vainilla.mp3", // Reemplaza con tu URL de audio
  },
};

// Crear elemento de audio global
let audioPlayer = null;
let currentlyPlayingButton = null;

function createAudioPlayer() {
  if (!audioPlayer) {
    audioPlayer = document.createElement("audio");
    audioPlayer.style.display = "none";
    document.body.appendChild(audioPlayer);
    
    audioPlayer.addEventListener("ended", () => {
      if (currentlyPlayingButton) {
        currentlyPlayingButton.classList.remove("is-playing");
        currentlyPlayingButton = null;
      }
    });
  }
  return audioPlayer;
}

const optionButtons = document.querySelectorAll(".wellness-option");
const productCards = document.querySelectorAll("[data-product-card]");
const recommendationName = document.querySelector("#recommended-name");
const recommendationCopy = document.querySelector("#recommended-copy");
const recommendationLink = document.querySelector("#recommended-link");
const audioButtons = document.querySelectorAll(".audio-button");

function activateProduct(productKey) {
  const recommendation = recommendations[productKey];

  optionButtons.forEach((button) => {
    button.classList.toggle("is-active", button.dataset.product === productKey);
  });

  productCards.forEach((card) => {
    card.classList.toggle("is-highlighted", card.dataset.productCard === productKey);
  });

  if (recommendation && recommendationName && recommendationCopy) {
    recommendationName.textContent = recommendation.name;
    recommendationCopy.textContent = recommendation.copy;
  }

  if (recommendation && recommendationLink) {
    recommendationLink.href = recommendation.url;
  }
}

// Event listeners para botones de wellness
optionButtons.forEach((button) => {
  button.addEventListener("click", () => {
    activateProduct(button.dataset.product);

    const selectedCard = document.querySelector(`[data-product-card="${button.dataset.product}"]`);
    if (selectedCard && window.matchMedia("(max-width: 760px)").matches) {
      selectedCard.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  });
});

// Event listeners para botones de audio
audioButtons.forEach((button) => {
  button.addEventListener("click", (e) => {
    e.stopPropagation();
    
    const productKey = button.dataset.product;
    const recommendation = recommendations[productKey];
    
    if (!recommendation || !recommendation.audio) {
      console.warn(`Audio no configurado para ${productKey}`);
      return;
    }

    createAudioPlayer();
    
    // Si el mismo botón está siendo tocado, pausar/reanudar
    if (currentlyPlayingButton === button) {
      if (audioPlayer.paused) {
        audioPlayer.play().catch(err => console.error("Error reproduciendo audio:", err));
        button.classList.add("is-playing");
      } else {
        audioPlayer.pause();
        button.classList.remove("is-playing");
      }
    } else {
      // Detener audio anterior si existe
      if (currentlyPlayingButton) {
        currentlyPlayingButton.classList.remove("is-playing");
        audioPlayer.pause();
      }
      
      // Reproducir nuevo audio
      audioPlayer.src = recommendation.audio;
      audioPlayer.play().catch(err => console.error("Error reproduciendo audio:", err));
      button.classList.add("is-playing");
      currentlyPlayingButton = button;
    }
  });
});

document.querySelectorAll(".product-media img").forEach((image) => {
  image.addEventListener("error", () => {
    image.classList.add("is-broken");
    image.setAttribute("aria-hidden", "true");
  });
});
