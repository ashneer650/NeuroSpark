var speakItems = document.querySelectorAll(".speak");
speakItems.forEach(function (item) {
    item.addEventListener("click", function () {
        var textToSpeak = item.innerText;
        var speech = new SpeechSynthesisUtterance();
        speech.text = textToSpeak;
        speech.lang = "en-US";
        speech.rate = 0.85;
        speech.pitch = 1;
        speech.volume = 1;
        window.speechSynthesis.cancel();
        window.speechSynthesis.speak(speech);
    });
});