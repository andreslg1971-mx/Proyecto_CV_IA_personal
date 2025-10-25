// Animación de aparición suave
document.addEventListener("DOMContentLoaded", () => {
  const sections = document.querySelectorAll(".section");
  sections.forEach((sec, i) => {
    sec.style.opacity = 0;
    sec.style.transform = "translateY(20px)";
    setTimeout(() => {
      sec.style.transition = "all 0.6s ease";
      sec.style.opacity = 1;
      sec.style.transform = "translateY(0)";
    }, i * 200);
  });
});

// Descargar CV en PDF
document.getElementById("btnDescargar").addEventListener("click", () => {
  const elemento = document.getElementById("cv-content");
  const opciones = {
    margin: 0.4,
    filename: 'CV_Andres_Lopez_Garcia.pdf',
    image: { type: 'jpeg', quality: 0.98 },
    html2canvas: { scale: 2 },
    jsPDF: { unit: 'in', format: 'letter', orientation: 'portrait' }
  };
  html2pdf().from(elemento).set(opciones).save();
  console.log("📄 Descargando CV de Andrés López García...");
});
