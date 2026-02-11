import express from "express"
import path from "path"
import cors from "cors"
import multer from "multer"
import {v4 as uuidv4} from "uuid"
import { h1 } from "framer-motion/client";
import fs from "fs"
import {exec} from "child_process" //watch out'cors
import { stderr, stdout } from "process"
import { error } from "console"

const port = 8000;
const app = express()

//multer middleware
const storage = multer.diskStorage({
    destination:function(req,res,cb){
        cb(null,"./uploads")
    },
    filename:function(req,file,cb){
        cb (null, file.fieldname + "-" + uuidv4() + path.extname(file.originalname))

    }
})

//multer configuration
const upload = multer({storage:storage})




app.use(
    cors({
        origin:["http://localhost:8000","https://localhost:5173"],
        credentials: true })
)
app.use((req,res,next)=>{
    res.header("Access-Control_Allow-Origin","*") //watch it carefully sir this might be dangerous
    next()
})

app.use(express.json())
app.use(express.urlencoded({extended:true}))
app.use("/uploads",express.static("uploads"))

app.get('/',function(req,res){
    res.json({message:"Hello from itanagar"})
})

app.post("/upload",upload.single('file'),function(req,res){
    const lessonId = uuidv4()
    const videoPath = req.file.path
    const outputPath = `uploads/courses/${lessonId}`
   const hlsPath = `${outputPath}/index.m3u8`
   console.log("hlsPath",hlsPath)

if(!fs.existsSync(outputPath)){
    fs.mkdirSync(outputPath,{recursive:true})

}
//ffmpeg
const ffmpegCommand = `ffmpeg -i ${videoPath} -codec:vlibx264 -codec:a aac -hls_time 10 -hls_playlist_type vod -hls_segment_filename "#{outputPath}/segment%03d.ts" -start_number 0 ${hlsPath}

`;
//no queue as POC, not to be used in production 

exec(ffmpegCommand,(error,stdout,stderr))
if(error){
    console.log(`exec error: ${error}`)
}
console.log(`stdout: ${stdout}`)
console.log(`stderr: ${stderr}`)
const videoUrl = `http://localhost:8000/uploads/courses/${lessonId}/index.m3u8`

res.json({
    message:"video converted to hls format",
    videoUrl: videoUrl,
    lessonId:lessonId

})

})

app.listen(port,function(){
    console.log("App is runnig on port ",port)
})