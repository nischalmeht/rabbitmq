const Router = require("express").Router;

const Router = new Router();
const Product = require("../models/Product");
const amqp = require("amqplib");


let connection, channel, order;
async function connectToRabbit() {
    connection = await amqp.connect("amqp://localhost");
    channel = await connection.createChannel();
    await channel.assertQueue("PRODUCT_QUEUE");
}
connectToRabbit();

Router.post("/", async (req, res) => {
    const { name, price, quantity } = req.body;

    const product = await Product.create({ name, price, quantity });

    res.json(product);
});
Router.post("/buy", async (req, res) => {
    const { productid } = req.body;

    const product = await Product.find({ _id: productid });
    channel.sendToQueue("order_queue", Buffer.from(JSON.stringify(product)));
    channel.consume("product_queue", (data) => {
        console.log(JSON.parse(data.content));
        order = JSON.parse(data);
        channel.ack(data);
    })

    res.status(201).json(order);
});
module.exports = Router;
