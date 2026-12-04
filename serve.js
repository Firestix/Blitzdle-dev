import * as fs from "node:fs";
import * as esbuild from "esbuild";
import * as path from "path";
import * as build from "./esbuild_serve.json" with {type:"json"};

const buildOptions = build.default;

const __dirname = import.meta.dirname;

const outdir = path.join(__dirname,buildOptions?.outdir)
const srcdir = path.join(__dirname,"src")

// if (fs.existsSync(outdir)) fs.rmSync(outdir,{recursive:true,force:true})

// fs.cpSync(path.join(__dirname,"src"),outdir,{recursive:true})

let serveOptions = {};
buildOptions.entryPoints = buildOptions.entryPoints.map(v=>path.join(srcdir,...v));
if (buildOptions?.outdir) buildOptions.outdir = outdir;
if (buildOptions.keyfile) {
    serveOptions.keyfile = buildOptions.keyfile;
    delete buildOptions.keyfile;
}
if (buildOptions.certfile) {
    serveOptions.certfile = buildOptions.certfile;
    delete buildOptions.certfile;
}

// console.log(buildOptions);


(async () => {
    console.log("starting serve build")
    let ctx = await esbuild.context(buildOptions);
    await ctx.watch();
    let {hosts,port} = await ctx.serve(serveOptions)
    console.log(`serving source on http${serveOptions?.keyfile && serveOptions?.certfile ? "s" : ""}://${hosts[0]}:${port}`)
})()


// esbuild.buildSync(buildOptions)