/*
 * ATTENTION: The "eval" devtool has been used (maybe by default in mode: "development").
 * This devtool is neither made for production nor for readable output files.
 * It uses "eval()" calls to create a separate source file in the browser devtools.
 * If you are trying to read the output file, select a different devtool (https://webpack.js.org/configuration/devtool/)
 * or disable the default devtool with "devtool: false".
 * If you are looking for production-ready output files, see mode: "production" (https://webpack.js.org/configuration/mode/).
 */
/******/ (() => { // webpackBootstrap
/******/ 	"use strict";
/******/ 	var __webpack_modules__ = ({

/***/ "./src/Bloczek.ts":
/*!************************!*\
  !*** ./src/Bloczek.ts ***!
  \************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

eval("__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   \"default\": () => (__WEBPACK_DEFAULT_EXPORT__)\n/* harmony export */ });\nvar Bloczek = /** @class */ (function () {\n    function Bloczek(x, y) {\n        this.spritePosition = { x: -100, y: -100 };\n        this.x = x;\n        this.y = y;\n        this.selected = false;\n        var canvas = document.createElement('canvas');\n        this.canvas = canvas;\n        canvas.style.position = 'absolute';\n        canvas.style.left = \"\".concat(x * 50, \"px\");\n        canvas.style.top = \"\".concat(y * 50, \"px\");\n        canvas.style.border = '1px solid black';\n        canvas.width = 50;\n        canvas.height = 50;\n        this.ctx = canvas.getContext('2d');\n        this.draw(this.spritePosition);\n        document.getElementById('plansza').appendChild(canvas);\n    }\n    Bloczek.prototype.draw = function (spritePosition) {\n        var _this = this;\n        var img = new Image();\n        img.src = Bloczek.spriteSheet;\n        img.onload = function () {\n            _this.ctx.drawImage(img, spritePosition.x, spritePosition.y, 48, 48, 0, 0, 50, 50);\n        };\n    };\n    Bloczek.prototype.select = function () {\n        this.ctx.save();\n        this.ctx.clearRect(0, 0, 50, 50);\n        this.ctx.globalAlpha = 0.5;\n        this.ctx.fillStyle = 'gray';\n        this.draw(this.spritePosition);\n        this.ctx.fillRect(0, 0, 50, 50);\n    };\n    Bloczek.prototype.unselect = function () {\n        this.ctx.restore();\n        this.ctx.globalAlpha = 1;\n        this.ctx.clearRect(0, 0, 50, 50);\n        this.draw(this.spritePosition);\n    };\n    Bloczek.spriteSheet = 'sprites.png';\n    return Bloczek;\n}());\n/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (Bloczek);\n\n\n//# sourceURL=webpack://mapgen-gruby/./src/Bloczek.ts?");

/***/ }),

/***/ "./src/Plansza.ts":
/*!************************!*\
  !*** ./src/Plansza.ts ***!
  \************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

eval("__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   \"default\": () => (__WEBPACK_DEFAULT_EXPORT__)\n/* harmony export */ });\n/* harmony import */ var _Bloczek__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./Bloczek */ \"./src/Bloczek.ts\");\nvar __spreadArray = (undefined && undefined.__spreadArray) || function (to, from, pack) {\n    if (pack || arguments.length === 2) for (var i = 0, l = from.length, ar; i < l; i++) {\n        if (ar || !(i in from)) {\n            if (!ar) ar = Array.prototype.slice.call(from, 0, i);\n            ar[i] = from[i];\n        }\n    }\n    return to.concat(ar || Array.prototype.slice.call(from));\n};\n\n/**\n* Klasa Plansza\n* @class\n* @constructor\n* @description - plansza zawiera bloczki i obsługuje zaznaczanie bloczków\n* @todo zrobic dobrze lepiej\n*/\nvar Plansza = /** @class */ (function () {\n    function Plansza() {\n        var _this = this;\n        this.bloczki = [];\n        this.selected = [];\n        this.ctrl = false;\n        this.automat = true;\n        this.spritePosition = { x: 0, y: 0 };\n        for (var i = 0; i < 30; i++) {\n            var _loop_1 = function (j) {\n                var bloczek = new _Bloczek__WEBPACK_IMPORTED_MODULE_0__[\"default\"](i, j);\n                bloczek.canvas.addEventListener('mousedown', function (e) {\n                    _this.ctrl = e.ctrlKey;\n                    _this.last = bloczek;\n                });\n                bloczek.canvas.addEventListener('mouseup', function (e) {\n                    _this.ctrl = e.ctrlKey;\n                    _this.select(bloczek);\n                    _this.last = null;\n                    _this.updateZaznaczenie(e);\n                });\n                this_1.bloczki.push(bloczek);\n            };\n            var this_1 = this;\n            for (var j = 0; j < 30; j++) {\n                _loop_1(j);\n            }\n        }\n    }\n    /**\n    * @param e - the mouse event\n    * @returns void\n    * @description - updates the zaznaczenie overlay\n    * if the last bloczek is not set it will hide the overlay\n    * @todo - refactor the function to be more readable\n    */\n    Plansza.prototype.updateZaznaczenie = function (e) {\n        if (!this.last) {\n            document.getElementById('zaznacz').style.display = 'none';\n            return;\n        }\n        // get the x and y of the bloczek, multiply by 50 so its the actual coordinates on screen adjust for scrolll and get the dimensions \n        var x = Math.min(this.last.x, Math.floor(e.clientX / 50) + window.scrollX / 50);\n        var y = Math.min(this.last.y, Math.floor(e.clientY / 50) + window.scrollY / 50);\n        var mx = Math.max(this.last.x, Math.floor(e.clientX / 50) + window.scrollX / 50);\n        var my = Math.max(this.last.y, Math.floor(e.clientY / 50) + window.scrollY / 50);\n        var width = mx - x + 1;\n        var height = my - y + 1;\n        var overlay = document.getElementById('zaznacz');\n        overlay.style.position = 'absolute';\n        overlay.style.display = 'block';\n        overlay.style.backgroundColor = 'yellow';\n        overlay.style.opacity = '0.5';\n        overlay.style.zIndex = '100';\n        overlay.style.pointerEvents = 'none';\n        overlay.style.left = \"\".concat(x * 50, \"px\");\n        overlay.style.top = \"\".concat(y * 50, \"px\");\n        overlay.style.width = \"\".concat(width * 50, \"px\");\n        overlay.style.height = \"\".concat(height * 50, \"px\");\n    };\n    /**\n    * @param spritePosition - the sprite position to change to\n    * @returns void\n    * @description - changes the sprite position of the selected bloczki\n    * if automat is true it will select the next bloczek to the right of the last selected bloczek\n    */\n    Plansza.prototype.changeSprites = function (spritePosition) {\n        this.spritePosition = spritePosition;\n        // automatyczne selectowanie ostatniego prawego dolnego\n        var ostatni = this.selected.sort(function (a, b) { return a.x - b.x; }).sort(function (a, b) { return a.y - b.y; })[this.selected.length - 1];\n        var next = this.bloczki.find(function (b) { return b.x === ostatni.x + 1 && b.y === ostatni.y; });\n        if (!next) {\n            next = this.bloczki.find(function (b) { return b.x === 0 && b.y === ostatni.y + 1; });\n        }\n        // check if ostatni is at the edge if it is wrap around\n        this.selected.forEach(function (b) {\n            b.spritePosition = spritePosition;\n            b.draw(spritePosition);\n            b.unselect();\n        });\n        this.selected = [];\n        if (this.automat) {\n            next.select();\n            this.selected = [next];\n        }\n    };\n    /**\n    * @param bloczek - the bloczek to select\n    * @returns void\n    * @description - selects the bloczek and appends it to the selected array\n    */\n    Plansza.prototype.select = function (bloczek) {\n        var bloczekX = bloczek.x;\n        var bloczekY = bloczek.y;\n        var lastX = this.last.x;\n        var lastY = this.last.y;\n        var x = Math.min(bloczekX, lastX);\n        var y = Math.min(bloczekY, lastY);\n        var width = Math.abs(bloczekX - lastX) + 1;\n        var height = Math.abs(bloczekY - lastY) + 1;\n        var selected = this.bloczki.filter(function (b) { return b.x >= x && b.x < x + width && b.y >= y && b.y < y + height; });\n        // check if the bloczek is the same\n        if (this.ctrl && this.selected.includes(bloczek)) {\n            this.selected = this.selected.filter(function (b) { return b !== bloczek; });\n            bloczek.unselect();\n            return;\n        }\n        this.selected.forEach(function (b) { return b.unselect(); });\n        this.selected = this.ctrl ? __spreadArray(__spreadArray([], this.selected, true), selected, true) : selected;\n        this.selected.forEach(function (b) { return b.select(); });\n    };\n    return Plansza;\n}());\n/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (Plansza);\n\n\n//# sourceURL=webpack://mapgen-gruby/./src/Plansza.ts?");

/***/ }),

/***/ "./src/Zapis.ts":
/*!**********************!*\
  !*** ./src/Zapis.ts ***!
  \**********************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

eval("__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   \"default\": () => (__WEBPACK_DEFAULT_EXPORT__)\n/* harmony export */ });\nvar __awaiter = (undefined && undefined.__awaiter) || function (thisArg, _arguments, P, generator) {\n    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }\n    return new (P || (P = Promise))(function (resolve, reject) {\n        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }\n        function rejected(value) { try { step(generator[\"throw\"](value)); } catch (e) { reject(e); } }\n        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }\n        step((generator = generator.apply(thisArg, _arguments || [])).next());\n    });\n};\nvar __generator = (undefined && undefined.__generator) || function (thisArg, body) {\n    var _ = { label: 0, sent: function() { if (t[0] & 1) throw t[1]; return t[1]; }, trys: [], ops: [] }, f, y, t, g;\n    return g = { next: verb(0), \"throw\": verb(1), \"return\": verb(2) }, typeof Symbol === \"function\" && (g[Symbol.iterator] = function() { return this; }), g;\n    function verb(n) { return function (v) { return step([n, v]); }; }\n    function step(op) {\n        if (f) throw new TypeError(\"Generator is already executing.\");\n        while (g && (g = 0, op[0] && (_ = 0)), _) try {\n            if (f = 1, y && (t = op[0] & 2 ? y[\"return\"] : op[0] ? y[\"throw\"] || ((t = y[\"return\"]) && t.call(y), 0) : y.next) && !(t = t.call(y, op[1])).done) return t;\n            if (y = 0, t) op = [op[0] & 2, t.value];\n            switch (op[0]) {\n                case 0: case 1: t = op; break;\n                case 4: _.label++; return { value: op[1], done: false };\n                case 5: _.label++; y = op[1]; op = [0]; continue;\n                case 7: op = _.ops.pop(); _.trys.pop(); continue;\n                default:\n                    if (!(t = _.trys, t = t.length > 0 && t[t.length - 1]) && (op[0] === 6 || op[0] === 2)) { _ = 0; continue; }\n                    if (op[0] === 3 && (!t || (op[1] > t[0] && op[1] < t[3]))) { _.label = op[1]; break; }\n                    if (op[0] === 6 && _.label < t[1]) { _.label = t[1]; t = op; break; }\n                    if (t && _.label < t[2]) { _.label = t[2]; _.ops.push(op); break; }\n                    if (t[2]) _.ops.pop();\n                    _.trys.pop(); continue;\n            }\n            op = body.call(thisArg, _);\n        } catch (e) { op = [6, e]; y = 0; } finally { f = t = 0; }\n        if (op[0] & 5) throw op[1]; return { value: op[0] ? op[1] : void 0, done: true };\n    }\n};\nvar Zapis = /** @class */ (function () {\n    function Zapis(plansza) {\n        var _this = this;\n        this.plansza = plansza;\n        document.getElementById('zapisz').addEventListener('click', function () {\n            _this.save();\n        });\n        document.getElementById('wczytaj').addEventListener('click', function () {\n            _this.load();\n        });\n    }\n    Zapis.prototype.save = function () {\n        var data = this.plansza.bloczki.map(function (b) {\n            return {\n                x: b.x,\n                y: b.y,\n                selected: b.spritePosition\n            };\n        });\n        var blob = new Blob([JSON.stringify(data)], { type: 'application/json' });\n        var url = URL.createObjectURL(blob);\n        var a = document.createElement('a');\n        a.href = url;\n        a.download = 'plansza.json';\n        a.click();\n    };\n    Zapis.prototype.load = function () {\n        var _this = this;\n        var input = document.createElement('input');\n        input.type = 'file';\n        input.accept = 'application/json';\n        input.click();\n        input.addEventListener('change', function () { return __awaiter(_this, void 0, void 0, function () {\n            var file, text, data;\n            return __generator(this, function (_a) {\n                switch (_a.label) {\n                    case 0:\n                        file = input.files[0];\n                        return [4 /*yield*/, file.text()];\n                    case 1:\n                        text = _a.sent();\n                        data = JSON.parse(text);\n                        // clear the boaord\n                        this.plansza.bloczki.forEach(function (b) {\n                            b.unselect();\n                            b.spritePosition = { x: -100, y: -100 };\n                            b.draw({ x: -100, y: -100 });\n                        });\n                        this.plansza.bloczki.forEach(function (b) {\n                            var d = data.find(function (d) { return d.x === b.x && d.y === b.y; });\n                            if (d) {\n                                b.spritePosition = d.selected;\n                                b.draw(d.selected);\n                            }\n                        });\n                        return [2 /*return*/];\n                }\n            });\n        }); });\n    };\n    return Zapis;\n}());\n/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (Zapis);\n\n\n//# sourceURL=webpack://mapgen-gruby/./src/Zapis.ts?");

/***/ }),

/***/ "./src/app.ts":
/*!********************!*\
  !*** ./src/app.ts ***!
  \********************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

eval("__webpack_require__.r(__webpack_exports__);\n/* harmony import */ var _Zapis__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./Zapis */ \"./src/Zapis.ts\");\n/* harmony import */ var _Bloczek__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./Bloczek */ \"./src/Bloczek.ts\");\n/* harmony import */ var _Plansza__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./Plansza */ \"./src/Plansza.ts\");\n/**\n* @file app.ts\n* @summary Main file for the application\n* @description This file contains the main logic for the application\n* @version 1.0.0\n*/\n/**\n  * Klasa Sprite\n  * @implements Spritee\n  * @class\n  * @constructor\n  */\nvar Sprite = /** @class */ (function () {\n    function Sprite(x, y) {\n        this.x = x * 48;\n        this.y = y * 48;\n        var canvas = document.createElement('canvas');\n        this.canvas = canvas;\n        canvas.style.position = 'absolute';\n        canvas.style.left = \"\".concat(x * 50, \"px\");\n        canvas.style.top = \"\".concat(y * 50, \"px\");\n        canvas.style.border = '1px solid black';\n        canvas.width = 50;\n        canvas.height = 50;\n        this.ctx = canvas.getContext('2d');\n        this.draw();\n        document.getElementById('sprite').appendChild(canvas);\n    }\n    Sprite.prototype.draw = function () {\n        var _this = this;\n        var img = new Image();\n        img.src = _Bloczek__WEBPACK_IMPORTED_MODULE_0__[\"default\"].spriteSheet;\n        img.onload = function () {\n            _this.ctx.drawImage(img, _this.x, _this.y, 50, 50, 0, 0, 50, 50);\n        };\n    };\n    return Sprite;\n}());\nvar SpriteHandler = /** @class */ (function () {\n    function SpriteHandler(plansza) {\n        var _loop_1 = function (i) {\n            var _loop_2 = function (j) {\n                var sprite = new Sprite(i, j);\n                sprite.canvas.addEventListener('click', function () {\n                    plansza.changeSprites({ x: i * 48, y: j * 48 });\n                });\n            };\n            for (var j = 0; j < 20; j++) {\n                _loop_2(j);\n            }\n        };\n        // 32 by 20 48 by 48 each \n        for (var i = 0; i < 32; i++) {\n            _loop_1(i);\n        }\n    }\n    return SpriteHandler;\n}());\n\n\n\nvar plansza = new _Plansza__WEBPACK_IMPORTED_MODULE_2__[\"default\"]();\ndocument.addEventListener('keydown', function (e) {\n    if (e.key === 'Delete') {\n        plansza.selected.forEach(function (b) {\n            b.unselect();\n        });\n        plansza.selected = [];\n    }\n});\ndocument.addEventListener('mousemove', function (e) {\n    plansza.updateZaznaczenie(e);\n});\nvar spriteHandler = new SpriteHandler(plansza);\nvar zapis = new _Zapis__WEBPACK_IMPORTED_MODULE_1__[\"default\"](plansza);\n\n\n//# sourceURL=webpack://mapgen-gruby/./src/app.ts?");

/***/ })

/******/ 	});
/************************************************************************/
/******/ 	// The module cache
/******/ 	var __webpack_module_cache__ = {};
/******/ 	
/******/ 	// The require function
/******/ 	function __webpack_require__(moduleId) {
/******/ 		// Check if module is in cache
/******/ 		var cachedModule = __webpack_module_cache__[moduleId];
/******/ 		if (cachedModule !== undefined) {
/******/ 			return cachedModule.exports;
/******/ 		}
/******/ 		// Create a new module (and put it into the cache)
/******/ 		var module = __webpack_module_cache__[moduleId] = {
/******/ 			// no module.id needed
/******/ 			// no module.loaded needed
/******/ 			exports: {}
/******/ 		};
/******/ 	
/******/ 		// Execute the module function
/******/ 		__webpack_modules__[moduleId](module, module.exports, __webpack_require__);
/******/ 	
/******/ 		// Return the exports of the module
/******/ 		return module.exports;
/******/ 	}
/******/ 	
/************************************************************************/
/******/ 	/* webpack/runtime/define property getters */
/******/ 	(() => {
/******/ 		// define getter functions for harmony exports
/******/ 		__webpack_require__.d = (exports, definition) => {
/******/ 			for(var key in definition) {
/******/ 				if(__webpack_require__.o(definition, key) && !__webpack_require__.o(exports, key)) {
/******/ 					Object.defineProperty(exports, key, { enumerable: true, get: definition[key] });
/******/ 				}
/******/ 			}
/******/ 		};
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/hasOwnProperty shorthand */
/******/ 	(() => {
/******/ 		__webpack_require__.o = (obj, prop) => (Object.prototype.hasOwnProperty.call(obj, prop))
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/make namespace object */
/******/ 	(() => {
/******/ 		// define __esModule on exports
/******/ 		__webpack_require__.r = (exports) => {
/******/ 			if(typeof Symbol !== 'undefined' && Symbol.toStringTag) {
/******/ 				Object.defineProperty(exports, Symbol.toStringTag, { value: 'Module' });
/******/ 			}
/******/ 			Object.defineProperty(exports, '__esModule', { value: true });
/******/ 		};
/******/ 	})();
/******/ 	
/************************************************************************/
/******/ 	
/******/ 	// startup
/******/ 	// Load entry module and return exports
/******/ 	// This entry module can't be inlined because the eval devtool is used.
/******/ 	var __webpack_exports__ = __webpack_require__("./src/app.ts");
/******/ 	
/******/ })()
;