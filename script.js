
const micButton = document.getElementById("mic");
const message = document.getElementById("message");
const status = document.getElementById("status");

const SpeechRecognition =
  window.SpeechRecognition ||
  window.webkitSpeechRecognition;

function speak(text) {
  const speech = new SpeechSynthesisUtterance(text);
  speech.lang = "hi-IN";
  speech.rate = 1;
  window.speechSynthesis.speak(speech);
}

if (SpeechRecognition) {
  const recognition = new SpeechRecognition();

  recognition.lang = "hi-IN";
  recognition.continuous = false;
  recognition.interimResults = false;

  micButton.addEventListener("click", () => {
    recognition.start();
    message.textContent = "LISTENING...";
    status.textContent = "VOICE ACTIVE";
  });

  recognition.onresult = (event) => {
    const command = event.results[0][0].transcript;

    message.textContent = command;
    status.textContent = "COMMAND RECEIVED";

    let reply = "Aapka command mil gaya.";

    if (command.toLowerCase().includes("hello")) {
      reply = "Hello! Main Jarvis hoon.";
    } else if (command.includes("समय") ||
               command.toLowerCase().includes("time")) {
      reply = "Abhi samay hai " +
        new Date().toLocaleTimeString("hi-IN");
    } else if (command.includes("नमस्ते")) {
      reply = "नमस्ते! बताइए, मैं आपकी क्या मदद कर सकता हूँ?";
    }

    speak(reply);
  };

  recognition.onend = () => {
    status.textContent = "SYSTEM ONLINE";
  };

  recognition.onerror = () => {
    message.textContent = "VOICE ERROR - TRY AGAIN";
    status.textContent = "SYSTEM ONLINE";
  };

} else {
  message.textContent = "VOICE NOT SUPPORTED";
  micButton.disabled = true;
}
