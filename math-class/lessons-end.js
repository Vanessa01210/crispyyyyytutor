/* 全部動畫課依年級、單元排序（放在最後載入） */
{
const GO={g2:-1,g3:0,g4:1,g5:2,g6:3,all:4},key=l=>{const[g,u,i]=l.ref.split('-');return[GO[g]??9,+u,+i]};
window.LESSONS.sort((a,b)=>{const A=key(a),B2=key(b);return A[0]-B2[0]||A[1]-B2[1]||A[2]-B2[2]});
}
