const express = require('express');
  [login,password],(err,user)=>{
    if(!user) return res.status(401).json({ok:false});

    const token = crypto.randomBytes(16).toString('hex');
    sessions[token]=true;

    res.json({ok:true,token});
  });
});

// middleware auth
function auth(req,res,next){
  const token=req.headers['auth'];
  if(sessions[token]) next();
  else res.status(401).json({error:'no access'});
}

// create request
app.post('/api/request',(req,res)=>{
  const {name,phone,message}=req.body;
  const date=new Date().toISOString();

  db.run('INSERT INTO requests VALUES(NULL,?,?,?,"new",?)',
  [name,phone,message,date]);

  res.json({ok:true});
});

// get requests (protected)
app.get('/api/requests',auth,(req,res)=>{
  db.all('SELECT * FROM requests ORDER BY id DESC',(err,rows)=>{
    res.json(rows);
  });
});

// status update
app.post('/api/status',auth,(req,res)=>{
  const {id,status}=req.body;
  db.run('UPDATE requests SET status=? WHERE id=?',[status,id]);
  res.json({ok:true});
});

// delete
app.post('/api/delete',auth,(req,res)=>{
  const {id}=req.body;
  db.run('DELETE FROM requests WHERE id=?',[id]);
  res.json({ok:true});
});

app.listen(PORT,()=>console.log('http://localhost:'+PORT));