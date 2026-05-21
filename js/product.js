// Product Management System

// Initialize Products from LocalStorage
function getProducts() {
    const products = localStorage.getItem('products');
    return products ? JSON.parse(products) : [];
}

// Save Products to LocalStorage
function saveProducts(products) {
    localStorage.setItem('products', JSON.stringify(products));
}

// Load Products for Admin
function loadProducts() {
    const products = getProducts();
    const tableBody = document.getElementById('productsTableBody');
    const noProducts = document.getElementById('noProducts');
    const productsContainer = document.getElementById('productsContainer');
    
    if (!tableBody) return;
    
    tableBody.innerHTML = '';
    
    if (products.length === 0) {
        noProducts.style.display = 'block';
        productsContainer.style.display = 'none';
    } else {
        noProducts.style.display = 'none';
        productsContainer.style.display = 'block';
        
        products.forEach((product, index) => {
            const row = document.createElement('tr');
            row.innerHTML = `
                <td>${index + 1}</td>
                <td>${product.name}</td>
                <td>Rp ${formatPrice(product.price)}</td>
                <td>${product.stock}</td>
                <td>${product.description || '-'}</td>
                <td>
                    <div class="action-buttons">
                        <button class="btn btn-warning" onclick="editProduct(${index})">Edit</button>
                        <button class="btn btn-danger" onclick="deleteProduct(${index})">Hapus</button>
                    </div>
                </td>
            `;
            tableBody.appendChild(row);
        });
    }
}

// Load Products for User (Card View)
function loadProductsForUser() {
    const products = getProducts();
    const grid = document.getElementById('productsGrid');
    const noProducts = document.getElementById('noProducts');
    
    if (!grid) return;
    
    grid.innerHTML = '';
    
    if (products.length === 0) {
        noProducts.style.display = 'block';
    } else {
        noProducts.style.display = 'none';
        
        products.forEach((product) => {
            const card = document.createElement('div');
            card.className = 'product-card';
            card.innerHTML = `
                <h3>${product.name}</h3>
                <p class="product-price">Rp ${formatPrice(product.price)}</p>
                <p class="product-stock ${product.stock < 5 ? 'low' : ''}">Stok: ${product.stock} unit</p>
                <p class="product-description">${product.description || 'Tidak ada deskripsi'}</p>
            `;
            grid.appendChild(card);
        });
    }
}

// Handle Submit Product Form
function handleSubmitProduct(event) {
    event.preventDefault();
    
    const name = document.getElementById('productName').value;
    const price = parseFloat(document.getElementById('productPrice').value);
    const description = document.getElementById('productDescription').value;
    const stock = parseInt(document.getElementById('productStock').value);
    const submitBtn = document.getElementById('submitBtn');
    const formMessage = document.getElementById('formMessage');
    
    const products = getProducts();
    const editingIndex = submitBtn.dataset.editingIndex;
    
    if (editingIndex !== undefined) {
        // Edit existing product
        products[editingIndex] = { name, price, description, stock };
        formMessage.textContent = 'Produk berhasil diupdate!';
        submitBtn.dataset.editingIndex = undefined;
        submitBtn.textContent = 'Tambah Produk';
        document.getElementById('productForm').classList.remove('edit-mode');
    } else {
        // Add new product
        products.push({ name, price, description, stock });
        formMessage.textContent = 'Produk berhasil ditambahkan!';
    }
    
    saveProducts(products);
    
    formMessage.classList.add('show');
    setTimeout(() => {
        formMessage.classList.remove('show');
    }, 3000);
    
    resetForm();
    loadProducts();
}

// Edit Product
function editProduct(index) {
    const products = getProducts();
    const product = products[index];
    const submitBtn = document.getElementById('submitBtn');
    const form = document.getElementById('productForm');
    
    // Fill form with product data
    document.getElementById('productName').value = product.name;
    document.getElementById('productPrice').value = product.price;
    document.getElementById('productDescription').value = product.description;
    document.getElementById('productStock').value = product.stock;
    
    // Update button and form state
    submitBtn.textContent = 'Update Produk';
    submitBtn.dataset.editingIndex = index;
    form.classList.add('edit-mode');
    
    // Scroll to form
    form.scrollIntoView({ behavior: 'smooth' });
}

// Delete Product
function deleteProduct(index) {
    if (confirm('Apakah Anda yakin ingin menghapus produk ini?')) {
        const products = getProducts();
        products.splice(index, 1);
        saveProducts(products);
        loadProducts();
    }
}

// Reset Form
function resetForm() {
    document.getElementById('productForm').reset();
    document.getElementById('submitBtn').textContent = 'Tambah Produk';
    document.getElementById('submitBtn').dataset.editingIndex = undefined;
    document.getElementById('productForm').classList.remove('edit-mode');
}

// Filter Products (Admin)
function filterProducts() {
    const searchInput = document.getElementById('searchInput').value.toLowerCase();
    const products = getProducts();
    const tableBody = document.getElementById('productsTableBody');
    
    if (!tableBody) return;
    
    tableBody.innerHTML = '';
    
    const filtered = products.filter(product => 
        product.name.toLowerCase().includes(searchInput)
    );
    
    if (filtered.length === 0) {
        tableBody.innerHTML = '<tr><td colspan="6" style="text-align: center; padding: 2rem;">Tidak ada produk yang cocok</td></tr>';
        return;
    }
    
    filtered.forEach((product, index) => {
        const originalIndex = products.indexOf(product);
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${index + 1}</td>
            <td>${product.name}</td>
            <td>Rp ${formatPrice(product.price)}</td>
            <td>${product.stock}</td>
            <td>${product.description || '-'}</td>
            <td>
                <div class="action-buttons">
                    <button class="btn btn-warning" onclick="editProduct(${originalIndex})">Edit</button>
                    <button class="btn btn-danger" onclick="deleteProduct(${originalIndex})">Hapus</button>
                </div>
            </td>
        `;
        tableBody.appendChild(row);
    });
}

// Filter Products for User
function filterProductsUser() {
    const searchInput = document.getElementById('searchInput').value.toLowerCase();
    const products = getProducts();
    const grid = document.getElementById('productsGrid');
    
    if (!grid) return;
    
    grid.innerHTML = '';
    
    const filtered = products.filter(product => 
        product.name.toLowerCase().includes(searchInput)
    );
    
    if (filtered.length === 0) {
        document.getElementById('noProducts').style.display = 'block';
        return;
    }
    
    document.getElementById('noProducts').style.display = 'none';
    
    filtered.forEach((product) => {
        const card = document.createElement('div');
        card.className = 'product-card';
        card.innerHTML = `
            <h3>${product.name}</h3>
            <p class="product-price">Rp ${formatPrice(product.price)}</p>
            <p class="product-stock ${product.stock < 5 ? 'low' : ''}">Stok: ${product.stock} unit</p>
            <p class="product-description">${product.description || 'Tidak ada deskripsi'}</p>
        `;
        grid.appendChild(card);
    });
}

// Format Price to Indonesian Rupiah
function formatPrice(price) {
    return price.toLocaleString('id-ID');
}
