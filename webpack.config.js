const path = require('path');

const mode = process.env.NODE_ENV === 'production' ? 'production' : 'development';

module.exports = {
    mode,
    entry: ['./index.js'],
    resolve: {
        modules: ['node_modules'],
        extensions: ['.js'],
    },
};
