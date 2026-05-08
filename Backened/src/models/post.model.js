import mongoose from "mongoose";

const postSchema = new mongoose.Schema(
  {
    image: {
      type: String,
      required: [true, "Image URL is required"],
    },
    caption: {
      type: String,
      trim: true, // Removes accidental extra spaces
      maxlength: [500, "Caption cannot exceed 500 characters"],
    },
    // Optional: Reference to the User who created the post
    /*
    author: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User"
    }
    */
  },
  { 
    timestamps: true // Automatically adds createdAt and updatedAt
  }
);

export const postModel = mongoose.model("Post", postSchema);