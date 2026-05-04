// Типов
// Примитивные типы
// let num: number = 10
// // num = 'fdsfdsfs' // нельзя
// num = 15
class Product {
    title;
    price;
    isAvailable = false;
    status;
    test = 'hello';
    constructor(title, price) {
        this.title = title;
        this.price = price;
    }
    assignStatus(status) {
        this.status = status;
    }
}
const product1 = new Product('Рубашка LC Waikiki', 9000);
console.log(product1);
console.log(product1?.title); // попытайся пж найти это title
product1.assignStatus('sale');
export {};
