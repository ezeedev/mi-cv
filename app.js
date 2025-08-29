function downloadPDF() {
  // Esta función simularía la descarga del PDF
  // En un entorno real, se conectaría con una librería de generación de PDF
  alert(
    'Para guardar como PDF, use la opción "Guardar como PDF" en el diálogo de impresión'
  );
  window.print();
}

// Efectos de animación al cargar
document.addEventListener("DOMContentLoaded", function () {
  const elements = document.querySelectorAll(".section-card");
  elements.forEach((element, index) => {
    element.style.opacity = "0";
    element.style.transform = "translateY(20px)";
    setTimeout(() => {
      element.style.transition = "opacity 0.6s ease, transform 0.6s ease";
      element.style.opacity = "1";
      element.style.transform = "translateY(0)";
    }, index * 100);
  });
});
