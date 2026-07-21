import app from './src/app.js';
import {connectDB} from './src/db/db.js'

const PORT: number = 3000;

app.listen(PORT,()=>{
    console.log(`server is runing on ${PORT}`);
    
})

connectDB()