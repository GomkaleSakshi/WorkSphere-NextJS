let employees = [
  {
    id: 1,
    name: "Rahul",
    email: "rahul@example.com"
  },
  {
    id: 2,
    name: "Priya",
    email: "priya@example.com"
  }
];

function getAll() {
  return employees;
}

function getById(id) {
  return employees.find((employee) => employee.id === id);
}

function create(data) {
  const newEmployee = {
    id: Math.max(0, ...employees.map((employee) => employee.id)) + 1,
    name: data.name,
    email: data.email
  };

  employees.push(newEmployee);

  return newEmployee;
}

function update(id, data) {
  const employee = getById(id);

  if (!employee) {
    return null;
  }

  employee.name = data.name;
  employee.email = data.email;

  return employee;
}

function remove(id) {
  const employee = getById(id);

  if (!employee) {
    return null;
  }

  employees = employees.filter((employee) => employee.id !== id);

  return employee;
}

module.exports = {
  getAll,
  getById,
  create,
  update,
  remove
};