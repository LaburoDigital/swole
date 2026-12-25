import {NodeIO} from '@gltf-transform/core';
import {ALL_EXTENSIONS} from '@gltf-transform/extensions';
import {prune,dedup,quantize,reorder,meshopt} from '@gltf-transform/functions';import {MeshoptEncoder} from 'meshoptimizer';
await MeshoptEncoder.ready;const io=new NodeIO().registerExtensions(ALL_EXTENSIONS).registerDependencies({'meshopt.encoder':MeshoptEncoder});
const doc=await io.read(process.argv[2]);const R=doc.getRoot();
for(const a of R.listAnimations()){for(const s of a.listSamplers()){s.getInput()?.dispose();s.getOutput()?.dispose();s.dispose();}for(const c of a.listChannels())c.dispose();a.dispose();}
for(const m of R.listMeshes())for(const p of m.listPrimitives()){p.setAttribute('TEXCOORD_0',null);const ix=p.getIndices();if(ix&&p.getAttribute('POSITION').getCount()<65536)ix.setArray(new Uint16Array(ix.getArray()));}
await doc.transform(prune(),dedup(),quantize({quantizePosition:14,quantizeNormal:10,quantizeWeight:8}));await MeshoptEncoder.ready;await doc.transform(reorder({encoder:MeshoptEncoder}),meshopt({encoder:MeshoptEncoder,level:'medium'}));
console.log('accessors',R.listAccessors().length,'nodes',R.listNodes().length);
await io.write(process.argv[3],doc);
