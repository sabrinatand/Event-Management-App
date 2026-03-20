const { create } = require("domain");
const randString = require("randomstring");

class Category {
    constructor(id, name, description, image, createdAt) {
        this.id = this.generateId2();
        this.name = name;
        this.description = description;
        this.image = image;
        this.createdAt = this.date();
    }

    generateId2() {
        const randomLetter = randString.generate({
            length : 2,
        });
        const randomDigits = Math.round(Math.random() * 10000);
        return ("C"+randomLetter.toUpperCase()+"-"+randomDigits);  
    }
    
    date(){
        const createdAt = new Date(); 
        return `${createdAt.toLocaleDateString("en-GB")} ${createdAt.toLocaleTimeString("en-US", { hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: true })}`;
    }

}


module.exports = Category;