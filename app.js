const express = require("express");
const fs = require("fs");
const app = express();
const mysql = require("mysql");
let alldata = [];

const sql = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "",
  database: "form",
});

sql.connect((err) => {
  if (err) throw err;
  console.log("connection succsess");
});

app.get("/", (req, res) => {
  let qwe = `SELECT * FROM form_sql`;
  sql.query(qwe, (err, alldata) => {
    if (err) throw err;
    res.render("index.ejs", { alldata, editid: null });
  });
});

app.get("/getdata", (req, res) => {
  const { id, name, surname, age, hobby, food } = req.query;

  if (id) { 
    const upQry = `UPDATE form_sql SET Name='${name}', Surname='${surname}', Age='${age}', Myhobby='${hobby}', Favoritefood='${food}' WHERE id='${id}'`;
    sql.query(upQry, (err) => {
      if (err) throw err;
      res.redirect("/");
    });
  } else {
    var qry = `INSERT INTO form_sql (Name ,Surname, Age, Myhobby, Favoritefood) VALUES ('${name}' , '${surname}','${age}','${hobby}', '${food}')`;

    sql.query(qry, [name, surname, age, hobby, food], (err) => {
      if (err) throw err;
      console.log("Data enter success");
      res.redirect("/");
    });
  }
});

app.get("/deletedata/:deleteId", (req, res) => {
  const id = req.params.deleteId;
  console.log(id);
  const qry = `DELETE FROM form_sql WHERE id = ${id}`;

  sql.query(qry, (err) => {
    if (err) throw err;
    res.redirect("/");
  });
});

app.get("/editdata/:id", (req, res) => {
  const id = req.params.id;
  console.log(id);
  const qry = `SELECT * FROM form_sql WHERE id = ${id}`;
  let qwe = `SELECT * FROM form_sql`;
  sql.query(qry, (err, result) => {
    sql.query(qwe, (err, alldata) => {
      if (err) throw err;

      console.log("edit ==> ", result);

      res.render("index.ejs", { alldata, editid: result[0] });
    });
  });
});

app.get("/searchdata", (req, res) => {
  const sr = req.query.search;
  console.log(sr);
  const qry = `SELECT * FROM form_sql WHERE Name LIKE '${sr}'`;

  sql.query(qry, (err, alldata) => {
    if (err) throw err;

    // console.log(alldata);
    res.render("index.ejs", { alldata, editid: null });
  });
});

app.listen(3200, () => {
  console.log("server: 3200");
});
