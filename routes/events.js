/**
 * @author Sabrina Tandika <stan0236@student.monash.edu>
 */

/**
 * Express router providing user related routes
 * @require express
 */

/**
 * Express module
 * @let
 */
let express = require("express");

/**
 * Path route
 * @let
 */
let path = require("path");
let router2 = express.Router();

/**
 * db as Array
 * @let
 */
let db = [];

/**
 * Providing path root 
 */
pathRoot = '/Users/sabrinatandika/Documents/FIT2095/Project/assignment-1/';
router2.use(express.urlencoded({ extended: true }));

/**
 * Getting Event Class from events.js
 * @let
 */
let Event = require(`${pathRoot}` + `models/events`);

/**
 * Getting dbCategory array from category.js
 * @let
 */
let { dbCategory } = require(`${pathRoot}` + `routes/category`);
/**
 * Getting Category class from category.js
 * @const
 */
const Category = require("../models/category");

/**
 * @name post/add-events
 * @param{string}path
 */
router2.post('/sabrina/add-events', function(req, res) {
    let reqBody = req.body;
    let aEvent = new Event(reqBody.name, reqBody.desc, reqBody.image, reqBody.startDateTime, reqBody.durationInMinutes, reqBody.isActive, reqBody.capacity, reqBody.ticketsAvail, reqBody.categoryID);
    db.push(aEvent);
    res.redirect("/sabrina/events");
});

/**
 * @name get/add-events
 * @param{string}path
 */
router2.get("/sabrina/add-events", function(req, res) {
    res.render("event-add.html");
});

/**
 * @name get/events
 * @param{string}path
 */
router2.get("/sabrina/events", function(req, res) {
    res.render("event-list", {title:"List Events",event : db});
});
/**
 * @name get/sold-events
 * @param{string}path
 */
router2.get("/sabrina/sold-events", function(req, res) {
    //filter db into dbFiltered
    const dbFiltered = [];
    // Iterate through the db array and check for sold-out events
    for (let i = 0; i < db.length; i++) {
        if (parseInt(db[i].ticketsAvail) === 0) {
            dbFiltered.push(db[i]);
        }
    }
    res.render("event-list", {title: "Sold Events", event: dbFiltered});
});

/**
 * @name get/category
 * @param{string}path
 */
router2.get('/sabrina/category', function(req, res) {
    let category = [{
        id: "",
        name: "",
        description: "",
        image: "",
        createdAt: ""
    }];
    let event = [];
    res.render("category-detail.html", { event: event, category: category});
})

/**
 * @name get/category/:categoryID
 * @param{string}path
 */
router2.get('/sabrina/category/:categoryId', function(req, res) {
    const categoryId = req.params.categoryId;
    console.log("dbCategory:", dbCategory);
    const temp = [];
    const temp1 = [];

    for(let i = 0; i < db.length; i++) {
        if(db[i].categoryID === categoryId) {
            temp1.push(db[i]);
            break;
        }
    }
 
    for (let i = 0; i < dbCategory.length; i++) {
        if (dbCategory[i].id === categoryId) {
            console.log(dbCategory[i].id);
            temp.push(dbCategory[i]);
            console.log(temp);
            break; // Exit the loop once a match is found
        }
    }
    if(temp.length === 0) {
        res.send('Category not found');
    }
    res.render('category-detail', { title: 'Category Detail', category: temp , event: temp1});
});

/**
 * @name get/delete-events
 * @param{string}path
 */
router2.get("/sabrina/delete-events", function(req, res) {
    const id = req.query.id;

    if (!id) {
        res.render("event-delete.html");
    } else {
        for (let i = 0; i < db.length; i++) {
            if (db[i].id === id) {
                db.splice(i, 1);
                break;
            }
        }
        res.redirect("/sabrina/events");
    }
});

module.exports = {router2, db};