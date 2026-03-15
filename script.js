```javascript id="6ng3ke"
fetch("data/scores.json")
.then(res=>res.json())
.then(data=>{

/* 歴代ベスト */

const best = data.reduce((a,b)=>a.score>b.score?a:b);

document.getElementById("bestScore").textContent=best.score;
document.getElementById("bestSong").textContent=best.song;


/* 今月ベスト */

const now=new Date();
const month=now.getMonth();
const year=now.getFullYear();

const monthData=data.filter(d=>{
const date=new Date(d.date);
return date.getMonth()==month && date.getFullYear()==year;
});

if(monthData.length>0){

const monthBest=monthData.reduce((a,b)=>a.score>b.score?a:b);

document.getElementById("monthScore").textContent=monthBest.score;
document.getElementById("monthSong").textContent=monthBest.song;

}


/* TOP5ランキング */

const top=[...data].sort((a,b)=>b.score-a.score).slice(0,5);

const topTable=document.getElementById("topRank");

top.forEach((d,i)=>{
const row=document.createElement("tr");

row.innerHTML=`
<td>${i+1}</td>
<td>${d.song}</td>
<td>${d.score}</td>
`;

topTable.appendChild(row);
});


/* よく歌う曲 */

const count={};

data.forEach(d=>{
count[d.song]=(count[d.song]||0)+1;
});

const songRank=Object.entries(count)
.sort((a,b)=>b[1]-a[1])
.slice(0,5);

const songTable=document.getElementById("songRank");

songRank.forEach((s,i)=>{
const row=document.createElement("tr");

row.innerHTML=`
<td>${i+1}</td>
<td>${s[0]}</td>
<td>${s[1]}回</td>
`;

songTable.appendChild(row);
});


/* 点数アップランキング */

const songs={};

data.forEach(d=>{
if(!songs[d.song]){
songs[d.song]={min:d.score,max:d.score};
}else{
songs[d.song].min=Math.min(songs[d.song].min,d.score);
songs[d.song].max=Math.max(songs[d.song].max,d.score);
}
});

const growth=[];

for(const song in songs){

growth.push({
song:song,
up:(songs[song].max - songs[song].min).toFixed(1),
from:songs[song].min,
to:songs[song].max
});

}

growth.sort((a,b)=>b.up-a.up);

const growthTable=document.getElementById("growthRank");

growth.slice(0,5).forEach((g,i)=>{

const row=document.createElement("tr");

row.innerHTML=`
<td>${i+1}</td>
<td>${g.song}</td>
<td>+${g.up}</td>
`;

growthTable.appendChild(row);

});

});
```
