const express = require("express");
const cors = require("cors");
const helmet = require("helmet");

const {
    createProxyMiddleware,
} = require("http-proxy-middleware");

const app = express();

app.use(cors());
app.use(helmet());

app.use(
    "/users",
    createProxyMiddleware({
        target: process.env.USER_SERVICE_URL,
        changeOrigin: true,
    })
);

app.use(
    "/products",
    createProxyMiddleware({
        target: process.env.PRODUCT_SERVICE_URL,
        changeOrigin: true,
    })
);

app.use(
    "/orders",
    createProxyMiddleware({
        target: process.env.ORDER_SERVICE_URL,
        changeOrigin: true,
    })
);

module.exports = app;