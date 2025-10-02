const fs = require('fs');

class CartManager {
    constructor(path) {
        this.path = path;
    }

    getCarts() {
        try {
            const data = fs.readFileSync(this.path, 'utf-8');
            return JSON.parse(data);
        } catch (error) {
            return [];
        }
    }

    addCart() {
        const carts = this.getCarts();
        const newId = carts.length > 0 ? carts[carts.length - 1].id + 1 : 1;

        const newCart = {
            id: newId,
            products: []
        };

        carts.push(newCart);
        fs.writeFileSync(this.path, JSON.stringify(carts, null, 2));
        return newCart;
    }

    getCartById(id) {
        const carts = this.getCarts();
        return carts.find(cart => cart.id === id);
    }

    addProductToCart(cid, pid) {
        const carts = this.getCarts();
        const cartIndex = carts.findIndex(c => c.id === cid);

        if (cartIndex === -1) {
            return null;
        }

        const cart = carts[cartIndex];
        const productIndex = cart.products.findIndex(p => p.product === pid);

        if (productIndex !== -1) {
            cart.products[productIndex].quantity += 1;
        } else {
            cart.products.push({ product: pid, quantity: 1 });
        }

        carts[cartIndex] = cart;
        fs.writeFileSync(this.path, JSON.stringify(carts, null, 2));

        return cart;
    }
}

module.exports = CartManager;
