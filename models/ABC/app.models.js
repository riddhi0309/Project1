import mongoose from "mongoose"

app.post('/', (req,res) => {
    console.log(req.body)
})

const appSchema = new mongoose.Schema({}, {timestamps: true})

export const app = mongoose.model("app", appSchema)