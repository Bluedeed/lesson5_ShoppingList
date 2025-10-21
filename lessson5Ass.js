let Shopping_List = ["Sulfur", "Steel", "Hardwood"];
console.log(Shopping_List);

Shopping_List.push("Tools", "Fabric");
console.log(Shopping_List);

Shopping_List.pop();
console.log(Shopping_List);

function checkQuantity(array){
    if (array.length > 5){
        console.log("你的购物车满了");
    }
}
Shopping_List.push("Fruit", "Porcelain");
checkQuantity(Shopping_List);

function printList(array){
    for (let i = 0; i < array.length; i++) {
        console.log((i+1) + ". " + array[i]);
    }
}
printList(Shopping_List);

function checkHas(item){
    for (let i = 0; i < Shopping_List.length; i++) {
        if (item = Shopping_List[i]){
            return true
        }
    }
    return false
}
console.log(checkHas("Sulfur"));

let product = {name:"Sulfur", price:6, quantity:3 };
console.log(produc);
