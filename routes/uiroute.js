const express = require('express')
const { handleServerside } = require('../controllers/url')

const router =express.Router()

router.get("/", handleServerside)

router.get("/signup",(req,res) => {
    return res.render("signup");
})
router.get("/login",(req,res) => {
    return res.render("login");
})



module.exports = router;