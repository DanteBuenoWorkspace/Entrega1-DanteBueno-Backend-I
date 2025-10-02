const express = require('express');
const app = express();
const PORT = 8080;

const ProductManager = require('./managers/ProductManager');
const CartManager = require('./managers/CartManager');

const productManager = new ProductManager('./data/products.json');
const cartManager = new CartManager('./data/carts.json');

app.use(express.json());

app.get('/api/products', (req, res) => {
    const products = productManager.getProducts();
    res.json(products);
});

app.get('/api/products/:pid', (req, res) => {
    const pid = parseInt(req.params.pid);
    const product = productManager.getProductById(pid);
    if (product) {
        res.json(product);
    } else {
        res.status(404).json({ error: "Producto no encontrado" });
    }
});

app.post('/api/products', (req, res) => {
    try {
        const newProduct = productManager.addProduct(req.body);
        res.status(201).json(newProduct);
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
});

app.put('/api/products/:pid', (req, res) => {
    const pid = parseInt(req.params.pid);
    const updatedProduct = productManager.updateProduct(pid, req.body);
    if (updatedProduct) {
        res.json(updatedProduct);
    } else {
        res.status(404).json({ error: "Producto no encontrado" });
    }
});

app.delete('/api/products/:pid', (req, res) => {
    const pid = parseInt(req.params.pid);
    const success = productManager.deleteProduct(pid);
    if (success) {
        res.json({ message: "Producto eliminado" });
    } else {
        res.status(404).json({ error: "Producto no encontrado" });
    }
});

app.post('/api/carts', (req, res) => {
    const newCart = cartManager.addCart();
    res.status(201).json(newCart);
});

app.get('/api/carts/:cid', (req, res) => {
    const cid = parseInt(req.params.cid);
    const cart = cartManager.getCartById(cid);
    if (cart) {
        res.json(cart.products);
    } else {
        res.status(404).json({ error: "Carrito no encontrado" });
    }
});

app.post('/api/carts/:cid/product/:pid', (req, res) => {
    const cid = parseInt(req.params.cid);
    const pid = parseInt(req.params.pid);
    const updatedCart = cartManager.addProductToCart(cid, pid);
    if (updatedCart) {
        res.json(updatedCart);
    } else {
        res.status(404).json({ error: "Carrito no encontrado" });
    }
});

app.listen(PORT, () => {
    console.log(`Servidor escuchando en el puerto ${PORT}`);
});
