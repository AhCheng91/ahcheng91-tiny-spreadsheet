R=require('fs');M=Math;TR=M.trunc;AA=Array.isArray;OB=v=>v&&typeof v=='object';NB=v=>typeof v=='number';ST=v=>typeof v=='string';BO=v=>v===!!v;U=JSON.stringify;PE=process.env;
E=x=>{throw x};Q='#VALUE!';A='#N/A';H='#REF!';K='#DIV/0!';Y='#NUM!';S='#CIRC!';NAME='#NAME?';
F=x=>1/x?x:E(Y);D=(x,y)=>y?F(x/y):E(K);W=(x,y)=>x==0?y==0?E(Y):y<0?E(K):0:(z=M.pow(x,y))!=z?E(Y):F(z);
CV=(v,t)=>{
if(v==null)return t==1?'':t==2?!1:0;
if(NB(v))return t==1?v?''+ +v.toPrecision(15):'0':t==2?v!=0:v;
if(BO(v))return t==1?v?'TRUE':'FALSE':t==2?v:v?1:0;
if(OB(v))E(Q);
if(t==1)return v;
if(t==2)return(z=v.toUpperCase())=='TRUE'?!0:z=='FALSE'?!1:E(Q);
return(z=/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/.exec(v))?z[2]?+z[1]/100:+z[1]:E(Q)};
N=v=>CV(v,0);T=v=>CV(v,1);B=v=>CV(v,2);
RK=v=>NB(v)?0:ST(v)?1:2;
OD=(a,b,x,y)=>{if(OB(a)||OB(b))E(Q);if(a==null)a=b==null?b:[0,'',!1][RK(b)];if(b==null)b=[0,'',!1][RK(a)];x=RK(a);y=RK(b);if(x!=y)return x<y?-1:1;if(x==1){a=a.toLowerCase();b=b.toLowerCase()}return a<b?-1:a>b?1:0};
O=(a,b,o)=>(z=OD(a,b),o=='='?!z:o=='<>'?!!z:eval('z'+o+0));
g=(k,e=C[k])=>{if(e==null)return null;if(e.b)return{e:S};if(!('v'in e)){e.b=1;try{e.v=e.f();if(AA(e.v))e.v={e:Q}}catch(x){e.v={e:x}}e.b=0}return e.v};
G=(k,v=g(k))=>OB(v)?E(v.e):v;
CC=(q,o=[])=>{for(let r=q[1];r<=q[3];r++)for(let c=q[0];c<=q[2];c++)o.push(g(c*1e3+r));return o};
NM=(a,f,o=[])=>{for(x of a)if(AA(x))for(const v of CC(x)){if(OB(v))E(v.e);if(NB(v))o.push(v)}else o.push(N(x));return f(o)};
AG=f=>(...a)=>NM(a,f);
SUM=AG(o=>{s=0;for(const v of o)s+=v;return F(s)});
AVERAGE=AG(o=>{s=0;for(const v of o)s+=v;return o.length?F(s/o.length):E(K)});
MIN=AG(o=>o.length?M.min(...o):0);MAX=AG(o=>o.length?M.max(...o):0);
COUNT=(...a)=>{let n=0;for(x of a)if(AA(x))for(const v of CC(x)){if(NB(v))n++}else if(NB(x)||BO(x))n++;else if(ST(x)){try{N(x);n++}catch(e){}}return n};
IF=(c,t,e)=>B(c())?t():e?e():!1;
LK=(v,l,t,f=-1)=>{for(k=0;k<l.length;k++){x=l[k];if(x==null||OB(x)||RK(x)!=RK(v))continue;const o=OD(x,v);if(t==0){if(o==0)return k}else if(t==1?o<=0:o>=0)f=k;else break}return f};
LM=(v,q)=>{if(OB(v))E(Q);if(v==null)E(A);if(!AA(q))E(Q)};
VLOOKUP=(v,q,c,p)=>{LM(v,q);c=TR(N(c));p=B(p??!0);if(c<1)E(Q);if(c>q[2]-q[0]+1)E(H);return(z=LK(v,CC([q[0],q[1],q[0],q[3]]),p?1:0))<0?E(A):G((q[0]+c-1)*1e3+q[1]+z)};
INDEX=(q,r,c)=>{if(!AA(q))E(Q);r=TR(N(r));c===undefined?q[1]==q[3]&&q[2]>q[0]?(c=r,r=1):c=1:c=TR(N(c));if(r<1||c<1)E(Q);if(r>q[3]-q[1]+1||c>q[2]-q[0]+1)E(H);return G((q[0]+c-1)*1e3+q[1]+r-1)};
MATCH=(v,q,t)=>{LM(v,q);t=M.sign(TR(N(t??1)));if(q[1]!=q[3]&&q[0]!=q[2])E(A);return(z=LK(v,CC(q),t))<0?E(A):z+1};
CONCAT=(...a)=>{let s='';for(x of a)for(const v of AA(x)?CC(x):[x]){if(OB(v))E(v.e);s+=T(v)}return s};
LEFT=(t,n,s=T(t),k=TR(N(n??1)))=>k<0?E(Q):s.slice(0,k);
RIGHT=(t,n,s=T(t),k=TR(N(n??1)))=>k<0?E(Q):k?s.slice(-k):'';
LEN=t=>T(t).length;
DATE=(y,m,d,n=TR)=>{y=n(N(y));m=n(N(m));d=n(N(d));return y<1900||y>9999||(z=Date.UTC(0,(y-1900)*12+m-1,d)/864e5+25569)<61||z>2958465?E(Y):z};
PT=(n,k,f=M.floor(N(n)),d=new Date((f-25569)*864e5))=>f<61||f>2958465?E(Y):+d.toISOString().split(/\D+/)[k];
YEAR=x=>PT(x,0);MONTH=x=>PT(x,1);DAY=x=>PT(x,2);
RG=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d{0,2}(?::\$?[A-Z]\$?[1-9]\d{0,2})?)(?![A-Za-z0-9_.(])|([A-Za-z_][A-Za-z0-9_.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/g;
P=s=>{ts=[...s.matchAll(RG)];i=0;
is=(...v)=>ts[i]&&v.includes(ts[i][5]);
PR=s=>[s.charCodeAt(0)-64,+s.slice(1)];
bn=(f,ps,em)=>{let a=f();while(is(...ps))a=[em(ts[i++][5],a[0],f()[0])];return a};
pm=()=>{t=ts[i++];
if(t[1]!=null)return[t[1]];
if(t[2])return[U(t[2].slice(1,-1).replaceAll('""','"'))];
if(t[3]){[p,q]=t[3].replaceAll('$','').split(':');a=PR(p);if(!q)return[`G(${a[0]*1e3+a[1]})`,[a[0],a[1],a[0],a[1]]];b=PR(q);r=[M.min(a[0],b[0]),M.min(a[1],b[1]),M.max(a[0],b[0]),M.max(a[1],b[1])];return[`[${r}]`,r]}
if(t[4]){const w=t[4].toUpperCase();if(is('(')){i++;const a=[],rs=[];if(!is(')'))do{x=cp();a.push(x[0]);rs.push(x[1])}while(is(',')&&i++);i++;return[fn(w,a,rs)]}return[w=='TRUE'?'!0':w=='FALSE'?'!1':'E(NAME)']}
e=cp();i++;return['('+e[0]+')']};
un=()=>{if(is('-','+')){const o=ts[i++][5],x=un();return[o=='+'?x[0]:`(-N(${x[0]}))`]}return pm()};
pc=()=>{let a=un();while(is('%')){i++;a=[`(N(${a[0]})/100)`]}return a};
pw=()=>bn(pc,['^'],(o,a,b)=>`W(N(${a}),N(${b}))`);
md=()=>bn(pw,['*','/'],(o,a,b)=>o=='*'?`F(N(${a})*N(${b}))`:`D(N(${a}),N(${b}))`);
ad=()=>bn(md,['+','-'],(o,a,b)=>`F(N(${a})${o}N(${b}))`);
ct=()=>bn(ad,['&'],(o,a,b)=>`(T(${a})+T(${b}))`);
cp=()=>bn(ct,['=','<>','<','>','<=','>='],(o,a,b)=>`O(${a},${b},"${o}")`);
fn=(n,a,rs)=>{
if(!/^(SUM|AVERAGE|MIN|MAX|COUNT|IF|VLOOKUP|INDEX|MATCH|CONCAT|LEFT|RIGHT|LEN|DATE|YEAR|MONTH|DAY)$/.test(n))return'E(NAME)';
rf=j=>rs[j]?`[${rs[j]}]`:a[j];
if(n=='IF')return`IF(()=>${a[0]},()=>${a[1]}${a[2]?',()=>'+a[2]:''})`;
m=n[1]=='N'?'1':n[0]=='V'||n=='MATCH'?'01':0;
if(m)return`${n}(${a.map((x,j)=>m[j]>0?rf(j):x)})`;
return/^(SUM|AVERAGE|MIN|MAX|COUNT|CONCAT)$/.test(n)?`${n}(${a.map((x,j)=>rs[j]?`[${rs[j]}]`:x)})`:`${n}(${a})`};
return cp()[0]};
I=PE.MAKEFUN_INPUT_DIR||'/input';J=PE.MAKEFUN_OUTPUT_DIR||'/output';
for(id of R.readdirSync(I)){C={};L=[];o='';
for(l of R.readFileSync(I+'/'+id+'/workbook.txt','utf8').split('\n'))if(l){
[r,s]=l.split('\t');k=(r.charCodeAt(0)-64)*1e3+ +r.slice(1);
if(s[0]=='='){L.push([k,r]);C[k]={f:eval('()=>'+P(s.slice(1)))}}
else C[k]={v:s[0]=="'"?s.slice(1):s=='TRUE'?!0:s=='FALSE'?!1:/^-?\d+(\.\d+)?$/.test(s)?+s:s}}
for([k,r]of L){v=g(k);
o+=r+'\t'+(OB(v)?v.e:v==null?'0':BO(v)?v?'TRUE':'FALSE':ST(v)?U(v):''+(v==0?0:v))+'\n'}
R.mkdirSync(s=J+'/'+id,{recursive:!0});R.writeFileSync(s+'/values.txt',o)}
