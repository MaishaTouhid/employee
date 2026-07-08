const db= require("../config/db");

exports.insertemp=(data,callback)=>{
const sql=`
insert into emp
(name,email,joiningdate,designation , salary,address)
values(?,?,?,?,?,?)
`;
db.query(
    sql,[data.name,data.email,data.joiningdate,data.designation,data.salary,data.address]
    ,callback
);
};

exports.getemp=(callback)=>{
 db.query("select * from emp",callback);
};

exports.delemp=(id,callback)=>{
db.query("delete from emp where id=?",[id],callback);
};

exports.getsingleemp=(id,callback)=>{
db.query("select * from emp where id=?",[id],callback);
};
exports.updateemp = (id, data, callback) => {

    const sql = `
    UPDATE emp
    SET
    name=?,
    email=?,
    joiningdate=?,
    designation=?,
    salary=?,
     address=?
    WHERE id=?
    `;

    db.query(
        sql,
        [
        data.name,
        data.email,
        data.joiningdate,
        data.designation,
        data.salary,
        data.address,
        id
        ],
        callback
    );

};

exports.search=(keyword,callback)=>{
 const sql=`select * from emp where name like?`;
 db.query(sql,[`%${keyword}%`],callback);
};
