//require the server
const express = require('express')
const path = require('path')
//defining server
const server = express()
//middleware to filter the content
const middlewareChecker = (req,res,next)=>{
    console.log("middleware connected")
    next()
}

//body parser 
server.use(express.urlencoded({extended:true}))

//serving static files
//server.use(express.static('public))
const chef = (req, res) => {
    //finding file
    const finder = path.join(__dirname,"public","index.html")
    //serving the files
    res.sendFile(finder)
}
//controllers (controllers hold the logic for the actions)
const home = (req, res) => {
    res.send('Welcome to Home Page.')
}
const product = (req, res) => {
    // res.send('Welcome to my Product Page.')
    res.status(200).json([
        {id:1, name: 'Milk', price: 20},
        {id:2, name: 'Milo', price: 30},
        {id:3, name: 'Kobi', price: 50},
        {id:4, name: 'Bread', price: 70},
        {id:5, name: 'Laptop', price: 7500},
    ])
}
const aboutUs = (req, res) => {
    res.send('Welcome to my About Page')
}
const contactUs = (req, res) => {
    res.send('Contact Us')
}
const loginPage = (req, res) => {
    const {username, password} = req.body
    console.log("Data received", username,password)
    res.send('Login Completed')
}
//routes
server.use(middlewareChecker) //should always be ontop of all the routes
server.use(express.static('public'))
server.get('/',chef)
// server.use('/login', loginPage)
server.get('/v1/products',product,chef)
server.get('/aboutUs', aboutUs)
server.get('/contactUs', contactUs)
//server listener
server.listen(8000, ()=> console.log('server is live on 3000'))