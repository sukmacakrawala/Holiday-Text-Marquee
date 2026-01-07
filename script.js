document.addEventListener("DOMContentLoaded", function () {
  const holidayText = document.querySelector(".holiday-text");

  // Cek apakah browser mendukung background-clip: text
  function supportsBackgroundClipText() {
    const element = document.createElement("div");
    element.style.backgroundClip = "text";
    return (
      element.style.backgroundClip === "text" ||
      element.style.webkitBackgroundClip === "text"
    );
  }

  // Cek support dan terapkan
  if (!supportsBackgroundClipText()) {
    console.log("Browser tidak mendukung background-clip: text");
    holidayText.style.color = "black";
    holidayText.style.backgroundImage = "none";
    holidayText.style.textShadow = "2px 2px 4px rgba(0,0,0,0.3)";
  }

  // Cek apakah gambar bg.jpg ada
  const img = new Image();
  img.src = "bg.jpg";

  img.onerror = function () {
    console.log(
      "File bg.jpg tidak ditemukan, menggunakan gradient sebagai ganti"
    );
    holidayText.style.backgroundImage =
      "linear-gradient(90deg, #ff0000, #00ff00, #0000ff, #ff0000)";
    holidayText.style.backgroundSize = "400% auto";
    holidayText.style.color = "transparent";
  };

  img.onload = function () {
    console.log("File bg.jpg berhasil dimuat");
  };
});
