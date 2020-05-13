
module.exports = {
    entry: "./src/index.js",
    devServer: {
        contentBase: "./dist",
        hot: true
    },
    output: {
        filename: "main.js"
    }
}