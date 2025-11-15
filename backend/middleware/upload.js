const multer=require("multer");
const path=require("path");
const filesystem=require("fs");


const uploadFolder=path.join(__dirname,"..","uploads");

if(!filesystem.existsSync(uploadFolder)){
    filesystem.mkdirSync(uploadFolder);
}

const storage=multer.diskStorage({
    destination:(req,file,cb)=>cb(null,uploadFolder),
    filename:(req,file,cb)=>{
         const name = path.parse(file.originalname).name;
        const extension=path.extname(file.originalname).toLowerCase();
        cb(null,`${name}-${Date.now()}${extension}`);
    }

})

const upload=multer({
    storage,
    limits:{fileSize:5*1024*1024}
});

module.exports=upload;