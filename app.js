const express = require("express");
const app = express();
const mysql = require("mysql2");
const PORT = 3000;
app.use(express.json());

const pool = mysql.createPool({
  host: "localhost",
  user: "root",
  password: "g@brielMendez23**",
  database: "libreria",
});

pool.getConnection((error, conexion) => {
  if (error) {
    console.log("Error de conexion a la base de datos");
  } else {
    console.log("Conexion exitosa");
  }
});

app.get("/api/libros", (req, res) => {
  const sql = "select * from Libro"; //consulta nativa
  pool.query(sql, (error, results) => {
    if (error) {
      console.log("Existe un error en la consulta SQL");
      res
        .status(500)
        .json({ status: 500, message: "Error en la consulta SQL" });
    } else {
      res.status(200).json({ status: 200, message: "Success", data: results });
    }
  });
});

app.get("/api/libros/:AutorId", (req, res) => {
  const AutorId = parseInt(req.params.AutorId);
  const sql =
    "Select a.Nombre," +
    " l.Nombre as Libro" +
    " from Autor a" +
    " left join  Libro l" +
    " on (a.ID = l.AutorID)" +
    " where a.Id = ?;"; //consulta nativa
  pool.query(sql, [AutorId], (error, results) => {
    if (error) {
      console.log("Existe un error en la consulta SQL");
      res.status(500).json({ status: 500, message: "Error en la consulta SQL" });
    } else {
      res.status(200).json({ status: 200, message: "Success", data: results });
    }
  });
});

app.post('/api/libros',(req,res)=>{
    const libro = req.body;
    
    if(!libro.titulo || !libro.autorID || !libro.aniPublicacion || !libro.ISBN || !libro.genero || !libro.estado){
       return res.status(400).json({status:400,message:'Todos los campos son obligatorios...'}); 
    }

    const sql = 'INSERT INTO Libro (Titulo, Anio Publicacion, Genero, Estado, ISBN, AutorID) VALUES(?,?,?,?,?,?,)'
    
    pool.query(sql,[libro.Nombre, libro.aniPublicacion, libro.Genero, libro.Estado, libro.ISBN, libro.AutorId],(error,results)=>{
        if(error){
            console.log('Existe un error en la consulta SQL');
            res.status(500).json({ status: 500, message: "Error en la consulta SQL" });
        }else{
            libro.id = results.insertId;//Me devuelve el ID con el que se inserto el libro en linea 61
            res.status(200).json({ status: 200, message: "Success", data: results });
        }
    })
});

app.put('/api/libros/:id',(req,res)=>{
    const id = parseInt(req.params.id);
    const libro = req.body;
    
    if(!libro.Nombre || !libro.AutorID || !libro.AniPublicacion || !libro.ISBN || !libro.Genero || !libro.Estado){
       return res.status(400).json({status:400,message:'Todos los campos son obligatorios...'}); 
    }

    const sql = 'UPDATE Libro set Nombre = ?, AnioPublicacion = ?, Genero = ?, Estado=?, ISBN=?, AutorId=? WHERE Id=?'
    
    pool.query(sql,[libro.Nombre, libro.AniPublicacion, libro.Genero, libro.Estado, libro.ISBN, libro.AutorId],(error,results)=>{
        if(error){
            console.log('Existe un error en la consulta SQL');
            return res.status(500).json({ status: 500, message: "Error en la consulta SQL" });
        }

        if (results.affectedRows === 0 ){
            return res.status(404).json({status:404, message: 'Id no encontrado...'})
    }


    })
    res.status(200),json({status:200,message:'Libro actualizado exitosamente'})
});

app.post('/api/libros',(req,res)=>{
    const libro = req.body;
    
    if(!libro.titulo || !libro.autorID || !libro.aniPublicacion || !libro.ISBN || !libro.genero || !libro.estado){
       return res.status(400).json({status:400,message:'Todos los campos son obligatorios...'}); 
    }

    const sql = 'INSERT INTO Libro (Titulo, Anio Publicacion, Genero, Estado, ISBN, AutorID) VALUES(?,?,?,?,?,?,)'
    
    pool.query(sql,[libro.Nombre, libro.aniPublicacion, libro.Genero, libro.Estado, libro.ISBN, libro.AutorId],(error,results)=>{
        if(error){
            console.log('Existe un error en la consulta SQL');
            res.status(500).json({ status: 500, message: "Error en la consulta SQL" });
        }else{
            libro.id = results.insertId;//Me devuelve el ID con el que se inserto el libro en linea 61
            res.status(200).json({ status: 200, message: "Success", data: results });
        }
    })
});

app.listen(PORT, () => {
  console.log(`Servidor escuchando en http://localhost${PORT}`);
});
