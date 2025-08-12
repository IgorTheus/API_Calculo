module.exports = (req, res, next) => {
    const numeros = req.body?.numeros;

    if (!Array.isArray(numeros) || numeros.length === 0) {
        return res.status(400).json({ error: 'O campo "numeros" deve ser um array não vazio.' });
    }

    if (!numeros.every(n => typeof n === 'number')) { 
        return res.status(400).json({ error: 'Todos os elementos do array "numeros" devem ser números.' });
    }

    next();
};