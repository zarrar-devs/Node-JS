const express = require("express");
const multer = require("multer");
const { uploadFile } = require("./services/storage.service");
const postModel = require("./models/post.model");
const cors = require('cors')

const app = express();
app.use(cors())
app.use(express.json());

const upload = multer({ storage: multer.memoryStorage() });

const middleware = upload.single("image");

app.post("/create-post", middleware, async (req, res) => {
  try {
    const result = await uploadFile({ buffer: req.file.buffer });

    if (result) {
      await postModel.create({
        caption: req.body.caption,
        image: result.url,
      });
      res.status(201).json({
        message: 'Post has been created.'
      });
    }
  } catch (error) {
    console.log(`CREATE-POST ERROR: ${error}`);
    res.status(500);
  }
});


app.get('/posts',async (req,res)=>{
  try {
    const posts = await postModel.find()

    res.status(200).json({
      message:'posts fetched.',
      posts,
    })

  } catch (error) {
    console.log(`POSTS ERROR: ${error}`);
    res.status(500).json({
      message: 'an error occured.'
    })
    
  }
})

module.exports = app;
