"use strict";
const express = require('express');
const session = require('express-session');
const path = require('path');
const exphbs = require('express-handlebars');
const Handlebars = require('handlebars');
const nodemailer = require('nodemailer');
const bodyParser = require('body-parser');
const multer = require('multer');
const DirName = require('./util/path');
const sequelize = require('./util/db');
//const upload=require('./util/upload')
const clinical_engineer = require('./models/clinical_engineer');
const spare_parts = require('./models/spare_part');
const department = require('./models/department');
const agent_supplier = require('./models/agent_supplier');
const manufacturer = require('./models/manufacturer');
const equipment = require('./models/equipment');
const work_order = require('./models/work_order');
const break_down = require('./models/break_down');
const exmaintenance = require('./models/exmaintenance');
const ppm_questions = require('./models/ppm_questions');
const ppm = require('./models/ppm');
const maintenance = require('./models/maintenance');
const homeController = require('./routes/main');
const addController = require('./routes/add');
const deleteController = require('./routes/delete');
const editController = require('./routes/edit');
const reportController = require('./routes/report');
var hbs = exphbs.create({});
hbs.handlebars.registerHelper('ifEquals', function (arg1, arg2, options) {
    return (arg1 == arg2) ? options.fn(this) : options.inverse(this);
});
const app = express();
app.use(bodyParser.urlencoded({ extended: false }));
app.use(session({ secret: 'anysecret', resave: true, saveUninitialized: true }));
const filestorage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, 'public/images');
    },
    filename: (req, file, cb) => {
        cb(null, Date.now() + file.originalname);
    }
});
//app.use(express.static(DirName+'/public/'));
app.use('/', express.static(path.join(__dirname, '/public/')));
app.engine('handlebars', exphbs.engine({ layoutsDir: 'views/layouts/', defaultLayout: 'main-layout', partialsDir: 'views/includes/' }));
app.set('view engine', 'handlebars');
app.set('views', 'views');
app.use(session({ secret: 'dssn', resave: true, saveUninitialized: true, cookie: { maxAge: 60000 } }));
// app.use(multer({dest:'images/'}).single('image'))
app.use(multer({ dest: 'public/images/', storage: filestorage }).any());
app.use(reportController);
app.use(editController);
app.use(deleteController);
app.use(addController);
app.use(homeController);
app.use((req, res) => {
    res.render('error', { layout: false, href: '/', pageTitle: '404 Error', message: '404  Sorry !!! Could Not Get This Page' });
});
ppm_questions.belongsTo(equipment, { foreignKey: 'EquipmentCode' });
equipment.hasOne(ppm_questions, { foreignKey: 'EquipmentCode' });
clinical_engineer.belongsTo(department);
department.hasMany(clinical_engineer);
work_order.belongsTo(clinical_engineer);
clinical_engineer.hasMany(work_order);
spare_parts.belongsTo(agent_supplier);
agent_supplier.hasMany(spare_parts);
equipment.belongsTo(agent_supplier);
agent_supplier.hasMany(equipment);
equipment.belongsTo(department);
department.hasMany(equipment);
work_order.belongsTo(equipment);
equipment.hasMany(work_order);
//break_down.belongsTo(equipment);
equipment.hasMany(work_order);
//equipment.hasMany(break_down);
//maintenance.belongsTo(work_order);
exmaintenance.belongsTo(equipment);
maintenance.belongsTo(equipment);
//equipment.hasMany(exmaintenance);
//work_order.hasMany(maintenance);
//dialy_inspection.belongsTo(equipment);
//equipment.hasMany(dialy_inspection);
//dialy_inspection.belongsTo(clinical_engineer);
//clinical_engineer.hasMany(dialy_inspection)
ppm.belongsTo(equipment);
equipment.hasMany(ppm);
ppm.belongsTo(clinical_engineer);
clinical_engineer.hasMany(ppm);
maintenance.belongsTo(clinical_engineer);
clinical_engineer.hasMany(maintenance);
//spare_parts.belongsTo(equipment)
//equipment.hasMany(spare_parts)
// synchronizing with database 
sequelize.sync()
    //sequelize.sync({force:true})
    .then(res => {
    app.listen(5000, () => {
        console.log('Running');
    });
})
    .catch(err => {
    console.log("err:", err);
});
