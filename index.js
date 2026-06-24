const express = require("express");
const {connectToMongoDB} = require("./connect");
const path = require('path')
const app = express();
const urlRoute = require('./routes/url');
const URL = require('./models/url');
const PORT = 8005;
const controllers = require("./controllers/url")
const uirouter = require("./routes/uiroute")
const userRoute = require("./routes/user")
const cookieParser = require('cookie-parser')
const {restrictToLogin,checkAuth} = require ('./middlewares/auth')
connectToMongoDB('mongodb://127.0.0.1:27017/jwt-server').then(() => console.log('MongoDb connected'));
app.set("view engine" , "ejs");
app.set('views', path.resolve("./views"))

app.use(express.json());
app.use(express.urlencoded({extended:false}))
app.use(cookieParser());



app.use("/user",userRoute);
app.use("/",checkAuth, uirouter );
app.use("/url",restrictToLogin,urlRoute);

app.get("/url/:shortId",controllers.handleVisitHistory);

//app.get("/test", controllers.handleServerside)

app.listen(PORT , () => console.log("Server started"));
