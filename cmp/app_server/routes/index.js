var express = require('express');
var router = express.Router();

/* GET home page. */
router.get('/', function(req, res, next) {
  res.render('index', { title:' The campus market place application' });
});
router.get('/abt', function(req, res, next) {
  res.render('index', { title:'This application is about textbooks and supplies exchange' });
});
router.get('/sup', function(req, res, next) {
  res.render('index', { title:'You can buy textbooks and supplies' });
});
router.get('/rev', function(req, res, next) {
  res.render('index', { title:'Review page is provided' });
});


module.exports = router;
