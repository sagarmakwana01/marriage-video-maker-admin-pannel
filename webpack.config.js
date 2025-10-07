const path = require('path');
module.exports = {
    mode: 'development', // or 'production' or 'none'
    entry: {
        index: './src/static/index.js',
        main: './src/static/main.js',
        home: './src/static/home.js',
        createWeddingFrames: './src/static/createWeddingFrames',
        createWeddingSticker: './src/static/createWeddingSticker.js',
        createWeddingGif: './src/static/createWeddingGif',
        createVideo: './src/static/createVideo',
    },
    output: {
        filename: '[name].bundle.js',
        path: path.resolve(__dirname, 'dist'),
        clean: true,
    },
    module: {
        rules: [{
            exclude: /node_modules/ 
        }]
    }
};

