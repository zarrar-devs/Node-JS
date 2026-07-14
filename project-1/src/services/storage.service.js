require("dotenv").config();
const ImageKit = require('@imagekit/nodejs')

const privateKey = process.env.IMAGEKIT_PRIVATE_KEY;

const client = new ImageKit({
  privateKey,
});

async function uploadFile({ buffer }) {
  try {
    const file = await client.files.upload({
      file: buffer.toString('base64'),
      fileName: "image.jpg",
    });

    // if (file) {
      return file;
    // }
  } catch (error) {
    console.log(`UPLOAD FILE ERROR: ${error}`);
    throw error;
  }
}

module.exports = { uploadFile };
