window.dataLayer = window.dataLayer || [];

document.getElementById('add_to_cart').addEventListener('click', function(){
  dataLayer.push({event: 'add_to_cart', value: 899});
  alert('觸發 add_to_cart 事件');
});

document.getElementById('checkout_btn').addEventListener('click', function(){
  dataLayer.push({event: 'begin_checkout', value: 899});
  alert('觸發 begin_checkout 事件');
});

document.getElementById('purchase_btn').addEventListener('click', function(){
  dataLayer.push({event: 'purchase', value: 899});
  alert('觸發 purchase 事件');
});