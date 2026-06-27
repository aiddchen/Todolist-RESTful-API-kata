const { v4: uuidv4 } = require('uuid');

function add_todo(title) {
    return {
        'title': title,
        'id': uuidv4(),
    }
}


module.exports = {
    add_todo,
}