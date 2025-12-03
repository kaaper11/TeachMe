const mongoose = require("mongoose");
const {Schema} = require("mongoose");

const lessonSchema = new Schema({
    name: {type: String, required: true},
    description: {type: String, required: true},
    kinestetyk: {type: mongoose.Schema.Types.ObjectId, ref: "OneLesson", required: false},
    wzrokowiec: {type: mongoose.Schema.Types.ObjectId, ref: "OneLesson", required: false},
    sluchowiec: {type: mongoose.Schema.Types.ObjectId, ref: "OneLesson", required: false},
    test: [{question: {type: String}, a:{type:String}, b:{type:String}, c:{type:String}, correct:{type:String}}]

})

module.exports = mongoose.model("Lesson", lessonSchema);