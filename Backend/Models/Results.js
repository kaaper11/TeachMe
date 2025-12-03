const mongoose = require("mongoose");
const {Schema} = require("mongoose");

const resultSchema = new Schema({
    user: {type: Schema.Types.ObjectId, ref: "User"},
    lesson: {type: Schema.Types.ObjectId, ref: "Lesson"},
    passed: {type: Boolean, default: false},
    failed: {type: Number, default: 0}
})
module.exports = mongoose.model("Results", resultSchema);