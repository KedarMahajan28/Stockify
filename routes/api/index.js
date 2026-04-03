const router = require("express").Router();
const stockRoutes = require("./stocks");
const aiRoutes = require("./ai");

// Stock routes
router.use("/stocks", stockRoutes); // <- Any routes that match "/api/stocks" go into here
router.use("/ai", aiRoutes);

module.exports = router;

