// Условные иллюстрации для инструкции. Размеры берутся из ТЗ проекта.
function drawing(id, example=false, fixed=false){
  const rep=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('')
  const line='#495245', wood='#b77f54', red='#ba4433', green='#476743'
  const tree=(x,y,r)=>`<g transform="translate(${x} ${y}) scale(${r/30})">
    <path d="M0 5v42m0-16-16-19M0 25 12 3" fill="none" stroke-width="2"/>
    <path d="M-25 10Q-36-1-24-11Q-21-26-10-24Q-2-36 11-27Q26-27 25-12Q38-2 26 10Q24 23 10 21Q-4 32-13 21Q-25 26-25 10" fill="#a2af86" fill-opacity=".92"/>
    <path d="M-20 1q8 17 26 16l-3-4q14 6 22-12Q19 22 3 22Q-16 24-20 1" stroke="none" fill="#7e906c"/>
    <path d="M0 30V-8m0 22L-14-1M0 7l12-15" fill="none"/></g>`
  const windows=(n)=>rep(n,i=>`<g transform="translate(${i*44} 0)"><rect width="25" height="36" fill="#819398"/><path d="M2 32V2h21M14 2v34M-2 36h29" fill="none" stroke-width="2"/><path d="M4 23 12 13m4 10 6-7" stroke="#dfebe6"/></g>`)
  const bench=(gap)=>`<g stroke-width="1.25">
    <path d="M89 131h17v45H89zm206 0h17v${45-gap}h-17z" fill="#59615c"/>
    <path d="M88 132 78 54h9l12 78m210 0-10-78h9l12 78" fill="#3c4441"/>
    ${rep(3,i=>`<rect x="${60+i*2}" y="${53+i*19}" width="266" height="15" rx="2" fill="${i===1?'#c79369':wood}"/><path d="M70 ${58+i*19}h245" stroke="#e1b688"/>`)}
    <rect x="61" y="115" width="275" height="17" rx="2" fill="${wood}"/><path d="M61 120h275" stroke="#edc598"/>
    ${rep(4,i=>`<circle cx="87" cy="${60+i*20}" r="1.2"/><circle cx="304" cy="${60+i*20}" r="1.2"/>`)}</g>`
  let art
  if(!example){
    art={
      house:`<g transform="translate(130 15) skewY(10)"><rect width="192" height="200" fill="#e2c6a7"/>${rep(4,i=>`<g transform="translate(18 ${13+i*49})">${windows(4)}<path d="M-18 42h192"/></g>`)}</g>
        <g transform="translate(130 15) skewY(-21) scale(-1 1)"><rect width="81" height="200" fill="#b0937e"/>${rep(4,i=>`<g transform="translate(7 ${13+i*49})">${windows(2)}</g>`)}</g>
        <path d="M40 49 130 14 330 49M130 4v212M322 32v180" fill="none"/>${tree(344,139,62)}${tree(28,145,41)}`,
      land:`<g transform="rotate(-16 200 104)">
        <path d="M-15 176H186Q245 176 245 115V-55H290V117Q290 221 186 221H-15" fill="#b9bdb3"/>
        <path d="M-12 198H180Q267 198 267 114V-55" stroke="white" fill="none" stroke-dasharray="14 9" stroke-width="2"/>
        <path d="M-10 153H177Q222 153 222 109V-55M313-40v300" fill="none"/>
        <path d="M41 11H183V104H118V76H41Z" fill="#8d967d" stroke="none" transform="translate(8 8)"/>
        <path d="M41 11H183V104H118V76H41Z" fill="#f3e8d4"/><path d="M50 20H174V95H127V67H50Z M120 11v65M41 44h142" fill="none"/>
        ${rep(7,i=>`<path d="M249 ${i*6+28}h37" stroke="#f6f5ea" stroke-width="3"/>`)}
        ${[[31,100],[64,117],[96,112],[340,28],[343,72],[349,128],[172,133],[23,132],[202,60],[201,96],[335,172]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="15" fill="#97a980"/><path d="M${x-6} ${y}h12m-6-6v12"/>`).join('')}</g>`,
      maf:`${tree(341,83,60)}${tree(37,114,40)}<path d="M0 163H400M10 178H390M69 41h252M69 35v12m252-12v12"/><g transform="translate(24 22) scale(.88)">${bench(0)}</g><path d="M45 177h310M98 183h205" stroke-width="2"/>`
    }[id]
  }else{
    art={
      house:`<rect width="400" height="220" fill="#e5d7c0"/>${rep(7,i=>`<path d="M${i*70} 0v220" stroke="#beb19d"/>`)}
        <rect x="123" y="25" width="154" height="168" fill="#f8f6ea"/><rect x="132" y="34" width="136" height="150" fill="#a9bcc1"/>
        <path d="M208 34v150M132 84h136M117 193h166" stroke-width="5"/><path d="M146 153l29-30m-20 39 30-30" stroke="#dde5e4" stroke-width="3"/>
        <path d="M0 124H123M277 124H400${fixed?'':'M123 124H277'}" stroke="${red}" stroke-width="4"/>`,
      land:`<path d="M0 0H182V155H0" fill="#dfceba"/><path d="M32 155V15h129v140" fill="#9ab1b3" stroke-width="6"/><path d="M55 92h15" stroke-width="5"/>
        <path d="M0 155h196v65H0" fill="#acaa9d"/><path d="M80 ${fixed?156:129}H400V220H80Z" fill="#c8c6b7"/>
        <path d="M80 ${fixed?156:129}H400" stroke="${fixed?green:red}" stroke-width="4"/><path d="M0 155h400" stroke-dasharray="6 6" stroke-width="1.5"/>`,
      maf:`<rect x="0" y="176" width="400" height="44" fill="#ced0be"/>${bench(fixed?0:18)}
       <circle cx="303" cy="170" r="28" fill="none" stroke="${fixed?green:red}" stroke-width="3"/>`
    }[id]
  }
  return `<svg viewBox="0 0 400 220" aria-hidden="true" fill="none" stroke="${line}" stroke-width=".95" stroke-linejoin="round">${art}</svg>`
}
