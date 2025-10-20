async function loadItems() {
    const res = await fetch('http://127.0.0.1:5000/api/items');
    const data = await res.json();
    const inventoryDiv = document.getElementById('inventory');
    inventoryDiv.innerHTML = data.map(i => `<p>${i.item} - Quantity: ${i.quantity}</p>`).join('');
}

document.getElementById('addForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    const item = document.getElementById('item').value;
    const quantity = Number(document.getElementById('quantity').value);
    await fetch('http://127.0.0.1:5000/api/items', {
        method: 'POST',
        headers: {'Content-Type':'application/json'},
        body: JSON.stringify({id: Date.now(), item, quantity})
    });
    loadItems();  // <-- reload list after adding
});

loadItems();  // <-- initial load
