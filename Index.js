const express=require('express');
const cors=require('cors');
const bcrypt=require('bcrypt');

const app=express();

app.use(cors({origin:'*'}));
app.use(express.json());
app.use(express.urlencoded({extended:true,limit:'5MB'}));

app.post('/RegisterUser',async (req,res)=>{
    console.log(req.body);
    const {fullname,email,password}=req.body;
    if(!fullname || !email || !password){
        res.status(400).json({message:"All fields are required"});
    }
    try{
        let hashpassword=await bcrypt.hash(password,10);
        res.status(200).json({message:"User Successfully Registered"});
    }catch(err){
        res.status(400).json({message:"Internal Server Error"});
    }
})

app.post('/loginUser',async (req,res)=>{
    console.log(req.body);
    const {email,password}=req.body;
    if(!email || !password){
        res.status(400).json({message:"All fields are required"});
    }
    try{
        let hash='jjj';
        const success=await bcrypt.compare(password,hash);
        if(!success){
            res.status(400).send("Invalid email or password");
            return;
        }
        res.status(200).send("User Successfully Logged In");
    }catch(err){
        res.status(400).json({message:"Internal Server Error"});

        
    }
})

app.post('/NewPost',async (req,res)=>{
    console.log(req.body);
    const {title,description}=req.body;
    if(!title || !description){
        res.status(400).send("All fields are Required to post your day");
    }
})

app.listen(3000,(req,res)=>{
    console.log("Server is running at port 3000");
})
