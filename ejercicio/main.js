'use strict'

const inventario = [
    {
        nombre: 'Laptop',
        precio: 500,
        stock: 5
    }, 
    {
        nombre: 'Teclado',
        precio: 20,
        stock: 10
    },
    {
        nombre: 'Teclado',
        precio: 30,
        stock: 20
    }
]

// function calcularTotal (producto, cantidad){
//     const precioSinImpuestos = producto.precio * cantidad
//     let precioTotal = (precioSinImpuestos * 0.21) + precioSinImpuestos
//     return precioTotal
// }

// console.log(calcularTotal(inventario[0],2))

function calcularTotal (producto, cantidad){
    const precioSinImpuestos = producto.precio * cantidad
    let precioTotal = (precioSinImpuestos * 0.21) + precioSinImpuestos
    const precioFinal = precioTotal > 100 ? precioTotal - 10 : precioTotal
    return precioFinal
}

console.log(calcularTotal(inventario[0],2))
