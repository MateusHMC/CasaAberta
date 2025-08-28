const express = require("express");
const router = express.Router();
 
const equipesControllers = require("../controllers/equipesControllers");
 
router.get("/", equipesControllers.findAll);
router.get("/:id_periodo", equipesControllers.findByTime);
router.post("/create", equipesControllers.create)
router.post("/update", equipesControllers.updateTime)
 
 
module.exports=router
 