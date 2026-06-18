import { Bookmark } from "../models/Bookmark.model.js";

export const addQuestionToBookmark = async (req, res) => {
    const userId = req.id;
    const questionId = req.params.id;

    try {
        if (!userId || !questionId) {
            return res.status(400).json({ error: "User ID and Question ID are required." });
        }

        let bookmark = await Bookmark.findOne({ user: userId });

        // If no bookmark exists for the user, create one
        if (!bookmark) {
            bookmark = await Bookmark.create({
                user: userId,
                questions: []
            });
        }

        // Only add if not already bookmarked
        if (!bookmark.questions.includes(questionId)) {
            bookmark.questions.push(questionId);
            await bookmark.save();
        }

        res.status(200).json({
            message: "Question added to bookmark successfully.",
            bookmark
        });

    } catch (error) {
        console.error("Error in addQuestionToBookmark:", error);
        res.status(500).json({ error: "Internal server error" });
    }
};


export const deleteBookmarkQuestion=async(req,res)=>{
    const userId=req.id;
    const questionId=req.params.id;

    try {
        const bookmark = await Bookmark.findOne({ user: userId });
        if (!bookmark) {
            return res.status(404).json({ error: "Bookmark not found." });
        }
        // Remove the question from the bookmark
        const newQuestions=bookmark.questions.filter(qId => qId.toString() !== questionId); 
        bookmark.questions = newQuestions;
        await bookmark.save();
        res.status(200).json({
            message: "Question removed from bookmark successfully.",
            bookmark
        });
    } catch (error) {
        res.status(500).json({ error: "Internal server error" });
        console.error("Error in deleteBookmarkQuestion:", error);
    }
}

export const getUserBookmarks = async (req, res) => {
    const userId = req.id;

    try {
        if(!userId) {
            return res.status(400).json({ error: "User ID is required." });
        }
        const bookmark = await Bookmark.findOne({ user: userId }).populate('questions');
        if (!bookmark) {
            return res.status(404).json({ message: "No question added in bookmark" });
        }
        res.status(200).json({
            message: "User bookmarks retrieved successfully.",
            bookmarks: bookmark
        });

    } catch (error) {
        console.error("Error in getUserBookmarks:", error);
        res.status(500).json({ error: "Internal server error" });
    }
}