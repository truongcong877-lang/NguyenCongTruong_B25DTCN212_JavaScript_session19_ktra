const products = [
    {
        id: 1, name:"Nguyễn Văn A", phone: "09012312367", email: "ndag@gmail.com" 
    },
    {
        id: 2, name:"Lê Văn B", phone: "09012432567", email: "levanb@gmail.com" 
    },
]

let init = () => {
    renderProducts();
}

let tbodyStudent = document.getElementById("contact-tbody");
const renderProducts = ()=>{
    let render = "";
    products.forEach((product)=>{
        render += `
            <tr>
                <td>${product.id}</td>
                <td>${product.name}</td>
                <td>${product.phone}</td>
                <td>${product.email}</td>
                <td>
                  <div class="action-buttons">
                    <button class="btn-edit">Sửa</button>
                    <button class="btn-delete" onclick="deleteProduct(${product.id})">Xóa</button>
                  </div>
                </td>
            </tr>
        `
    });
    tbodyStudent.innerHTML = render;
}
renderProducts();

let deleteProduct = (id) => {
    let findId = products.find(product => product.id === id);

    if (!findId);

    let confirmDelete = confirm("bạn có muốn xóa không");
    if (confirmDelete) {
        products = products.filter(product => product.id !== findId.id);

        renderProducts(products);

    } else {
        return;
    }
}

init();