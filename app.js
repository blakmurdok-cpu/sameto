function send(){
fetch('/api/zayavka',{
method:'POST',
headers:{'Content-Type':'application/json'},
body:JSON.stringify({
name:document.getElementById('name').value,
phone:document.getElementById('phone').value,
message:document.getElementById('message').value
})
}).then(r=>r.json()).then(()=>alert('OK'));
}

function load(){
fetch('/api/zayavky',{
method:'POST',
headers:{'Content-Type':'application/json'},
body:JSON.stringify({
login:document.getElementById('login').value,
password:document.getElementById('password').value
})
}).then(r=>r.json()).then(data=>{
let html='';
data.forEach(x=>{
html+=`<p>${x.name} ${x.phone} ${x.message}</p>`;
});
document.getElementById('data').innerHTML=html;
});
}
