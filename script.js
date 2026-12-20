var subjects=[
["English",0],["Mathematics",0],["General Paper",1],
["Subsidiary ICT",1],["Subsidiary Mathematics",1],
["Biology",0],["Chemistry",0],["Physics",0],["Geography",0],
["History",0],["CRE / Divinity",0],["Agriculture",0],["ICT",0],
["Literature",0],["Kiswahili",0],["IPS",0],["Economics",1],
["Entrepreneurship",0]
];
function el(id){return document.getElementById(id)}
el("rows").innerHTML=subjects.map(function(s){
return "<tr class='"+(s[1]?"onlyA":"")+"'><td>"+s[0]+"</td>"+
"<td><input type='number' class='m' oninput='calc()'></td>"+
"<td><input type='number' class='e' oninput='calc()'></td>"+
"<td class='a'>-</td><td class='g'>-</td><td class='r'>-</td></tr>"
}).join("");

function isA(){var c=el("cls").value;return c=="S.5"||c=="S.6"}
function grade(v){
if(isA()){
if(v>=80)return["A","6 Points",6];
if(v>=70)return["B","5 Points",5];
if(v>=60)return["C","4 Points",4];
if(v>=50)return["D","3 Points",3];
if(v>=40)return["E","2 Points",2];
if(v>=35)return["O","1 Point",1];
return["F","0 Points",0]}
if(v>=80)return["A","Exceptional",0];
if(v>=70)return["B","Outstanding",0];
if(v>=60)return["C","Satisfactory",0];
if(v>=50)return["D","Basic",0];
return["E","Elementary",0]
}
function autoComment(avg,n){
var ct=el("ct"),ht=el("ht");
if(!n){if(!ct.dataset.manual)ct.value="";
if(!ht.dataset.manual)ht.value="";return}
var name=el("sname").value.trim().split(" ")[0];
var pre=name?name+", ":"";var c,h;
if(avg>=80){c="exceptional performance. You did very well, but you can still even do better. Keep it up.";
h="Exceptional performance, keep up the good work."}
else if(avg>=70){c="outstanding performance. Very good work, aim higher for exceptional results.";
h="Outstanding performance, aim even higher."}
else if(avg>=60){c="satisfactory performance. Good effort, but more revision will raise your grades.";
h="Satisfactory performance, more effort is needed."}
else if(avg>=50){c="basic performance. Average work, you need more effort and concentration.";
h="Basic performance, work harder next term."}
else{c="elementary performance. Below average, serious improvement and hard work are needed.";
h="Elementary performance, serious improvement is needed."}
if(!ct.dataset.manual)ct.value=pre+c;
if(!ht.dataset.manual)ht.value=h
}
function calc(){
var t=0,n=0,p=0;
document.querySelectorAll("#rows tr").forEach(function(row){
var hide=row.classList.contains("onlyA")&&!isA();
row.style.display=hide?"none":"";
var m=row.querySelector(".m").value;
var e=row.querySelector(".e").value;
row.classList.toggle("blank",m==""&&e=="");
if(hide||(m==""&&e=="")){
row.querySelector(".a").textContent="-";
row.querySelector(".g").textContent="-";
row.querySelector(".r").textContent="-";
}else{
var avg=((Number(m)||0)+(Number(e)||0))/2;
var gr=grade(avg);
row.querySelector(".a").textContent=avg.toFixed(1);
row.querySelector(".g").textContent=gr[0];
row.querySelector(".r").textContent=gr[1];
t+=avg;n++;p+=gr[2]}
});
el("total").textContent=t.toFixed(1);
el("overall").textContent=n?(t/n).toFixed(1):0;
el("points").textContent=n?(isA()?p+" Points":
grade(t/n)[0]+" "+grade(t/n)[1]):"-";
autoComment(n?t/n:0,n)
}
function getSaved(){
try{return JSON.parse(localStorage.getItem("ogurReports"))||[]}
catch(e){return[]}
}
function setSaved(a){
localStorage.setItem("ogurReports",JSON.stringify(a));renderList()
}
function renderList(){
var a=getSaved();el("count").textContent=a.length;
el("list").innerHTML=a.map(function(s,i){
return "<div>"+(i+1)+". "+s.name+" ("+s.cls+
") <button onclick='delOne("+i+")'>Delete</button></div>"
}).join("")
}
function delOne(i){var a=getSaved();a.splice(i,1);setSaved(a)}
function clearAll(){if(confirm("Delete all saved students?"))setSaved([])}
function saveStudent(){
if(!el("sname").value){alert("Enter student name first");return}
calc();var subs=[];
document.querySelectorAll("#rows tr").forEach(function(row){
var m=row.querySelector(".m").value;
var e=row.querySelector(".e").value;
if(row.style.display!="none"&&!(m==""&&e==""))
subs.push([row.cells[0].textContent,m,e,
row.querySelector(".a").textContent,
row.querySelector(".g").textContent,
row.querySelector(".r").textContent])});
var s={name:el("sname").value,cls:el("cls").value,
stream:el("stream").value,term:el("term").value,
year:el("year").value,pos:el("pos").value,subs:subs,
total:el("total").textContent,overall:el("overall").textContent,
points:el("points").textContent,ct:el("ct").value,ht:el("ht").value,
next:el("next").value,fees:el("fees").value};
var a=getSaved();a.push(s);setSaved(a);
alert("Saved: "+s.name);newStudent()
}
function newStudent(){
el("sname").value="";el("stream").value="";el("pos").value="";
el("ct").value="";el("ht").value="";
delete el("ct").dataset.manual;delete el("ht").dataset.manual;
el("fees").value="";
document.querySelectorAll("#rows input").forEach(function(x){x.value=""});
calc();window.scrollTo(0,0)
}
function printAll(){
var a=getSaved();
if(!a.length){alert("No saved students yet");return}
el("printAll").innerHTML=a.map(function(s){
var rows=s.subs.map(function(x){
return "<tr><td>"+x[0]+"</td><td>"+x[1]+"</td><td>"+x[2]+
"</td><td>"+x[3]+"</td><td>"+x[4]+"</td><td>"+x[5]+"</td></tr>"
}).join("");
return "<div class='page'><header><h1>Ogur Secondary School</h1>"+
"<div class='motto'>Struggle With Hope</div>"+
"<div>Lira District, Along Lira-Kitgum Road</div>"+
"<h2>STUDENT REPORT CARD</h2></header>"+
"<div class='grid'><div><b>Student Name:</b> "+s.name+"</div>"+
"<div><b>Class:</b> "+s.cls+" "+s.stream+"</div>"+
"<div><b>Term:</b> "+s.term+" "+s.year+"</div>"+
"<div><b>Position:</b> "+s.pos+"</div></div>"+
"<table><tr><th>Subject</th><th>MOT</th><th>EOT</th><th>Average</th>"+
"<th>Grade</th><th>Remark</th></tr>"+rows+"</table>"+
"<div class='summary'><div class='box'>Total<br>"+s.total+"</div>"+
"<div class='box'>Overall Average<br>"+s.overall+"</div>"+
"<div class='box'>Grade / Points<br>"+s.points+"</div></div>"+
"<div class='grid'><div><b>Class Teacher Comment:</b><br>"+s.ct+"</div>"+
"<div><b>Headteacher Comment:</b><br>"+s.ht+"</div>"+
"<div><b>Next Term Begins:</b> "+s.next+"</div>"+
"<div><b>Fees Balance UGX:</b> "+s.fees+"</div></div></div>"
}).join("");
document.body.classList.add("all");window.print();
setTimeout(function(){document.body.classList.remove("all")},1000)
}
calc();renderList();
var oldGetSaved=getSaved;
getSaved=function(){
var a=oldGetSaved();
function avg(s){var t=0,c=0;s.subs.forEach(function(x){var v=parseFloat(x[3]);if(!isNaN(v)){t+=v;c++}});return c?t/c:0}
var sorted=a.slice().sort(function(p,q){return avg(q)-avg(p)});
a.forEach(function(s){s.pos=(sorted.indexOf(s)+1)+" out of "+a.length});
return a;
};


var editIndex=-1;
function renderList(){
var a=getSaved();el("count").textContent=a.length;
el("list").innerHTML=a.map(function(s,i){
return "<div>"+(i+1)+". "+s.name+" ("+s.cls+") <button onclick='editStudent("+i+")'>Edit</button> <button onclick='delOne("+i+")'>Delete</button></div>"
}).join("")
}
function editStudent(i){
var s=getSaved()[i];editIndex=i;
el("sname").value=s.name;el("cls").value=s.cls;el("stream").value=s.stream;el("term").value=s.term;el("year").value=s.year;el("pos").value=s.pos;el("ct").value=s.ct;el("ht").value=s.ht;el("next").value=s.next;el("fees").value=s.fees;
if(typeof filterSubjects==="function")filterSubjects();
document.querySelectorAll("#rows tr").forEach(function(r){r.querySelector(".m").value="";r.querySelector(".e").value=""});
s.subs.forEach(function(x){
document.querySelectorAll("#rows tr").forEach(function(r){
if(r.cells[0].textContent.trim()===x[0].trim()){r.querySelector(".m").value=x[1];r.querySelector(".e").value=x[2]}
})
});
calc();window.scrollTo(0,0);alert("Editing "+s.name+". Correct the marks, then tap Save Student to update.")
}
var oldSaveStudent=saveStudent;
saveStudent=function(){
if(editIndex<0){oldSaveStudent();return}
if(!el("sname").value){alert("Enter student name");return}
calc();
var rows=[].slice.call(document.querySelectorAll("#rows tr")).filter(function(r){return r.style.display!=="none"});
var subs=rows.map(function(r){return [r.cells[0].textContent,r.querySelector(".m").value,r.querySelector(".e").value,r.querySelector(".a").textContent,r.querySelector(".g").textContent,r.querySelector(".r").textContent]}).filter(function(x){return x[1]||x[2]});
var s={name:el("sname").value,cls:el("cls").value,stream:el("stream").value,term:el("term").value,year:el("year").value,pos:el("pos").value,ct:el("ct").value,ht:el("ht").value,next:el("next").value,fees:el("fees").value,subs:subs};
var a=getSaved();a[editIndex]=s;editIndex=-1;setSaved(a);alert("Updated "+s.name)
};
renderList();
