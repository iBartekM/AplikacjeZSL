// 10 - a KEY,1,KEY
// 11 - an AXE,1,AXE
// 12 - STICKS,1,STICKS
// 13 - sheeplegs,0,sheeplegs
// 23 - 10
// 10, 56, 11, You opened a tool shed and took an axe
// 11, 67, 12, You cut sticks for sheeplegs
// 12, 43, 13(L), You prepared legs for your fake sheep, OK
//24, 11, 25, You are digging... (timeout) and digging... (timeout) That's enough sulphur for you
//25 - SULPHUR,1,SULPHUR
//24 - a SPADE,1,SPADE
//64 - 24
const itemdata = {
  10: { id: 10, name: "a KEY", flag: 1, key: "KEY", crafting: 11, at: 56, message: "You opened a tool shed and took an axe", spawnedAt: 23 },
  11: { id: 11, name: "an AXE", flag: 1, key: "AXE", crafting: 12, at: 67, message: "You cut sticks for sheeplegs" },
  12: { id: 12, name: "STICKS", flag: 1, key: "STICKS", crafting: 13, at: 43, message: "You prepared legs for your fake sheep, OK" },
  13: { id: 13, name: "sheeplegs", flag: 0, key: "sheeplegs" },
  24: { id: 24, name: "a SPADE", flag: 1, key: "SPADE", crafting: 25, at: 11, message: "You are digging... (timeout) and digging... (timeout) That's enough sulphur for you", spawnedAt: 64 },
  25: { id: 25, name: "SULPHUR", flag: 1, key: "SULPHUR" },
};

import Room from "./room.js";

const roomdata = [
new Room(1, 1, "You are inside a brimstone mine", "rgb(235,211,64)"),
new Room(1, 2, "You are at the entrance to the mine", "rgb(89,93,87)"),
new Room(1, 3, "A hill", "rgb(117,237,243)"),
new Room(1, 4, "Some bushes", "rgb(202,230,51)"),
new Room(1, 5, "An old deserted hut", "rgb(220,204,61)"),
new Room(1, 6, "The edge of a forest", "rgb(167,245,63)"),
new Room(1, 7, "A dark forest", "rgb(140,253,99)"),
new Room(2, 1, "A man nearby making tar", "rgb(255,190,99)"),
new Room(2, 2, "A timber yard", "rgb(255,190,99)"),
new Room(2, 3, "You are by a roadside shrine", "rgb(167,245,63)"),
new Room(2, 4, "You are by a small chapel", "rgb(212,229,36)"),
new Room(2, 5, "You are on a road leading to a wood", "rgb(167,245,63)"),
new Room(2, 6, "You are in a forest", "rgb(167,245,63)"),
new Room(2, 7, "You are in a deep forest", "rgb(140,253,99)"),
new Room(3, 1, "You are by the Vistula River", "rgb(122,232,252)"),
new Room(3, 2, "You are by the Vistula River", "rgb(140,214,255)"),
new Room(3, 3, "You are on a bridge over river", "rgb(108,181,242)"),
new Room(3, 4, "You are by the old tavern", "rgb(255,189,117)"),
new Room(3, 5, "You are at the town's end", "rgb(255,190,99)"),
new Room(3, 6, "You are in a butcher's shop", "rgb(255,188,102)"),
new Room(3, 7, "You are in a cooper's house", "rgb(255,188,102)"),
new Room(4, 1, "You are in the Wawel Castle", "rgb(255,176,141)"),
new Room(4, 2, "You are inside a dragon's cave", "rgb(198,205,193)"),
new Room(4, 3, "A perfect place to set a trap", "rgb(255,176,141)"),
new Room(4, 4, "You are by the water mill", "rgb(255,190,99)"),
new Room(4, 5, "You are at a main crossroad", "rgb(255,190,99)"),
new Room(4, 6, "You are on a town street", "rgb(255,190,99)"),
new Room(4, 7, "You are in a frontyard of your house", "rgb(255,190,99)"),
new Room(5, 4, "You are by a swift stream", "rgb(108,181,242)"),
new Room(5, 5, "You are on a street leading forest", "rgb(255,190,99)"),
new Room(5, 6, "You are in a woodcutter's backyard", "rgb(255,190,99)"),
new Room(5, 7, "You are in a shoemaker's house", "rgb(254,194,97)"),
new Room(6, 4, "You are in a bleak funeral house", "rgb(254,194,97)"),
new Room(6, 5, "You are on a path leading to the wood", "rgb(167,245,63)"),
new Room(6, 6, "You are at the edge of a forest", "rgb(167,245,63)"),
new Room(6, 7, "You are in a deep forest", "rgb(140,253,99)"),
]

const connections = {
  11: ["e"],
  12: ["w", "e"],
  13: ["w", "e", "s"],
  14: ["w", "e"],
  15: ["w", "e", "s"],
  16: ["w", "e", "s"],
  17: ["w", "s"],
  21: ["n", "e", "s"],
  22: ["n", "e", "s", "w"],
  23: ["n", "e", "s", "w"],
  24: ["n", "e", "s", "w"],
  25: ["n", "e", "s", "w"],
  26: ["n", "e", "s", "w"],
  27: ["n",  "s", "w"],
  31: ["n", "e"],
  32: ["n", "e", ],
  33: ["n", "e", "s", "w"],
  34: ["n", "e", "w"],
  35: ["n", "e", "s", "w"],
  36: ["n", "e", "s", "w"],
  37: ["n", "s", "w"],
  41: ["e"],
  42: ["w", "e"],
  43: ["w", "n"],
  44: ["e"],
  45: ["n", "e", "s", "w"],
  46: ["n", "e", "s", "w"],
  47: ["n", "s", "w"],
  54: ["n", "e"],
  55: ["n", "e", "s", "w"],
  56: ["n", "e", "s", "w"],
  57: ["n", "s", "w"],
  64: ["n", "e"],
  65: ["n", "e"],
  66: ["n", "e", "w"],
  67: ["n", "w"],
}

export default { itemdata, roomdata, connections }
