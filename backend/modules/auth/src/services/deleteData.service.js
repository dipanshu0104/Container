import fs from "fs"
import User from "../models/user.model.js"
import File from "../../../files/src/models/files.model.js"
import Folder from "../../../folders/src/models/folders.model.js"
import Drive from "../../../drive/src/models/drive.model.js"
import Session from "../models/session.model.js"


async function deleteData (res, userId){
  try {
    if (!userId) {
      return res.status(404).json({ success: false, message: "user is not available" });
    }

    const files = await File.find({ userId });
    const folders = await Folder.find({ userId });
    const drives = await Drive.find({ userId });
    const sessions = await Session.find({userId})

    if (!files.length && !folders.length && !drives.length && !sessions.length) {
      return res.status(404).json({ success: false, message: "No data found." });
    }

    for (const file of files) {
      await fs.unlink(file.path, (err) => {
        return res.status(400).json({success: false, message: "Error to delete the files"})
        });
    }

    await File.deleteMany({ userId });
    await Folder.deleteMany({ userId });
    await Session.deleteMany({ userId });
    await User.deleteOne({ _id: userId });

    return res.status(200).json({
         success: true,
         message: "All user data deleted successfully."
       });

  } catch (err) {
    console.error("Delete user data error:", err);

    return res.status(500).json({
      success: false,
      message: "Failed to delete user data.",
      error: err.message
    });
  }
}

export default deleteData;
