const express = require('express')
const authControllers = require('../controllers/auth.controller')


const router = express.Router()

router.post('/register', authControllers.registerUser)

router.get('/test',(req,res)=>{
    console.log(req.cookies);
    
})

module.exports = router