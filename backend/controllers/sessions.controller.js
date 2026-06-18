import { Question } from "../models/Question.model.js";
import { Session } from "../models/Session.model.js";

export const getAllSessions = async (req, res) => {
    const userid=req.id;
    try {
        const allSessions=await Session.find({user: userid})
            .populate("questions")
            .sort({ createdAt: -1 }); // Sort by creation date, most recent first
        
        res.status(200).json(allSessions);
    } catch (error) {
        console.error("Error fetching sessions:", error);
        res.status(500).json({ error: "Failed to fetch sessions" });
    }
}

export const deleteSession = async (req, res) => {
    const sessionId=req.params.id;
    try {
        const session = await Session.findById(sessionId);
        if (!session) {
            return res.status(404).json({ error: "Session not found" });
        }
        session.questions.forEach(async (questionId) => {
            await Question.findByIdAndDelete(questionId);
        })
        session.save();
        await Session.findByIdAndDelete(sessionId);
        // Optionally, you can also delete the session from the user's sessions array if you have   
        res.status(200).json({ message: "Session deleted successfully" });
    } catch (error) {
        console.error("Error deleting session:", error);
        res.status(500).json({ error: "Failed to delete session" });
    }
}

export const getParticularSession = async (req, res) => {
    const { id } = req.params;

    try {
        const particularSession = await Session.findById(id)
            .populate("questions"); // Await and chain directly

        if (!particularSession) {
            return res.status(400).json({
                message: "No session found, please add one and try",
            });
        }

        res.status(200).json({
            message: "Success",
            particularSession,
        });
    } catch (error) {
        console.error("Error in getting the particular Session:", error);
        res.status(500).json({
            message: "Internal server error",
        });
    }
};
