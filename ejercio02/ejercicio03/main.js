const http = require("http");
const repo = require("./repository/studentsRepository");

const PORT = 4000;

// Función para validar estudiante
function validarEstudiante(student) {
  const errores = [];
  
  if (!student.name || student.name.trim() === "") {
    errores.push("El nombre es requerido");
  }
  if (!student.email || student.email.trim() === "") {
    errores.push("El email es requerido");
  }
  if (!student.carrera || student.carrera.trim() === "") {
    errores.push("La carrera es requerida");
  }
  if (!student.phone || student.phone.trim() === "") {
    errores.push("El número de celular es requerido");
  }
  
  return errores;
}

const server = http.createServer((req, res) => {
  res.setHeader("Content-Type", "application/json; charset=utf-8");
  const { method, url } = req;

  // RUTA: GET /students
  if (url === "/students" && method === "GET") {
    res.statusCode = 200;
    res.end(JSON.stringify(repo.getAll()));
  }

  // RUTA: GET /students/:id
  else if (url.startsWith("/students/") && method === "GET") {
    const id = parseInt(url.split("/")[2]);
    const student = repo.getById(id);

    if (student) {
      res.statusCode = 200;
      res.end(JSON.stringify(student));
    } else {
      res.statusCode = 404;
      res.end(JSON.stringify({ error: "Estudiante no encontrado" }));
    }
  }

  // RUTA: POST /students - Crear con validación
  else if (url === "/students" && method === "POST") {
    let body = "";
    req.on("data", chunk => (body += chunk));
    req.on("end", () => {
      try {
        const newStudent = JSON.parse(body);
        
        // Validar campos requeridos
        const errores = validarEstudiante(newStudent);
        if (errores.length > 0) {
          res.statusCode = 400;
          res.end(JSON.stringify({ error: "Validación fallida", detalles: errores }));
          return;
        }
        
        const creado = repo.create(newStudent);
        res.statusCode = 201;
        res.end(JSON.stringify(creado));
      } catch (error) {
        res.statusCode = 400;
        res.end(JSON.stringify({ error: "JSON inválido" }));
      }
    });
  }

  // RUTA: PUT /students/:id
  else if (url.startsWith("/students/") && method === "PUT") {
    const id = parseInt(url.split("/")[2]);
    let body = "";
    req.on("data", chunk => (body += chunk));
    req.on("end", () => {
      try {
        const updated = repo.update(id, JSON.parse(body));
        if (updated) {
          res.statusCode = 200;
          res.end(JSON.stringify(updated));
        } else {
          res.statusCode = 404;
          res.end(JSON.stringify({ error: "Estudiante no encontrado" }));
        }
      } catch (error) {
        res.statusCode = 400;
        res.end(JSON.stringify({ error: "JSON inválido" }));
      }
    });
  }

  // RUTA: DELETE /students/:id
  else if (url.startsWith("/students/") && method === "DELETE") {
    const id = parseInt(url.split("/")[2]);
    const deleted = repo.remove(id);

    if (deleted) {
      res.statusCode = 200;
      res.end(JSON.stringify(deleted));
    } else {
      res.statusCode = 404;
      res.end(JSON.stringify({ error: "Estudiante no encontrado" }));
    }
  }

  // RUTA: POST /ListByStatus - Listar por estado
  else if (url === "/ListByStatus" && method === "POST") {
    let body = "";
    req.on("data", chunk => (body += chunk));
    req.on("end", () => {
      try {
        const data = JSON.parse(body);
        const status = data.estado;
        
        if (!status) {
          res.statusCode = 400;
          res.end(JSON.stringify({ error: "Campo 'estado' es requerido" }));
          return;
        }
        
        const estudiantes = repo.getByStatus(status);
        res.statusCode = 200;
        res.end(JSON.stringify({ 
          estado: status, 
          total: estudiantes.length, 
          estudiantes: estudiantes 
        }));
      } catch (error) {
        res.statusCode = 400;
        res.end(JSON.stringify({ error: "JSON inválido" }));
      }
    });
  }

  // RUTA: POST /ListByGrade - Listar por promedio
  else if (url === "/ListByGrade" && method === "POST") {
    let body = "";
    req.on("data", chunk => (body += chunk));
    req.on("end", () => {
      try {
        const data = JSON.parse(body);
        const minGrade = data.minGrade;
        const maxGrade = data.maxGrade || 20;
        
        if (minGrade === undefined) {
          res.statusCode = 400;
          res.end(JSON.stringify({ error: "Campo 'minGrade' es requerido" }));
          return;
        }
        
        const estudiantes = repo.getByGrade(minGrade, maxGrade);
        res.statusCode = 200;
        res.end(JSON.stringify({ 
          rango: `${minGrade} - ${maxGrade}`, 
          total: estudiantes.length, 
          estudiantes: estudiantes 
        }));
      } catch (error) {
        res.statusCode = 400;
        res.end(JSON.stringify({ error: "JSON inválido" }));
      }
    });
  }

  // Ruta no encontrada
  else {
    res.statusCode = 404;
    res.end(JSON.stringify({ error: "Ruta no encontrada" }));
  }
});

server.listen(PORT, () => {
  console.log(`API corriendo en http://localhost:${PORT}`);
});
