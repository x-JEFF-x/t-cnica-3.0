//                                                                      🧱 Bloque 1: Ejercicios con Objetos Simples

//1. Contar caracteres del nombre de un empleado
function longitud(empleado){
    let nom = empleado.nombre
    let lon = 0

    for(let i=0;i<nom.length;i++){
        lon++
    }
    return lon
}
function longi(){
    let emp1 = {nombre: "juan", edad: 30}
    let len = longitud(emp1)

console.log(`la longuitud del nombre "${emp1.nombre}" es ${emp1.nombre.length}`)
}

//longi()

//2. Contar apariciones de una vocal en el nombre de un producto
function contatVocal(producto, vocal){
    let nombre =  producto.nombre
    let voc = 0 

    for(let i = 0; i < nombre.length; i++){
        if (nombre[i]==vocal){
            voc++
        }
    }
    return voc
}

function buscarletra(){
    let prod = {nombre: "cocacola", presio: 100}
    let bus = "a"
    voc = contatVocal(prod, bus)
    console.log(`las veces q aparece la letra "${bus}" en la palabra "${prod.nombre}" es ${voc}`)
}

//buscarletra()

//3. Invertir el nombre de una persona
function invertirTxt(palabra){
    let nombre = palabra.nombre
    let invertido = ""
    let lon = nombre.length-1

    for (let i = lon; i >= 0; i--){
        invertido = invertido + nombre[i] 
    }
return invertido
}

function txt(){
    let palabra = {nombre: "carlos", edad: 23}
pal =invertirTxt(palabra)
console.log(`El invertido de "${palabra.nombre}" es ${pal}`)
}

//txt()

//4. Comparar longitudes de nombres entre dos empleados
function compararNombres(emp1, emp2){
    let lon1 = emp1.nombre.length
    let lon2 = emp2.nombre.length

    if(lon1 > lon2){
        console.log(`El empleado con el nombre más largo es "${emp1.nombre}" (${lon1} letras)`)
    } else if(lon2 > lon1){
        console.log(`El empleado con el nombre más largo es "${emp2.nombre}" (${lon2} letras)`)
    } else {
        console.log(`Ambos nombres tienen la misma longitud (${lon1} letras)`)
    }
}

function comparar(){
    let emp1 = {nombre: "María", edad: 28}
    let emp2 = {nombre: "Guillermo", edad: 35}
    compararNombres(emp1, emp2)
}

//comparar()

//5. Obtener iniciales del cargo de un empleado
function iniciales(empleado){
    let cargo = empleado.cargo
    let palabras = cargo.split(" ")
    let inic = ""

    for(let i = 0; i < palabras.length; i++){
        inic += palabras[i][0].toUpperCase() + "."
    }

    return inic
}

function mostrarIniciales(){
    let emp = {cargo: "Director General Académico"}
    let res = iniciales(emp)
    console.log(`Las iniciales del cargo "${emp.cargo}" son ${res}`)
}

//mostrarIniciales()

//                                                                   🧱 Bloque 2: Objetos en Listas (versión con arreglos de objetos)

//1. Contar caracteres en nombres de varios empleados
function longitudNombres(empleados){
    for(let i=0; i<empleados.length; i++){
        let emp = empleados[i]
        let lon = emp.nombre.length
        console.log(`El nombre "${emp.nombre}" tiene ${lon} caracteres`)
    }
}

function mostrarLongitudes(){
    let empleados = [
        {nombre: "Ana", edad: 22},
        {nombre: "Santiago", edad: 30},
        {nombre: "Rosa", edad: 27}
    ]
    longitudNombres(empleados)
}

//mostrarLongitudes()

//2. Contar vocales en nombres de empleados
function contarVocalEnLista(empleados, vocal){
    for(let i=0; i<empleados.length; i++){
        let nombre = empleados[i].nombre
        let cont = 0

        for(let j=0; j<nombre.length; j++){
            if(nombre[j].toLowerCase() == vocal.toLowerCase()){
                cont++
            }
        }
        console.log(`"${nombre}" → ${cont} veces la letra "${vocal}"`)
    }
}

function buscarVocal(){
    let empleados = [
        {nombre: "Andrea"},
        {nombre: "Marcos"},
        {nombre: "Lucía"}
    ]
    let vocal = "a"
    contarVocalEnLista(empleados, vocal)
}

//buscarVocal()

//3. Invertir los nombres de empleados
function invertirNombres(empleados){
    for(let i=0; i<empleados.length; i++){
        let nombre = empleados[i].nombre
        let invertido = ""

        invertido = invertirTxt(empleados[i])

        console.log(`"${nombre}" → "${invertido}"`)
    }
}

function invertirLista(){
    let empleados = [
        {nombre: "Luis"},
        {nombre: "Carmen"},
        {nombre: "Pedro"}
    ]
    invertirNombres(empleados)
}

//invertirLista()

//4. Comparar longitudes de ciudades de residencia
function ciudadMasLarga(empleados){
    let mayor = empleados[0].ciudad

    for(let i=1; i<empleados.length; i++){
        if(empleados[i].ciudad.length > mayor.length){
            mayor = empleados[i].ciudad
        }
    }

    console.log(`La ciudad con más letras es "${mayor}" (${mayor.length} letras)`)
}

function compararCiudades(){
    let empleados = [
        {nombre: "Carlos", ciudad: "Milagro"},
        {nombre: "Andrea", ciudad: "Guayaquil"},
        {nombre: "José", ciudad: "Quito"}
    ]
    ciudadMasLarga(empleados)
}

//compararCiudades()

//5. Obtener iniciales de cargos de varios empleados
function inicialesLista(empleados){
    for(let i=0; i<empleados.length; i++){
        let cargo = empleados[i].cargo
        let palabras = cargo.split(" ")
        let inic = ""

        for(let j=0; j<palabras.length; j++){
            inic += palabras[j][0].toUpperCase() + "."
        }

        console.log(`${cargo} → ${inic}`)
    }
}

function mostrarInicialesLista(){
    let empleados = [
        {cargo: "Director General Académico"},
        {cargo: "Jefe de Laboratorio"},
        {cargo: "Asistente Administrativo"}
    ]
    inicialesLista(empleados)
}

//mostrarInicialesLista()

//                                                                     ⚙️ Bloque 3: Ejercicios numéricos aplicados a objetos

//1. Promedio de calificaciones mayores a 70 (en empleados)
function promedioNotas(empleados){
    let suma = 0
    let cont = 0

    for(let i=0; i<empleados.length; i++){
        let nota = empleados[i].nota
        if(nota >= 70){
            suma += nota
            cont++
        }
    }

    let prom = suma / cont
    console.log(`Promedio de notas ≥ 70: ${prom.toFixed(2)}`)
}

function mostrarPromedio(){
    let empleados = [
        {nombre: "Ana", nota: 65},
        {nombre: "Luis", nota: 80},
        {nombre: "Carla", nota: 90},
        {nombre: "José", nota: 50},
        {nombre: "Marta", nota: 75}
    ]
    promedioNotas(empleados)
}

//mostrarPromedio()

//2. Contar empleados con edad negativa o inválida
function contarEdadesInvalidas(empleados){
    let cont = 0

    for(let i=0; i<empleados.length; i++){
        if(empleados[i].edad <= 0){
            cont++
        }
    }

    console.log(`Cantidad de edades inválidas: ${cont}`)
}

function mostrarInvalidas(){
    let empleados = [
        {nombre: "Ana", edad: 22},
        {nombre: "Luis", edad: -5},
        {nombre: "Carla", edad: 0}
    ]
    contarEdadesInvalidas(empleados)
}

//mostrarInvalidas()

//3. Promedio de edad: mayores vs menores de edad
function promediosEdades(empleados){
    let sumaMay = 0, contMay = 0
    let sumaMen = 0, contMen = 0

    for(let i=0; i<empleados.length; i++){
        let edad = empleados[i].edad

        if(edad >= 18){
            sumaMay += edad
            contMay++
        } else {
            sumaMen += edad
            contMen++
        }
    }

    let promMay = sumaMay / contMay
    let promMen = sumaMen / contMen

    console.log(`Promedio de mayores: ${promMay.toFixed(2)}`)
    console.log(`Promedio de menores: ${promMen.toFixed(2)}`)
}

function mostrarPromEdades(){
    let empleados = [
        {nombre: "Ana", edad: 17},
        {nombre: "Luis", edad: 20},
        {nombre: "Carla", edad: 35},
        {nombre: "José", edad: 15},
        {nombre: "Marta", edad: 18}
    ]
    promediosEdades(empleados)
}

//mostrarPromEdades()

//4. Mostrar la tabla de multiplicar del salario
function tablaSalario(empleado){
    console.log(`Tabla del salario (${empleado.salario}):`)
    for(let i=1; i<=10; i++){
        console.log(`${empleado.salario} x ${i} = ${empleado.salario * i}`)
    }
}

function mostrarTabla(){
    let emp = {nombre: "Luis", salario: 300}
    tablaSalario(emp)
}

//mostrarTabla()

//5. Promedio de salarios pares e impares
function promedioSalarios(empleados){
    let sumaPar = 0, contPar = 0
    let sumaImp = 0, contImp = 0

    for(let i=0; i<empleados.length; i++){
        let sal = empleados[i].salario

        if(sal % 2 == 0){
            sumaPar += sal
            contPar++
        } else {
            sumaImp += sal
            contImp++
        }
    }

    let promPar = sumaPar / contPar
    let promImp = sumaImp / contImp

    console.log(`Promedio de salarios pares: ${promPar.toFixed(2)}`)
    console.log(`Promedio de salarios impares: ${promImp.toFixed(2)}`)
}

function mostrarPromSalarios(){
    let empleados = [
        {nombre: "Ana", salario: 450},
        {nombre: "Luis", salario: 500},
        {nombre: "Carla", salario: 625},
        {nombre: "José", salario: 800},
        {nombre: "Marta", salario: 705}
    ]
    promedioSalarios(empleados)
}

//mostrarPromSalarios()
