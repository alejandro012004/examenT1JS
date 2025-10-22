const baseUrl = 'https://fakestoreapi.com/products';


//Ejercicio 1
function getCategorias() {
    return fetch(baseUrl)
        .then((response) => {
            if (!response.ok) throw new Error('Ha ocurrido un error');
            return response.json();
        })
        .then((data) => {
            return data.map((element) => element.category).sort();
        });
}


function cargarListas() {
    getCategorias().then((categorias) => {
        const lista1 = document.getElementById("lista1");
        let categoriasSinRepetir = [];
        categorias.forEach(cat => {
            if (!categoriasSinRepetir.includes(cat)) categoriasSinRepetir.push(cat);
        });

        categoriasSinRepetir.forEach(cat => {
            const option1 = document.createElement("option");
            option1.value = cat;
            option1.textContent = cat;
            lista1.appendChild(option1);
        });

    });
}

cargarListas();




function ProductosPorCategoria() {
    const lista1 = document.getElementById("lista1").value;

    const endPoint = `${baseUrl}`;
    document.getElementById("tabla");
    console.log(endPoint);

    fetch(endPoint).then((response) => {
        if (!response.ok) throw new Error('Ha ocurrido un error');
        return response.json();
    }).then((data) => {
        const tbody = document.getElementById('tbody');
        tbody.innerHTML = ""; // Limpiar contenido anterior

        data.forEach(element => {
            if (lista1 == element.category) {
                const fila = document.createElement('tr');

                const celdaNombre = document.createElement('td');
                const precio = document.createElement('td');
                const bandera = document.createElement('td');
                celdaNombre.textContent = element.title;
                precio.textContent = element.price;
                bandera.textContent = element.image;
                fila.appendChild(celdaNombre);
                fila.appendChild(precio);
                fila.appendChild(bandera);

                tbody.appendChild(fila);

            }
        });
    });
}

//Ejercicio 2
function busquedaTabla(texto) {
    const tabla = document.getElementById("tabla").getElementsByTagName("tbody")[0]
    tabla.innerHTML = "";
    fetch(baseUrl).then((response) => {
        if (!response.ok) {
            throw new Error(`Ha ocurrido un error: ${response.status}`)
        }
        return response.json();
    }).then(data => {
        data.forEach(element => {
            const fila = document.createElement("tr");

            if (element['title'].includes(texto)) {
                const nombre = document.createElement("td");
                nombre.textContent = element.title;
                const precio = document.createElement("td");
                precio.textContent = element.price;
                const imagen = document.createElement("td");
                imagen.textContent = element.image;
                fila.appendChild(nombre);
                fila.appendChild(precio);
                fila.appendChild(imagen);
                tabla.appendChild(fila);
            }

        });

    }).catch(error => {
        console.log(error);
    });
}

//Ejercicio 3

function PrecioMayorMenor() {
    const lista1 = document.getElementById("lista1").value;

    const endPoint = `${baseUrl}`;

    fetch(endPoint).then((response) => {
        if (!response.ok) throw new Error('Ha ocurrido un error');
        return response.json();
    }).then((data) => {
        const body = document.getElementById('body');
        let mayor = -1;
        let menor = 99999

        data.forEach(element => {
            if (lista1 == element.category) {
                if (element.price > mayor) mayor = element.price;
                if (element.price < menor) menor = element.price;
            }
        });

        const precioMayor = document.createElement('p');
        precioMayor.textContent = mayor;
        const precioMenor = document.createElement('p');
        precioMenor.textContent = menor;
        body.appendChild(precioMayor);
        body.appendChild(precioMenor);
    });
}


//Ejercicio 4

let comienzo;
let final;

function getDosCategorias() {
    comienzo = performance.now();
    return new Promise((resolve, reject) => {
        fetch(baseUrl).then((response) => {
            if (!response.ok) reject("Ha ocurrido un error: ${response.status}");
            return response.json();
        }).then((data) => {
            resolve(data);
        }).catch((error) => {
            console.log(error);
        });
    });
}

getDosCategorias().then((productos) => {
    let productosTotales = [];
    productos.forEach(producto => {
        if (producto.category == 'jewelery' || producto.category == 'electronics') {
            productosTotales.push(producto);
        }
    })

    final = performance.now();
    console.log(`Productos totales de las dos categorias: ${productosTotales.length}`);
    console.log(`Tiempo que ha tardado en traerlos: ${final - comienzo}`);

    //Aqui hacemos que ponga un mensaje y se vaya al cabo de dos segundos
    const body = document.getElementById('body');
    const mensaje = document.createElement('p');
    mensaje.textContent = `Se han cargado ${productosTotales.length} productos de ambas categorias`;
    body.appendChild(mensaje);
    setTimeout(() => {
        mensaje.textContent = "";
        body.appendChild(mensaje);
    }, 3000)

}).catch((error) => {
    console.log(error);
});



//Intento de ejercicio 5 no funciona
//Ejercicio 5

// async function peticionConReintento(intentos) {
//     let cont = 0;
//     let ok = false;

//     while (cont < intentos && !ok) {
//         async function getFets(baseUrl) {
//             fetch(`https://fakestoreapi.com/products`).then(async (response) => {
//                 if (!response.ok) {
//                     cont++;
//                     ok = false;
//                     console.log(`Ha ocurrido un error en el intento ${cont + 1}`)
//                 };
//                 ok = true;
//                 return await response.json();
//             })
//         };

//         if (ok) {
//             getFets(baseUrl).then(data => {
//                 console.log(data)
//             })
//         }
//     }
// }

// peticionConReintento(3);

//Ejercicio 6

function cargarSecuencial() {
    return new Promise((resolve, reject) => {
        fetch(`${baseUrl}/categories`).then((response) => {
            if (!response.ok) reject("Ha ocurrido un error: ${response.status}");
            return response.json();
        }).then((data) => {
            resolve(data);
        }).catch((error) => {
            console.log(error);
        });
    });
}

cargarSecuencial().then((categorias) => {
    let productos = [];
    fetch(`${baseUrl}`).then((response) => {
        if (!response.ok) reject("Ha ocurrido un error: ${response.status}");
        return response.json();
    }).then((data) => {
        let mayor = -1;
        data.forEach((producto) => {
            if (categorias[0] == producto.category) {
                productos.push(producto);
                if (producto.price > mayor) mayor = producto.price;
            }
        })
        console.log(productos);
        const body = document.getElementById('body');
        const mensaje = document.createElement('p');
        mensaje.textContent = `El producto mas caro del ejercicio 6 es: ${mayor}`;
        body.appendChild(mensaje);
    });
}).catch((error) => {
    console.log(error);
});

//Ejercicio 7

//para probar si tarda mas de la cuenta recomiendo ponerlo a 0.1 el tiempo de espera.
function peticionConTimeOut(tiempo) {
    respuesta = false;
    let tiempoLimit = false;

    const start = performance.now();

    fetch(baseUrl)
        .then((response) => {
            if (tiempoLimit) {
                console.log(`Demasiado tiempo en espera`)
                const body = document.getElementById('body');
                const mensaje = document.createElement('p');
                mensaje.textContent = `El tiempo de espera es demasiado largo: ${end - start}`;
                body.appendChild(mensaje);
                setTimeout(() => {
                    mensaje.textContent = "";
                    body.appendChild(mensaje);
                }, 3000)
            } else {
                return response.json()
            }
        }).then((data) => {
            console.log(data)
        })

    const end = performance.now();
    console.log(`${end - start}`)


    if (end - start > tiempo) tiempoLimit = true

}

peticionConTimeOut(0.1)


//Ejercicio 8 no me da tiempo

// function ejecutarConRetraso() {
//     const body = document.getElementById('body');
//     const mensaje = document.createElement('p');
//     mensaje.textContent = `Productos cargados correctamente`;
//     body.appendChild(mensaje);
//     setTimeout(() => {
//         mensaje.textContent = "";
//         body.appendChild(mensaje);
//     }, 3000)
// }