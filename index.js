import { Console, error } from "console";
import express from "express";
import fs from "fs";
import bodyParser from "body-parser";
import { parse } from "path";
// import { json } from "stream/consumer";

//levantar el servidor express
const app = express();
app.use(bodyParser.json());

// Leer la data del archivo
const readData = () => {
    try{
        const data = fs.readFileSync("./db.json"); //La funcion readFileSync ya es asincrona, lee la data.
        return JSON.parse(data);
}catch{
    error;
    console.log(Error);
    
}
};


//Escribir en el archivo json
const writeData = (data) =>{
    try{
        fs.writeFileSync("./db.json", JSON.stringify(data));
    }catch (error){
        console.log(error);
}
};



// GET

app.get("/",(req,res)=>{
    //callback o funcion que recibe dos paramteros: peticion y respuesta
    res.send("Bienvenido a mi primera API con NodeJS!")//Objeto de la respuesta
})


//usar los datos del archivo mediante una ruta

app.get("/books", (req,res) => {
    const data = readData();
    res.json(data.books);
});


// [
// Defien una ruta GET para obtener un libro por ID
app.get("/books/:id", (req,res) => {
    //lee los datos de los libros desde alguna fuente de datos
    const data = readData();

    //Esto convierte el parametro de la URL (id) de string a numeros enteros
    const id = parseInt(req.params.id);

    //Buisca el libro en la collecion de libros usando el ID propporcionado
    const book = data.books.find((book) => book.id === id);

    //Devuelve el libro encontrado en formato json
    res.json(book);
});
// ]



// POST
//Se define una ruta POST para agregar un nuevo libro
app.post("/books", (req,res) => {
    //lee los datos acuales de los libros desde una fuente de datos
    const data = readData();

    //extrae el cuerpo de la solicitud (datos del nuevo libro)
    const body = req.body;

    //crea un nuevo objeto de libro con un ID unico
    const newBook = {
        id:data.books.length + 1, // Asigna un ID basado en la longitud del array
        ...body, //copia todas las propiedades enviadas en el cuerpo de la solicitud
    };

    //Agrega el nuevo libro a la colleción
    data.books.push(newBook);

    //Guarda los datos actualizados
    writeData(data);

    //Responde con el libro recién creado en formato json
    res.json(newBook);
});



//PUT

app.put("/books/:id", (req,res) =>{

    const data= readData();

    const id = parseInt(req.params.id);

    const body = req.body;

    //find para leer el objeto
    //findIndex para modificarel objeto
    const bookIndex = data.books.findIndex((book) => book.id === id);
    data.books[bookIndex] = {
        ...data.books[bookIndex],
        ...body,
    }

    writeData(data);
    res.json(data.books[bookIndex]);
});


app.listen(3000,()=>{
    console.log("El servidor está escuchando en el Puerto 3000 ");
})



//Delete

app.delete("/books/:id", (req,res) => {

    const data = readData();

    const id = parseInt(req.params.id);

    const bookIndex = data.books.findIndex((book) => book.id === id);

    //si el libro existe, lo eliminamos del array usando splice
    data.books.splice(bookIndex,1);

    //guardamos los datos depues de eliminar
    writeData(data);

    // Enviamos respuesta json indiciando que el libro fue eliminado con exito
    res.json({ message: "Book deleted successfully" });
});