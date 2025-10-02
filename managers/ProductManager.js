const fs = require('fs');

class ProductManager {
    constructor(path) {
        this.path = path;
    }

    getProducts() {
        try {
            const data = fs.readFileSync(this.path, 'utf-8');
            return JSON.parse(data);
        } catch (error) {
            return [];
        }
    }

    addProduct({ title, description, code, price, status = true, stock, category, thumbnails = [] }) {
        if (!title || !description || !code || !price || stock == null || !category) {
            throw new Error("Todos los campos obligatorios deben estar completos");
        }

        const products = this.getProducts();

        if (products.some(p => p.code === code)) {
            throw new Error("El código de producto ya existe");
        }

        const newId = products.length > 0 ? products[products.length - 1].id + 1 : 1;
        const newProduct = { id: newId, title, description, code, price, status, stock, category, thumbnails };

        products.push(newProduct);
        fs.writeFileSync(this.path, JSON.stringify(products, null, 2));

        return newProduct;
    }

    getProductById(id) {
        const products = this.getProducts();
        return products.find(product => product.id === id);
    }

    updateProduct(id, updateData) {
        const products = this.getProducts();
        const index = products.findIndex(product => product.id === id);
        if (index === -1) return null;

        delete updateData.id;

        products[index] = { ...products[index], ...updateData };
        fs.writeFileSync(this.path, JSON.stringify(products, null, 2));
        return products[index];
    }

    deleteProduct(id) {
        const products = this.getProducts();
        const filtered = products.filter(product => product.id !== id);

        if (filtered.length === products.length) {
            return false;
        }

        fs.writeFileSync(this.path, JSON.stringify(filtered, null, 2));
        return true;
    }
}

module.exports = ProductManager;
