require("dotenv").config()

const { PutObjectCommand, DeleteObjectCommand } = require("@aws-sdk/client-s3")
const s3 = require("./config/s3")
const testconnection = async ()=>{
    const key = "authorized.txt"
    try{
        await s3.send(
            new PutObjectCommand({
                Bucket:process.env.AWS_S3_BUCKET_NAME,
                Key:key,
                Body:"AWS connection successful"
            })
        )
        console.log("connection successful")
        await s3.send(
            new DeleteObjectCommand({
                Bucket:process.env.AWS_S3_BUCKET_NAME,
                Key:key
            })
        )
        console.log("test file deleted")
    }catch(error){
        console.error("aws connection failed",error)
    }
}
testconnection()