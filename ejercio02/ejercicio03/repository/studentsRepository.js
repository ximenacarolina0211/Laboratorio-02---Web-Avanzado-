let students = [
  { 
    id: 1, 
    name: "Ana", 
    grade: 18, 
    email: "ana@example.com", 
    phone: "1111111",
    carrera: "Ingeniería Informática",
    estado: "Activo"
  },
  { 
    id: 2, 
    name: "Luis", 
    grade: 14, 
    email: "luis@example.com", 
    phone: "2222222",
    carrera: "Administración",
    estado: "Activo"
  },
  { 
    id: 3, 
    name: "Pedro", 
    grade: 16, 
    email: "pedro@example.com", 
    phone: "3333333",
    carrera: "Ingeniería Informática",
    estado: "Inactivo"
  }
];

function getAll() {
  return students;
}

function getById(id) {
  return students.find(s => s.id === id);
}

function create(student) {
  student.id = students.length + 1;
  students.push(student);
  return student;
}

function update(id, updateData) {
  const index = students.findIndex(s => s.id === id);
  if (index !== -1) {
    students[index] = { ...students[index], ...updateData };
    return students[index];
  }
  return null;
}

function remove(id) {
  const index = students.findIndex(s => s.id === id);
  if (index !== -1) {
    return students.splice(index, 1)[0];
  }
  return null;
}

function getByStatus(status) {
  return students.filter(s => s.estado.toLowerCase() === status.toLowerCase());
}

function getByGrade(minGrade, maxGrade = 20) {
  return students.filter(s => s.grade >= minGrade && s.grade <= maxGrade);
}

module.exports = { getAll, getById, create, update, remove, getByStatus, getByGrade };
