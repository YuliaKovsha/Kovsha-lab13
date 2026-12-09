const gulp = require('gulp');
const sass = require('gulp-sass')(require('sass'));
const concat = require('gulp-concat');
const cssnano = require('gulp-cssnano');
const uglify = require('gulp-uglify');
const rename = require('gulp-rename');

// 1. Обробка SCSS
function styles() {
    return gulp.src('src/scss/style.scss')
        .pipe(sass().on('error', sass.logError))
        .pipe(cssnano())
        .pipe(rename({ suffix: '.min' }))
        .pipe(gulp.dest('dist/css'));
}

// 2. Обробка JS
function scripts() {
    return gulp.src('src/js/*.js')
        .pipe(concat('main.js'))
        .pipe(uglify())
        .pipe(rename({ suffix: '.min' }))
        .pipe(gulp.dest('dist/js'));
}

// 3. Копіювання HTML
function html() {
    return gulp.src('index.html')
        .pipe(gulp.dest('dist'));
}

// 4. Копіювання картинок (ДОДАНО!)
function images() {
    return gulp.src('src/images/*')
        .pipe(gulp.dest('dist/images'));
}

// 5. Збірка
const build = gulp.parallel(styles, scripts, html, images);

exports.styles = styles;
exports.scripts = scripts;
exports.html = html;
exports.images = images;
exports.default = build;