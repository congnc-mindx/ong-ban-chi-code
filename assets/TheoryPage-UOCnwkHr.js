import{w as v,u as k,r as C,j as e,M as S,s as u,m as T,a0 as P,a1 as b,I as A,T as M,d as y,J as f,B as J,b as L,H as E,h as j}from"./index-BM5e2rX8.js";import{C as G}from"./Markdown-C359sxgj.js";import"./pyodide-0OcjmCEp.js";import"./pencil-BOP0QPZA.js";/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const H=v("Repeat",[["path",{d:"m17 2 4 4-4 4",key:"nntrym"}],["path",{d:"M3 11v-1a4 4 0 0 1 4-4h14",key:"84bu3i"}],["path",{d:"m7 22-4-4 4-4",key:"1wqhfi"}],["path",{d:"M21 13v1a4 4 0 0 1-4 4H3",key:"1rx37r"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const R=v("Shuffle",[["path",{d:"M2 18h1.4c1.3 0 2.5-.6 3.3-1.7l6.1-8.6c.7-1.1 2-1.7 3.3-1.7H22",key:"1wmou1"}],["path",{d:"m18 2 4 4-4 4",key:"pucp1d"}],["path",{d:"M2 6h1.9c1.5 0 2.9.9 3.6 2.2",key:"10bdb2"}],["path",{d:"M22 18h-5.9c-1.3 0-2.6-.7-3.3-1.8l-.5-.8",key:"vgxac0"}],["path",{d:"m18 14 4 4-4 4",key:"10pe0f"}]]),O=[{id:"python",name:"Python",lang:"py"},{id:"javascript",name:"JavaScript",lang:"js"},{id:"cpp",name:"C++",lang:"cpp"},{id:"java",name:"Java",lang:"java"}],r=[{id:"hello",label:{vi:"In ra màn hình",en:"Print to screen"},note:{vi:"Câu lệnh đầu tiên của mọi người học code. Python ngắn nhất, Java phải nằm trong class.",en:"Everyone’s first line of code. Python is the shortest; Java needs a class around it."},code:{python:'print("Xin chào!")',javascript:'console.log("Xin chào!");',cpp:`#include <iostream>

int main() {
    std::cout << "Xin chào!";
}`,java:`public class Main {
    public static void main(String[] args) {
        System.out.println("Xin chào!");
    }
}`}},{id:"variables",label:{vi:"Biến",en:"Variables"},note:{vi:"Python và JavaScript tự đoán kiểu dữ liệu. C++ và Java bắt bạn ghi rõ kiểu.",en:"Python and JavaScript figure out the type for you. C++ and Java make you write it."},code:{python:`ten = "Chí"
tuoi = 12
diem = 9.5`,javascript:`let ten = "Chí";
let tuoi = 12;
const diem = 9.5;`,cpp:`std::string ten = "Chí";
int tuoi = 12;
double diem = 9.5;`,java:`String ten = "Chí";
int tuoi = 12;
double diem = 9.5;`}},{id:"conditions",label:{vi:"Câu điều kiện",en:"If / else"},note:{vi:"Python dùng thụt lề và dấu hai chấm. Ba ngôn ngữ còn lại dùng ngoặc nhọn { }.",en:"Python uses indentation and a colon. The other three use curly braces { }."},code:{python:`if diem >= 8:
    print("Giỏi")
elif diem >= 5:
    print("Đạt")
else:
    print("Cố lên")`,javascript:`if (diem >= 8) {
  console.log("Giỏi");
} else if (diem >= 5) {
  console.log("Đạt");
} else {
  console.log("Cố lên");
}`,cpp:`if (diem >= 8) {
    cout << "Giỏi";
} else if (diem >= 5) {
    cout << "Đạt";
} else {
    cout << "Cố lên";
}`,java:`if (diem >= 8) {
    System.out.println("Giỏi");
} else if (diem >= 5) {
    System.out.println("Đạt");
} else {
    System.out.println("Cố lên");
}`}},{id:"loops",label:{vi:"Vòng lặp",en:"Loops"},note:{vi:"Cùng đếm từ 1 đến 5. Python dùng range(), các ngôn ngữ kia dùng for ba phần.",en:"All count from 1 to 5. Python uses range(); the others use a three-part for."},code:{python:`for i in range(1, 6):
    print(i)`,javascript:`for (let i = 1; i <= 5; i++) {
  console.log(i);
}`,cpp:`for (int i = 1; i <= 5; i++) {
    cout << i << "\\n";
}`,java:`for (int i = 1; i <= 5; i++) {
    System.out.println(i);
}`}},{id:"functions",label:{vi:"Hàm",en:"Functions"},note:{vi:"Hàm tính tổng hai số. C++ và Java ghi kiểu cho cả tham số lẫn kết quả trả về.",en:"A function that adds two numbers. C++ and Java declare types for the parameters and the result."},code:{python:`def tong(a, b):
    return a + b

print(tong(2, 3))  # 5`,javascript:`function tong(a, b) {
  return a + b;
}

console.log(tong(2, 3)); // 5`,cpp:`int tong(int a, int b) {
    return a + b;
}

cout << tong(2, 3); // 5`,java:`static int tong(int a, int b) {
    return a + b;
}

System.out.println(tong(2, 3)); // 5`}},{id:"lists",label:{vi:"Danh sách / Mảng",en:"Lists / Arrays"},note:{vi:"Một biến chứa nhiều giá trị. Chỉ số luôn bắt đầu từ 0 ở cả bốn ngôn ngữ.",en:"One variable holding many values. Indexes start at 0 in all four languages."},code:{python:`mon = ["Toán", "Văn", "Tin"]
mon.append("Anh")
print(mon[0], len(mon))`,javascript:`const mon = ["Toán", "Văn", "Tin"];
mon.push("Anh");
console.log(mon[0], mon.length);`,cpp:`#include <vector>
std::vector<std::string> mon = {"Toán", "Văn", "Tin"};
mon.push_back("Anh");
cout << mon[0] << " " << mon.size();`,java:`import java.util.*;
List<String> mon = new ArrayList<>(List.of("Toán", "Văn", "Tin"));
mon.add("Anh");
System.out.println(mon.get(0) + " " + mon.size());`}}];function X({readLessonIds:d}){const{t,lang:c,pick:o}=k(),[h,N]=C.useState(r[0].id),m=r.find(n=>n.id===h)||r[0];return e.jsxs("div",{className:"relative overflow-hidden",children:[e.jsxs("section",{className:"relative border-b border-slate-800/80 bg-grid-pattern",children:[e.jsx("div",{className:"pointer-events-none absolute -top-24 left-1/2 h-96 w-[42rem] -translate-x-1/2 rounded-full bg-sky-500/15 blur-3xl"}),e.jsxs("div",{className:"relative mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-4 py-14 sm:px-6 lg:grid-cols-[1fr_auto] lg:px-8 lg:py-20",children:[e.jsxs("div",{className:"order-last hidden flex-col items-center lg:flex",children:[e.jsxs("div",{className:"relative rounded-2xl border border-slate-700 bg-surface px-4 py-3 text-sm font-semibold text-slate-200 shadow-xl",children:[t("brand.motto"),e.jsx("span",{className:"absolute -bottom-2 left-1/2 h-4 w-4 -translate-x-1/2 rotate-45 border-b border-r border-slate-700 bg-surface"})]}),e.jsx("img",{src:"/ong-ban-chi-code/avatar.png",alt:"Ông Bạn Chí Code",className:"mt-5 h-48 w-48 rounded-[2.5rem] border border-slate-700 shadow-glow"})]}),e.jsxs("div",{children:[e.jsxs("div",{className:"max-w-3xl",children:[e.jsxs("span",{className:"inline-flex items-center gap-2 rounded-full border border-sky-500/30 bg-sky-500/10 px-3.5 py-1.5 text-xs font-semibold text-sky-300",children:[e.jsx(S,{className:"h-3.5 w-3.5"}),t("theory.badge")]}),e.jsxs("h1",{className:"mt-5 text-4xl font-extrabold leading-[1.15] tracking-tight text-white sm:text-5xl",children:[t("theory.titleLead")," ",e.jsx("span",{className:"bg-gradient-to-r from-sky-400 via-cyan-300 to-blue-500 bg-clip-text text-transparent",children:t("theory.titleHighlight")})]}),e.jsx("p",{className:"mt-5 text-base leading-relaxed text-slate-300 sm:text-lg",children:t("theory.sub")})]}),e.jsx("div",{className:"mt-10 grid max-w-3xl grid-cols-1 gap-3 sm:grid-cols-3",children:[{icon:u,title:t("theory.how1"),desc:t("theory.how1Desc")},{icon:T,title:t("theory.how2"),desc:t("theory.how2Desc")},{icon:H,title:t("theory.how3"),desc:t("theory.how3Desc")}].map(({icon:n,title:a,desc:s},l)=>e.jsxs("div",{className:"flex gap-3 rounded-2xl border border-slate-800 bg-surface/80 p-4 backdrop-blur",children:[e.jsx("span",{className:"flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-sky-500/15 text-sky-400",children:e.jsx(n,{className:"h-4 w-4"})}),e.jsxs("div",{children:[e.jsxs("p",{className:"text-xs font-bold text-white",children:[e.jsxs("span",{className:"mr-1 font-mono text-sky-400",children:["0",l+1]}),a]}),e.jsx("p",{className:"mt-1 text-[11px] leading-relaxed text-slate-400",children:s})]})]},a))})]})]})]}),e.jsxs("section",{className:"mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8",children:[e.jsx("p",{className:"text-xs font-bold uppercase tracking-wider text-sky-400",children:t("theory.pickEyebrow")}),e.jsx("h2",{className:"mt-1 text-2xl font-extrabold text-white sm:text-3xl",children:t("theory.pickTitle")}),P.map(n=>e.jsxs("div",{id:`nhom-${n.id}`,className:"mt-10 scroll-mt-24",children:[e.jsxs("div",{className:"flex flex-wrap items-end justify-between gap-2 border-b border-slate-800 pb-3",children:[e.jsxs("div",{children:[e.jsx("h3",{className:"text-lg font-extrabold text-white sm:text-xl",children:o(n.label)}),e.jsx("p",{className:"mt-1 text-sm text-slate-400",children:o(n.desc)})]}),e.jsx("span",{className:"text-xs font-bold text-slate-500",children:t("theory.topicsCount",{n:b(n.id).length})})]}),e.jsx("div",{className:"mt-6 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3",children:b(n.id).map(a=>{const s=A(a.id,c),l=s.filter(i=>d.includes(i.id)).length,p=s.length?Math.round(l/s.length*100):0,w=s.reduce((i,x)=>i+x.minutes,0),g=s.find(i=>!d.includes(i.id))||s[0];return e.jsxs("div",{className:`group flex flex-col justify-between rounded-2xl border border-slate-800 bg-surface p-6 transition duration-200 hover:-translate-y-1 ${a.glowColor}`,children:[e.jsxs("div",{children:[e.jsx(M,{id:a.id,shortTag:a.shortTag,name:f(a,c),badgeColor:a.badgeColor,size:"lg",right:l===s.length&&s.length>0?e.jsx(y,{className:"h-5 w-5 text-emerald-400","aria-label":t("theory.completed")}):null}),e.jsxs("ol",{className:"mt-4 space-y-1.5",children:[s.slice(0,5).map((i,x)=>e.jsxs("li",{className:"flex items-center gap-2 text-xs text-slate-300",children:[d.includes(i.id)?e.jsx(y,{className:"h-3.5 w-3.5 shrink-0 text-emerald-400"}):e.jsx("span",{className:"w-3.5 shrink-0 text-center font-mono text-[10px] text-slate-500",children:x+1}),e.jsx("span",{className:"truncate",children:i.title})]},i.id)),s.length>5&&e.jsx("li",{className:"pl-5 text-[11px] font-semibold text-sky-400",children:t("theory.moreLessons",{n:s.length-5})})]})]}),e.jsxs("div",{className:"mt-6 border-t border-slate-800 pt-4",children:[e.jsxs("div",{className:"flex items-center justify-between text-xs text-slate-400",children:[e.jsxs("span",{className:"flex items-center gap-3",children:[e.jsxs("span",{className:"flex items-center gap-1",children:[e.jsx(J,{className:"h-3.5 w-3.5 text-sky-400"}),t("common.lessonsCount",{n:s.length})]}),e.jsxs("span",{className:"flex items-center gap-1",children:[e.jsx(L,{className:"h-3.5 w-3.5 text-sky-400"}),t("theory.minutes",{n:w})]})]}),e.jsxs("span",{className:"font-bold text-sky-400",children:[p,"%"]})]}),e.jsx("div",{className:"mt-2 h-2 overflow-hidden rounded-full bg-slate-800",children:e.jsx("div",{className:"h-full rounded-full bg-gradient-to-r from-sky-400 to-emerald-400 transition-all duration-300",style:{width:`${p}%`}})}),e.jsxs("a",{href:g?j("theory",a.id,g.slug):j("theory",a.id),className:"mt-4 flex w-full items-center justify-center gap-2 rounded-xl bg-slate-800 py-2.5 text-xs font-bold text-white transition group-hover:bg-sky-500 group-hover:text-slate-950",children:[l>0&&l<s.length?t("theory.continue"):t("theory.start",{name:f(a,c)}),e.jsx(E,{className:"h-4 w-4"})]})]})]},a.id)})})]},n.id))]}),e.jsx("section",{className:"border-y border-slate-800/80 bg-surface/60 py-16",children:e.jsxs("div",{className:"mx-auto max-w-7xl px-4 sm:px-6 lg:px-8",children:[e.jsx("div",{className:"flex flex-col justify-between gap-4 lg:flex-row lg:items-end",children:e.jsxs("div",{className:"max-w-2xl",children:[e.jsxs("p",{className:"flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-sky-400",children:[e.jsx(R,{className:"h-3.5 w-3.5"}),t("theory.compareEyebrow")]}),e.jsx("h2",{className:"mt-1 text-2xl font-extrabold text-white sm:text-3xl",children:t("theory.compareTitle")}),e.jsx("p",{className:"mt-2 text-sm text-slate-400",children:t("theory.compareSub")})]})}),e.jsx("div",{className:"mt-6 flex flex-wrap gap-2",role:"tablist",children:r.map(n=>e.jsx("button",{role:"tab","aria-selected":n.id===h,onClick:()=>N(n.id),className:`rounded-xl px-3.5 py-2 text-xs font-semibold transition ${n.id===h?"bg-sky-500 text-slate-950":"border border-slate-800 bg-canvas text-slate-300 hover:border-slate-700 hover:text-white"}`,children:o(n.label)},n.id))}),e.jsxs("p",{className:"mt-5 flex items-start gap-2 rounded-xl border border-amber-500/20 bg-amber-500/10 px-4 py-3 text-xs leading-relaxed text-amber-100",children:[e.jsx(u,{className:"mt-0.5 h-4 w-4 shrink-0 text-amber-300"}),o(m.note)]}),e.jsx("div",{className:"mt-2 grid grid-cols-1 gap-x-5 md:grid-cols-2",children:O.map(n=>e.jsx("div",{className:"[&_figure]:my-4",children:e.jsx(G,{code:m.code[n.id],lang:n.lang,title:n.name})},`${m.id}-${n.id}`))})]})})]})}export{X as default};
