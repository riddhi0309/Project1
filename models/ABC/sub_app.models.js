import mongoose from "mongoose"

const subappSchema = new mongoose.Schema({}, {timestamps: true})

export const subapp = mongoose.model("subapp", subappSchema) 