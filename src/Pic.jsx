import {useState} from 'react';
export default function Pic({name,alt,className=''}){
 const [missing,setMissing]=useState(false);
 return <figure className={'pic '+className}>{missing
  ?<span role="img" aria-label={alt}>Add image<br/><b>images/{name}.jpg</b></span>
  :<img src={`/images/${name}.jpg`} alt={alt} onError={()=>setMissing(true)}/>}</figure>}
