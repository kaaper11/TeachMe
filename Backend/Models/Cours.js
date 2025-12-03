const mongoose = require("mongoose");
const {Schema} = require("mongoose");

const courseSchema = new Schema({
    name: {type: String, required: true},
    description: {type: String, required: true},
    lessons: [{type: Schema.Types.ObjectId, ref: "Lesson", default: null}]
})

module.exports = mongoose.model("Cours", courseSchema);