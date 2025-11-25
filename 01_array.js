//Create a “groceries list” array. Each element of the array is an object that contains the name of a product, an amount needed and whether it is bought or not. Write a few functions for working with this array. 
 let groceries = [
    {name: "Bread", amount: 2, bought: true},
    {name: "Milk", amount: 1, bought: false},
    {name: "Eggs", amount: 1, bought: true},
    {name: "Sausage", amount: 1, bought: false}
];

//Display the entire list, so that the not yet purchased items go before the bought ones. 

function displayGroceries(list) {
    const sortedList = list.slice().sort((a, b) => a.bought - b.bought);

    console.log("---GROCERIES LIST---");
    sortedList.forEach(item => {
        console.log(`${item.name} - ${item.amount} - ${item.bought ? "(bought)" : "(not bought)"}`);
    });
    console.log("---------");
}

displayGroceries(groceries);

//Adding a purchase to the list. Note that if a product already exists, the amount needs to be increased in the existing purchase, not in a new one. 

function addPurchase(list, name, amount) {
    const existingItem = list.find(item => item.name.toLowerCase() === name.toLowerCase());
    if (existingItem){
        existingItem.amount +=amount;
        existingItem.bought = false;
    } else {
        list.push({name:name, amount:amount, bought:false });
    }
}
addPurchase(groceries, "Bread", 2);

//Purchasing a product. The function accepts the name of a product and marks it as bought.

function purchaseItem(list, name) {
    const item = list.find(item => item.name.toLowerCase() === name.toLowerCase());
    if (item) {
        item.bought = true;
    } else {
        console.log(`Product "${name}" not found in the list.`);
    }
}

purchaseItem(groceries, "Bread");

//Create an array that describes a shop receipt. Each element of the array consists of the name of the product, an amount bought, and price per item. Write the following functions. 

let receipt = [
    {name: "Bread", amount: 2, price: 1},
    {name: "Milk", amount: 1, price: 1.5},
    {name: "Eggs", amount: 1, price: 3.7},
    {name: "Sausage", amount: 1, price: 2.5}
];

//Print the receipt out on the screen.

function printreceipt(items) {
    console.log("-----RECEIPT-----");
    items.forEach(item =>{
        console.log(`${item.name}-${item.amount} * ${item.price} = ${(item.amount * item.price).toFixed(2)}`)
    });
    console.log("-----------");
}

printreceipt(receipt);

//Counting the sum of the purchase.

function totalsum(items) {
    return items.reduce((sum, item) => sum + item.amount * item.price,0);

}
console.log("Total Sum:", totalsum(receipt));

//Extracting the most expensive item on the receipt.

function mostExpensive(items) {
    return items.reduce((maxitem, item) =>
    item.amount * item.price > maxitem.amount * maxitem.price ? item : maxitem
);
}

console.log("mostExpensive:", mostExpensive(receipt));

//Counting an average item price on the receipt.

function averagetotalprice(items) {
    const totalcost = totalsum(items);
    const totalAmount = items.reduce((sum, item) => sum + item.amount, 0);
    return totalcost / totalAmount
}

console.log("averagetotalprice", averagetotalprice(receipt).toFixed(2));

