const API = "https://fakestoreapi.com/products";
const productList = document.getElementById("productList");
const loading = document.getElementById("loading");
const errorDiv = document.getElementById("error");

let products = [];

// FETCH PRODUCTS 
async function fetchProducts() {
  try {
    loading.style.display = "block";
    const res = await fetch(API);
    products = await res.json();
    displayProducts(products);
    loading.style.display = "none";
  } catch (error) {
    errorDiv.textContent = "Failed to load products";
    loading.style.display = "none";
  }
}

// DISPLAY PRODUCTS 
function displayProducts(data) {
  productList.innerHTML = "";
  data.forEach(product => {
    productList.innerHTML += `
      <div class="card">
        <img src="${product.image}" width="100">
        <h4>${product.title}</h4>
        <p>₹ ${product.price}</p>
        <p>${product.category}</p>
        <button class="btn btn-warning" onclick="editProduct(${product.id})">Edit</button>
        <button class="btn btn-danger"onclick="deleteProduct(${product.id})">Delete</button>
      </div>
    `;
  });
}

//  ADD / UPDATE PRODUCT 
document.getElementById("productForm").addEventListener("submit", async (e) => {
  e.preventDefault();

  const id = productId.value;

  const product = {
    title: title.value,
    price: price.value,
    category: category.value,
    image: image.value,
    description: description.value
  };

  try {
    //  UPDATE 
    if (id) {
      console.log(" UPDATE operation");
      console.log("Product ID:", id);
      console.log("Updated Data:", product);

      await fetch(`${API}/${id}`, {
        method: "PUT",
        body: JSON.stringify(product),
        headers: { "Content-Type": "application/json" }
      });

      console.log(" Product updated successfully");

    } 
    // CREATE 
    else {
      console.log(" CREATE operation");
      console.log("New Product Data:", product);

      await fetch(API, {
        method: "POST",
        body: JSON.stringify(product),
        headers: { "Content-Type": "application/json" }
      });

      console.log(" Product added successfully");
    }

    fetchProducts();
    e.target.reset();
    productId.value = "";

  } catch (error) {
    alert("Operation failed");
  }
});

// EDIT PRODUCT
function editProduct(id) {
  const p = products.find(prod => prod.id === id);

  console.log("EDIT clicked");
  console.log("Product ID:", p.id);
  console.log("Product Data:", p);

  productId.value = p.id;
  title.value = p.title;
  price.value = p.price;
  category.value = p.category;
  image.value = p.image;
  description.value = p.description;
}

//  DELETE PRODUCT 
async function deleteProduct(id) {
  if (!confirm("Do you want to delete this product?")) return;

  try {
    console.log(" DELETE operation");
    console.log("Deleting Product ID:", id);

    await fetch(`${API}/${id}`, { method: "DELETE" });

    console.log(" Product deleted successfully");
    fetchProducts();

  } catch {
    alert("Delete failed");
  }
}

//  SEARCH 
document.getElementById("search").addEventListener("input", (e) => {
  const filtered = products.filter(p =>
    p.title.toLowerCase().includes(e.target.value.toLowerCase())
  );
  displayProducts(filtered);
});

fetchProducts();
