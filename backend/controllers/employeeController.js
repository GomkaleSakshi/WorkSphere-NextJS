const employeeService = require("../services/employeeService");

function getEmployees(req, res, next) {
  try {
    res.status(200).json(employeeService.getAll());
  } catch (error) {
    next(error);
  }
}

function getEmployee(req, res, next) {
  try {
    const employee = employeeService.getById(Number(req.params.id));

    if (!employee) {
      return res.status(404).json({
        message: "Employee not found"
      });
    }

    res.status(200).json(employee);
  } catch (error) {
    next(error);
  }
}

function createEmployee(req, res, next) {
  try {
    const employee = employeeService.create(req.body);

    res.status(201).json(employee);
  } catch (error) {
    next(error);
  }
}

function updateEmployee(req, res, next) {
  try {
    const employee = employeeService.update(
      Number(req.params.id),
      req.body
    );

    if (!employee) {
      return res.status(404).json({
        message: "Employee not found"
      });
    }

    res.status(200).json(employee);
  } catch (error) {
    next(error);
  }
}

function deleteEmployee(req, res, next) {
  try {
    const employee = employeeService.remove(Number(req.params.id));

    if (!employee) {
      return res.status(404).json({
        message: "Employee not found"
      });
    }

    res.status(204).send();
  } catch (error) {
    next(error);
  }
}

module.exports = {
  getEmployees,
  getEmployee,
  createEmployee,
  updateEmployee,
  deleteEmployee
};