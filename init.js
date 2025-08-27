const mongoose=require("mongoose");
const Chat=require("./models/chat.js")
async function main(){
   await mongoose.connect('mongodb://127.0.0.1:27017/whatsapp');
}
main().then(res=>{
    console.log("connected sucessfully");
}).catch(err=>{
    console.log('something went wrong');
})

let chats=[
{
    from:"hiyana",
    to:"sitara",
    message:"send me maths note",
    created_at:new Date()
},
{
    from:"mina",
    to:"sita",
    message:"hii what's up dear",
    created_at:new Date()
},{
    from:"kiara",
    to:"sitara",
    message:"send notes of today's orientation",
    created_at:new Date()
},{
    from:"hina",
    to:"nisha",
    message:"hii are you done your work??",
    created_at:new Date()
},{
    from:"mira",
    to:"siya",
    message:"heyy can you give me timetable",
    created_at:new Date()
}];
Chat.insertMany(chats);