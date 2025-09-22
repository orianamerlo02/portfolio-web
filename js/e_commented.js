document.addEventListener("DOMContentLoaded", () => { // document.addEventListener("DOMContentLoaded", () => { 
  const contadorCuadro = document.getElementById("contador-cuadro"); // const contadorCuadro = document.getElementById("contador-cuadro"); 
  const contador = document.getElementById("contador"); // const contador = document.getElementById("contador"); 
  
  const hoy = new Date(); // const hoy = new Date(); 
  const destino = new Date("2025-09-04"); // const destino = new Date("2025-09-04"); 
  
  hoy.setHours(0, 0, 0, 0); // hoy.setHours(0, 0, 0, 0); 
  destino.setHours(0, 0, 0, 0); // destino.setHours(0, 0, 0, 0); 
  
  const diferencia = destino - hoy; // const diferencia = destino - hoy; 
  const dias = Math.ceil(diferencia / (1000 * 60 * 60 * 24)); // const dias = Math.ceil(diferencia / (1000 * 60 * 60 * 24)); 
  
  if (dias <= 0) { // if (dias <= 0) { 
    contador.textContent = "🎉 ¡ES EL GRAN DIA! 🎉"; // contador.textContent = "🎉 ¡ES EL GRAN DIA! 🎉"; 
    contadorCuadro.style.background = "linear-gradient(135deg, #f7971e, #ffd200)"; // contadorCuadro.style.background = "linear-gradient(135deg, #f7971e, #ffd200)"; 
    contador.style.color = "#4a2c00"; // contador.style.color = "#4a2c00"; 
    contador.style.fontSize = "4.5rem";   // mismo tamaño grande // contador.style.fontSize = "4.5rem";   // mismo tamaño grande 
    contador.style.fontWeight = "900"; // contador.style.fontWeight = "900"; 
    contador.style.letterSpacing = "3px"; // contador.style.letterSpacing = "3px"; 
    contadorCuadro.style.boxShadow = "0 8px 30px rgba(255, 193, 7, 0.9)"; // contadorCuadro.style.boxShadow = "0 8px 30px rgba(255, 193, 7, 0.9)"; 
  } else { // } else { 
    contador.textContent = dias; // contador.textContent = dias; 
    contador.style.fontSize = "4.5rem"; // contador.style.fontSize = "4.5rem"; 
    contador.style.color = "white"; // contador.style.color = "white"; 
    contador.style.fontWeight = "900"; // contador.style.fontWeight = "900"; 
    contador.style.letterSpacing = "3px"; // contador.style.letterSpacing = "3px"; 
    contadorCuadro.style.background = "linear-gradient(135deg, #667eea, #764ba2)"; // contadorCuadro.style.background = "linear-gradient(135deg, #667eea, #764ba2)"; 
    contadorCuadro.style.boxShadow = "0 8px 20px rgba(102, 126, 234, 0.6)"; // contadorCuadro.style.boxShadow = "0 8px 20px rgba(102, 126, 234, 0.6)"; 
  } // } 
}); // }); 

 // Espera 5 segundos y luego muestra la X // // Espera 5 segundos y luego muestra la X 
  setTimeout(function() { // setTimeout(function() { 
    document.getElementById("cerrar").style.display = "block"; // document.getElementById("cerrar").style.display = "block"; 
  }, 5000); // }, 5000); 

