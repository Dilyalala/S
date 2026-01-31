function toggleFavorite(btn){
    let favCount = parseInt(document.getElementById('favCount').textContent)

    if (btn.style.color ==='red'){
        btn.textContent = '❤'
        btn.style.color = ''
        favCount --;
    }else{
        btn.textContent = '❤'
        btn.style.color = 'red'
        favCount++;
    }

    document.getElementById('favCount').textContent = favCount;
}


function addToCart(productId){
  const cartCount = document.getElementById('cartCount');
  cartCount.textContent = +cartCount.textContent + 1;

  alert("Добавлено в корзину")
}


function removeFromCart(productId){
  const cartCount = document.getElementById('cartCount');
  cartCount.textContent = +cartCount.textContent - 1;

  alert("Убрано из корзины ")
}


function sendMessage() {
    alert("Регистрация прошла успешно!")
}


