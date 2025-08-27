const express=require("express");
const mongoose=require("mongoose");
const methodOverride = require("method-override");
const Chat=require("./models/chat.js")
const path=require("path");
const app=express();
app.use(express.urlencoded({extended:true}));
app.use(methodOverride("_method"));
app.use(express.static(path.join(__dirname,"/public")))
app.set("views",path.join(__dirname,"/views"));
app.set("view engine","ejs");
app.listen(8080,()=>{
    console.log("initated ..");
})
async function main(){
   await mongoose.connect('mongodb://127.0.0.1:27017/whatsapp');
}
main().then(res=>{
    console.log("connected sucessfully");
}).catch(err=>{
    console.log('something went wrong');
})
app.get("/",(req,res)=>{
    res.send("<h2>hello users</h2>");
});
//index route
app.get("/chats",async(req,res)=>{
    let chats=await Chat.find();//find from db that is asynchronous function so that's why we used await 
    console.log(chats);
    res.render("index.ejs",{chats})
})
/*new Chats */
app.get("/chats/new",(req,res)=>{
    res.render("create.ejs");
})
app.post("/chats",(req,res)=>{
    try{
        let {from,to,message}=req.body;
        let user=new Chat({
            from:from,
            to:to,
            message:message,
            created_at:new Date()
        });
        user
        .save()
        .then((res)=>{
            console.log("inserted suceessfully");
        })
        .catch((err)=>{console.log(err)});
        res.redirect("/chats")

    }catch(err){
        console.log("err found",err)
    }
})
/*edit route */
app.get("/chats/:id/edit",async(req,res)=>{
    let {id}=req.params;
    let chat=await Chat.findById(id);
    console.log(chat)
    res.render("edit.ejs",{chat});
})
app.put("/chats/:id",async(req,res)=>{
    let {id}=req.params;
    let {message}=req.body;
    let updatedChat=await Chat.findByIdAndUpdate(id,{message},{runValidators:true,new:true});
    res.redirect("/chats")
})
/*delete route */
app.delete("/chats/:id",async(req,res)=>{
    let {id}=req.params;
    let del=await Chat.findByIdAndDelete(id);
    res.redirect("/chats")
})