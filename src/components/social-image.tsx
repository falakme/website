import { markPath, markViewBox } from './falak-symbol';
import { ImageResponse } from 'next/og';

export function socialImage(title: string, label: string, seed = 1) {
  return new ImageResponse(
    <div style={{display:'flex',width:'100%',height:'100%',background:'#000',color:'#fafafa',padding:64,position:'relative',fontFamily:'sans-serif',flexDirection:'column',justifyContent:'space-between'}}>
      <div style={{display:'flex',position:'absolute',inset:24,border:'1px solid #292929'}} />
      <div style={{display:'flex',position:'absolute',right:64,top:108,width:360,height:360,flexWrap:'wrap'}}>
        {Array.from({length:144},(_,i)=>{const x=i%12,y=Math.floor(i/12);const d=Math.abs(x-5.5)+Math.abs(y-5.5);return <div key={i} style={{display:'flex',width:30,height:30,padding:3}}><div style={{width:24,height:24,background:d<7 && (i*17+seed*13)%11<8 ? ['#fafafa','#999','#555','#252525'][(i+seed)%4]:'#101010'}} /></div>})}
      </div>
      <div style={{ display: 'flex', alignItems: 'center', fontSize: 42, fontWeight: 700, letterSpacing: -2 }}>
        <svg width="44" height="42" viewBox={markViewBox} style={{ marginRight: 14 }}>
          <path d={markPath} fill="#fafafa" />
        </svg>
        Falak
      </div>
      <div style={{display:'flex',flexDirection:'column',width:680}}>
        <div style={{display:'flex',fontSize:21,color:'#999',letterSpacing:3,marginBottom:24}}>{label.toUpperCase()}</div>
        <div style={{display:'flex',fontSize: title.length>45?56:72,lineHeight:1.08,letterSpacing:-3,fontWeight:600}}>{title}</div>
      </div>
      <div style={{display:'flex',justifyContent:'space-between',borderTop:'1px solid #292929',paddingTop:22,fontSize:22,color:'#999'}}><span>AI / AUTOMATION / TECHNOLOGY</span><span>falak.me</span></div>
    </div>, {width:1200,height:630});
}
