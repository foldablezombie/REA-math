'use strict';

// The rendered title is part of the bytes checked by historical audits.
// Only emit known names, never arbitrary text from a supplied input.json.
const name='REA-math';
const legacy='REA-lean4';
function title(meta){
  if(meta.project===name)return name;
  if(meta.project===legacy||meta.version>=6)return legacy;
  return 'REA · TAO PROOF';
}
module.exports={name,title};
