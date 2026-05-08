import dotenv from 'dotenv'
import ImageKit from "@imagekit/nodejs";

dotenv.config({
  path : './.env'
})
const imageKit = new ImageKit({
  privateKey: process.env.PRIVATE_KEY,
});

async function uploadFile(buffer) {
  const result = await imageKit.files.upload({
    file: buffer.toString("base64"),
    fileName: "image.jpg",
  });
  return result;
}
export default uploadFile