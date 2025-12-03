const mongoose = require("mongoose");
const {Schema} = require("mongoose");

const oneLessonSchema = new Schema({
    content: {
        type: mongoose.Schema.Types.Mixed,
        required: true
    }
})

module.exports = mongoose.model("OneLesson", oneLessonSchema)