function addToCart(btn) {
  const card = btn.closest('.card');
  if (!card) return;
  const d = card.dataset;
  CART.add({
    nom: d.name, marque: d.brand, prix: d.price, numprice: parseInt(d.numprice || 0),
    img: d.img, size: d.size
  });
}
