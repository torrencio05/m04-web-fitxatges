const formulario = document.getElementById("formulario");
const mensaje = document.getElementById("mensaje");
formulario.addEventListener("submit", async (event) => {
    event.preventDefault();
    const nombre = document.getElementById("nombre").value;
    const empleado = document.getElementById("empleado").value;
    const departamento = document.getElementById("departamento").value;
    const tipo = document.querySelector('input[name="tipo"]:checked').value;
    try {
        const respuesta = await fetch("https://jsonplaceholder.typicode.com/posts", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ nombre, empleado, departamento, tipo })
        });
    
        if (!respuesta.ok) {
          throw new Error("Error del servidor");
        }
    
        mensaje.textContent = "Fichaje de " + tipo + " registrado, " + nombre + ".";
      } catch (error) {
        mensaje.textContent = "No se ha podido registrar el fichaje. Inténtalo de nuevo.";
      }
    });
