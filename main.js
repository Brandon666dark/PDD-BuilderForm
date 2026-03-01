/**
 * Clase BuilderForm: Encargada de construir las piezas del formulario.
 * Cada método retorna 'this' para permitir el encadenamiento visto en la pizarra.
 */
class BuilderForm {
    constructor() {
        this.fields = "";
    }

    // Basado en el método .addFieldName(placeholder) de la pizarra
    addFieldName(label, placeholder) {
        this.fields += `
            <div class="mb-3">
                <label class="form-label fw-bold">${label}</label>
                <input type="text" class="form-control" placeholder="${placeholder}">
            </div>`;
        return this;
    }

    // Basado en el método .addFieldLastName(placeholder) de la pizarra
    addFieldLastName(label, placeholder) {
        this.fields += `
            <div class="mb-3">
                <label class="form-label fw-bold">${label}</label>
                <input type="text" class="form-control" placeholder="${placeholder}">
            </div>`;
        return this;
    }

    // Basado en el método .addList(strLista) de la pizarra
    addList(items) {
        let listHtml = '<label class="form-label fw-bold">Lista de Elementos:</label>';
        listHtml += '<ul class="list-group mb-3 shadow-sm">';
        items.forEach(item => {
            listHtml += `<li class="list-group-item list-group-item-action">${item}</li>`;
        });
        listHtml += '</ul>';
        this.fields += listHtml;
        return this;
    }

    // El método final que entrega el "Producto"
    build() {
        // Envolvemos el resultado en un contenedor estético
        const finalHtml = `
            <div class="card animate__animated animate__fadeIn">
                <div class="card-body">
                    <h5 class="card-title mb-4 text-primary">Formulario Generado</h5>
                    ${this.fields}
                    <button class="btn btn-success w-100 mt-2">Enviar Datos</button>
                </div>
            </div>`;
        
        // Limpiamos los campos para una futura construcción
        this.fields = ""; 
        return finalHtml;
    }
}

/**
 * Lógica de ejecución (El "Director")
 */
document.addEventListener("DOMContentLoaded", () => {
    // 1. Referencias al DOM (Basado en tu index.html)
    const container = document.querySelector(".offset-3.col-6");
    const btnAction = document.getElementById("btn-action-form");

    // 2. Instancia del Builder y datos
    const builder = new BuilderForm();
    const strLista = ["Elemento 1", "Elemento 2", "Elemento 3"];

    // 3. Evento para disparar la creación (como en la función crearFormulario)
    btnAction.addEventListener("click", () => {
        // Implementación exacta de la cadena de la pizarra
        const html = builder
            .addFieldName("Nombre(s)", "Ingresa tu nombre...")
            .addFieldLastName("Apellidos", "Ingresa tus apellidos...")
            .addList(strLista)
            .build();

        // Renderizado en el contenedor principal
        container.innerHTML = html;
    });
});