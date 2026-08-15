const mysql = require('mysql2');

   const connection = mysql.createConnection({
     host: 'localhost',
     user: 'root',
     password: '',       // default XAMPP MySQL password is blank
     database: 'sia2_db'
   });

   connection.connect((err) => {
     if (err) {
       console.error('Connection failed:', err);
       return;
     }
     console.log('Connected to MySQL database successfully!');
   });