import mongoose from "mongoose";

const vlogSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true,
      maxlength: 150,
    },

    description: {
      type: String,
      trim: true,
      maxlength: 5000,
      default: "",
    },

    tags: {
      type: [{
        type: String,
        trim: true,
        lowercase: true,
        maxlength: 30,
      }],
      default: [],
      validate: {
        validator: (tags) => tags.length <= 10,
        message: "A vlog can have at most 10 tags",
      },
    },

    author: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true,
    },
    duration: {
      type: Number,
      required: true,
      min: 0
    },

    width: {
      type: Number,
      required: true,
      min: 1
    },

    height: {
      type: Number,
      required: true,
      min: 1
    },
  },
  {
    timestamps: true,
  }
);

export default mongoose.model("Vlog", vlogSchema);
