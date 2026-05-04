// Типов
// Примитивные типы
// let num: number = 10
// // num = 'fdsfdsfs' // нельзя
// num = 15

// let text: string
// text = 'Hello'
// // text = 10 // нельзя

// let isOk: boolean = true
// isOk = 0


// Кастомные типы
// type StringOrNumber = number | string

// let textOrNum: StringOrNumber = 'hello'
// textOrNum = 20

// let var1: StringOrNumber = 'hi!'

// console.log('Тест')
// console.log('Тест 2')


// Массивы
// type StringOrNumber = number | string

// const numbers: (number | string)[] = [1, 2, 3, 4, 5]
// numbers.push(6)
// numbers.push('6')

// Tuples - касается массива
// const numbers: readonly [string, number, number | string] = ['1', 2, '3']
// // numbers.push(4)
// // numbers[1] = 3
// // readonly - мутабельные методы нельзя, а иммутабельные можно
// numbers.forEach(num => {
//     console.log(num)
// })
// numbers.filter(num => {
//     console.log(num)
// })
// numbers.map(num => {
//     console.log(num)
// })


// Обьекты
// type Product = {
//     title: string
//     price: number
//     isAvailable: boolean
// }

// interface Product {
//     title: string
//     price: number
//     isAvailable: boolean,
//     status?: 'in_sale' | 'defective' // необьязательное поле
// }

// const product1: Product = {
//     title: 'Рубашка LC Waikiki',
//     price: 9000,
//     isAvailable: false,
//     status: 'in_sale',
//     // test: 'fsdfsd' // нельзя
// }

// const product2: Product = {
//     title: 'Джинсы LC Waikiki',
//     price: 10000,
//     isAvailable: false,
//     status: 'defective'
// }

// const product3: Product = {
//     title: 'Джинсы LC Waikiki',
//     price: 10000,
//     isAvailable: false,
//     status: 'in_sale'
// }

type ProductStatus = 'sale' | 'defective'

// var test = ''

interface IProduct {
    title: string
    price: number
    isAvailable: boolean
    status?: ProductStatus
}

class Product implements IProduct {
    title: string
    price: number
    isAvailable: boolean = false
    status?: ProductStatus

    private test: string = 'hello'
    
    constructor(title: string, price: number) {
        this.title = title
        this.price = price
    }

    assignStatus(status: ProductStatus): void {
        this.status = status
    }
}

const product1 = new Product('Рубашка LC Waikiki', 9000)

console.log(product1)
console.log(product1?.title) // попытайся пж найти это title

product1.assignStatus('sale')