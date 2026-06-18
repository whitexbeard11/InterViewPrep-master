import jwt from "jsonwebtoken";
// export const protectuser=async (req, res, next) => {

//     try {
//         const token = req.cookies.token;
//         console.log("Token received:", token);
//         if(!token) {
//             return res.status(401).json({ message: "Unauthorized access" });
//         }
//         const decoded = jwt.verify(token, process.env.JWT_SECRET);
//         console.log("Decoded token:", decoded);
//         req.id=decoded.userId
//         next();
//         // res.status(200).json({ message: "User authenticated successfully", userId: decoded.userId });
//     } catch (error) {
//         res.status(401).json({ message: "Unauthorized access", error: error.message });
//     }


// }

export const protectuser = (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;
    const token = authHeader && authHeader.split(" ")[1]; // Bearer <token>
    
    if (!token) {
      return res.status(401).json({ message: "Unauthorized access: Token missing" });
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.id = decoded.userId; // ✅ Attach decoded user ID to the request
    next();
  } catch (error) {
    res.status(401).json({ message: "Unauthorized access", error: error.message });
  }
};