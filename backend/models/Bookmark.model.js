import mongoose from "mongoose";

const bookmarkSchema = new mongoose.Schema({
    user: {
        type:mongoose.Schema.Types.ObjectId,
        ref: "User",
    },
    questions: [
        {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Question"
        }
    ]
},{timestamps:true});

export const Bookmark = mongoose.model("Bookmark", bookmarkSchema);