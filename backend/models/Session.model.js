import mongoose from "mongoose";

const sessionSchema = new mongoose.Schema({
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User"
    },
    Role: {
        type: String,
        required: true,
    },
    YearsOfExperience: {
        type: String,
        required: true,
    },
    TopicsToFocusOn: {
        type: String
    },
    Description: {
        type: String
    },
    questions: [
        {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Question"
        }
    ]
},{timestamps:true})

export const Session = mongoose.model("Session", sessionSchema);