const User = require('../models/Users')
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const middleware = require("../middlewares/authMiddleware.js");
const err = require("jsonwebtoken/lib/JsonWebTokenError");
const router = require("express").Router();
const Cours = require("../models/Cours");
const Lessons = require("../models/Lessons");
const OneLesson = require("../models/OneLesson");
const Results = require("../models/Results");


router.post("/addcourse", middleware, async (req, res) => {
    const {name, description} = req.body;

    if (!name || !description ) {
        return res.status(400).json("All fields are required");
    }
    try{
        const newCourse = new Cours({name, description});
        await newCourse.save();

        return res.status(201).json("Successfully added!");
    }catch(err){
        return res.status(500).json(err);
    }
})

router.get("/show", middleware, async (req, res) => {
    try {
      const courses =   await Cours.find();
        return res.status(200).json(courses)
    }catch(err){
        return res.status(500).json(err);
    }
})

router.post("/addlesson", middleware, async (req, res) => {
    const {name, description} = req.body;
    const id = req.query.id;

    if (!name || !description) {
        return res.status(400).json("All fields are required");
    }

    try{
        const lesson = new Lessons({name, description});
        await lesson.save();

        await Cours.findByIdAndUpdate(id, { $push: { lessons: lesson } });
        console.log("tott"+ id)

        return res.status(201).json("Successfully added!");

    }catch(err){
        return res.status(500).json(err);
    }
})

router.get("/showlessons", middleware, async (req, res) => {
    const id = req.query.id;
    console.log(id)

    try{
        const lessons = await Cours.findById(id).populate("lessons");
        return res.status(200).json(lessons);
    }catch(err){
        return res.status(500).json(err);
    }
})

router.post("/contentkine", middleware, async (req, res) => {
    const id = req.query.id;
    const {content} = req.body;
    if (!content) {
        return res.status(400).json("All fields are required");
    }
    try {
        const kine = new OneLesson({content});
        await kine.save();

        await Lessons.findByIdAndUpdate(id, { kinestetyk: kine._id } );

        return res.status(201).json("Successfully added!");

    }catch(err){
        return res.status(500).json(err);
    }
})

router.post("/contentwzrok", middleware, async (req, res) => {
    const id = req.query.id;
    const {content} = req.body;
    if (!content) {
        return res.status(400).json("All fields are required");
    }
    try {
        const kine = new OneLesson({content});
        await kine.save();

        await Lessons.findByIdAndUpdate(id, { wzrokowiec: kine._id } );

        return res.status(201).json("Successfully added!");

    }catch(err){
        return res.status(500).json(err);
    }
})

router.post("/contentsluch", middleware, async (req, res) => {
    const id = req.query.id;
    const {content} = req.body;
    if (!content) {
        return res.status(400).json("All fields are required");
    }
    try {
        const kine = new OneLesson({content});
        await kine.save();

        await Lessons.findByIdAndUpdate(id, { sluchowiec: kine._id  });

        return res.status(201).json("Successfully added!");

    }catch(err){
        return res.status(500).json(err);
    }
})

router.get('/about', middleware, async (req, res) => {
    const id = req.query.id;

    try {
        const tot = await Cours.findById(id);

        return res.status(200).json(tot);
    }catch (er){
        return res.status(500).json(err);
    }
})
router.get("/lessoninfo", middleware, async (req, res) => {
    const id = req.query.id;

    try {
        const abc = await Lessons.findById(id);
        return res.status(200).json(abc);
    }catch(err){
        return res.status(500).json(err);
    }
})

router.get("/vaclesson", middleware, async (req, res) => {
    const id = req.query.id;
    const what = req.user.vac;

    try {
        if (what === 'słuchowiec') {
            const conetent = await Lessons.findById(id).populate('sluchowiec');
            return res.status(200).json(conetent.sluchowiec?.content);
        } else if (what === 'wzrokowiec') {
            const conetent = await Lessons.findById(id).populate('wzrokowiec');
            return res.status(200).json(conetent.wzrokowiec?.content);
        } else {
            const conetent = await Lessons.findById(id).populate('kinestetyk');
            return res.status(200).json(conetent.kinestetyk?.content);
        }
    } catch (err) {
        console.error(err);
        return res.status(500).json({ error: "Internal Server Error" });
    }
});

router.put("/addtest", middleware, async (req, res) => {
    const id = req.query.id;
    const {test} = req.body;

    try {
        await Lessons.findByIdAndUpdate(id,{test: test});
        return res.status(200).json({message: "Successfully added!"});
    }catch(err){
        return res.status(500).json(err);
    }
})

router.get('/gettest', middleware, async (req, res) => {
    const id = req.query.id;

    try {
        const response =  await Lessons.findById(id);
        return res.status(200).json(response);
    }catch (error) {
        return res.status(500).json({error: "Internal Server Error"});
    }
})

router.get('/cheek', middleware, async (req, res) => {
    const id = req.query.id;

    try {
        const response = await Results.findOne({user: req.user.userId, lesson: id});

        return res.status(200).json(response);
    }catch(err){
        return res.status(500).json(err);
    }
})

router.post('/newresult', middleware, async (req, res) => {
    const id = req.query.id;

    try {
        const resu = new Results({user: req.user.userId, lesson: id});
        await resu.save();
        return res.status(200).json({message: "Successfully added!"});
    }catch (error) {
        return res.status(500).json(err);
    }
})

router.put('/updateresult', middleware, async (req, res) => {
    const id = req.query.id;
    const {points, length} = req.body;
    console.log(points + "siema "+ length);
    try {
        if (points > length*0.7){
            await Results.findOneAndUpdate({user: req.user.userId, lesson: id}, {passed: true});
        }else {
            const fai = await Results.findOne({user: req.user.userId, lesson: id});
            await Results.findOneAndUpdate({user: req.user.userId, lesson: id} , {failed: fai.failed+1});
        }
        return res.status(200).json({message: "Successfully updated!"});
    }catch (e){
        return res.status(500).json(e);
    }
})

router.put('/editvac', middleware, async (req, res) => {
    const {jaki} = req.body;
    try{
        await User.findByIdAndUpdate(req.user.userId, {vac: jaki})
        const user = await User.findById(req.user.userId);
        const token_Access = jwt.sign({
                userId: req.user.userId, role: user.role, vac: user.vac
            },
            process.env.JWT_SECRET,
            {expiresIn: "7d"}
        )

        return res.status(200).json({token: token_Access});
    }catch (e){
        return res.status(500).json(e);
    }
})

router.get('/getres', middleware, async (req, res) => {
    try{
        const results = await Results.find({user: req.user.userId})
        return res.status(200).json(results);
    }catch(err){
        return res.status(500).json(err);
    }
})

module.exports = router;