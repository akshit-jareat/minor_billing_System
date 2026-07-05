let cart=[];

const products = [
    {productId:"101",productName:"Samosa",price:10},
    {productId:"102", productName:"Burger",price:50},
    {productId:"103",productName:"Pizza",price:100},
    {productId:"104",productName:"colddrink",price:30}
]

const productfilterinput = document.getElementById("product-filter");
const productpriceinput = document.getElementById("product-price");
const productqtyinput = document.getElementById("product-qty");
const addtocartbtn = document.getElementById("addtocart");
const tablebody = document.getElementById("cart-items-body");


function getData(val){
const product = products.filter((data)=>data.productId == val);
if(product.length <= 0){
    window.alert("Invalid Product Id");
    return;
}
else{
    productfilterinput.value = product[0].productName;
    productpriceinput.value = product[0].price;
    productqtyinput.focus();
}
}

function addNewRow(productName,price,qty){
    const row = tablebody.insertRow();
    const uniqueID  = Date.now().toString();
    row.setAttribute('data-id',uniqueID);

    const cell1 = row.insertCell(0);
    const cell2 = row.insertCell(1);
    const cell3 = row.insertCell(2);
    const cell4 = row.insertCell(3);
    const cell5 = row.insertCell(4);

    cell1.textContent = productName;
    cell2.textContent = price;
    cell3.textContent = qty;
    cell4.textContent = (price*qty).toFixed(2);
    cell5.innerHTML = `<button class="delete-btn" aria-label="Delete">Delete</button>`;

    const item={
        Id:uniqueID,
        ProductName: productName,
        Price:price,
        Qty:qty,
        Total:(price*qty).toFixed(2) 
    }

    cart.push(item);

    console.log(cart);
}

productfilterinput.addEventListener("keydown",(event)=>{
    if(event.key === "Enter" && event.target.value !== ""){
       getData(event.target.value);
    }
})

addtocartbtn.addEventListener("click",(event)=>{
    if(productfilterinput.value === "" || productpriceinput.value === "" || productqtyinput.value ===""){
        window.alert("Please Fill the fields...");
        return;
    }

    addNewRow(productfilterinput.value,productpriceinput.value,productqtyinput.value);
        productfilterinput.value="";
        productpriceinput.value="";
        productqtyinput.value="";
        productfilterinput.focus();
})


