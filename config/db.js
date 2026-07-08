const mysql= require("mysql2");
const db = mysql.createConnection({
    host :"localhost",
    user :"root",
    password:"mbtworthy"
});

db.connect((err)=>{
    if(err) throw err;
    console.log("mysql connected");
    db.query("create database if not exists emplo");
    db.query("use emplo");
    db.query(`
        create table if not exists emp(
        id int auto_increment primary key,
        name varchar (100),
        email varchar(100),
        joiningdate date,
        designation varchar (100),
       salary int,
        address varchar(220)
        )
        `);

});
module.exports=db;