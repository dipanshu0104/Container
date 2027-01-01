import fs from "fs/promises"
import User from "../models/user.model.js"
import File from "../../../files/src/models/files.model.js"
import Folder from "../../../folders/src/models/folders.model.js"
import Drive from "../../../drive/src/models/drive.model.js"
import Session from "../models/session.model.js"


async function deleteData(userId) {
  try {
    if (!userId) {
      return res.status(400).json({
        success: false,
        message: "User is not available."
      });
    }


    const files = await File.find({ userId });


    for (const file of files) {
      try {
        await fs.unlink(file.path);
      } catch (error) {
        if (error.code !== "ENOENT") {
          throw error;
        }
      }
    }

    await Promise.all([
      File.deleteMany({ userId }),
      Folder.deleteMany({ userId }),
      Drive.deleteMany({ userId }),
      Session.deleteMany({ user: userId }),
      User.deleteOne({ _id: userId })
    ]);


    return true;

  } catch (error) {
    console.error("Delete user data error:", error);
    throw error;
  }
}


export default deleteData;
