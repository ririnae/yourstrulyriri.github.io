const message = `I don’t even know if you’ll ever read this.\nBut if you do… I love you with everything I am, as if my heart knows no limits, yet every beat cuts deeper, a sweetness threaded with ache.\n\nWe both tried. We both cared. The devotion is heavy— it crushes as much as it carries, but I can’t set it down.”\n\nIt clings, it consumes, a storm I never escape.\n\nThe world fades to shadow, faces blur, voices vanish, and still, unrelenting, my gaze returns only to you.`;

function showLetter() {
  document.getElementById("introText").style.opacity = 0;
  document.querySelector(".btn").style.display = "none";

  setTimeout(() => {
    const letterBox = document.getElementById("letterBox");
    const typedText = document.getElementById("typedText");
    letterBox.style.display = "block";
    let i = 0;

    function typeWriter() {
      if (i < message.length) {
        typedText.innerHTML += message.charAt(i);
        i++;
        setTimeout(typeWriter, 30);
      }
    }

    typeWriter();
  }, 600);
}
