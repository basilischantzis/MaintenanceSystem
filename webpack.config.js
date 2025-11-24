const path = require( 'path' );
const webpack = require( 'webpack' );
const MiniCssExtractPlugin = require("mini-css-extract-plugin");

module.exports = ( env, options ) => {
	return {
		entry: './app.js',

		output: {
			path: path.resolve( __dirname, 'build' ),
			filename: 'app.js',
		},
        mode:'production',

        target: "node", // Or "async-node"
        //mode: "production" /* or "development", or "none" */
		//devtool: 'cheap-eval-source-map',
        resolve: {
            modules: ['node_modules', 'models'],
            fullySpecified: false,
            fallback: {
              "fs": false,
              "tls": false,
              "net": false,
              "path": false,
              "zlib": false,
              "http": false,
              "https": false,
              "stream": false,
              "util": false,
              "array-flatten": false,
              "lodash" : false,
              "validator" : false,
              "debug" : false,
              "inflection" : false,
              "uuid" : false,
              "retry-as-promised" : false,
              //"crypto": false,
              "sequelize":require.resolve("sequelize"),
              "nodemailer-shared":require.resolve("nodemailer-shared"),
              "methods":require.resolve("methods"),
              "querystring": require.resolve("querystring-es3"),
              "express": require.resolve("express"),
              "moment": require.resolve("moment"),
              "bcryptjs": require.resolve("bcryptjs"),
              "nodemailer": require.resolve("nodemailer"),
              "nodemailer-smtp-transport": require.resolve("nodemailer-smtp-transport"),
              "events": require.resolve("events/"),
              "url": require.resolve("url/"),
              "express-session": require.resolve("express-session"),
              "express-handlebars": require.resolve("express-handlebars"),
              "body-parser": require.resolve("body-parser"),
              "multer": require.resolve("multer"),
              "path": require.resolve("path-browserify"),
              "crypto": require.resolve("crypto-browserify"),
              "stream": require.resolve("stream-browserify"),
			  "mysql2": require.resolve("mysql2"),
              "crypto-browserify": require.resolve('crypto-browserify'), //if you want to use this module also don't forget npm i crypto-browserify 
            } 
          },
		module: {
			rules: [
				{
					test: /\.jsx$|\.es6$|\.js$/,
					use: {
						loader: 'babel-loader',
						options: {
                            presets: [
                                ['@babel/preset-env', { targets: "defaults" }]
                              ]
						}
					},
					exclude: /(node_modules|bower_components)/
				},
				{
					test: /\.css$/,
					use: [
						MiniCssExtractPlugin.loader,
						{
							loader: 'css-loader',
							options: {
								importLoaders: 1,
								minimize: ( options.mode == 'production' ? true : false ),
								sourceMap: true,
							}
						},
						{
							loader: 'postcss-loader',
							options: {
								plugins: [ require( 'autoprefixer' ) ]
							}
						},
					],
				},
				{
					test: /\.(png|jpg|gif)$/,
					use: [
						{
							loader: 'file-loader',
							options: {
								name: '[name].[ext]',
								outputPath: 'images/'
							}
						}
					]
				},
			],
		},
       
		plugins: [
			new MiniCssExtractPlugin({
				filename: 'style.css',
				chunkFilename: '[id].css'
			})
		],

	}
};