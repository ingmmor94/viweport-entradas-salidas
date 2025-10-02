const imagen1 = document.getElementById('imagen1');
const imagen2 = document.getElementById('imagen2');

// las entradas son un array imagen1= index 0, imagen2= index 1
const cargarImagen = (entradas, observador) => {

// como entradas nos devuelve un array usafor forEach para recorrerlo
    entradas.forEach((entrada) => {

// aqui usamos isIntersecting para comprobar si la imagen se encuentra en el viweport
    if (entrada.isIntersecting){

// lo que el codigo dice es que segun la entrada que se este reflejando acceder a su target
// agregar una clase mediante classList y la nueva clase sera visible.
        entrada.target.classList.add('visible');
    }else {

// como el valor que nos devuelve esta clase es boleano podemos agregar un else para indicar que la cuando salga la imagen del viewport remueva la clase y la imagen vuelva a opacidad 0
        entrada.target.classList.remove('visible');
    }
    
});




}

// CREAMOS EL OBSERVADOR
// pasamos 2 valores
// El primero sera la funcion que queremos que se ejecute cuando la imagen pase por el view Port
// El segundo es un objeto 
const observador = new IntersectionObserver(cargarImagen,{

    // Construcción del objeto que tendra como valor el observador
    // se usa el (root: null) para referirse al viewport o toda la ventana de la pagina, si fuera un elemento de HTML se reemplaza por el null
    root: null,

    // margen de referencia que tendra el viewport
    rootMargin: '0px 0px 0px 0px',

    // threshold cuando quiero que ejecute el codigo?
    // En este ejemplo: que tanto de la imagen debe esta en el viewport para que se ejecute
    // desde 0.0 a 1.0 (1.0 quiere decir que todo el elemento debe estar dentro)
    // 0.5 es referencia a la mitad de la imagen
    threshold: 0.9
});
// el observador más la funcion (observe) y en el parentesis la ruta del elemento que queremos observar
observador.observe(imagen1);
observador.observe(imagen2);




