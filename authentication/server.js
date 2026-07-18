const app = require('./src/app')
const connectDB = require('./src/db/db')

const port = 3000


app.listen(port,()=>{
    console.log('SERVER IS RUNING ON 3000');
    
})

connectDB()
