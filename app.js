var createError = require('http-errors');
var express = require('express');
var path = require('path');
var cookieParser = require('cookie-parser');
var logger = require('morgan');

// --- mongoose と dotenv の読み込み ---
var mongoose = require('mongoose');
require('dotenv').config();

var indexRouter = require('./routes/index');
var usersRouter = require('./routes/users');
var yesnoRouter = require('./routes/yesno');

var app = express();

mongoose.connect(
  "mongodb://2301105030eq_db_user:o0qSVaJ5xv8zAcYj@ac-2sqc7yr-shard-00-00.cpg6myk.mongodb.net:27017,ac-2sqc7yr-shard-00-01.cpg6myk.mongodb.net:27017,ac-2sqc7yr-shard-00-02.cpg6myk.mongodb.net:27017/sample_db?ssl=true&replicaSet=atlas-13r59d-shard-0&authSource=admin&appName=my-app-db"
)

.then(() => {
  console.log('MongoDB に正常に接続しました');
})
.catch(function(err) {
    console.error('MongoDB 接続エラー:', err);
});

// --- スキーマとモデルの定義（sample_db の notes コレクション） ---
var noteSchema = new mongoose.Schema({
    name: String,
    tel: String,
    note: String
});
var Note = mongoose.model('Note', noteSchema, 'notes');

// view engine setup
app.set('views', path.join(__dirname, 'views'));
app.set('view engine', 'jade');

app.use(logger('dev'));
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());
app.use(express.static(path.join(__dirname, 'public')));

app.use('/', indexRouter);
app.use('/users', usersRouter);
app.use('/yesno', yesnoRouter);

// --- /api/notes データ取得用APIエンドポイント ---
app.get('/api/notes', async function(req, res) {
    try {
        var notes = await Note.find();

        console.log("取得件数:", notes.length);
        console.log(notes);

        res.json(notes);
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: err.message });
    }
});

// catch 404 and forward to error handler
app.use(function(req, res, next) {
  next(createError(404));
});

// error handler
app.use(function(err, req, res, next) {
  // set locals, only providing error in development
  res.locals.message = err.message;
  res.locals.error = req.app.get('env') === 'development' ? err : {};

  // render the error page
  res.status(err.status || 500);
  res.render('error');
});

// --- エクスポートは必ずファイルのいちばん最後に置く ---
module.exports = app;