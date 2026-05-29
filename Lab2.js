// Ejercicio 1: Libro

function Libro(titulo, autor){
    this.titulo = titulo;
    this.autor = autor;
    this.prestado = false;

    this.prestar = function(){

        if( this.prestado == false ){
            this.prestado = true;
            return("Libro prestado");
        } else {
            return("Error: el libro ya está prestado");
        }
    }
}

let libro1 = new Libro ("Harry Potter","J. K. Rowling");
let libro2= new Libro ("100 años de soledad","Gabriel García Márquez");

console.log(libro1.prestar());
console.log(libro1.prestar());

// Ejercicio 2: Lista de compras

function ListaCompras(){
    this.productos = [];
    this.agregar = function(productos){
        this.productos.push(productos);
    }
    this.mostrar = function(producto){
        for (let i = 0; i< this.productos.length; i++) {
            console.log(`${i+1}.${this.productos[i]} `);
        }
    }
}

let lista = new ListaCompras();

lista.agregar("Manzanas");
lista.agregar("Leche");
lista.agregar("Pan");
lista.mostrar();



// Ejercicio 3 Reproductos de música

function Reproductor(){
    this.estado = "detenido"
    this.play = function(){
        if (this.estado == "detenido" || this.estado == "pausado") {
            this.estado = "reproduciendo";
            console.log("Reproduciendo música...");
            
        } else {
            console.log("Ya se esta reproduciendo musica...");  
        }
    }
    this.pausar = function(){
        if (this.estado == "reproduciendo") {
            this.estado = "pausado";
            console.log("Musica pausada");
        } else {
            console.log("No hay música reproduciéndose.");
        }
    }
    this.detener = function(){
        this.estado = "detenido"
        console.log("Música detenida");        
    }
}

let r = new Reproductor();

r.play();
r.pausar();
r.play();
r.detener();

// Ejericio 4: Carrito de compras con Descuentos

function Carrito() {
    this.productosC = [];
    this.propiedadTotal = 0;

    this.agregarProducto = function(nombre, precio) {
        this.productosC.push({
            nombre: nombre,
            precio: precio
        });

        this.propiedadTotal += precio;
    };

    this.calcularDescuento = function() {
        if (this.propiedadTotal > 100) {
            let descuento = this.propiedadTotal * 0.10;
            let totalFinal = this.propiedadTotal - descuento;

            console.log(`Su descuento fue correctamente aplicado del 10%, su compra quedará en un valor de ${totalFinal}`);
        } 
        else if (this.propiedadTotal > 50 && this.propiedadTotal <= 100) {
            let descuento = this.propiedadTotal * 0.05;
            let totalFinal = this.propiedadTotal - descuento;

            console.log(`Su descuento fue correctamente aplicado del 5%, su compra quedará en un valor de ${totalFinal}`);
        } 
        else {
            console.log(`Su compra ha quedado en el valor de ${this.propiedadTotal}`);
        }
    };
}

let carrito = new Carrito();

carrito.agregarProducto("Mouse", 30);
carrito.agregarProducto("Teclado", 50);

console.log(carrito.productosC);
console.log(carrito.propiedadTotal);

carrito.calcularDescuento();
