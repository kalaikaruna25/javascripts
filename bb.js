var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __generator = (this && this.__generator) || function (thisArg, body) {
    var _ = { label: 0, sent: function() { if (t[0] & 1) throw t[1]; return t[1]; }, trys: [], ops: [] }, f, y, t, g = Object.create((typeof Iterator === "function" ? Iterator : Object).prototype);
    return g.next = verb(0), g["throw"] = verb(1), g["return"] = verb(2), typeof Symbol === "function" && (g[Symbol.iterator] = function() { return this; }), g;
    function verb(n) { return function (v) { return step([n, v]); }; }
    function step(op) {
        if (f) throw new TypeError("Generator is already executing.");
        while (g && (g = 0, op[0] && (_ = 0)), _) try {
            if (f = 1, y && (t = op[0] & 2 ? y["return"] : op[0] ? y["throw"] || ((t = y["return"]) && t.call(y), 0) : y.next) && !(t = t.call(y, op[1])).done) return t;
            if (y = 0, t) op = [op[0] & 2, t.value];
            switch (op[0]) {
                case 0: case 1: t = op; break;
                case 4: _.label++; return { value: op[1], done: false };
                case 5: _.label++; y = op[1]; op = [0]; continue;
                case 7: op = _.ops.pop(); _.trys.pop(); continue;
                default:
                    if (!(t = _.trys, t = t.length > 0 && t[t.length - 1]) && (op[0] === 6 || op[0] === 2)) { _ = 0; continue; }
                    if (op[0] === 3 && (!t || (op[1] > t[0] && op[1] < t[3]))) { _.label = op[1]; break; }
                    if (op[0] === 6 && _.label < t[1]) { _.label = t[1]; t = op; break; }
                    if (t && _.label < t[2]) { _.label = t[2]; _.ops.push(op); break; }
                    if (t[2]) _.ops.pop();
                    _.trys.pop(); continue;
            }
            op = body.call(thisArg, _);
        } catch (e) { op = [6, e]; y = 0; } finally { f = t = 0; }
        if (op[0] & 5) throw op[1]; return { value: op[0] ? op[1] : void 0, done: true };
    }
};
var ns = "ravi";
var ag = 22;
var isbo = true;
console.log(ns);
//function
function ads(a, b) {
    return a + b;
}
console.log(ads(10, 10));
function adds(a, b) {
    return a * b;
}
console.log(ads(20, 10));
//array
var mm = [10, 20, 50, 40, 50];
console.log(mm);
//enhanced loop
for (var _i = 0, mm_1 = mm; _i < mm_1.length; _i++) {
    var m = mm_1[_i];
    console.log(m);
}
//object
var stts = {
    id: 22,
    na: "llll",
    city: "chennai"
};
console.log(stts.id); //22
console.log(stts.na); //lll
console.log(stts.city); //city
//console.log(stts.[keys])
// let valu=object.values(stts)
// console.log(valu)
// object.values(stts).forEach(value =>
// {
//     console.log(value)
// }
// )
//inheritance
var person = /** @class */ (function () {
    function person(nss) {
        this.nss = nss;
    }
    person.prototype.grow = function () {
        console.log("hello" + this.nss);
    };
    return person;
}());
var ps = new person("nagarani");
ps.grow();
//union  type
var ids;
ids = 101;
console.log(ids);
ids = "welcome";
console.log(ids);
//function example
function logi(username, password) {
    return "all " + username + " " + password;
}
console.log(logi("typescript", 123));
var ss = {
    ns: "scholl",
    agg: 45
};
console.log(ss);
var r = Number("5") + 2;
console.log(r);
Number();
parseInt();
parseFloat();
var x = "25.6";
console.log(Number(x));
console.log(parseInt(x));
console.log(parseFloat(x));
var num = 100;
console.log(String(num));
console.log(num.toString());
console.log(typeof num);
function gr(name, aa) {
    console.log(name, aa);
}
gr("nnn", 22);
function s() {
    var nu = [];
    for (var _i = 0; _i < arguments.length; _i++) {
        nu[_i] = arguments[_i];
    }
    return nu.reduce(function (a, b) { return a + b; }, 0);
}
console.log(s(1, 2, 3, 4));
var mu = function (a, b) { return a * b; };
console.log(mu(4, 5));
function display(value) {
    console.log(value);
}
display("hello");
display(100);
display(22);
function errormsg() {
    throw new Error("something");
}
//errormsg()
try {
    errormsg();
}
catch (e) {
    console.log("Error handled:", e.message);
}
function process(num, callback) {
    return callback(num);
}
var re = process(5, function (x) { return x * 2; });
console.log(re);
// function identity<t>(value:t):t{
//     return value
// }
// console.log(identity<number>(10))
// console.log(identity<string>("hello"))
function get() {
    return __awaiter(this, void 0, void 0, function () {
        return __generator(this, function (_a) {
            return [2 /*return*/, "dta"];
        });
    });
}
get().then(function (res) { return console.log(res); });
function main() {
    return __awaiter(this, void 0, void 0, function () {
        var res;
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0: return [4 /*yield*/, get()];
                case 1:
                    res = _a.sent();
                    console.log(res);
                    return [2 /*return*/];
            }
        });
    });
}
main();
// enum Dir
// {
//     up,
//     down
// }
// let move:Dir=Dir.up
// console.log(move)
var Dir;
(function (Dir) {
    Dir[Dir["up"] = 0] = "up";
    Dir[Dir["down"] = 1] = "down";
})(Dir || (Dir = {}));
var move = Dir.up;
console.log(move);
