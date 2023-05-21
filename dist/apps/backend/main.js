/******/ (() => { // webpackBootstrap
/******/ 	"use strict";
/******/ 	var __webpack_modules__ = ([
/* 0 */,
/* 1 */
/***/ ((module) => {

module.exports = require("tslib");

/***/ }),
/* 2 */
/***/ ((module) => {

module.exports = require("express");

/***/ }),
/* 3 */
/***/ ((module) => {

module.exports = require("path");

/***/ }),
/* 4 */
/***/ ((__unused_webpack_module, exports, __webpack_require__) => {


Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.Fields = void 0;
const tslib_1 = __webpack_require__(1);
const mongoose_1 = tslib_1.__importDefault(__webpack_require__(5));
const Schema = mongoose_1.default.Schema;
const FieldsSchema = new Schema({
    fieldName: {
        type: String,
        required: true
    },
    id: {
        type: String,
        required: true
    },
    title: {
        type: String,
        required: true
    },
    createdAt: {
        type: Date,
        required: true
    },
    updatedAt: {
        type: Date,
        required: false
    },
    parentId: {
        type: String,
        required: false
    }
});
exports.Fields = mongoose_1.default.model('Fields', FieldsSchema);


/***/ }),
/* 5 */
/***/ ((module) => {

module.exports = require("mongoose");

/***/ }),
/* 6 */
/***/ ((module) => {

module.exports = require("cors");

/***/ })
/******/ 	]);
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
var __webpack_exports__ = {};
// This entry need to be wrapped in an IIFE because it need to be isolated against other modules in the chunk.
(() => {
var exports = __webpack_exports__;

/**
 * This is not a production server yet!
 * This is only a minimal backend to get started.
 */
Object.defineProperty(exports, "__esModule", ({ value: true }));
const tslib_1 = __webpack_require__(1);
const express_1 = tslib_1.__importDefault(__webpack_require__(2));
const path = tslib_1.__importStar(__webpack_require__(3));
const fields_1 = __webpack_require__(4);
const mongoose_1 = tslib_1.__importDefault(__webpack_require__(5));
const cors_1 = tslib_1.__importDefault(__webpack_require__(6));
const app = (0, express_1.default)();
app.use("/assets", express_1.default.static(path.join(__dirname, "assets")));
app.use((0, cors_1.default)({
    origin: ["http://localhost:4200"],
    credentials: true,
}));
app.get("/api/getAutoComplete", ({ query }, res) => tslib_1.__awaiter(void 0, void 0, void 0, function* () {
    try {
        const fields = yield fields_1.Fields.find({
            title: { $regex: new RegExp(query.field) },
        });
        const fieldsCopy = fields.slice(0, 10);
        const result = [];
        for (const field of fieldsCopy) {
            if (field.fieldName === "neighborhood") {
                const city = yield fields_1.Fields.findOne({
                    fieldName: "city",
                    id: "" + field.parentId,
                });
                result.push({ city: city.title, neighborhood: field.title });
                continue;
            }
            result.push({ neighborhood: field.title });
        }
        //Group by field name
        const agg = result.reduce((acc, res) => {
            let childField = [];
            //@ts-expect-error part of
            if (acc[res.city] && acc[res.city].length) {
                //@ts-expect-error part of
                childField = [...acc[res.city], res.neighborhood];
                //@ts-expect-error part of
            }
            else if (res.city && res.neighborhood) {
                //@ts-expect-error part of
                childField = [res.neighborhood];
            }
            else {
                childField = null;
            }
            return Object.assign(Object.assign({}, acc), { 
                //@ts-expect-error part of the object
                [res.city || res.neighborhood]: childField });
        }, {});
        res.status(200).send({ data: agg });
    }
    catch (err) {
        console.log(err);
        res.status(400).send({ message: "error" });
    }
}));
mongoose_1.default.connect(process.env.MONGO_URI);
const db = mongoose_1.default.connection;
db.on("error", console.error.bind(console, "Connection error."));
db.once("open", function callback() {
    console.log("Connection with database succeeded.");
});
const port = process.env.PORT || 3333;
const server = app.listen(port, () => {
    console.log(`Listening at http://localhost:${port}/api`);
});
server.on("error", console.error);

})();

var __webpack_export_target__ = exports;
for(var i in __webpack_exports__) __webpack_export_target__[i] = __webpack_exports__[i];
if(__webpack_exports__.__esModule) Object.defineProperty(__webpack_export_target__, "__esModule", { value: true });
/******/ })()
;
//# sourceMappingURL=main.js.map