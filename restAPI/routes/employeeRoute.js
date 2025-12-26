
const express = require('express');

const router = express.Router();

const employeeController = require('../controllers/employeeController')

const Employee = require('../models/Employee')



//get to get data,
// post to store data ,
//  put/patch to modifydata ,
//  delete to delete data

router.post('/add-emp',employeeController.createEmployee)
router.get('./allemployees',employeeController.getEmployees)
router.get('./employee/:id', employeeController.singleEmployyee)

module.exports = router

