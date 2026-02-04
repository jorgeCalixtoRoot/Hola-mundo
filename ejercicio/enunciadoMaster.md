# 🏆 Ejercicio Maestro: "El Cajero Inteligente"

## 🎯 Contexto
Eres el desarrollador principal de una tienda online de tecnología. Tu jefe te ha pedido crear un sistema que calcule automáticamente el precio final de una compra, aplicando impuestos y descuentos especiales para compras grandes.

---

## ⏱️ Duración
30-40 minutos

---

## 📝 Instrucciones

### 1. 📦 La Base de Datos (Arrays y Objetos)

**Crea un archivo** `tienda.js`

Declara una constante llamada `inventario` que sea un **Array**. Dentro, guarda **3 Objetos** (productos) con estas propiedades:

- `nombre` (string)
- `precio` (number)
- `stock` (number)

**Ejemplo de productos:**
- **Laptop**: 500€, 5 en stock
- **Mouse**: 20€, 10 en stock
- **Teclado**: 30€, 20 en stock

---

### 2. 🧮 La Lógica de Negocio (Función y Return)

Crea una función llamada `calcularTotal` que reciba dos parámetros:

- `producto` (recibirá un objeto completo)
- `cantidad` (un número)

**Dentro de la función:**

1. Calcula el `precioSinImpuestos`: Multiplica el precio del producto por la cantidad
2. Calcula el `impuesto`: Es el 21% del precio anterior (multiplica por 0.21)
3. Suma ambos para tener el `precioConImpuestos`

**El Return:** La función debe devolver (`return`) el `precioConImpuestos`

---

### 3. 💰 Aplicando Descuentos (Condicionales y Operadores)

Modifica la función `calcularTotal` para añadir una regla de negocio antes de hacer el `return`:

- ✅ **Si** el `precioConImpuestos` es **mayor a 100€**, haz un descuento de **10€** al total
- ❌ **Si no**, el precio se mantiene igual

> 💡 **Pista:** Puedes usar un `if` o un **Operador Ternario**

---

### 4. 🛒 Simulación de Compra (Llamada a la función)

Fuera de la función, simula que un cliente compra:

- **3 unidades** del primer producto de tu inventario (usa el índice `[0]`)
- Guarda el resultado que devuelve la función en una variable llamada `totalCompra`

---

### 5. 🎟️ El Ticket (Template Literals)

Muestra en la consola un mensaje profesional usando las **comillas invertidas**:

```
"Has comprado [cantidad] unidades de [nombre del producto]. El total a pagar (con impuestos y descuentos) es: [totalCompra]€"
```

---

## 💡 Conceptos Clave

- Arrays y Objetos
- Funciones y parámetros
- `return` statement
- Condicionales (`if` / operador ternario)
- Template literals (backticks)
- Operaciones matemáticas
- Acceso a propiedades de objetos

---

## ✅ Resultado Esperado

Al ejecutar tu código, deberías ver en la consola un mensaje similar a:

```
Has comprado 3 unidades de Laptop. El total a pagar (con impuestos y descuentos) es: 1805€
```

---

**🎓 ¡Buena suerte!** Este ejercicio integra todos los conceptos aprendidos hasta ahora.