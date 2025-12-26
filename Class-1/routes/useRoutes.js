import express from 'express'

const router = express.Router();

import {getUsers} from '../controller/userController.js'

router.get('/',getUsers)

// router.post('./newUser',CreateUser)
// router .get("./:id",getspecificid)

export default router;