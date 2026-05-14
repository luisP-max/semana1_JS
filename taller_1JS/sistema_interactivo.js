

// Use el const para valores que no cambiarán y let para valores que pueden modificarse
const MENSAJE_MENOR = "Hola [nombre], eres menor de edad. ¡Sigue aprendiendo y disfrutando del código!";
const MENSAJE_MAYOR = "Hola [nombre], eres mayor de edad. ¡Prepárate para grandes oportunidades en el mundo de la programación!";

// Aqui solicitamos el nombre
let nombre = prompt("Por favor, ingresa tu nombre:");

// Aqui solicitamos la edad
let edadInput = prompt("Por favor, ingresa tu edad:");

// Aqui normalmente convertimos la entrada a número
let edad = Number(edadInput);

// Aqui vemos que sea un número válido
if (isNaN(edad) || edadInput.trim() === "") {
    console.error("Error: Por favor, ingresa una edad válida en números.");
} else {
    
    if (edad < 18) {
        // Mensaje para menores de edad
        const mensajePersonalizado = MENSAJE_MENOR.replace("[nombre]", nombre || "Usuario");
        alert(mensajePersonalizado);
        console.log(mensajePersonalizado);
    } else {
        // Mensaje para mayores de edad
        const mensajePersonalizado = MENSAJE_MAYOR.replace("[nombre]", nombre || "Usuario");
        alert(mensajePersonalizado);
        console.log(mensajePersonalizado);
    }
}

// Mensaje final de confirmación
console.log("%c✅ Sistema interactivo ejecutado correctamente", "color: green; font-weight: bold;");