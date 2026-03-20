/**
 * Getting random string
 * @const
 */
const randString = require("randomstring");
/**
 * @constructor
 * @param {string} name - Name of the event
 * @param {string} desc - Description of the event
 * @param {string} image - Image path for the event
 * @param {Date} startDateTime - Start date of the event
 * @param {number} durationInMinutes - Duration of the event in minutes
 * @param {boolean} isActive - Indicate the active status of the event
 * @param {number} capacity - Capacity of the event
 * @param {number} ticketsAvailable - Number of tickets available for the event
 * @param {string} categoryId - The category ID in which this event belongs to
 */
class Event {

    constructor(name, desc, image, startDateTime, durationInMinutes, isActive, capacity, ticketsAvail, categoryID) {
        this.name = name;
        this.desc = desc;
        this.startDateTime = new Date(startDateTime);
        this.durationInMinutes = durationInMinutes;
        this.isActive = isActive === 'on';
        this.image = 'events.jpg';
        this.capacity = capacity || 1000;
        this.ticketsAvail = ticketsAvail || capacity;
        this.categoryID = categoryID;
        this.id = this.generateId();
        this.endDateTime = this.calculateEndDateTime();
    }
    

    generateId() {
        const randomLetter = randString.generate({
            length : 2,
        });
        const randomDigits = Math.round(Math.random() * 10000);
        const id = "E"+randomLetter.toUpperCase()+"-"+randomDigits
        return id
    }

    calculateEndDateTime() {
        const startDateTime = new Date(this.startDateTime)
        const endDateTime = new Date(startDateTime.getTime() + this.durationInMinutes * 60000); 
        return endDateTime.toLocaleString();
    }
}

module.exports = Event;