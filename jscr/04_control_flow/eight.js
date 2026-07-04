// Shopping Cart Total
const myNums = [1, 2, 3];

const myTotal = myNums.reduce(function (acc, currval) {
    console.log(`acc : ${acc} and Current VAlue : ${currval}`);
    return acc + currval;
}, 0);

console.log(myTotal);

// acc : 0 and Current VAlue : 1
// acc : 1 and Current VAlue : 2
// acc : 3 and Current VAlue : 3
//6

// Using Arrow Function
const myTotal2 = myNums.reduce((acc, currval) => acc + currval, 0);
console.log(myTotal2);


//
const shoppingCart = [
    {
        item: 'Book',
        price: 9.99
    },
    {
        item: 'Pen',
        price: 1.99
    },
    {
        item: 'Notebook',
        price: 4.99
    },
    {
        item: 'Pencil',
        price: 0.99
    },
    {
        item: 'Eraser',
        price: 0.49
    }
]

const priceToPay = shoppingCart.reduce((acc, item) => acc + item.price, 0)

console.log(`Total Price to Pay : $${priceToPay.toFixed(2)}`);
// Total Price to Pay : $18.45