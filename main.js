
document.addEventListener('DOMContentLoaded', function(){
  document.querySelectorAll('.buy, .confirm').forEach(btn=>{
    btn.addEventListener('click', ()=> alert('This is a static demo. Replace with real actions when deploying.'));
  });
});
