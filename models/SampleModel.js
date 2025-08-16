const mongoose = require("mongoose");
const SampleSchema = mongoose.Schema(
  {
    //   project title is an example of a data field
    //  and how to structure a data field
    projectTitle: {
      type: String,
      required: false,
    },
  },

  {
    timestamps: true,
  }
);
module.exports = mongoose.model("Sample", SampleSchema);
