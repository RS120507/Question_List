

let shoppingitem=[];


function addItem(...items){
    console.log(shoppingitem);

    
    if (items.length>0){
        shoppingitem.push(items)
    }
        console.log(shoppingitem);
}
const item1={
    id:1,
    name:"Milk",
    Quantity:2,
    purchase:false,
    tag:["grocery","dairy"]
};


const item2={
    id:1,
    name:"Notebook",
    Quantity:1,
    purchase:false,
    tag:["stationery"]
};

const item3={
    id:1,
    name:"Eggs",
    Quantity:12,
    purchase:true,
    tag:["grocery","protein"]
};

addItem(item1,item2,item3);
// console.log(shoppingitem);