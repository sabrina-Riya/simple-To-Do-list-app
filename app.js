v=[];

const inp=document.querySelector('#text');
const butt=document.querySelector('#ad');
const par=document.querySelector('#list');
const reset=document.querySelector('#res');

//window loading

window.addEventListener(('load'),()=>{
  const saveval=localStorage.getItem('value');

  if(saveval!=null){
    v=JSON.parse(saveval)//since getitem diye we r unpacking and getting the array value json.parse diye we r getting the array value parse making it array and //suppose constt saved=localstorage.getitem(value) jodi console.log kori we will get the array so we make it array first putting the saved under the v=JSON.prse(value)
    for(i=0;i<v.length;i++){
      const div=document.createElement('div');
      const span=document.createElement('span');
      span.textContent=`${i}.${v[i]}`;
      div.appendChild(span);

      //complete
      const comp=document.createElement('button');
      comp.textContent='Complete';
      comp.style.marginRight='10px';
      comp.style.marginLeft='10px';
      comp.addEventListener(('click'),function(e){
        span.style.textDecoration='line-through';
      })
      div.appendChild(comp);

      //delete
      const del=document.createElement('button');
      del.textContent='Delete';
      del.addEventListener(('click'),function(e){
        const p=e.target.parentNode;
        p.remove();
      })
      div.appendChild(del);

      par.appendChild(div);

    }
  }
  
  else{
    inp.value='';
  }
})

butt.addEventListener(('click'),function(e){
  
  const store=inp.value.trim();
  if(store=='') return;
  v.push(store);
  //console.log(v);
  localStorage.setItem('value',JSON.stringify(v));
  inp.value='';
  

  const div=document.createElement('div');
  const span=document.createElement('span');
  span.textContent=`${v.length-1}. ${store}`;
  div.appendChild(span);


    //complete



    const comp=document.createElement('button');
    comp.textContent='complete';
    comp.style.marginRight='10px';
    comp.style.marginLeft='10px';
    comp.addEventListener(('click'),function(e){
      span.style.textDecoration='line-through';
    })

    div.appendChild(comp);

    //delete
    const del=document.createElement('button');
    del.textContent='Delete';
    del.addEventListener(('click'),function(e){
      const ch=e.target.parentNode;
      ch.remove();

    })

    div.appendChild(del);

    par.appendChild(div);

    
     
  } )

  //reset
  reset.addEventListener(('click'),function(e){
    localStorage.removeItem('value');
    v=[];
    par.innerHTML='';
  })

    
  


