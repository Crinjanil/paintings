const paintings = require('../data/paintingsData')

constgenerateNextId = () => {
	if (paintings.length === 0) return 1
	const maxId = Math.max(...paintings.map(painting => painting.id))
	returnmaxId + 1
}

const isIdUnique = id => {
	return !paintings.some(painting => painting.id === id)
}

module.exports = {
	generateNextId,
	isIdUnique,
}
