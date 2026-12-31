document.querySelectorAll('pre').forEach(pre=>{
 const tools=document.createElement('div');tools.className='tools'
 function btn(label,fn){const b=document.createElement('button');b.type='button';b.textContent=label;b.onclick=()=>fn(b);tools.append(b)}
 btn('自动换行',b=>b.textContent=pre.classList.toggle('wrap')?'保留原行':'自动换行')
 btn('复制代码',async b=>{
  try{await navigator.clipboard.writeText(pre.textContent);b.textContent='已复制'}
  catch{const range=document.createRange();range.selectNodeContents(pre);const sel=getSelection();sel.removeAllRanges();sel.addRange(range);b.textContent=document.execCommand("copy")?'已复制':'请长按复制'}
  setTimeout(()=>b.textContent='复制代码',2400)
 })
 pre.before(tools)
})
function locate(){const el=document.getElementById(location.hash.slice(1));if(el&&el.tagName==='DETAILS'){el.open=true;el.scrollIntoView()}}
window.addEventListener('hashchange',locate);locate()
