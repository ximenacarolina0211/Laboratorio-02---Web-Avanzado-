const http = require("http");
const fs = require("fs");
const path = require("path");
const handlebars = require("handlebars");

const PORT = 3000;

// Registrar helpers de handlebars
handlebars.registerHelper("gt", function(a, b) {
  return a > b;
});

const server = http.createServer((req, res) => {
  // Función auxiliar para renderizar plantillas
  function renderTemplate(filePath, data) {
    fs.readFile(filePath, "utf8", (err, templateData) => {
      if (err) {
        res.statusCode = 500;
        res.end("Error interno del servidor");
        return;
      }
      const template = handlebars.compile(templateData);
      const html = template(data);
      res.setHeader("Content-Type", "text/html; charset=utf-8");
      res.end(html);
    });
  }

  if (req.url === "/") {
    // Ruta del archivo HBS
    const filePath = path.join(__dirname, "home.hbs");
    
    // Datos dinámicos a enviar
    const data = {
      title: "Servidor con Handlebars 🚀",
      welcomeMessage: "Bienvenido al laboratorio de Node.js",
      day: new Date().toLocaleDateString("es-PE"),
      students: ["Ana", "Luis", "Pedro", "María"],
    };
    
    renderTemplate(filePath, data);
  } 
  else if (req.url === "/about") {
    // Ruta del archivo about.hbs
    const filePath = path.join(__dirname, "about.hbs");
    
    // Datos del curso
    const data = {
      courseTitle: "Desarrollo Web con Node.js",
      professor: "Ing. Carlos López",
      courseCode: "DW-2024-001",
      classroom: "Aula 101",
      startDate: "01 de Marzo de 2024",
      description: "Curso intensivo de desarrollo web utilizando Node.js, Express y bases de datos. Se cubrirán temas como servidores, enrutamiento, vistas dinámicas y más."
    };
    
    renderTemplate(filePath, data);
  }
  else if (req.url === "/students") {
    // Ruta del archivo students.hbs
    const filePath = path.join(__dirname, "students.hbs");
    
    // Datos de estudiantes con notas
    const studentsList = [
      { name: "Ana García", grade: 18 },
      { name: "Luis Martínez", grade: 14 },
      { name: "Pedro Rodríguez", grade: 17 },
      { name: "María López", grade: 16 },
      { name: "Juan Pérez", grade: 13 },
      { name: "Carmen Sánchez", grade: 19 },
      { name: "Diego Flores", grade: 15 },
      { name: "Lucía Moreno", grade: 20 }
    ];
    
    // Calcular estadísticas
    const totalStudents = studentsList.length;
    const outstandingCount = studentsList.filter(s => s.grade > 15).length;
    const classAverage = (studentsList.reduce((sum, s) => sum + s.grade, 0) / totalStudents).toFixed(2);
    
    const data = {
      students: studentsList,
      totalStudents: totalStudents,
      outstandingCount: outstandingCount,
      classAverage: classAverage
    };
    
    renderTemplate(filePath, data);
  }
  else {
    res.statusCode = 404;
    res.end("<h1>404 - Página no encontrada</h1>");
  }
});

server.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});