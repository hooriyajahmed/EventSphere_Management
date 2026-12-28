
const cors = require("cors");
const express = require("express");

const appMiddleware = (app) => {
    app.use(cors());
    app.use(express.json());
};

module.exports = appMiddleware;
