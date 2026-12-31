'use strict';
(function(){
const get = id => document.getElementById(id);
const source = get('source');
if (source){
    const wrap = get('wrap'), copy = get('copy');
    wrap.onclick = function(){
        this.textContent = source.classList.toggle('wrap') ? '保留原行' : '自动换行';
    };
    copy.onclick = async function(){
        try{
            await navigator.clipboard.writeText(source.textContent);
            copy.textContent = '已复制';
            setTimeout(() => copy.textContent = '复制全文', 1600);
        }catch(e){
            const range = document.createRange();
            range.selectNodeContents(source);
            const sel = window.getSelection();
            sel.removeAllRanges(); sel.addRange(range);
            copy.textContent = '已选中，请长按复制';
        }
    };
}
const raw = get('raw');
if(!raw) return;
const lines = raw.textContent.trimEnd().split('\n');
const parseLine = line => {
    const values = [];
    let s = '', quoted = false;
    for (let i = 0; i < line.length; i++) {
        const c = line[i];
        if(c === '"') {
            if(quoted && line[i+1] === '"') { s += '"'; i++; }
            else quoted = !quoted;
        } else if(c === ',' && !quoted) {values.push(s); s='';}
        else s += c;
    }
    values.push(s);
    return values;
};
function row(node, data, head){
    const tr = document.createElement('tr');
    data.forEach((s,i) => {
        const td = document.createElement(head || !i ? 'th':'td');
        if(head) td.scope = 'col'; else if(!i) td.scope = 'row';
        td.textContent = s;
        tr.appendChild(td);
    });
    node.appendChild(tr);
}
row(get('thead'), ['行号'].concat(parseLine(lines.shift())), true);
const indexes = lines.map((_,i)=>i);
let found = indexes, page = 1;
const size=30, num=get('page'), prev=get('prev'), next=get('next');
function render(){
    const pages=Math.max(1,Math.ceil(found.length/size));
    page=Math.max(1,Math.min(page,pages));
    const first=(page-1)*size, body=get('tbody');
    body.textContent = '';
    found.slice(first,first+size).forEach(i => row(body, [String(i+1)].concat(parseLine(lines[i])), false));
    get('report').textContent = '共 '+found.length+' 条记录，'+pages+' 页';
    num.max=pages; num.value=page;
    prev.disabled = page===1; next.disabled=page===pages;
    get('pagination').hidden = pages===1;
    get('scroll').scrollTop = 0;
}
num.onchange = function(){page=parseInt(this.value,10)||1; render();};
prev.onclick=()=>{page--; render();};
next.onclick=()=>{page++; render();};
get('search').oninput=function(){
    const query = this.value.trim().toLowerCase();
    found = query ? indexes.filter(i=>lines[i].toLowerCase().includes(query)) : indexes;
    page=1; render();
};
render();
})();
