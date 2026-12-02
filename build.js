import * as fs from "node:fs";
import * as esbuild from "esbuild";
import * as path from "path";
import * as build from "./esbuild_build.json" with {type:"json"};

const buildOptions = build.default;

const __dirname = import.meta.dirname;

const outdir = path.join(__dirname,buildOptions.outdir)
const srcdir = path.join(__dirname,"src")

if (fs.existsSync(outdir)) fs.rmSync(outdir,{recursive:true,force:true})

// fs.cpSync(path.join(__dirname,"src"),outdir,{recursive:true})

console.log(buildOptions);


buildOptions.entryPoints = buildOptions.entryPoints.map(v=>path.join(srcdir,...v));
buildOptions.outdir = outdir

console.log(buildOptions);

esbuild.buildSync(buildOptions)