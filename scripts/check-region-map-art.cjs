const fs=require('node:fs'),zlib=require('node:zlib'),crypto=require('node:crypto');
function inspect(file){
 const data=fs.readFileSync(file);if(!data.subarray(0,8).equals(Buffer.from([137,80,78,71,13,10,26,10])))throw Error('Not PNG');
 let w,h,channels;const chunks=[];
 for(let i=8;i<data.length;){const n=data.readUInt32BE(i),type=data.toString('ascii',i+4,i+8),body=data.subarray(i+8,i+8+n);i+=n+12;
  if(type==='IHDR'){w=body.readUInt32BE(0);h=body.readUInt32BE(4);if(body[8]!==8||![2,6].includes(body[9])||body[12]!==0)throw Error('Unsupported PNG encoding');channels=body[9]===2?3:4;}
  if(type==='IDAT')chunks.push(body);
 }
 const stride=w*channels,raw=zlib.inflateSync(Buffer.concat(chunks));let previous=Buffer.alloc(stride),sum=0,max=0,count=0;
 for(let y=0;y<h;y++){const offset=y*(stride+1),filter=raw[offset],row=Buffer.from(raw.subarray(offset+1,offset+1+stride));
  for(let x=0;x<stride;x++){const a=x>=channels?row[x-channels]:0,b=previous[x],c=x>=channels?previous[x-channels]:0;let v=0;
   if(filter===1)v=a;else if(filter===2)v=b;else if(filter===3)v=Math.floor((a+b)/2);else if(filter===4){const p=a+b-c,pa=Math.abs(p-a),pb=Math.abs(p-b),pc=Math.abs(p-c);v=pa<=pb&&pa<=pc?a:pb<=pc?b:c;}else if(filter!==0)throw Error('Invalid filter');row[x]=(row[x]+v)&255;
  }
  for(let c=0;c<channels;c++){const delta=Math.abs(row[c]-row[(w-1)*channels+c]);sum+=delta;max=Math.max(max,delta);count++;}previous=row;
 }
 return {file,width:w,height:h,edgeMeanAbsoluteDifference:Number((sum/count).toFixed(4)),edgeMaxDifference:max,nativeEdgesIdentical:max===0};
}
if(require.main===module){const files=process.argv.slice(2);const approved=Object.entries(JSON.parse(fs.readFileSync('docs/phases/phase-03-grade1-expansion/asset-manifest.json','utf8')).assets).filter(([id,a])=>id.startsWith('subtraction_river_path_tile_')&&a.nativeEdgeAudit?.identical===true);if(!files.length&&!approved.length)throw Error('No seam-certified River tile in manifest');const paths=files.length?files:approved.map(([,a])=>{const path='apps/game/public/'+a.path;if(crypto.createHash('sha256').update(fs.readFileSync(path)).digest('hex')!==a.sha256)throw Error('Seam certificate hash mismatch: '+path);return path;});const result=paths.map(inspect);console.log(JSON.stringify(result,null,2));if(result.some(r=>!r.nativeEdgesIdentical))process.exitCode=1;}
module.exports={inspect};
