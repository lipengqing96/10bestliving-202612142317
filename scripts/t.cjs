const fs=require('fs');
function tr(fp,repls){var c=fs.readFileSync(fp,'utf8');for(var i=0;i<repls.length;i++){c=c.split(repls[i][0]).join(repls[i][1]);}fs.writeFileSync(fp,c,'utf8');console.log('ok:')+fp);}
var args=process.argv.slice(2);
if(args.length<2){console.log('usage');process.exit(1);}
var fp=args[0];
var repls=[];
for(var i=1;i<args.length;i++){
  var eq=args[i].indexOf('=');
  if(eq>0)repls.push([args[i].substring(0,eq),args[i].substring(eq+1)]);
}
tr(fp,repls);