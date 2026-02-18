const express = require('express')
const fs = require('fs')
const app = express();
const mysql = require('mysql')
const sql = mysql.createConnection({
   host: "localhost",
   user: "root",
   password : '',
   database : 'form'
})

sql.connect((err)=>{
   if(err) throw err
   console.log("connection succsess");
   
})

app.get("/",(req, res)=>{
   res.render('index.ejs')
});

app.get('/getdata' , (req , res) => {

    const {name , surname, age, hobby, food} = req.query

    var qry = `INSERT INTO form_sql (Name ,Surname, Age, Myhobby, Favoritefood) VALUES ('${name}' , '${surname}','${age}','${hobby}', '${food}')`

    sql.query(qry , (err) => {
        if(err) throw err
        console.log("Data enter success");
    })

    res.redirect('/')
    
})

app.listen(3200, ()=>{
   console.log("server: 3200");
   
})