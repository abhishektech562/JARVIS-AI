
const micButton = document.getElementById("mic");
const message = document.getElementById("message");
const status = document.getElementById("status");

const SpeechRecognition =
  window.SpeechRecognition ||
  window.webkitSpeechRecognition;

if (!SpeechRecognition) {
  message.textContent = "Chrome browser required";
  micButton.disabled = true;
} else {
  const recognition = new SpeechRecognition();

  recognition.lang = "en-IN";
  recognition.continuous = false;
  recognition.interimResults = false;

  let active = false;
  let waitingForCommand = false;
  let speaking = false;

  function speak(text) {
    speaking = true;
    window.speechSynthesis.cancel();

    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = "hi-IN";
    utterance.rate = 1;

    utterance.onend = () => {
      speaking = false;
      if (active) startListening();
    };

    window.speechSynthesis.speak(utterance);
  }

  function startListening() {
    if (!active || speaking) return;

    try {
      recognition.start();
    } catch (error) {
      // Recognition already running
    }
  }

  micButton.addEventListener("click", () => {
    if (active) {
      active = false;
      recognition.stop();
      window.speechSynthesis.cancel();
      status.textContent = "VOICE STANDBY";
      message.textContent = "JARVIS STOPPED";
      micButton.textContent = "🎤 ACTIVATE JARVIS";
      return;
    }

    active = true;
    waitingForCommand = false;
    status.textContent = "WAKE WORD ACTIVE";
    message.textContent = "Say Hey JARVIS";
    micButton.textContent = "STOP JARVIS";

    startListening();
  });

  recognition.onresult = (event) => {
    const command =
      event.results[event.results.length - 1][0]
        .transcript.trim();

    message.textContent = command;

    const lower = command.toLowerCase();

    if (
      !waitingForCommand &&
      (lower.includes("hey jarvis") ||
       lower.includes("hey jervis"))
    ) {
      waitingForCommand = true;

      const remaining = lower
        .replace("hey jarvis", "")
        .replace("hey jervis", "")
        .trim();

      if (remaining) {
        waitingForCommand = false;
        speak("जी, आपका कमांड मिल गया।");
      } else {
        speak("जी, बताइए।");
      }

      return;
    }

    if (waitingForCommand) {
      waitingForCommand = false;

      let reply = "मैंने आपका सवाल सुना।";

      if (lower.includes("hello")) {
        reply = "नमस्ते! मैं JARVIS हूँ।";
      } else if (
        lower.includes("time") ||
        lower.includes("समय")
      ) {
        reply = "अभी समय है " +
          new Date().toLocaleTimeString("hi-IN");
      } else if (lower.includes("नमस्ते")) {
        reply = "नमस्ते! बताइए, क्या मदद करूँ?";
      }

      speak(reply);
    }
  };

  recognition.onend = () => {
    if (active && !speaking) {
      startListening();
    }
  };

  recognition.onerror = (event) => {
    if (
      event.error === "not-allowed" ||
      event.error === "service-not-allowed"
    ) {
      active = false;
      status.textContent = "MICROPHONE DENIED";
      message.textContent = "Microphone permission required";
    }
  };
}
