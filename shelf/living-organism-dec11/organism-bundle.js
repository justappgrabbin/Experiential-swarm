(async()=>{'use strict';const __mods=Object.create(null);
// MODULE node_modules/acorn/dist/acorn.mjs
__mods["node_modules/acorn/dist/acorn.mjs"]=(()=>{

// This file was generated. Do not modify manually!
var astralIdentifierCodes = [509, 0, 227, 0, 150, 4, 294, 9, 1368, 2, 2, 1, 6, 3, 41, 2, 5, 0, 166, 1, 574, 3, 9, 9, 7, 9, 32, 4, 318, 1, 31, 4, 33, 15, 71, 10, 50, 3, 123, 2, 54, 14, 32, 10, 3, 1, 11, 3, 46, 10, 8, 0, 46, 9, 7, 2, 37, 13, 2, 9, 6, 1, 45, 0, 13, 2, 49, 13, 9, 3, 2, 11, 83, 11, 7, 0, 3, 0, 158, 11, 6, 9, 7, 3, 56, 1, 2, 6, 3, 1, 3, 2, 10, 0, 11, 1, 3, 6, 4, 4, 68, 8, 2, 0, 3, 0, 2, 3, 2, 4, 2, 0, 15, 1, 83, 17, 10, 9, 5, 0, 82, 19, 13, 9, 214, 6, 3, 8, 28, 1, 83, 16, 16, 9, 82, 12, 9, 9, 7, 19, 58, 14, 5, 9, 243, 14, 166, 9, 71, 5, 2, 1, 3, 3, 2, 0, 2, 1, 13, 9, 120, 6, 3, 6, 4, 0, 29, 9, 41, 6, 2, 3, 9, 0, 10, 10, 47, 15, 199, 7, 137, 9, 54, 7, 2, 7, 17, 9, 57, 21, 2, 13, 123, 5, 4, 0, 2, 1, 2, 6, 2, 0, 9, 9, 49, 4, 2, 1, 2, 4, 9, 9, 55, 9, 7, 0, 259, 3, 10, 1, 2, 0, 49, 6, 4, 4, 14, 10, 5350, 0, 7, 14, 11465, 27, 2343, 9, 87, 9, 39, 4, 60, 6, 26, 9, 535, 9, 470, 0, 2, 54, 8, 3, 82, 0, 12, 1, 19628, 1, 4178, 9, 519, 45, 3, 22, 481, 1, 61, 4, 4, 5, 9, 7, 3, 6, 31, 3, 149, 2, 12, 2, 9, 1, 3, 0, 33, 1, 1357, 49, 513, 54, 5, 49, 9, 0, 15, 0, 23, 4, 2, 14, 1361, 6, 2, 16, 3, 6, 2, 1, 2, 4, 101, 0, 161, 6, 10, 9, 357, 0, 62, 13, 499, 13, 245, 1, 2, 9, 233, 0, 3, 0, 8, 1, 6, 0, 475, 6, 110, 6, 6, 9, 4759, 9, 787719, 239];

// This file was generated. Do not modify manually!
var astralIdentifierStartCodes = [0, 11, 2, 25, 2, 18, 2, 1, 2, 14, 3, 13, 35, 122, 70, 52, 268, 28, 4, 48, 48, 31, 14, 29, 6, 37, 11, 29, 3, 35, 5, 7, 2, 4, 43, 157, 19, 35, 5, 35, 5, 39, 9, 51, 13, 10, 2, 14, 2, 6, 2, 1, 2, 10, 2, 14, 2, 6, 2, 1, 4, 51, 13, 310, 10, 21, 11, 7, 25, 5, 2, 41, 2, 13, 65, 5, 3, 0, 2, 43, 2, 1, 4, 0, 3, 22, 11, 22, 10, 30, 66, 18, 2, 1, 11, 21, 11, 25, 7, 25, 39, 55, 7, 1, 65, 0, 16, 3, 2, 2, 2, 28, 43, 28, 4, 28, 36, 7, 2, 27, 28, 53, 11, 21, 11, 18, 14, 17, 111, 72, 56, 50, 14, 50, 14, 35, 39, 27, 10, 22, 251, 41, 7, 1, 17, 5, 18, 21, 18, 28, 11, 0, 9, 21, 43, 17, 47, 20, 28, 22, 13, 52, 58, 1, 3, 0, 14, 44, 33, 24, 27, 35, 30, 0, 3, 0, 9, 34, 4, 0, 13, 47, 15, 3, 22, 0, 2, 0, 36, 17, 2, 24, 20, 1, 64, 6, 2, 0, 2, 3, 2, 14, 2, 9, 8, 46, 39, 7, 3, 1, 3, 21, 2, 6, 2, 1, 2, 4, 4, 0, 19, 0, 13, 4, 31, 9, 2, 0, 3, 0, 2, 37, 2, 0, 26, 0, 2, 0, 45, 52, 19, 3, 21, 2, 31, 47, 21, 1, 2, 0, 185, 46, 42, 3, 37, 47, 21, 0, 60, 42, 14, 0, 72, 26, 38, 6, 186, 43, 117, 63, 32, 7, 3, 0, 3, 7, 2, 1, 2, 23, 16, 0, 2, 0, 95, 7, 3, 38, 17, 0, 2, 0, 29, 0, 11, 39, 8, 0, 22, 0, 12, 45, 20, 0, 19, 72, 18, 0, 182, 32, 32, 8, 2, 36, 18, 0, 50, 29, 113, 6, 2, 1, 2, 37, 22, 0, 26, 5, 2, 1, 2, 31, 15, 0, 24, 43, 22, 0, 239, 18, 16, 0, 2, 12, 2, 33, 125, 0, 80, 921, 103, 111, 6, 206, 13, 310, 2314, 96, 16, 1071, 18, 5, 26, 3994, 6, 582, 6842, 29, 1763, 568, 8, 30, 18, 78, 18, 29, 19, 47, 17, 3, 32, 20, 6, 18, 433, 44, 212, 63, 33, 24, 3, 24, 45, 74, 6, 0, 67, 12, 65, 1, 2, 0, 15, 4, 10, 7386, 37, 33, 96, 114, 14, 913, 15, 50, 7710, 3, 2, 6, 2, 1, 2, 296, 10, 0, 30, 2, 3, 0, 15, 4, 8, 395, 2309, 106, 6, 12, 4, 8, 8, 9, 5991, 84, 2, 70, 2, 1, 3, 0, 3, 1, 3, 3, 2, 11, 2, 0, 2, 6, 2, 64, 2, 3, 3, 7, 2, 6, 2, 27, 2, 3, 2, 4, 2, 0, 4, 6, 2, 340, 2, 24, 2, 24, 2, 30, 2, 24, 2, 30, 2, 24, 2, 30, 2, 24, 2, 30, 2, 24, 2, 7, 1845, 129, 15, 6, 55, 50, 49, 61, 147, 44, 11, 6, 17, 0, 322, 29, 19, 43, 485, 27, 229, 29, 3, 0, 208, 30, 2, 2, 2, 1, 2, 6, 3, 4, 10, 1, 225, 6, 2, 3, 2, 1, 2, 14, 2, 196, 60, 67, 8, 0, 1205, 3, 2, 26, 2, 1, 2, 0, 3, 0, 2, 9, 2, 3, 2, 0, 2, 0, 7, 0, 5, 0, 2, 0, 2, 0, 2, 2, 2, 1, 2, 0, 3, 0, 2, 0, 2, 0, 2, 0, 2, 0, 2, 1, 2, 0, 3, 3, 2, 6, 2, 3, 2, 3, 2, 0, 2, 9, 2, 16, 6, 2, 2, 4, 2, 16, 4421, 42719, 33, 4382, 2, 5773, 3, 7472, 16, 621, 2467, 541, 1507, 4938, 6, 8489, 39815, 11327];

// This file was generated. Do not modify manually!
var nonASCIIidentifierChars = "\u200c\u200d\xb7\u0300-\u036f\u0387\u0483-\u0487\u0591-\u05bd\u05bf\u05c1\u05c2\u05c4\u05c5\u05c7-\u05c9\u0610-\u061a\u064b-\u0669\u0670\u06d6-\u06dc\u06df-\u06e4\u06e7\u06e8\u06ea-\u06ed\u06f0-\u06f9\u0711\u0730-\u074a\u07a6-\u07b0\u07c0-\u07c9\u07eb-\u07f3\u07fd\u0816-\u0819\u081b-\u0823\u0825-\u0827\u0829-\u082d\u0859-\u085b\u0897-\u089f\u08ca-\u08e1\u08e3-\u0903\u093a-\u093c\u093e-\u094f\u0951-\u0957\u0962\u0963\u0966-\u096f\u0981-\u0983\u09bc\u09be-\u09c4\u09c7\u09c8\u09cb-\u09cd\u09d7\u09e2\u09e3\u09e6-\u09ef\u09fe\u0a01-\u0a03\u0a3c\u0a3e-\u0a42\u0a47\u0a48\u0a4b-\u0a4d\u0a51\u0a66-\u0a71\u0a75\u0a81-\u0a83\u0abc\u0abe-\u0ac5\u0ac7-\u0ac9\u0acb-\u0acd\u0ae2\u0ae3\u0ae6-\u0aef\u0afa-\u0aff\u0b01-\u0b03\u0b3c\u0b3e-\u0b44\u0b47\u0b48\u0b4b-\u0b4d\u0b53-\u0b57\u0b62\u0b63\u0b66-\u0b6f\u0b82\u0bbe-\u0bc2\u0bc6-\u0bc8\u0bca-\u0bcd\u0bd7\u0be6-\u0bef\u0c00-\u0c04\u0c3c\u0c3e-\u0c44\u0c46-\u0c48\u0c4a-\u0c4d\u0c55\u0c56\u0c62\u0c63\u0c66-\u0c6f\u0c81-\u0c83\u0cbc\u0cbe-\u0cc4\u0cc6-\u0cc8\u0cca-\u0ccd\u0cd5\u0cd6\u0ce2\u0ce3\u0ce6-\u0cef\u0cf3\u0d00-\u0d03\u0d3b\u0d3c\u0d3e-\u0d44\u0d46-\u0d48\u0d4a-\u0d4d\u0d57\u0d62\u0d63\u0d66-\u0d6f\u0d81-\u0d83\u0dca\u0dcf-\u0dd4\u0dd6\u0dd8-\u0ddf\u0de6-\u0def\u0df2\u0df3\u0e31\u0e34-\u0e3a\u0e47-\u0e4e\u0e50-\u0e59\u0eb1\u0eb4-\u0ebc\u0ec8-\u0ece\u0ed0-\u0ed9\u0f18\u0f19\u0f20-\u0f29\u0f35\u0f37\u0f39\u0f3e\u0f3f\u0f71-\u0f84\u0f86\u0f87\u0f8d-\u0f97\u0f99-\u0fbc\u0fc6\u102b-\u103e\u1040-\u1049\u1056-\u1059\u105e-\u1060\u1062-\u1064\u1067-\u106d\u1071-\u1074\u1082-\u108d\u108f-\u109d\u135d-\u135f\u1369-\u1371\u1712-\u1715\u1732-\u1734\u1752\u1753\u1772\u1773\u17b4-\u17d3\u17dd\u17e0-\u17e9\u180b-\u180d\u180f-\u1819\u18a9\u1920-\u192b\u1930-\u193b\u1946-\u194f\u19d0-\u19da\u1a17-\u1a1b\u1a55-\u1a5e\u1a60-\u1a7c\u1a7f-\u1a89\u1a90-\u1a99\u1ab0-\u1abd\u1abf-\u1af0\u1b00-\u1b04\u1b34-\u1b44\u1b50-\u1b59\u1b6b-\u1b73\u1b80-\u1b82\u1ba1-\u1bad\u1bb0-\u1bb9\u1be6-\u1bf3\u1c24-\u1c37\u1c40-\u1c49\u1c50-\u1c59\u1cd0-\u1cd2\u1cd4-\u1ce8\u1ced\u1cf4\u1cf7-\u1cf9\u1dc0-\u1dff\u200c\u200d\u203f\u2040\u2054\u20d0-\u20dc\u20e1\u20e5-\u20f0\u2cef-\u2cf1\u2d7f\u2de0-\u2dff\u302a-\u302f\u3099\u309a\u30fb\ua620-\ua629\ua66f\ua674-\ua67d\ua69e\ua69f\ua6f0\ua6f1\ua802\ua806\ua80b\ua823-\ua827\ua82c\ua880\ua881\ua8b4-\ua8c5\ua8d0-\ua8d9\ua8e0-\ua8f1\ua8ff-\ua909\ua926-\ua92d\ua947-\ua953\ua980-\ua983\ua9b3-\ua9c0\ua9d0-\ua9d9\ua9e5\ua9f0-\ua9f9\uaa29-\uaa36\uaa43\uaa4c\uaa4d\uaa50-\uaa59\uaa7b-\uaa7d\uaab0\uaab2-\uaab4\uaab7\uaab8\uaabe\uaabf\uaac1\uaaeb-\uaaef\uaaf5\uaaf6\uabe3-\uabea\uabec\uabed\uabf0-\uabf9\ufb1e\ufe00-\ufe0f\ufe20-\ufe2f\ufe33\ufe34\ufe4d-\ufe4f\uff10-\uff19\uff3f\uff65";

// This file was generated. Do not modify manually!
var nonASCIIidentifierStartChars = "\xaa\xb5\xba\xc0-\xd6\xd8-\xf6\xf8-\u02c1\u02c6-\u02d1\u02e0-\u02e4\u02ec\u02ee\u0370-\u0374\u0376\u0377\u037a-\u037d\u037f\u0386\u0388-\u038a\u038c\u038e-\u03a1\u03a3-\u03f5\u03f7-\u0481\u048a-\u052f\u0531-\u0556\u0558\u0559\u0560-\u0588\u058b\u058c\u05d0-\u05ea\u05ef-\u05f2\u0620-\u064a\u066e\u066f\u0671-\u06d3\u06d5\u06e5\u06e6\u06ee\u06ef\u06fa-\u06fc\u06ff\u0710\u0712-\u072f\u074d-\u07a5\u07b1\u07ca-\u07ea\u07f4\u07f5\u07fa\u0800-\u0815\u081a\u0824\u0828\u0840-\u0858\u0860-\u086a\u0870-\u0887\u0889-\u088f\u08a0-\u08c9\u0904-\u0939\u093d\u0950\u0958-\u0961\u0971-\u0980\u0985-\u098c\u098f\u0990\u0993-\u09a8\u09aa-\u09b0\u09b2\u09b6-\u09b9\u09bd\u09ce\u09dc\u09dd\u09df-\u09e1\u09f0\u09f1\u09fc\u0a05-\u0a0a\u0a0f\u0a10\u0a13-\u0a28\u0a2a-\u0a30\u0a32\u0a33\u0a35\u0a36\u0a38\u0a39\u0a59-\u0a5c\u0a5e\u0a72-\u0a74\u0a85-\u0a8d\u0a8f-\u0a91\u0a93-\u0aa8\u0aaa-\u0ab0\u0ab2\u0ab3\u0ab5-\u0ab9\u0abd\u0ad0\u0ae0\u0ae1\u0af9\u0b05-\u0b0c\u0b0f\u0b10\u0b13-\u0b28\u0b2a-\u0b30\u0b32\u0b33\u0b35-\u0b39\u0b3d\u0b5c\u0b5d\u0b5f-\u0b61\u0b71\u0b83\u0b85-\u0b8a\u0b8e-\u0b90\u0b92-\u0b95\u0b99\u0b9a\u0b9c\u0b9e\u0b9f\u0ba3\u0ba4\u0ba8-\u0baa\u0bae-\u0bb9\u0bd0\u0c05-\u0c0c\u0c0e-\u0c10\u0c12-\u0c28\u0c2a-\u0c39\u0c3d\u0c58-\u0c5a\u0c5c\u0c5d\u0c60\u0c61\u0c80\u0c85-\u0c8c\u0c8e-\u0c90\u0c92-\u0ca8\u0caa-\u0cb3\u0cb5-\u0cb9\u0cbd\u0cdc-\u0cde\u0ce0\u0ce1\u0cf1\u0cf2\u0d04-\u0d0c\u0d0e-\u0d10\u0d12-\u0d3a\u0d3d\u0d4e\u0d54-\u0d56\u0d5f-\u0d61\u0d7a-\u0d7f\u0d85-\u0d96\u0d9a-\u0db1\u0db3-\u0dbb\u0dbd\u0dc0-\u0dc6\u0e01-\u0e30\u0e32\u0e33\u0e40-\u0e46\u0e81\u0e82\u0e84\u0e86-\u0e8a\u0e8c-\u0ea3\u0ea5\u0ea7-\u0eb0\u0eb2\u0eb3\u0ebd\u0ec0-\u0ec4\u0ec6\u0edc-\u0edf\u0f00\u0f40-\u0f47\u0f49-\u0f6c\u0f88-\u0f8c\u1000-\u102a\u103f\u1050-\u1055\u105a-\u105d\u1061\u1065\u1066\u106e-\u1070\u1075-\u1081\u108e\u10a0-\u10c5\u10c7\u10cd\u10d0-\u10fa\u10fc-\u1248\u124a-\u124d\u1250-\u1256\u1258\u125a-\u125d\u1260-\u1288\u128a-\u128d\u1290-\u12b0\u12b2-\u12b5\u12b8-\u12be\u12c0\u12c2-\u12c5\u12c8-\u12d6\u12d8-\u1310\u1312-\u1315\u1318-\u135a\u1380-\u138f\u13a0-\u13f5\u13f8-\u13fd\u1401-\u166c\u166f-\u167f\u1681-\u169a\u16a0-\u16ea\u16ee-\u16f8\u1700-\u1711\u171f-\u1731\u1740-\u1751\u1760-\u176c\u176e-\u1770\u1780-\u17b3\u17d7\u17dc\u1820-\u1878\u1880-\u18a8\u18aa\u18b0-\u18f5\u1900-\u191e\u1950-\u196d\u1970-\u1974\u1980-\u19ab\u19b0-\u19c9\u1a00-\u1a16\u1a20-\u1a54\u1aa7\u1b05-\u1b33\u1b45-\u1b4c\u1b83-\u1ba0\u1bae\u1baf\u1bba-\u1be5\u1c00-\u1c23\u1c4d-\u1c4f\u1c5a-\u1c7d\u1c80-\u1c8a\u1c90-\u1cba\u1cbd-\u1cbf\u1ce9-\u1cec\u1cee-\u1cf3\u1cf5\u1cf6\u1cfa\u1d00-\u1dbf\u1e00-\u1f15\u1f18-\u1f1d\u1f20-\u1f45\u1f48-\u1f4d\u1f50-\u1f57\u1f59\u1f5b\u1f5d\u1f5f-\u1f7d\u1f80-\u1fb4\u1fb6-\u1fbc\u1fbe\u1fc2-\u1fc4\u1fc6-\u1fcc\u1fd0-\u1fd3\u1fd6-\u1fdb\u1fe0-\u1fec\u1ff2-\u1ff4\u1ff6-\u1ffc\u2071\u207f\u208f-\u209f\u2102\u2107\u210a-\u2113\u2115\u2118-\u211d\u2124\u2126\u2128\u212a-\u2139\u213c-\u213f\u2145-\u2149\u214e\u2160-\u2188\u2c00-\u2ce4\u2ceb-\u2cee\u2cf2\u2cf3\u2d00-\u2d25\u2d27\u2d2d\u2d30-\u2d67\u2d6f\u2d80-\u2d96\u2da0-\u2da6\u2da8-\u2dae\u2db0-\u2db6\u2db8-\u2dbe\u2dc0-\u2dc6\u2dc8-\u2dce\u2dd0-\u2dd6\u2dd8-\u2dde\u3005-\u3007\u3021-\u3029\u3031-\u3035\u3038-\u303c\u3041-\u3096\u309b-\u309f\u30a1-\u30fa\u30fc-\u30ff\u3105-\u312f\u3131-\u318e\u31a0-\u31bf\u31f0-\u31ff\u3400-\u4dbf\u4e00-\ua48c\ua4d0-\ua4fd\ua500-\ua60c\ua610-\ua61f\ua62a\ua62b\ua640-\ua66e\ua67f-\ua69d\ua6a0-\ua6ef\ua717-\ua71f\ua722-\ua788\ua78b-\ua7dd\ua7e2\ua7f1-\ua801\ua803-\ua805\ua807-\ua80a\ua80c-\ua822\ua840-\ua873\ua882-\ua8b3\ua8f2-\ua8f7\ua8fb\ua8fd\ua8fe\ua90a-\ua925\ua930-\ua946\ua960-\ua97c\ua984-\ua9b2\ua9cf\ua9e0-\ua9e4\ua9e6-\ua9ef\ua9fa-\ua9fe\uaa00-\uaa28\uaa40-\uaa42\uaa44-\uaa4b\uaa60-\uaa76\uaa7a\uaa7e-\uaaaf\uaab1\uaab5\uaab6\uaab9-\uaabd\uaac0\uaac2\uaadb-\uaadd\uaae0-\uaaea\uaaf2-\uaaf4\uab01-\uab06\uab09-\uab0e\uab11-\uab16\uab20-\uab26\uab28-\uab2e\uab30-\uab5a\uab5c-\uab69\uab6c\uab6d\uab70-\uabe2\uac00-\ud7a3\ud7b0-\ud7c6\ud7cb-\ud7fb\uf900-\ufa6d\ufa70-\ufad9\ufb00-\ufb06\ufb13-\ufb17\ufb1d\ufb1f-\ufb28\ufb2a-\ufb36\ufb38-\ufb3c\ufb3e\ufb40\ufb41\ufb43\ufb44\ufb46-\ufbb1\ufbd3-\ufd3d\ufd50-\ufd8f\ufd92-\ufdc7\ufdf0-\ufdfb\ufe70-\ufe74\ufe76-\ufefc\uff21-\uff3a\uff41-\uff5a\uff66-\uffbe\uffc2-\uffc7\uffca-\uffcf\uffd2-\uffd7\uffda-\uffdc";

// These are a run-length and offset encoded representation of the
// >0xffff code points that are a valid part of identifiers. The
// offset starts at 0x10000, and each pair of numbers represents an
// offset to the next range, and then a size of the range.

// Reserved word lists for various dialects of the language

var reservedWords = {
  3: "abstract boolean byte char class double enum export extends final float goto implements import int interface long native package private protected public short static super synchronized throws transient volatile",
  5: "class enum extends super const export import",
  6: "enum",
  strict: "implements interface let package private protected public static yield",
  strictBind: "eval arguments"
};

// And the keywords

var ecma5AndLessKeywords = "break case catch continue debugger default do else finally for function if return switch throw try var while with null true false instanceof typeof void delete new in this";

var keywords$1 = {
  5: ecma5AndLessKeywords,
  "5module": ecma5AndLessKeywords + " export import",
  6: ecma5AndLessKeywords + " const class extends export import super"
};

var keywordRelationalOperator = /^in(stanceof)?$/;

// ## Character categories

var nonASCIIidentifierStart = new RegExp("[" + nonASCIIidentifierStartChars + "]");
var nonASCIIidentifier = new RegExp("[" + nonASCIIidentifierStartChars + nonASCIIidentifierChars + "]");

// This has a complexity linear to the value of the code. The
// assumption is that looking up astral identifier characters is
// rare.
function isInAstralSet(code, set) {
  var pos = 0x10000;
  for (var i = 0; i < set.length; i += 2) {
    pos += set[i];
    if (pos > code) { return false }
    pos += set[i + 1];
    if (pos >= code) { return true }
  }
  return false
}

// Test whether a given character code starts an identifier.

function isIdentifierStart(code, astral) {
  if (code < 65) { return code === 36 }
  if (code < 91) { return true }
  if (code < 97) { return code === 95 }
  if (code < 123) { return true }
  if (code <= 0xffff) { return code >= 0xaa && nonASCIIidentifierStart.test(String.fromCharCode(code)) }
  if (astral === false) { return false }
  return isInAstralSet(code, astralIdentifierStartCodes)
}

// Test whether a given character is part of an identifier.

function isIdentifierChar(code, astral) {
  if (code < 48) { return code === 36 }
  if (code < 58) { return true }
  if (code < 65) { return false }
  if (code < 91) { return true }
  if (code < 97) { return code === 95 }
  if (code < 123) { return true }
  if (code <= 0xffff) { return code >= 0xaa && nonASCIIidentifier.test(String.fromCharCode(code)) }
  if (astral === false) { return false }
  return isInAstralSet(code, astralIdentifierStartCodes) || isInAstralSet(code, astralIdentifierCodes)
}

// ## Token types

// The assignment of fine-grained, information-carrying type objects
// allows the tokenizer to store the information it has about a
// token in a way that is very cheap for the parser to look up.

// All token type variables start with an underscore, to make them
// easy to recognize.

// The `beforeExpr` property is used to disambiguate between regular
// expressions and divisions. It is set on all token types that can
// be followed by an expression (thus, a slash after them would be a
// regular expression).
//
// The `startsExpr` property is used to check if the token ends a
// `yield` expression. It is set on all token types that either can
// directly start an expression (like a quotation mark) or can
// continue an expression (like the body of a string).
//
// `isLoop` marks a keyword as starting a loop, which is important
// to know when parsing a label, in order to allow or disallow
// continue jumps to that label.

var TokenType = function TokenType(label, conf) {
  if ( conf === void 0 ) conf = {};

  this.label = label;
  this.keyword = conf.keyword;
  this.beforeExpr = !!conf.beforeExpr;
  this.startsExpr = !!conf.startsExpr;
  this.isLoop = !!conf.isLoop;
  this.isAssign = !!conf.isAssign;
  this.prefix = !!conf.prefix;
  this.postfix = !!conf.postfix;
  this.binop = conf.binop || null;
  this.updateContext = null;
};

function binop(name, prec) {
  return new TokenType(name, {beforeExpr: true, binop: prec})
}
var beforeExpr = {beforeExpr: true}, startsExpr = {startsExpr: true};

// Map keyword names to token types.

var keywords = {};

// Succinct definitions of keyword token types
function kw(name, options) {
  if ( options === void 0 ) options = {};

  options.keyword = name;
  return keywords[name] = new TokenType(name, options)
}

var types$1 = {
  num: new TokenType("num", startsExpr),
  regexp: new TokenType("regexp", startsExpr),
  string: new TokenType("string", startsExpr),
  name: new TokenType("name", startsExpr),
  privateId: new TokenType("privateId", startsExpr),
  eof: new TokenType("eof"),

  // Punctuation token types.
  bracketL: new TokenType("[", {beforeExpr: true, startsExpr: true}),
  bracketR: new TokenType("]"),
  braceL: new TokenType("{", {beforeExpr: true, startsExpr: true}),
  braceR: new TokenType("}"),
  parenL: new TokenType("(", {beforeExpr: true, startsExpr: true}),
  parenR: new TokenType(")"),
  comma: new TokenType(",", beforeExpr),
  semi: new TokenType(";", beforeExpr),
  colon: new TokenType(":", beforeExpr),
  dot: new TokenType("."),
  question: new TokenType("?", beforeExpr),
  questionDot: new TokenType("?."),
  arrow: new TokenType("=>", beforeExpr),
  template: new TokenType("template"),
  invalidTemplate: new TokenType("invalidTemplate"),
  ellipsis: new TokenType("...", beforeExpr),
  backQuote: new TokenType("`", startsExpr),
  dollarBraceL: new TokenType("${", {beforeExpr: true, startsExpr: true}),

  // Operators. These carry several kinds of properties to help the
  // parser use them properly (the presence of these properties is
  // what categorizes them as operators).
  //
  // `binop`, when present, specifies that this operator is a binary
  // operator, and will refer to its precedence.
  //
  // `prefix` and `postfix` mark the operator as a prefix or postfix
  // unary operator.
  //
  // `isAssign` marks all of `=`, `+=`, `-=` etcetera, which act as
  // binary operators with a very low precedence, that should result
  // in AssignmentExpression nodes.

  eq: new TokenType("=", {beforeExpr: true, isAssign: true}),
  assign: new TokenType("_=", {beforeExpr: true, isAssign: true}),
  incDec: new TokenType("++/--", {prefix: true, postfix: true, startsExpr: true}),
  prefix: new TokenType("!/~", {beforeExpr: true, prefix: true, startsExpr: true}),
  logicalOR: binop("||", 1),
  logicalAND: binop("&&", 2),
  bitwiseOR: binop("|", 3),
  bitwiseXOR: binop("^", 4),
  bitwiseAND: binop("&", 5),
  equality: binop("==/!=/===/!==", 6),
  relational: binop("</>/<=/>=", 7),
  bitShift: binop("<</>>/>>>", 8),
  plusMin: new TokenType("+/-", {beforeExpr: true, binop: 9, prefix: true, startsExpr: true}),
  modulo: binop("%", 10),
  star: binop("*", 10),
  slash: binop("/", 10),
  starstar: new TokenType("**", {beforeExpr: true}),
  coalesce: binop("??", 1),

  // Keyword token types.
  _break: kw("break"),
  _case: kw("case", beforeExpr),
  _catch: kw("catch"),
  _continue: kw("continue"),
  _debugger: kw("debugger"),
  _default: kw("default", beforeExpr),
  _do: kw("do", {isLoop: true, beforeExpr: true}),
  _else: kw("else", beforeExpr),
  _finally: kw("finally"),
  _for: kw("for", {isLoop: true}),
  _function: kw("function", startsExpr),
  _if: kw("if"),
  _return: kw("return", beforeExpr),
  _switch: kw("switch"),
  _throw: kw("throw", beforeExpr),
  _try: kw("try"),
  _var: kw("var"),
  _const: kw("const"),
  _while: kw("while", {isLoop: true}),
  _with: kw("with"),
  _new: kw("new", {beforeExpr: true, startsExpr: true}),
  _this: kw("this", startsExpr),
  _super: kw("super", startsExpr),
  _class: kw("class", startsExpr),
  _extends: kw("extends", beforeExpr),
  _export: kw("export"),
  _import: kw("import", startsExpr),
  _null: kw("null", startsExpr),
  _true: kw("true", startsExpr),
  _false: kw("false", startsExpr),
  _in: kw("in", {beforeExpr: true, binop: 7}),
  _instanceof: kw("instanceof", {beforeExpr: true, binop: 7}),
  _typeof: kw("typeof", {beforeExpr: true, prefix: true, startsExpr: true}),
  _void: kw("void", {beforeExpr: true, prefix: true, startsExpr: true}),
  _delete: kw("delete", {beforeExpr: true, prefix: true, startsExpr: true})
};

// Matches a whole line break (where CRLF is considered a single
// line break). Used to count lines.

var lineBreak = /\r\n?|\n|\u2028|\u2029/;
var lineBreakG = new RegExp(lineBreak.source, "g");

function isNewLine(code) {
  return code === 10 || code === 13 || code === 0x2028 || code === 0x2029
}

function nextLineBreak(code, from, end) {
  if ( end === void 0 ) end = code.length;

  for (var i = from; i < end; i++) {
    var next = code.charCodeAt(i);
    if (isNewLine(next))
      { return i < end - 1 && next === 13 && code.charCodeAt(i + 1) === 10 ? i + 2 : i + 1 }
  }
  return -1
}

var nonASCIIwhitespace = /[\u1680\u2000-\u200a\u202f\u205f\u3000\ufeff]/;

var skipWhiteSpace = /(?:\s|\/\/.*|\/\*[^]*?\*\/)*/g;

var ref = Object.prototype;
var hasOwnProperty = ref.hasOwnProperty;
var toString = ref.toString;

var hasOwn = Object.hasOwn || (function (obj, propName) { return (
  hasOwnProperty.call(obj, propName)
); });

var isArray = Array.isArray || (function (obj) { return (
  toString.call(obj) === "[object Array]"
); });

var regexpCache = Object.create(null);

function wordsRegexp(words) {
  return regexpCache[words] || (regexpCache[words] = new RegExp("^(?:" + words.replace(/ /g, "|") + ")$"))
}

function codePointToString(code) {
  // UTF-16 Decoding
  if (code <= 0xFFFF) { return String.fromCharCode(code) }
  code -= 0x10000;
  return String.fromCharCode((code >> 10) + 0xD800, (code & 1023) + 0xDC00)
}

var loneSurrogate = /(?:[\uD800-\uDBFF](?![\uDC00-\uDFFF])|(?:[^\uD800-\uDBFF]|^)[\uDC00-\uDFFF])/;

// These are used when `options.locations` is on, for the
// `startLoc` and `endLoc` properties.

var Position = function Position(line, col) {
  this.line = line;
  this.column = col;
};

Position.prototype.offset = function offset (n) {
  return new Position(this.line, this.column + n)
};

var SourceLocation = function SourceLocation(p, start, end) {
  this.start = start;
  this.end = end;
  if (p.sourceFile !== null) { this.source = p.sourceFile; }
};

// The `getLineInfo` function is mostly useful when the
// `locations` option is off (for performance reasons) and you
// want to find the line/column position for a given character
// offset. `input` should be the code string that the offset refers
// into.

function getLineInfo(input, offset) {
  for (var line = 1, cur = 0;;) {
    var nextBreak = nextLineBreak(input, cur, offset);
    if (nextBreak < 0) { return new Position(line, offset - cur) }
    ++line;
    cur = nextBreak;
  }
}

// A second argument must be given to configure the parser process.
// These options are recognized (only `ecmaVersion` is required):

var defaultOptions = {
  // `ecmaVersion` indicates the ECMAScript version to parse. Must be
  // either 3, 5, 6 (or 2015), 7 (2016), 8 (2017), 9 (2018), 10
  // (2019), 11 (2020), 12 (2021), 13 (2022), 14 (2023), or `"latest"`
  // (the latest version the library supports). This influences
  // support for strict mode, the set of reserved words, and support
  // for new syntax features.
  ecmaVersion: null,
  // `sourceType` indicates the mode the code should be parsed in.
  // Can be either `"script"`, `"module"` or `"commonjs"`. This influences global
  // strict mode and parsing of `import` and `export` declarations.
  sourceType: "script",
  // When set to true, enable strict parsing mode even if `sourceType`
  // is `"script"`.
  strict: false,
  // `onInsertedSemicolon` can be a callback that will be called when
  // a semicolon is automatically inserted. It will be passed the
  // position of the inserted semicolon as an offset, and if
  // `locations` is enabled, it is given the location as a `{line,
  // column}` object as second argument.
  onInsertedSemicolon: null,
  // `onTrailingComma` is similar to `onInsertedSemicolon`, but for
  // trailing commas.
  onTrailingComma: null,
  // By default, reserved words are only enforced if ecmaVersion >= 5.
  // Set `allowReserved` to a boolean value to explicitly turn this on
  // an off. When this option has the value "never", reserved words
  // and keywords can also not be used as property names.
  allowReserved: null,
  // When enabled, a return at the top level is not considered an
  // error.
  allowReturnOutsideFunction: false,
  // When enabled, import/export statements are not constrained to
  // appearing at the top of the program, and an import.meta expression
  // in a script isn't considered an error.
  allowImportExportEverywhere: false,
  // By default, await identifiers are allowed to appear at the top-level scope only if ecmaVersion >= 2022.
  // When enabled, await identifiers are allowed to appear at the top-level scope,
  // but they are still not allowed in non-async functions.
  allowAwaitOutsideFunction: null,
  // When enabled, super identifiers are not constrained to
  // appearing in methods and do not raise an error when they appear elsewhere.
  allowSuperOutsideMethod: null,
  // When enabled, hashbang directive in the beginning of file is
  // allowed and treated as a line comment. Enabled by default when
  // `ecmaVersion` >= 2023.
  allowHashBang: false,
  // By default, the parser will verify that private properties are
  // only used in places where they are valid and have been declared.
  // Set this to false to turn such checks off.
  checkPrivateFields: true,
  // When `locations` is on, `loc` properties holding objects with
  // `start` and `end` properties in `{line, column}` form (with
  // line being 1-based and column 0-based) will be attached to the
  // nodes.
  locations: false,
  // Pass an optional `{line, column}` object to use for the start of
  // the parse. This is mostly useful when using `parseExpressionAt`
  // with `locations: true`, to prevent the parser from having to
  // determine the line position at the start position.
  startLocation: null,
  // A function can be passed as `onToken` option, which will
  // cause Acorn to call that function with object in the same
  // format as tokens returned from `tokenizer().getToken()`. Note
  // that you are not allowed to call the parser from the
  // callback—that will corrupt its internal state.
  onToken: null,
  // A function can be passed as `onComment` option, which will
  // cause Acorn to call that function with `(block, text, start,
  // end)` parameters whenever a comment is skipped. `block` is a
  // boolean indicating whether this is a block (`/* */`) comment,
  // `text` is the content of the comment, and `start` and `end` are
  // character offsets that denote the start and end of the comment.
  // When the `locations` option is on, two more parameters are
  // passed, the full `{line, column}` locations of the start and
  // end of the comments. Note that you are not allowed to call the
  // parser from the callback—that will corrupt its internal state.
  // When this option has an array as value, objects representing the
  // comments are pushed to it.
  onComment: null,
  // Nodes have their start and end characters offsets recorded in
  // `start` and `end` properties (directly on the node, rather than
  // the `loc` object, which holds line/column data. To also add a
  // [semi-standardized][range] `range` property holding a `[start,
  // end]` array with the same numbers, set the `ranges` option to
  // `true`.
  //
  // [range]: https://bugzilla.mozilla.org/show_bug.cgi?id=745678
  ranges: false,
  // It is possible to parse multiple files into a single AST by
  // passing the tree produced by parsing the first file as
  // `program` option in subsequent parses. This will add the
  // toplevel forms of the parsed file to the `Program` (top) node
  // of an existing parse tree.
  program: null,
  // When `locations` is on, you can pass this to record the source
  // file in every node's `loc` object.
  sourceFile: null,
  // This value, if given, is stored in every node, whether
  // `locations` is on or off.
  directSourceFile: null,
  // When enabled, parenthesized expressions are represented by
  // (non-standard) ParenthesizedExpression nodes
  preserveParens: false
};

// Interpret and default an options object

var warnedAboutEcmaVersion = false;

function getOptions(opts) {
  var options = {};

  for (var opt in defaultOptions)
    { options[opt] = opts && hasOwn(opts, opt) ? opts[opt] : defaultOptions[opt]; }

  if (options.ecmaVersion === "latest") {
    options.ecmaVersion = 1e8;
  } else if (options.ecmaVersion == null) {
    if (!warnedAboutEcmaVersion && typeof console === "object" && console.warn) {
      warnedAboutEcmaVersion = true;
      console.warn("Since Acorn 8.0.0, options.ecmaVersion is required.\nDefaulting to 2020, but this will stop working in the future.");
    }
    options.ecmaVersion = 11;
  } else if (options.ecmaVersion >= 2015) {
    options.ecmaVersion -= 2009;
  }

  if (options.allowReserved == null)
    { options.allowReserved = options.ecmaVersion < 5; }

  if (!opts || opts.allowHashBang == null)
    { options.allowHashBang = options.ecmaVersion >= 14; }

  if (isArray(options.onToken)) {
    var tokens = options.onToken;
    options.onToken = function (token) { return tokens.push(token); };
  }
  if (isArray(options.onComment))
    { options.onComment = pushComment(options, options.onComment); }

  if (options.sourceType === "commonjs" && options.allowAwaitOutsideFunction)
    { throw new Error("Cannot use allowAwaitOutsideFunction with sourceType: commonjs") }

  return options
}

function pushComment(options, array) {
  return function(block, text, start, end, startLoc, endLoc) {
    var comment = {
      type: block ? "Block" : "Line",
      value: text,
      start: start,
      end: end
    };
    if (options.locations)
      { comment.loc = new SourceLocation(this, startLoc, endLoc); }
    if (options.ranges)
      { comment.range = [start, end]; }
    array.push(comment);
  }
}

// Each scope gets a bitset that may contain these flags
var
    SCOPE_TOP = 1,
    SCOPE_FUNCTION = 2,
    SCOPE_ASYNC = 4,
    SCOPE_GENERATOR = 8,
    SCOPE_ARROW = 16,
    SCOPE_SIMPLE_CATCH = 32,
    SCOPE_SUPER = 64,
    SCOPE_DIRECT_SUPER = 128,
    SCOPE_CLASS_STATIC_BLOCK = 256,
    SCOPE_CLASS_FIELD_INIT = 512,
    SCOPE_SWITCH = 1024,
    SCOPE_VAR = SCOPE_TOP | SCOPE_FUNCTION | SCOPE_CLASS_STATIC_BLOCK;

function functionFlags(async, generator) {
  return SCOPE_FUNCTION | (async ? SCOPE_ASYNC : 0) | (generator ? SCOPE_GENERATOR : 0)
}

// Used in checkLVal* and declareName to determine the type of a binding
var
    BIND_NONE = 0, // Not a binding
    BIND_VAR = 1, // Var-style binding
    BIND_LEXICAL = 2, // Let- or const-style binding
    BIND_FUNCTION = 3, // Function declaration
    BIND_SIMPLE_CATCH = 4, // Simple (identifier pattern) catch binding
    BIND_OUTSIDE = 5; // Special case for function names as bound inside the function

var Parser = function Parser(options, input, startPos) {
  this.options = options = getOptions(options);
  this.sourceFile = options.sourceFile;
  this.keywords = wordsRegexp(keywords$1[options.ecmaVersion >= 6 ? 6 : options.sourceType === "module" ? "5module" : 5]);
  var reserved = "";
  if (options.allowReserved !== true) {
    reserved = reservedWords[options.ecmaVersion >= 6 ? 6 : options.ecmaVersion === 5 ? 5 : 3];
    if (options.sourceType === "module") { reserved += " await"; }
  }
  this.reservedWords = wordsRegexp(reserved);
  var reservedStrict = (reserved ? reserved + " " : "") + reservedWords.strict;
  this.reservedWordsStrict = wordsRegexp(reservedStrict);
  this.reservedWordsStrictBind = wordsRegexp(reservedStrict + " " + reservedWords.strictBind);
  this.input = String(input);

  // Used to signal to callers of `readWord1` whether the word
  // contained any escape sequences. This is needed because words with
  // escape sequences must not be interpreted as keywords.
  this.containsEsc = false;

  // Set up token state

  // The current position of the tokenizer in the input.
  this.pos = startPos || 0;
  this.curLine = 1;
  if (options.startLocation) {
    this.lineStart = this.pos - options.startLocation.column;
    this.curLine = options.startLocation.line;
  } else if (startPos) {
    this.lineStart = this.input.lastIndexOf("\n", startPos - 1) + 1;
    if (this.options.locations)
      { this.curLine = this.input.slice(0, this.lineStart).split(lineBreak).length; }
  } else {
    this.lineStart = 0;
  }

  // Properties of the current token:
  // Its type
  this.type = types$1.eof;
  // For tokens that include more information than their type, the value
  this.value = null;
  // Its start and end offset
  this.start = this.end = this.pos;
  // And, if locations are used, the {line, column} object
  // corresponding to those offsets
  this.startLoc = this.endLoc = this.curPosition();

  // Position information for the previous token
  this.lastTokEndLoc = this.lastTokStartLoc = null;
  this.lastTokStart = this.lastTokEnd = this.pos;

  // The context stack is used to superficially track syntactic
  // context to predict whether a regular expression is allowed in a
  // given position.
  this.context = this.initialContext();
  this.exprAllowed = true;

  // Figure out if it's a module code.
  this.inModule = options.sourceType === "module";
  this.strict = this.inModule || options.strict === true || this.strictDirective(this.pos);

  // Used to signify the start of a potential arrow function
  this.potentialArrowAt = -1;
  this.potentialArrowInForAwait = false;

  // Positions to delayed-check that yield/await does not exist in default parameters.
  this.yieldPos = this.awaitPos = this.awaitIdentPos = 0;
  // Labels in scope.
  this.labels = [];
  // Thus-far undefined exports.
  this.undefinedExports = Object.create(null);

  // If enabled, skip leading hashbang line.
  if (this.pos === 0 && options.allowHashBang && this.input.slice(0, 2) === "#!")
    { this.skipLineComment(2); }

  // Scope tracking for duplicate variable names (see scope.js)
  this.scopeStack = [];
  this.enterScope(
    this.options.sourceType === "commonjs"
      // In commonjs, the top-level scope behaves like a function scope
      ? SCOPE_FUNCTION
      : SCOPE_TOP
  );

  // For RegExp validation
  this.regexpState = null;

  // The stack of private names.
  // Each element has two properties: 'declared' and 'used'.
  // When it exited from the outermost class definition, all used private names must be declared.
  this.privateNameStack = [];
};

var prototypeAccessors = { inFunction: { configurable: true },inGenerator: { configurable: true },inAsync: { configurable: true },canAwait: { configurable: true },allowReturn: { configurable: true },allowSuper: { configurable: true },allowDirectSuper: { configurable: true },treatFunctionsAsVar: { configurable: true },allowNewDotTarget: { configurable: true },allowUsing: { configurable: true },inClassStaticBlock: { configurable: true } };

Parser.prototype.parse = function parse () {
    var this$1$1 = this;

  var node = this.options.program || this.startNode();
  this.nextToken();
  return this.catchStackOverflow(function () { return this$1$1.parseTopLevel(node); })
};

prototypeAccessors.inFunction.get = function () { return (this.currentVarScope().flags & SCOPE_FUNCTION) > 0 };

prototypeAccessors.inGenerator.get = function () { return (this.currentVarScope().flags & SCOPE_GENERATOR) > 0 };

prototypeAccessors.inAsync.get = function () { return (this.currentVarScope().flags & SCOPE_ASYNC) > 0 };

prototypeAccessors.canAwait.get = function () {
  for (var i = this.scopeStack.length - 1; i >= 0; i--) {
    var ref = this.scopeStack[i];
      var flags = ref.flags;
    if (flags & (SCOPE_CLASS_STATIC_BLOCK | SCOPE_CLASS_FIELD_INIT)) { return false }
    if (flags & SCOPE_FUNCTION) { return (flags & SCOPE_ASYNC) > 0 }
  }
  return (this.inModule && this.options.ecmaVersion >= 13) || this.options.allowAwaitOutsideFunction
};

prototypeAccessors.allowReturn.get = function () {
  if (this.inFunction) { return true }
  if (this.options.allowReturnOutsideFunction && this.currentVarScope().flags & SCOPE_TOP) { return true }
  return false
};

prototypeAccessors.allowSuper.get = function () {
  var ref = this.currentThisScope();
    var flags = ref.flags;
  return (flags & SCOPE_SUPER) > 0 || this.options.allowSuperOutsideMethod
};

prototypeAccessors.allowDirectSuper.get = function () { return (this.currentThisScope().flags & SCOPE_DIRECT_SUPER) > 0 };

prototypeAccessors.treatFunctionsAsVar.get = function () { return this.treatFunctionsAsVarInScope(this.currentScope()) };

prototypeAccessors.allowNewDotTarget.get = function () {
  for (var i = this.scopeStack.length - 1; i >= 0; i--) {
    var ref = this.scopeStack[i];
      var flags = ref.flags;
    if (flags & (SCOPE_CLASS_STATIC_BLOCK | SCOPE_CLASS_FIELD_INIT) ||
        ((flags & SCOPE_FUNCTION) && !(flags & SCOPE_ARROW))) { return true }
  }
  return false
};

prototypeAccessors.allowUsing.get = function () {
  var ref = this.currentScope();
    var flags = ref.flags;
  if (flags & SCOPE_SWITCH) { return false }
  if (!this.inModule && flags & SCOPE_TOP) { return false }
  return true
};

prototypeAccessors.inClassStaticBlock.get = function () {
  return (this.currentVarScope().flags & SCOPE_CLASS_STATIC_BLOCK) > 0
};

Parser.extend = function extend () {
    var plugins = [], len = arguments.length;
    while ( len-- ) plugins[ len ] = arguments[ len ];

  var cls = this;
  for (var i = 0; i < plugins.length; i++) { cls = plugins[i](cls); }
  return cls
};

Parser.parse = function parse (input, options) {
  return new this(options, input).parse()
};

Parser.parseExpressionAt = function parseExpressionAt (input, pos, options) {
  var parser = new this(options, input, pos);
  parser.nextToken();
  return parser.parseExpression()
};

Parser.tokenizer = function tokenizer (input, options) {
  return new this(options, input)
};

Object.defineProperties( Parser.prototype, prototypeAccessors );

var pp$9 = Parser.prototype;

// ## Parser utilities

var literal = /^(?:'((?:\\[^]|[^'\\])*?)'|"((?:\\[^]|[^"\\])*?)")/;
pp$9.strictDirective = function(start) {
  if (this.options.ecmaVersion < 5) { return false }
  for (;;) {
    // Try to find string literal.
    skipWhiteSpace.lastIndex = start;
    start += skipWhiteSpace.exec(this.input)[0].length;
    var match = literal.exec(this.input.slice(start));
    if (!match) { return false }
    if ((match[1] || match[2]) === "use strict") {
      skipWhiteSpace.lastIndex = start + match[0].length;
      var spaceAfter = skipWhiteSpace.exec(this.input), end = spaceAfter.index + spaceAfter[0].length;
      var next = this.input.charAt(end);
      return next === ";" || next === "}" ||
        (lineBreak.test(spaceAfter[0]) &&
         !(/[(`.[+\-/*%<>=,?^&]/.test(next) ||
           next === "!" && this.input.charAt(end + 1) === "=" ||
           next === "i" && keywordOpAt(this, end)))
    }
    start += match[0].length;

    // Skip semicolon, if any.
    skipWhiteSpace.lastIndex = start;
    start += skipWhiteSpace.exec(this.input)[0].length;
    if (this.input[start] === ";")
      { start++; }
  }
};

// Scan for `in` or `instanceof` at the given position, knowing that
// there's an `i` there.
function keywordOpAt(parser, pos) {
  var end = pos + 1, stop = Math.min(parser.input.length, pos + 11);
  while (end < stop) {
    var ch = parser.fullCharCodeAt(end);
    if (!isIdentifierChar(ch, true)) { break }
    end += ch <= 0xffff ? 1 : 2;
  }
  return end === pos + 2 && parser.input.slice(pos, end) === "in" ||
    end === pos + 10 && parser.input.slice(pos, end) === "instanceof"
}

// Predicate that tests whether the next token is of the given
// type, and if yes, consumes it as a side effect.

pp$9.eat = function(type) {
  if (this.type === type) {
    this.next();
    return true
  } else {
    return false
  }
};

// Tests whether parsed token is a contextual keyword.

pp$9.isContextual = function(name) {
  return this.type === types$1.name && this.value === name && !this.containsEsc
};

// Consumes contextual keyword if possible.

pp$9.eatContextual = function(name) {
  if (!this.isContextual(name)) { return false }
  this.next();
  return true
};

pp$9.catchStackOverflow = function(f) {
  try {
    return f()
  } catch (e) {
    if (e instanceof Error && (/\bstack\b.*\b(exceeded|overflow)\b/i.test(e.message) || /\btoo much recursion\b/i.test(e.message)))
      { this.raise(this.start, "Not enough stack space to parse input"); }
    else
      { throw e }
  }
};

// Asserts that following token is given contextual keyword.

pp$9.expectContextual = function(name) {
  if (!this.eatContextual(name)) { this.unexpected(); }
};

// Test whether a semicolon can be inserted at the current position.

pp$9.canInsertSemicolon = function() {
  return this.type === types$1.eof ||
    this.type === types$1.braceR ||
    lineBreak.test(this.input.slice(this.lastTokEnd, this.start))
};

pp$9.insertSemicolon = function() {
  if (this.canInsertSemicolon()) {
    if (this.options.onInsertedSemicolon)
      { this.options.onInsertedSemicolon(this.lastTokEnd, this.lastTokEndLoc); }
    return true
  }
};

// Consume a semicolon, or, failing that, see if we are allowed to
// pretend that there is a semicolon at this position.

pp$9.semicolon = function() {
  if (!this.eat(types$1.semi) && !this.insertSemicolon()) { this.unexpected(); }
};

pp$9.afterTrailingComma = function(tokType, notNext) {
  if (this.type === tokType) {
    if (this.options.onTrailingComma)
      { this.options.onTrailingComma(this.lastTokStart, this.lastTokStartLoc); }
    if (!notNext)
      { this.next(); }
    return true
  }
};

// Expect a token of a given type. If found, consume it, otherwise,
// raise an unexpected token error.

pp$9.expect = function(type) {
  this.eat(type) || this.unexpected();
};

// Raise an unexpected token error.

pp$9.unexpected = function(pos) {
  this.raise(pos != null ? pos : this.start, "Unexpected token");
};

var DestructuringErrors = function DestructuringErrors() {
  this.shorthandAssign =
  this.trailingComma =
  this.parenthesizedAssign =
  this.parenthesizedBind =
  this.doubleProto =
    -1;
};

pp$9.checkPatternErrors = function(refDestructuringErrors, isAssign) {
  if (!refDestructuringErrors) { return }
  if (refDestructuringErrors.trailingComma > -1)
    { this.raiseRecoverable(refDestructuringErrors.trailingComma, "Comma is not permitted after the rest element"); }
  var parens = isAssign ? refDestructuringErrors.parenthesizedAssign : refDestructuringErrors.parenthesizedBind;
  if (parens > -1) { this.raiseRecoverable(parens, isAssign ? "Assigning to rvalue" : "Parenthesized pattern"); }
};

pp$9.checkExpressionErrors = function(refDestructuringErrors, andThrow) {
  if (!refDestructuringErrors) { return false }
  var shorthandAssign = refDestructuringErrors.shorthandAssign;
  var doubleProto = refDestructuringErrors.doubleProto;
  if (!andThrow) { return shorthandAssign >= 0 || doubleProto >= 0 }
  if (shorthandAssign >= 0)
    { this.raise(shorthandAssign, "Shorthand property assignments are valid only in destructuring patterns"); }
  if (doubleProto >= 0)
    { this.raiseRecoverable(doubleProto, "Redefinition of __proto__ property"); }
};

pp$9.checkYieldAwaitInDefaultParams = function() {
  if (this.yieldPos && (!this.awaitPos || this.yieldPos < this.awaitPos))
    { this.raise(this.yieldPos, "Yield expression cannot be a default value"); }
  if (this.awaitPos)
    { this.raise(this.awaitPos, "Await expression cannot be a default value"); }
};

pp$9.isSimpleAssignTarget = function(expr) {
  if (expr.type === "ParenthesizedExpression")
    { return this.isSimpleAssignTarget(expr.expression) }
  return expr.type === "Identifier" || expr.type === "MemberExpression"
};

var pp$8 = Parser.prototype;

// ### Statement parsing

// Parse a program. Initializes the parser, reads any number of
// statements, and wraps them in a Program node.  Optionally takes a
// `program` argument.  If present, the statements will be appended
// to its body instead of creating a new node.

pp$8.parseTopLevel = function(node) {
  var exports$1 = Object.create(null);
  if (!node.body) { node.body = []; }
  while (this.type !== types$1.eof) {
    var stmt = this.parseStatement(null, true, exports$1);
    node.body.push(stmt);
  }
  if (this.inModule)
    { for (var i = 0, list = Object.keys(this.undefinedExports); i < list.length; i += 1)
      {
        var name = list[i];

        this.raiseRecoverable(this.undefinedExports[name].start, ("Export '" + name + "' is not defined"));
      } }
  this.adaptDirectivePrologue(node.body);
  this.next();
  node.sourceType = this.options.sourceType === "commonjs" ? "script" : this.options.sourceType;
  return this.finishNode(node, "Program")
};

var loopLabel = {kind: "loop"}, switchLabel = {kind: "switch"};

pp$8.isLet = function(context) {
  if (this.options.ecmaVersion < 6 || !this.isContextual("let")) { return false }
  skipWhiteSpace.lastIndex = this.pos;
  var skip = skipWhiteSpace.exec(this.input);
  var next = this.pos + skip[0].length, nextCh = this.fullCharCodeAt(next);
  // For ambiguous cases, determine if a LexicalDeclaration (or only a
  // Statement) is allowed here. If context is not empty then only a Statement
  // is allowed. However, `let [` is an explicit negative lookahead for
  // ExpressionStatement, so special-case it first.
  if (nextCh === 91 || nextCh === 92) { return true } // '[', '\'
  if (context) { return false }

  if (nextCh === 123) { return true } // '{'
  if (isIdentifierStart(nextCh)) {
    var start = next;
    do { next += nextCh <= 0xffff ? 1 : 2; }
    while (isIdentifierChar(nextCh = this.fullCharCodeAt(next)))
    if (nextCh === 92) { return true }
    var ident = this.input.slice(start, next);
    if (!keywordRelationalOperator.test(ident)) { return true }
  }
  return false
};

// check 'async [no LineTerminator here] function'
// - 'async /*foo*/ function' is OK.
// - 'async /*\n*/ function' is invalid.
pp$8.isAsyncFunction = function() {
  if (this.options.ecmaVersion < 8 || !this.isContextual("async"))
    { return false }

  skipWhiteSpace.lastIndex = this.pos;
  var skip = skipWhiteSpace.exec(this.input);
  var next = this.pos + skip[0].length, after;
  return !lineBreak.test(this.input.slice(this.pos, next)) &&
    this.input.slice(next, next + 8) === "function" &&
    (next + 8 === this.input.length ||
     !(isIdentifierChar(after = this.fullCharCodeAt(next + 8)) || after === 92 /* '\' */))
};

pp$8.isUsingKeyword = function(isAwaitUsing, isFor) {
  if (this.options.ecmaVersion < 17 || !this.isContextual(isAwaitUsing ? "await" : "using"))
    { return false }

  skipWhiteSpace.lastIndex = this.pos;
  var skip = skipWhiteSpace.exec(this.input);
  var next = this.pos + skip[0].length;

  if (lineBreak.test(this.input.slice(this.pos, next))) { return false }

  if (isAwaitUsing) {
    var usingEndPos = next + 5 /* using */, after;
    if (this.input.slice(next, usingEndPos) !== "using" ||
      usingEndPos === this.input.length ||
      isIdentifierChar(after = this.fullCharCodeAt(usingEndPos)) ||
      after === 92 /* '\' */
    ) { return false }

    skipWhiteSpace.lastIndex = usingEndPos;
    var skipAfterUsing = skipWhiteSpace.exec(this.input);
    next = usingEndPos + skipAfterUsing[0].length;
    if (skipAfterUsing && lineBreak.test(this.input.slice(usingEndPos, next))) { return false }
  }

  var ch = this.fullCharCodeAt(next);
  if (!isIdentifierStart(ch) && ch !== 92 /* '\' */) { return false }
  var idStart = next;
  do { next += ch <= 0xffff ? 1 : 2; }
  while (isIdentifierChar(ch = this.fullCharCodeAt(next)))
  if (ch === 92) { return true }
  var id = this.input.slice(idStart, next);
  if (keywordRelationalOperator.test(id)) { return false }
  if (isFor && !isAwaitUsing && id === "of") {
    // Look ahead for using declaration with initializer, i.e., `for (using of = ...)`
    skipWhiteSpace.lastIndex = next;
    var skipAfterOf = skipWhiteSpace.exec(this.input);
    next = next + skipAfterOf[0].length;
    if (this.input.charCodeAt(next) !== 61 /* '=' */ ||
      // Check for ==, === and => operators
      (ch = this.input.charCodeAt(next + 1)) === 61 /* '=' */ || ch === 62 /* '>' */) {
      return false
    }
  }
  return true
};

pp$8.isAwaitUsing = function(isFor) {
  return this.isUsingKeyword(true, isFor)
};

pp$8.isUsing = function(isFor) {
  return this.isUsingKeyword(false, isFor)
};

// Parse a single statement.
//
// If expecting a statement and finding a slash operator, parse a
// regular expression literal. This is to handle cases like
// `if (foo) /blah/.exec(foo)`, where looking at the previous token
// does not help.

pp$8.parseStatement = function(context, topLevel, exports$1) {
  var starttype = this.type, node = this.startNode(), kind;

  if (this.isLet(context)) {
    starttype = types$1._var;
    kind = "let";
  }

  // Most types of statements are recognized by the keyword they
  // start with. Many are trivial to parse, some require a bit of
  // complexity.

  switch (starttype) {
  case types$1._break: case types$1._continue: return this.parseBreakContinueStatement(node, starttype.keyword)
  case types$1._debugger: return this.parseDebuggerStatement(node)
  case types$1._do: return this.parseDoStatement(node)
  case types$1._for: return this.parseForStatement(node)
  case types$1._function:
    // Function as sole body of either an if statement or a labeled statement
    // works, but not when it is part of a labeled statement that is the sole
    // body of an if statement.
    if ((context && (this.strict || context !== "if" && context !== "label")) && this.options.ecmaVersion >= 6) { this.unexpected(); }
    return this.parseFunctionStatement(node, false, !context)
  case types$1._class:
    if (context) { this.unexpected(); }
    return this.parseClass(node, true)
  case types$1._if: return this.parseIfStatement(node)
  case types$1._return: return this.parseReturnStatement(node)
  case types$1._switch: return this.parseSwitchStatement(node)
  case types$1._throw: return this.parseThrowStatement(node)
  case types$1._try: return this.parseTryStatement(node)
  case types$1._const: case types$1._var:
    kind = kind || this.value;
    if (context && kind !== "var") { this.unexpected(); }
    return this.parseVarStatement(node, kind)
  case types$1._while: return this.parseWhileStatement(node)
  case types$1._with: return this.parseWithStatement(node)
  case types$1.braceL: return this.parseBlock(true, node)
  case types$1.semi: return this.parseEmptyStatement(node)
  case types$1._export:
  case types$1._import:
    if (this.options.ecmaVersion > 10 && starttype === types$1._import) {
      skipWhiteSpace.lastIndex = this.pos;
      var skip = skipWhiteSpace.exec(this.input);
      var next = this.pos + skip[0].length, nextCh = this.input.charCodeAt(next);
      if (nextCh === 40 || nextCh === 46) // '(' or '.'
        { return this.parseExpressionStatement(node, this.parseExpression()) }
    }

    if (!this.options.allowImportExportEverywhere) {
      if (!topLevel)
        { this.raise(this.start, "'import' and 'export' may only appear at the top level"); }
      if (!this.inModule)
        { this.raise(this.start, "'import' and 'export' may appear only with 'sourceType: module'"); }
    }
    return starttype === types$1._import ? this.parseImport(node) : this.parseExport(node, exports$1)

    // If the statement does not start with a statement keyword or a
    // brace, it's an ExpressionStatement or LabeledStatement. We
    // simply start parsing an expression, and afterwards, if the
    // next token is a colon and the expression was a simple
    // Identifier node, we switch to interpreting it as a label.
  default:
    if (this.isAsyncFunction()) {
      if (context) { this.unexpected(); }
      this.next();
      return this.parseFunctionStatement(node, true, !context)
    }

    var usingKind = this.isAwaitUsing(false) ? "await using" : this.isUsing(false) ? "using" : null;
    if (usingKind) {
      if (!this.allowUsing) {
        this.raise(this.start, "Using declaration cannot appear in the top level when source type is `script` or in the bare case statement");
      }
      if (context) {
        // Cases like `for (;;) using x = ...;`, `if (true) await using x = ...;`, etc. are not allowed.
        this.raise(this.start, "Using declaration is not allowed in single-statement positions");
      }
      if (usingKind === "await using") {
        if (!this.canAwait) {
          this.raise(this.start, "Await using cannot appear outside of async function");
        }
        this.next();
      }
      this.next();
      this.parseVar(node, false, usingKind);
      this.semicolon();
      return this.finishNode(node, "VariableDeclaration")
    }

    var maybeName = this.value, expr = this.parseExpression();
    if (starttype === types$1.name && expr.type === "Identifier" && this.eat(types$1.colon))
      { return this.parseLabeledStatement(node, maybeName, expr, context) }
    else { return this.parseExpressionStatement(node, expr) }
  }
};

pp$8.parseBreakContinueStatement = function(node, keyword) {
  var isBreak = keyword === "break";
  this.next();
  if (this.eat(types$1.semi) || this.insertSemicolon()) { node.label = null; }
  else if (this.type !== types$1.name) { this.unexpected(); }
  else {
    node.label = this.parseIdent();
    this.semicolon();
  }

  // Verify that there is an actual destination to break or
  // continue to.
  var i = 0;
  for (; i < this.labels.length; ++i) {
    var lab = this.labels[i];
    if (node.label == null || lab.name === node.label.name) {
      if (lab.kind != null && (isBreak || lab.kind === "loop")) { break }
      if (node.label && isBreak) { break }
    }
  }
  if (i === this.labels.length) { this.raise(node.start, "Unsyntactic " + keyword); }
  return this.finishNode(node, isBreak ? "BreakStatement" : "ContinueStatement")
};

pp$8.parseDebuggerStatement = function(node) {
  this.next();
  this.semicolon();
  return this.finishNode(node, "DebuggerStatement")
};

pp$8.parseDoStatement = function(node) {
  this.next();
  this.labels.push(loopLabel);
  node.body = this.parseStatement("do");
  this.labels.pop();
  this.expect(types$1._while);
  node.test = this.parseParenExpression();
  if (this.options.ecmaVersion >= 6)
    { this.eat(types$1.semi); }
  else
    { this.semicolon(); }
  return this.finishNode(node, "DoWhileStatement")
};

// Disambiguating between a `for` and a `for`/`in` or `for`/`of`
// loop is non-trivial. Basically, we have to parse the init `var`
// statement or expression, disallowing the `in` operator (see
// the second parameter to `parseExpression`), and then check
// whether the next token is `in` or `of`. When there is no init
// part (semicolon immediately after the opening parenthesis), it
// is a regular `for` loop.

pp$8.parseForStatement = function(node) {
  this.next();
  var awaitAt = (this.options.ecmaVersion >= 9 && this.canAwait && this.eatContextual("await")) ? this.lastTokStart : -1;
  this.labels.push(loopLabel);
  this.enterScope(0);
  this.expect(types$1.parenL);
  if (this.type === types$1.semi) {
    if (awaitAt > -1) { this.unexpected(awaitAt); }
    return this.parseFor(node, null)
  }
  var isLet = this.isLet();
  if (this.type === types$1._var || this.type === types$1._const || isLet) {
    var init$1 = this.startNode(), kind = isLet ? "let" : this.value;
    this.next();
    this.parseVar(init$1, true, kind);
    this.finishNode(init$1, "VariableDeclaration");
    return this.parseForAfterInit(node, init$1, awaitAt)
  }
  var startsWithLet = this.isContextual("let"), isForOf = false;

  var usingKind = this.isUsing(true) ? "using" : this.isAwaitUsing(true) ? "await using" : null;
  if (usingKind) {
    var init$2 = this.startNode();
    this.next();
    if (usingKind === "await using") {
      if (!this.canAwait) {
        this.raise(this.start, "Await using cannot appear outside of async function");
      }
      this.next();
    }
    this.parseVar(init$2, true, usingKind);
    this.finishNode(init$2, "VariableDeclaration");
    return this.parseForAfterInit(node, init$2, awaitAt)
  }
  var containsEsc = this.containsEsc;
  var refDestructuringErrors = new DestructuringErrors;
  var initPos = this.start;
  var init = awaitAt > -1
    ? this.parseExprSubscripts(refDestructuringErrors, "await")
    : this.parseExpression(true, refDestructuringErrors);
  if (this.type === types$1._in || (isForOf = this.options.ecmaVersion >= 6 && this.isContextual("of"))) {
    if (awaitAt > -1) { // implies `ecmaVersion >= 9` (see declaration of awaitAt)
      if (this.type === types$1._in) { this.unexpected(awaitAt); }
      node.await = true;
    } else if (isForOf && this.options.ecmaVersion >= 8) {
      if (init.start === initPos && !containsEsc && init.type === "Identifier" && init.name === "async") { this.unexpected(); }
      else if (this.options.ecmaVersion >= 9) { node.await = false; }
    }
    if (startsWithLet && isForOf) { this.raise(init.start, "The left-hand side of a for-of loop may not start with 'let'."); }
    this.toAssignable(init, false, refDestructuringErrors);
    this.checkLValPattern(init);
    return this.parseForIn(node, init)
  } else {
    this.checkExpressionErrors(refDestructuringErrors, true);
  }
  if (awaitAt > -1) { this.unexpected(awaitAt); }
  return this.parseFor(node, init)
};

// Helper method to parse for loop after variable initialization
pp$8.parseForAfterInit = function(node, init, awaitAt) {
  if ((this.type === types$1._in || (this.options.ecmaVersion >= 6 && this.isContextual("of"))) && init.declarations.length === 1) {
    if (this.type === types$1._in) {
      if ((init.kind === "using" || init.kind === "await using") && !init.declarations[0].init) {
        this.raise(this.start, "Using declaration is not allowed in for-in loops");
      }
      if (this.options.ecmaVersion >= 9 && awaitAt > -1) { this.unexpected(awaitAt); }
    } else if (this.options.ecmaVersion >= 9) { node.await = awaitAt > -1; }
    return this.parseForIn(node, init)
  }
  if (awaitAt > -1) { this.unexpected(awaitAt); }
  return this.parseFor(node, init)
};

pp$8.parseFunctionStatement = function(node, isAsync, declarationPosition) {
  this.next();
  return this.parseFunction(node, FUNC_STATEMENT | (declarationPosition ? 0 : FUNC_HANGING_STATEMENT), false, isAsync)
};

pp$8.parseIfStatement = function(node) {
  this.next();
  node.test = this.parseParenExpression();
  // allow function declarations in branches, but only in non-strict mode
  node.consequent = this.parseStatement("if");
  node.alternate = this.eat(types$1._else) ? this.parseStatement("if") : null;
  return this.finishNode(node, "IfStatement")
};

pp$8.parseReturnStatement = function(node) {
  if (!this.allowReturn)
    { this.raise(this.start, "'return' outside of function"); }
  this.next();

  // In `return` (and `break`/`continue`), the keywords with
  // optional arguments, we eagerly look for a semicolon or the
  // possibility to insert one.

  if (this.eat(types$1.semi) || this.insertSemicolon()) { node.argument = null; }
  else { node.argument = this.parseExpression(); this.semicolon(); }
  return this.finishNode(node, "ReturnStatement")
};

pp$8.parseSwitchStatement = function(node) {
  this.next();
  node.discriminant = this.parseParenExpression();
  node.cases = [];
  this.expect(types$1.braceL);
  this.labels.push(switchLabel);
  this.enterScope(SCOPE_SWITCH);

  // Statements under must be grouped (by label) in SwitchCase
  // nodes. `cur` is used to keep the node that we are currently
  // adding statements to.

  var cur;
  for (var sawDefault = false; this.type !== types$1.braceR;) {
    if (this.type === types$1._case || this.type === types$1._default) {
      var isCase = this.type === types$1._case;
      if (cur) { this.finishNode(cur, "SwitchCase"); }
      node.cases.push(cur = this.startNode());
      cur.consequent = [];
      this.next();
      if (isCase) {
        cur.test = this.parseExpression();
      } else {
        if (sawDefault) { this.raiseRecoverable(this.lastTokStart, "Multiple default clauses"); }
        sawDefault = true;
        cur.test = null;
      }
      this.expect(types$1.colon);
    } else {
      if (!cur) { this.unexpected(); }
      cur.consequent.push(this.parseStatement(null));
    }
  }
  this.exitScope();
  if (cur) { this.finishNode(cur, "SwitchCase"); }
  this.next(); // Closing brace
  this.labels.pop();
  return this.finishNode(node, "SwitchStatement")
};

pp$8.parseThrowStatement = function(node) {
  this.next();
  if (lineBreak.test(this.input.slice(this.lastTokEnd, this.start)))
    { this.raise(this.lastTokEnd, "Illegal newline after throw"); }
  node.argument = this.parseExpression();
  this.semicolon();
  return this.finishNode(node, "ThrowStatement")
};

// Reused empty array added for node fields that are always empty.

var empty$1 = [];

pp$8.parseCatchClauseParam = function() {
  var param = this.parseBindingAtom();
  var simple = param.type === "Identifier";
  this.enterScope(simple ? SCOPE_SIMPLE_CATCH : 0);
  this.checkLValPattern(param, simple ? BIND_SIMPLE_CATCH : BIND_LEXICAL);
  this.expect(types$1.parenR);

  return param
};

pp$8.parseTryStatement = function(node) {
  this.next();
  node.block = this.parseBlock();
  node.handler = null;
  if (this.type === types$1._catch) {
    var clause = this.startNode();
    this.next();
    if (this.eat(types$1.parenL)) {
      clause.param = this.parseCatchClauseParam();
    } else {
      if (this.options.ecmaVersion < 10) { this.unexpected(); }
      clause.param = null;
      this.enterScope(0);
    }
    clause.body = this.parseBlock(false);
    this.exitScope();
    node.handler = this.finishNode(clause, "CatchClause");
  }
  node.finalizer = this.eat(types$1._finally) ? this.parseBlock() : null;
  if (!node.handler && !node.finalizer)
    { this.raise(node.start, "Missing catch or finally clause"); }
  return this.finishNode(node, "TryStatement")
};

pp$8.parseVarStatement = function(node, kind, allowMissingInitializer) {
  this.next();
  this.parseVar(node, false, kind, allowMissingInitializer);
  this.semicolon();
  return this.finishNode(node, "VariableDeclaration")
};

pp$8.parseWhileStatement = function(node) {
  this.next();
  node.test = this.parseParenExpression();
  this.labels.push(loopLabel);
  node.body = this.parseStatement("while");
  this.labels.pop();
  return this.finishNode(node, "WhileStatement")
};

pp$8.parseWithStatement = function(node) {
  if (this.strict) { this.raise(this.start, "'with' in strict mode"); }
  this.next();
  node.object = this.parseParenExpression();
  node.body = this.parseStatement("with");
  return this.finishNode(node, "WithStatement")
};

pp$8.parseEmptyStatement = function(node) {
  this.next();
  return this.finishNode(node, "EmptyStatement")
};

pp$8.parseLabeledStatement = function(node, maybeName, expr, context) {
  for (var i$1 = 0, list = this.labels; i$1 < list.length; i$1 += 1)
    {
    var label = list[i$1];

    if (label.name === maybeName)
      { this.raise(expr.start, "Label '" + maybeName + "' is already declared");
  } }
  var kind = this.type.isLoop ? "loop" : this.type === types$1._switch ? "switch" : null;
  for (var i = this.labels.length - 1; i >= 0; i--) {
    var label$1 = this.labels[i];
    if (label$1.statementStart === node.start) {
      // Update information about previous labels on this node
      label$1.statementStart = this.start;
      label$1.kind = kind;
    } else { break }
  }
  this.labels.push({name: maybeName, kind: kind, statementStart: this.start});
  node.body = this.parseStatement(context ? context.indexOf("label") === -1 ? context + "label" : context : "label");
  this.labels.pop();
  node.label = expr;
  return this.finishNode(node, "LabeledStatement")
};

pp$8.parseExpressionStatement = function(node, expr) {
  node.expression = expr;
  this.semicolon();
  return this.finishNode(node, "ExpressionStatement")
};

// Parse a semicolon-enclosed block of statements, handling `"use
// strict"` declarations when `allowStrict` is true (used for
// function bodies).

pp$8.parseBlock = function(createNewLexicalScope, node, exitStrict) {
  if ( createNewLexicalScope === void 0 ) createNewLexicalScope = true;
  if ( node === void 0 ) node = this.startNode();

  node.body = [];
  this.expect(types$1.braceL);
  if (createNewLexicalScope) { this.enterScope(0); }
  while (this.type !== types$1.braceR) {
    var stmt = this.parseStatement(null);
    node.body.push(stmt);
  }
  if (exitStrict) { this.strict = false; }
  this.next();
  if (createNewLexicalScope) { this.exitScope(); }
  return this.finishNode(node, "BlockStatement")
};

// Parse a regular `for` loop. The disambiguation code in
// `parseStatement` will already have parsed the init statement or
// expression.

pp$8.parseFor = function(node, init) {
  node.init = init;
  this.expect(types$1.semi);
  node.test = this.type === types$1.semi ? null : this.parseExpression();
  this.expect(types$1.semi);
  node.update = this.type === types$1.parenR ? null : this.parseExpression();
  this.expect(types$1.parenR);
  node.body = this.parseStatement("for");
  this.exitScope();
  this.labels.pop();
  return this.finishNode(node, "ForStatement")
};

// Parse a `for`/`in` and `for`/`of` loop, which are almost
// same from parser's perspective.

pp$8.parseForIn = function(node, init) {
  var isForIn = this.type === types$1._in;
  this.next();

  if (
    init.type === "VariableDeclaration" &&
    init.declarations[0].init != null &&
    (
      !isForIn ||
      this.options.ecmaVersion < 8 ||
      this.strict ||
      init.kind !== "var" ||
      init.declarations[0].id.type !== "Identifier"
    )
  ) {
    this.raise(
      init.start,
      ((isForIn ? "for-in" : "for-of") + " loop variable declaration may not have an initializer")
    );
  }
  node.left = init;
  node.right = isForIn ? this.parseExpression() : this.parseMaybeAssign();
  this.expect(types$1.parenR);
  node.body = this.parseStatement("for");
  this.exitScope();
  this.labels.pop();
  return this.finishNode(node, isForIn ? "ForInStatement" : "ForOfStatement")
};

// Parse a list of variable declarations.

pp$8.parseVar = function(node, isFor, kind, allowMissingInitializer) {
  node.declarations = [];
  node.kind = kind;
  for (;;) {
    var decl = this.startNode();
    this.parseVarId(decl, kind);
    if (this.eat(types$1.eq)) {
      decl.init = this.parseMaybeAssign(isFor);
    } else if (!allowMissingInitializer && kind === "const" && !(this.type === types$1._in || (this.options.ecmaVersion >= 6 && this.isContextual("of")))) {
      this.unexpected();
    } else if (!allowMissingInitializer && (kind === "using" || kind === "await using") && this.options.ecmaVersion >= 17 && this.type !== types$1._in && !this.isContextual("of")) {
      this.raise(this.lastTokEnd, ("Missing initializer in " + kind + " declaration"));
    } else if (!allowMissingInitializer && decl.id.type !== "Identifier" && !(isFor && (this.type === types$1._in || this.isContextual("of")))) {
      this.raise(this.lastTokEnd, "Complex binding patterns require an initialization value");
    } else {
      decl.init = null;
    }
    node.declarations.push(this.finishNode(decl, "VariableDeclarator"));
    if (!this.eat(types$1.comma)) { break }
  }
  return node
};

pp$8.parseVarId = function(decl, kind) {
  decl.id = kind === "using" || kind === "await using"
    ? this.parseIdent()
    : this.parseBindingAtom();

  this.checkLValPattern(decl.id, kind === "var" ? BIND_VAR : BIND_LEXICAL, false);
};

var FUNC_STATEMENT = 1, FUNC_HANGING_STATEMENT = 2, FUNC_NULLABLE_ID = 4;

// Parse a function declaration or literal (depending on the
// `statement & FUNC_STATEMENT`).

// Remove `allowExpressionBody` for 7.0.0, as it is only called with false
pp$8.parseFunction = function(node, statement, allowExpressionBody, isAsync, forInit) {
  this.initFunction(node);
  if (this.options.ecmaVersion >= 9 || this.options.ecmaVersion >= 6 && !isAsync) {
    if (this.type === types$1.star && (statement & FUNC_HANGING_STATEMENT))
      { this.unexpected(); }
    node.generator = this.eat(types$1.star);
  }
  if (this.options.ecmaVersion >= 8)
    { node.async = !!isAsync; }

  if (statement & FUNC_STATEMENT) {
    node.id = (statement & FUNC_NULLABLE_ID) && this.type !== types$1.name ? null : this.parseIdent();
    if (node.id && !(statement & FUNC_HANGING_STATEMENT))
      // If it is a regular function declaration in sloppy mode, then it is
      // subject to Annex B semantics (BIND_FUNCTION). Otherwise, the binding
      // mode depends on properties of the current scope (see
      // treatFunctionsAsVar).
      { this.checkLValSimple(node.id, (this.strict || node.generator || node.async) ? this.treatFunctionsAsVar ? BIND_VAR : BIND_LEXICAL : BIND_FUNCTION); }
  }

  var oldYieldPos = this.yieldPos, oldAwaitPos = this.awaitPos, oldAwaitIdentPos = this.awaitIdentPos;
  this.yieldPos = 0;
  this.awaitPos = 0;
  this.awaitIdentPos = 0;
  this.enterScope(functionFlags(node.async, node.generator));

  if (!(statement & FUNC_STATEMENT))
    { node.id = this.type === types$1.name ? this.parseIdent() : null; }

  this.parseFunctionParams(node);
  this.parseFunctionBody(node, allowExpressionBody, false, forInit);

  this.yieldPos = oldYieldPos;
  this.awaitPos = oldAwaitPos;
  this.awaitIdentPos = oldAwaitIdentPos;
  return this.finishNode(node, (statement & FUNC_STATEMENT) ? "FunctionDeclaration" : "FunctionExpression")
};

pp$8.parseFunctionParams = function(node) {
  this.expect(types$1.parenL);
  node.params = this.parseBindingList(types$1.parenR, false, this.options.ecmaVersion >= 8);
  this.checkYieldAwaitInDefaultParams();
};

// Parse a class declaration or literal (depending on the
// `isStatement` parameter).

pp$8.parseClass = function(node, isStatement) {
  this.next();

  // ecma-262 14.6 Class Definitions
  // A class definition is always strict mode code.
  var oldStrict = this.strict;
  this.strict = true;

  this.parseClassId(node, isStatement);
  this.parseClassSuper(node);
  var privateNameMap = this.enterClassBody();
  var classBody = this.startNode();
  var hadConstructor = false;
  classBody.body = [];
  this.expect(types$1.braceL);
  while (this.type !== types$1.braceR) {
    var element = this.parseClassElement(node.superClass !== null);
    if (element) {
      classBody.body.push(element);
      if (element.type === "MethodDefinition" && element.kind === "constructor") {
        if (hadConstructor) { this.raiseRecoverable(element.start, "Duplicate constructor in the same class"); }
        hadConstructor = true;
      } else if (element.key && element.key.type === "PrivateIdentifier" && isPrivateNameConflicted(privateNameMap, element)) {
        this.raiseRecoverable(element.key.start, ("Identifier '#" + (element.key.name) + "' has already been declared"));
      }
    }
  }
  this.strict = oldStrict;
  this.next();
  node.body = this.finishNode(classBody, "ClassBody");
  this.exitClassBody();
  return this.finishNode(node, isStatement ? "ClassDeclaration" : "ClassExpression")
};

pp$8.parseClassElement = function(constructorAllowsSuper) {
  if (this.eat(types$1.semi)) { return null }

  var ecmaVersion = this.options.ecmaVersion;
  var node = this.startNode();
  var keyName = "";
  var isGenerator = false;
  var isAsync = false;
  var kind = "method";
  var isStatic = false;

  if (this.eatContextual("static")) {
    // Parse static init block
    if (ecmaVersion >= 13 && this.eat(types$1.braceL)) {
      this.parseClassStaticBlock(node);
      return node
    }
    if (this.isClassElementNameStart() || this.type === types$1.star) {
      isStatic = true;
    } else {
      keyName = "static";
    }
  }
  node.static = isStatic;
  if (!keyName && ecmaVersion >= 8 && this.eatContextual("async")) {
    if ((this.isClassElementNameStart() || this.type === types$1.star) && !this.canInsertSemicolon()) {
      isAsync = true;
    } else {
      keyName = "async";
    }
  }
  if (!keyName && (ecmaVersion >= 9 || !isAsync) && this.eat(types$1.star)) {
    isGenerator = true;
  }
  if (!keyName && !isAsync && !isGenerator) {
    var lastValue = this.value;
    if (this.eatContextual("get") || this.eatContextual("set")) {
      if (this.isClassElementNameStart()) {
        kind = lastValue;
      } else {
        keyName = lastValue;
      }
    }
  }

  // Parse element name
  if (keyName) {
    // 'async', 'get', 'set', or 'static' were not a keyword contextually.
    // The last token is any of those. Make it the element name.
    node.computed = false;
    node.key = this.startNodeAt(this.lastTokStart, this.lastTokStartLoc);
    node.key.name = keyName;
    this.finishNode(node.key, "Identifier");
  } else {
    this.parseClassElementName(node);
  }

  // Parse element value
  if (ecmaVersion < 13 || this.type === types$1.parenL || kind !== "method" || isGenerator || isAsync) {
    var isConstructor = !node.static && checkKeyName(node, "constructor");
    var allowsDirectSuper = isConstructor && constructorAllowsSuper;
    // Couldn't move this check into the 'parseClassMethod' method for backward compatibility.
    if (isConstructor && kind !== "method") { this.raise(node.key.start, "Constructor can't have get/set modifier"); }
    node.kind = isConstructor ? "constructor" : kind;
    this.parseClassMethod(node, isGenerator, isAsync, allowsDirectSuper);
  } else {
    this.parseClassField(node);
  }

  return node
};

pp$8.isClassElementNameStart = function() {
  return (
    this.type === types$1.name ||
    this.type === types$1.privateId ||
    this.type === types$1.num ||
    this.type === types$1.string ||
    this.type === types$1.bracketL ||
    this.type.keyword
  )
};

pp$8.parseClassElementName = function(element) {
  if (this.type === types$1.privateId) {
    if (this.value === "constructor") {
      this.raise(this.start, "Classes can't have an element named '#constructor'");
    }
    element.computed = false;
    element.key = this.parsePrivateIdent();
  } else {
    this.parsePropertyName(element);
  }
};

pp$8.parseClassMethod = function(method, isGenerator, isAsync, allowsDirectSuper) {
  // Check key and flags
  var key = method.key;
  if (method.kind === "constructor") {
    if (isGenerator) { this.raise(key.start, "Constructor can't be a generator"); }
    if (isAsync) { this.raise(key.start, "Constructor can't be an async method"); }
  } else if (method.static && checkKeyName(method, "prototype")) {
    this.raise(key.start, "Classes may not have a static property named prototype");
  }

  // Parse value
  var value = method.value = this.parseMethod(isGenerator, isAsync, allowsDirectSuper);

  // Check value
  if (method.kind === "get" && value.params.length !== 0)
    { this.raiseRecoverable(value.start, "getter should have no params"); }
  if (method.kind === "set" && value.params.length !== 1)
    { this.raiseRecoverable(value.start, "setter should have exactly one param"); }
  if (method.kind === "set" && value.params[0].type === "RestElement")
    { this.raiseRecoverable(value.params[0].start, "Setter cannot use rest params"); }

  return this.finishNode(method, "MethodDefinition")
};

pp$8.parseClassField = function(field) {
  if (checkKeyName(field, "constructor")) {
    this.raise(field.key.start, "Classes can't have a field named 'constructor'");
  } else if (field.static && checkKeyName(field, "prototype")) {
    this.raise(field.key.start, "Classes can't have a static field named 'prototype'");
  }

  if (this.eat(types$1.eq)) {
    // To raise SyntaxError if 'arguments' exists in the initializer.
    this.enterScope(SCOPE_CLASS_FIELD_INIT | SCOPE_SUPER);
    field.value = this.parseMaybeAssign();
    this.exitScope();
  } else {
    field.value = null;
  }
  this.semicolon();

  return this.finishNode(field, "PropertyDefinition")
};

pp$8.parseClassStaticBlock = function(node) {
  node.body = [];

  var oldLabels = this.labels;
  this.labels = [];
  this.enterScope(SCOPE_CLASS_STATIC_BLOCK | SCOPE_SUPER);
  while (this.type !== types$1.braceR) {
    var stmt = this.parseStatement(null);
    node.body.push(stmt);
  }
  this.next();
  this.exitScope();
  this.labels = oldLabels;

  return this.finishNode(node, "StaticBlock")
};

pp$8.parseClassId = function(node, isStatement) {
  if (this.type === types$1.name) {
    node.id = this.parseIdent();
    if (isStatement)
      { this.checkLValSimple(node.id, BIND_LEXICAL, false); }
  } else {
    if (isStatement === true)
      { this.unexpected(); }
    node.id = null;
  }
};

pp$8.parseClassSuper = function(node) {
  node.superClass = this.eat(types$1._extends) ? this.parseExprSubscripts(null, false) : null;
};

pp$8.enterClassBody = function() {
  var element = {declared: Object.create(null), used: []};
  this.privateNameStack.push(element);
  return element.declared
};

pp$8.exitClassBody = function() {
  var ref = this.privateNameStack.pop();
  var declared = ref.declared;
  var used = ref.used;
  if (!this.options.checkPrivateFields) { return }
  var len = this.privateNameStack.length;
  var parent = len === 0 ? null : this.privateNameStack[len - 1];
  for (var i = 0; i < used.length; ++i) {
    var id = used[i];
    if (!hasOwn(declared, id.name)) {
      if (parent) {
        parent.used.push(id);
      } else {
        this.raiseRecoverable(id.start, ("Private field '#" + (id.name) + "' must be declared in an enclosing class"));
      }
    }
  }
};

function isPrivateNameConflicted(privateNameMap, element) {
  var name = element.key.name;
  var curr = privateNameMap[name];

  var next = "true";
  if (element.type === "MethodDefinition" && (element.kind === "get" || element.kind === "set")) {
    next = (element.static ? "s" : "i") + element.kind;
  }

  // `class { get #a(){}; static set #a(_){} }` is also conflict.
  if (
    curr === "iget" && next === "iset" ||
    curr === "iset" && next === "iget" ||
    curr === "sget" && next === "sset" ||
    curr === "sset" && next === "sget"
  ) {
    privateNameMap[name] = "true";
    return false
  } else if (!curr) {
    privateNameMap[name] = next;
    return false
  } else {
    return true
  }
}

function checkKeyName(node, name) {
  var computed = node.computed;
  var key = node.key;
  return !computed && (
    key.type === "Identifier" && key.name === name ||
    key.type === "Literal" && key.value === name
  )
}

// Parses module export declaration.

pp$8.parseExportAllDeclaration = function(node, exports$1) {
  if (this.options.ecmaVersion >= 11) {
    if (this.eatContextual("as")) {
      node.exported = this.parseModuleExportName();
      this.checkExport(exports$1, node.exported, this.lastTokStart);
    } else {
      node.exported = null;
    }
  }
  this.expectContextual("from");
  if (this.type !== types$1.string) { this.unexpected(); }
  node.source = this.parseExprAtom();
  if (this.options.ecmaVersion >= 16)
    { node.attributes = this.parseWithClause(); }
  this.semicolon();
  return this.finishNode(node, "ExportAllDeclaration")
};

pp$8.parseExport = function(node, exports$1) {
  this.next();
  // export * from '...'
  if (this.eat(types$1.star)) {
    return this.parseExportAllDeclaration(node, exports$1)
  }
  if (this.eat(types$1._default)) { // export default ...
    this.checkExport(exports$1, "default", this.lastTokStart);
    node.declaration = this.parseExportDefaultDeclaration();
    return this.finishNode(node, "ExportDefaultDeclaration")
  }
  // export var|const|let|function|class ...
  if (this.shouldParseExportStatement()) {
    node.declaration = this.parseExportDeclaration(node);
    if (node.declaration.type === "VariableDeclaration")
      { this.checkVariableExport(exports$1, node.declaration.declarations); }
    else
      { this.checkExport(exports$1, node.declaration.id, node.declaration.id.start); }
    node.specifiers = [];
    node.source = null;
    if (this.options.ecmaVersion >= 16)
      { node.attributes = []; }
  } else { // export { x, y as z } [from '...']
    node.declaration = null;
    node.specifiers = this.parseExportSpecifiers(exports$1);
    if (this.eatContextual("from")) {
      if (this.type !== types$1.string) { this.unexpected(); }
      node.source = this.parseExprAtom();
      if (this.options.ecmaVersion >= 16)
        { node.attributes = this.parseWithClause(); }
    } else {
      for (var i = 0, list = node.specifiers; i < list.length; i += 1) {
        // check for keywords used as local names
        var spec = list[i];

        this.checkUnreserved(spec.local);
        // check if export is defined
        this.checkLocalExport(spec.local);

        if (spec.local.type === "Literal") {
          this.raise(spec.local.start, "A string literal cannot be used as an exported binding without `from`.");
        }
      }

      node.source = null;
      if (this.options.ecmaVersion >= 16)
        { node.attributes = []; }
    }
    this.semicolon();
  }
  return this.finishNode(node, "ExportNamedDeclaration")
};

pp$8.parseExportDeclaration = function(node) {
  return this.parseStatement(null)
};

pp$8.parseExportDefaultDeclaration = function() {
  var isAsync;
  if (this.type === types$1._function || (isAsync = this.isAsyncFunction())) {
    var fNode = this.startNode();
    this.next();
    if (isAsync) { this.next(); }
    return this.parseFunction(fNode, FUNC_STATEMENT | FUNC_NULLABLE_ID, false, isAsync)
  } else if (this.type === types$1._class) {
    var cNode = this.startNode();
    return this.parseClass(cNode, "nullableID")
  } else {
    var declaration = this.parseMaybeAssign();
    this.semicolon();
    return declaration
  }
};

pp$8.checkExport = function(exports$1, name, pos) {
  if (!exports$1) { return }
  if (typeof name !== "string")
    { name = name.type === "Identifier" ? name.name : name.value; }
  if (hasOwn(exports$1, name))
    { this.raiseRecoverable(pos, "Duplicate export '" + name + "'"); }
  exports$1[name] = true;
};

pp$8.checkPatternExport = function(exports$1, pat) {
  var type = pat.type;
  if (type === "Identifier")
    { this.checkExport(exports$1, pat, pat.start); }
  else if (type === "ObjectPattern")
    { for (var i = 0, list = pat.properties; i < list.length; i += 1)
      {
        var prop = list[i];

        this.checkPatternExport(exports$1, prop);
      } }
  else if (type === "ArrayPattern")
    { for (var i$1 = 0, list$1 = pat.elements; i$1 < list$1.length; i$1 += 1) {
      var elt = list$1[i$1];

        if (elt) { this.checkPatternExport(exports$1, elt); }
    } }
  else if (type === "Property")
    { this.checkPatternExport(exports$1, pat.value); }
  else if (type === "AssignmentPattern")
    { this.checkPatternExport(exports$1, pat.left); }
  else if (type === "RestElement")
    { this.checkPatternExport(exports$1, pat.argument); }
};

pp$8.checkVariableExport = function(exports$1, decls) {
  if (!exports$1) { return }
  for (var i = 0, list = decls; i < list.length; i += 1)
    {
    var decl = list[i];

    this.checkPatternExport(exports$1, decl.id);
  }
};

pp$8.shouldParseExportStatement = function() {
  return this.type.keyword === "var" ||
    this.type.keyword === "const" ||
    this.type.keyword === "class" ||
    this.type.keyword === "function" ||
    this.isLet() ||
    this.isAsyncFunction()
};

// Parses a comma-separated list of module exports.

pp$8.parseExportSpecifier = function(exports$1) {
  var node = this.startNode();
  node.local = this.parseModuleExportName();

  node.exported = this.eatContextual("as") ? this.parseModuleExportName() : node.local;
  this.checkExport(
    exports$1,
    node.exported,
    node.exported.start
  );

  return this.finishNode(node, "ExportSpecifier")
};

pp$8.parseExportSpecifiers = function(exports$1) {
  var nodes = [], first = true;
  // export { x, y as z } [from '...']
  this.expect(types$1.braceL);
  while (!this.eat(types$1.braceR)) {
    if (!first) {
      this.expect(types$1.comma);
      if (this.afterTrailingComma(types$1.braceR)) { break }
    } else { first = false; }

    nodes.push(this.parseExportSpecifier(exports$1));
  }
  return nodes
};

// Parses import declaration.

pp$8.parseImport = function(node) {
  this.next();

  // import '...'
  if (this.type === types$1.string) {
    node.specifiers = empty$1;
    node.source = this.parseExprAtom();
  } else {
    node.specifiers = this.parseImportSpecifiers();
    this.expectContextual("from");
    node.source = this.type === types$1.string ? this.parseExprAtom() : this.unexpected();
  }
  if (this.options.ecmaVersion >= 16)
    { node.attributes = this.parseWithClause(); }
  this.semicolon();
  return this.finishNode(node, "ImportDeclaration")
};

// Parses a comma-separated list of module imports.

pp$8.parseImportSpecifier = function() {
  var node = this.startNode();
  node.imported = this.parseModuleExportName();

  if (this.eatContextual("as")) {
    node.local = this.parseIdent();
  } else {
    this.checkUnreserved(node.imported);
    node.local = node.imported;
  }
  this.checkLValSimple(node.local, BIND_LEXICAL);

  return this.finishNode(node, "ImportSpecifier")
};

pp$8.parseImportDefaultSpecifier = function() {
  // import defaultObj, { x, y as z } from '...'
  var node = this.startNode();
  node.local = this.parseIdent();
  this.checkLValSimple(node.local, BIND_LEXICAL);
  return this.finishNode(node, "ImportDefaultSpecifier")
};

pp$8.parseImportNamespaceSpecifier = function() {
  var node = this.startNode();
  this.next();
  this.expectContextual("as");
  node.local = this.parseIdent();
  this.checkLValSimple(node.local, BIND_LEXICAL);
  return this.finishNode(node, "ImportNamespaceSpecifier")
};

pp$8.parseImportSpecifiers = function() {
  var nodes = [], first = true;
  if (this.type === types$1.name) {
    nodes.push(this.parseImportDefaultSpecifier());
    if (!this.eat(types$1.comma)) { return nodes }
  }
  if (this.type === types$1.star) {
    nodes.push(this.parseImportNamespaceSpecifier());
    return nodes
  }
  this.expect(types$1.braceL);
  while (!this.eat(types$1.braceR)) {
    if (!first) {
      this.expect(types$1.comma);
      if (this.afterTrailingComma(types$1.braceR)) { break }
    } else { first = false; }

    nodes.push(this.parseImportSpecifier());
  }
  return nodes
};

pp$8.parseWithClause = function() {
  var nodes = [];
  if (!this.eat(types$1._with)) {
    return nodes
  }
  this.expect(types$1.braceL);
  var attributeKeys = {};
  var first = true;
  while (!this.eat(types$1.braceR)) {
    if (!first) {
      this.expect(types$1.comma);
      if (this.afterTrailingComma(types$1.braceR)) { break }
    } else { first = false; }

    var attr = this.parseImportAttribute();
    var keyName = attr.key.type === "Identifier" ? attr.key.name : attr.key.value;
    if (hasOwn(attributeKeys, keyName))
      { this.raiseRecoverable(attr.key.start, "Duplicate attribute key '" + keyName + "'"); }
    attributeKeys[keyName] = true;
    nodes.push(attr);
  }
  return nodes
};

pp$8.parseImportAttribute = function() {
  var node = this.startNode();
  node.key = this.type === types$1.string ? this.parseExprAtom() : this.parseIdent(this.options.allowReserved !== "never");
  this.expect(types$1.colon);
  if (this.type !== types$1.string) {
    this.unexpected();
  }
  node.value = this.parseExprAtom();
  return this.finishNode(node, "ImportAttribute")
};

pp$8.parseModuleExportName = function() {
  if (this.options.ecmaVersion >= 13 && this.type === types$1.string) {
    var stringLiteral = this.parseLiteral(this.value);
    if (loneSurrogate.test(stringLiteral.value)) {
      this.raise(stringLiteral.start, "An export name cannot include a lone surrogate.");
    }
    return stringLiteral
  }
  return this.parseIdent(true)
};

// Set `ExpressionStatement#directive` property for directive prologues.
pp$8.adaptDirectivePrologue = function(statements) {
  for (var i = 0; i < statements.length && this.isDirectiveCandidate(statements[i]); ++i) {
    statements[i].directive = statements[i].expression.raw.slice(1, -1);
  }
};
pp$8.isDirectiveCandidate = function(statement) {
  return (
    this.options.ecmaVersion >= 5 &&
    statement.type === "ExpressionStatement" &&
    statement.expression.type === "Literal" &&
    typeof statement.expression.value === "string" &&
    // Reject parenthesized strings.
    (this.input[statement.start] === "\"" || this.input[statement.start] === "'")
  )
};

var pp$7 = Parser.prototype;

// Convert existing expression atom to assignable pattern
// if possible.

pp$7.toAssignable = function(node, isBinding, refDestructuringErrors) {
  if (this.options.ecmaVersion >= 6 && node) {
    switch (node.type) {
    case "Identifier":
      if (this.inAsync && node.name === "await")
        { this.raise(node.start, "Cannot use 'await' as identifier inside an async function"); }
      break

    case "ObjectPattern":
    case "ArrayPattern":
    case "AssignmentPattern":
    case "RestElement":
      break

    case "ObjectExpression":
      node.type = "ObjectPattern";
      if (refDestructuringErrors) { this.checkPatternErrors(refDestructuringErrors, true); }
      for (var i = 0, list = node.properties; i < list.length; i += 1) {
        var prop = list[i];

      this.toAssignable(prop, isBinding);
        // Early error:
        //   AssignmentRestProperty[Yield, Await] :
        //     `...` DestructuringAssignmentTarget[Yield, Await]
        //
        //   It is a Syntax Error if |DestructuringAssignmentTarget| is an |ArrayLiteral| or an |ObjectLiteral|.
        if (
          prop.type === "RestElement" &&
          (prop.argument.type === "ArrayPattern" || prop.argument.type === "ObjectPattern")
        ) {
          this.raise(prop.argument.start, "Unexpected token");
        }
      }
      break

    case "Property":
      // AssignmentProperty has type === "Property"
      if (node.kind !== "init") { this.raise(node.key.start, "Object pattern can't contain getter or setter"); }
      this.toAssignable(node.value, isBinding);
      break

    case "ArrayExpression":
      node.type = "ArrayPattern";
      if (refDestructuringErrors) { this.checkPatternErrors(refDestructuringErrors, true); }
      this.toAssignableList(node.elements, isBinding);
      break

    case "SpreadElement":
      node.type = "RestElement";
      this.toAssignable(node.argument, isBinding);
      if (node.argument.type === "AssignmentPattern")
        { this.raise(node.argument.start, "Rest elements cannot have a default value"); }
      break

    case "AssignmentExpression":
      if (node.operator !== "=") { this.raise(node.left.end, "Only '=' operator can be used for specifying default value."); }
      node.type = "AssignmentPattern";
      delete node.operator;
      this.toAssignable(node.left, isBinding);
      break

    case "ParenthesizedExpression":
      this.toAssignable(node.expression, isBinding, refDestructuringErrors);
      break

    case "ChainExpression":
      this.raiseRecoverable(node.start, "Optional chaining cannot appear in left-hand side");
      break

    case "MemberExpression":
      if (!isBinding) { break }

    default:
      this.raise(node.start, "Assigning to rvalue");
    }
  } else if (refDestructuringErrors) { this.checkPatternErrors(refDestructuringErrors, true); }
  return node
};

// Convert list of expression atoms to binding list.

pp$7.toAssignableList = function(exprList, isBinding) {
  var end = exprList.length;
  for (var i = 0; i < end; i++) {
    var elt = exprList[i];
    if (elt) { this.toAssignable(elt, isBinding); }
  }
  if (end) {
    var last = exprList[end - 1];
    if (this.options.ecmaVersion === 6 && isBinding && last && last.type === "RestElement" && last.argument.type !== "Identifier")
      { this.unexpected(last.argument.start); }
  }
  return exprList
};

// Parses spread element.

pp$7.parseSpread = function(refDestructuringErrors) {
  var node = this.startNode();
  this.next();
  node.argument = this.parseMaybeAssign(false, refDestructuringErrors);
  return this.finishNode(node, "SpreadElement")
};

pp$7.parseRestBinding = function() {
  var node = this.startNode();
  this.next();

  // RestElement inside of a function parameter must be an identifier
  if (this.options.ecmaVersion === 6 && this.type !== types$1.name)
    { this.unexpected(); }

  node.argument = this.parseBindingAtom();

  return this.finishNode(node, "RestElement")
};

// Parses lvalue (assignable) atom.

pp$7.parseBindingAtom = function() {
  if (this.options.ecmaVersion >= 6) {
    switch (this.type) {
    case types$1.bracketL:
      var node = this.startNode();
      this.next();
      node.elements = this.parseBindingList(types$1.bracketR, true, true);
      return this.finishNode(node, "ArrayPattern")

    case types$1.braceL:
      return this.parseObj(true)
    }
  }
  return this.parseIdent()
};

pp$7.parseBindingList = function(close, allowEmpty, allowTrailingComma, allowModifiers) {
  var elts = [], first = true;
  while (!this.eat(close)) {
    if (first) { first = false; }
    else { this.expect(types$1.comma); }
    if (allowEmpty && this.type === types$1.comma) {
      elts.push(null);
    } else if (allowTrailingComma && this.afterTrailingComma(close)) {
      break
    } else if (this.type === types$1.ellipsis) {
      var rest = this.parseRestBinding();
      this.parseBindingListItem(rest);
      elts.push(rest);
      if (this.type === types$1.comma) { this.raiseRecoverable(this.start, "Comma is not permitted after the rest element"); }
      this.expect(close);
      break
    } else {
      elts.push(this.parseAssignableListItem(allowModifiers));
    }
  }
  return elts
};

pp$7.parseAssignableListItem = function(allowModifiers) {
  var elem = this.parseMaybeDefault(this.start, this.startLoc);
  this.parseBindingListItem(elem);
  return elem
};

pp$7.parseBindingListItem = function(param) {
  return param
};

// Parses assignment pattern around given atom if possible.

pp$7.parseMaybeDefault = function(startPos, startLoc, left) {
  left = left || this.parseBindingAtom();
  if (this.options.ecmaVersion < 6 || !this.eat(types$1.eq)) { return left }
  var node = this.startNodeAt(startPos, startLoc);
  node.left = left;
  node.right = this.parseMaybeAssign();
  return this.finishNode(node, "AssignmentPattern")
};

// The following three functions all verify that a node is an lvalue —
// something that can be bound, or assigned to. In order to do so, they perform
// a variety of checks:
//
// - Check that none of the bound/assigned-to identifiers are reserved words.
// - Record name declarations for bindings in the appropriate scope.
// - Check duplicate argument names, if checkClashes is set.
//
// If a complex binding pattern is encountered (e.g., object and array
// destructuring), the entire pattern is recursively checked.
//
// There are three versions of checkLVal*() appropriate for different
// circumstances:
//
// - checkLValSimple() shall be used if the syntactic construct supports
//   nothing other than identifiers and member expressions. Parenthesized
//   expressions are also correctly handled. This is generally appropriate for
//   constructs for which the spec says
//
//   > It is a Syntax Error if AssignmentTargetType of [the production] is not
//   > simple.
//
//   It is also appropriate for checking if an identifier is valid and not
//   defined elsewhere, like import declarations or function/class identifiers.
//
//   Examples where this is used include:
//     a += …;
//     import a from '…';
//   where a is the node to be checked.
//
// - checkLValPattern() shall be used if the syntactic construct supports
//   anything checkLValSimple() supports, as well as object and array
//   destructuring patterns. This is generally appropriate for constructs for
//   which the spec says
//
//   > It is a Syntax Error if [the production] is neither an ObjectLiteral nor
//   > an ArrayLiteral and AssignmentTargetType of [the production] is not
//   > simple.
//
//   Examples where this is used include:
//     (a = …);
//     const a = …;
//     try { … } catch (a) { … }
//   where a is the node to be checked.
//
// - checkLValInnerPattern() shall be used if the syntactic construct supports
//   anything checkLValPattern() supports, as well as default assignment
//   patterns, rest elements, and other constructs that may appear within an
//   object or array destructuring pattern.
//
//   As a special case, function parameters also use checkLValInnerPattern(),
//   as they also support defaults and rest constructs.
//
// These functions deliberately support both assignment and binding constructs,
// as the logic for both is exceedingly similar. If the node is the target of
// an assignment, then bindingType should be set to BIND_NONE. Otherwise, it
// should be set to the appropriate BIND_* constant, like BIND_VAR or
// BIND_LEXICAL.
//
// If the function is called with a non-BIND_NONE bindingType, then
// additionally a checkClashes object may be specified to allow checking for
// duplicate argument names. checkClashes is ignored if the provided construct
// is an assignment (i.e., bindingType is BIND_NONE).

pp$7.checkLValSimple = function(expr, bindingType, checkClashes) {
  if ( bindingType === void 0 ) bindingType = BIND_NONE;

  var isBind = bindingType !== BIND_NONE;

  switch (expr.type) {
  case "Identifier":
    if (this.strict && this.reservedWordsStrictBind.test(expr.name))
      { this.raiseRecoverable(expr.start, (isBind ? "Binding " : "Assigning to ") + expr.name + " in strict mode"); }
    if (isBind) {
      if (bindingType === BIND_LEXICAL && expr.name === "let")
        { this.raiseRecoverable(expr.start, "let is disallowed as a lexically bound name"); }
      if (checkClashes) {
        if (hasOwn(checkClashes, expr.name))
          { this.raiseRecoverable(expr.start, "Argument name clash"); }
        checkClashes[expr.name] = true;
      }
      if (bindingType !== BIND_OUTSIDE) { this.declareName(expr.name, bindingType, expr.start); }
    }
    break

  case "ChainExpression":
    this.raiseRecoverable(expr.start, "Optional chaining cannot appear in left-hand side");
    break

  case "MemberExpression":
    if (isBind) { this.raiseRecoverable(expr.start, "Binding member expression"); }
    break

  case "ParenthesizedExpression":
    if (isBind) { this.raiseRecoverable(expr.start, "Binding parenthesized expression"); }
    return this.checkLValSimple(expr.expression, bindingType, checkClashes)

  default:
    this.raise(expr.start, (isBind ? "Binding" : "Assigning to") + " rvalue");
  }
};

pp$7.checkLValPattern = function(expr, bindingType, checkClashes) {
  if ( bindingType === void 0 ) bindingType = BIND_NONE;

  switch (expr.type) {
  case "ObjectPattern":
    for (var i = 0, list = expr.properties; i < list.length; i += 1) {
      var prop = list[i];

    this.checkLValInnerPattern(prop, bindingType, checkClashes);
    }
    break

  case "ArrayPattern":
    for (var i$1 = 0, list$1 = expr.elements; i$1 < list$1.length; i$1 += 1) {
      var elem = list$1[i$1];

    if (elem) { this.checkLValInnerPattern(elem, bindingType, checkClashes); }
    }
    break

  default:
    this.checkLValSimple(expr, bindingType, checkClashes);
  }
};

pp$7.checkLValInnerPattern = function(expr, bindingType, checkClashes) {
  if ( bindingType === void 0 ) bindingType = BIND_NONE;

  switch (expr.type) {
  case "Property":
    // AssignmentProperty has type === "Property"
    this.checkLValInnerPattern(expr.value, bindingType, checkClashes);
    break

  case "AssignmentPattern":
    this.checkLValPattern(expr.left, bindingType, checkClashes);
    break

  case "RestElement":
    this.checkLValPattern(expr.argument, bindingType, checkClashes);
    break

  default:
    this.checkLValPattern(expr, bindingType, checkClashes);
  }
};

// The algorithm used to determine whether a regexp can appear at a
// given point in the program is loosely based on sweet.js' approach.
// See https://github.com/mozilla/sweet.js/wiki/design


var TokContext = function TokContext(token, isExpr, preserveSpace, override, generator) {
  this.token = token;
  this.isExpr = !!isExpr;
  this.preserveSpace = !!preserveSpace;
  this.override = override;
  this.generator = !!generator;
};

var types = {
  b_stat: new TokContext("{", false),
  b_expr: new TokContext("{", true),
  b_tmpl: new TokContext("${", false),
  p_stat: new TokContext("(", false),
  p_expr: new TokContext("(", true),
  q_tmpl: new TokContext("`", true, true, function (p) { return p.tryReadTemplateToken(); }),
  f_stat: new TokContext("function", false),
  f_expr: new TokContext("function", true),
  f_expr_gen: new TokContext("function", true, false, null, true),
  f_gen: new TokContext("function", false, false, null, true)
};

var pp$6 = Parser.prototype;

pp$6.initialContext = function() {
  return [types.b_stat]
};

pp$6.curContext = function() {
  return this.context[this.context.length - 1]
};

pp$6.braceIsBlock = function(prevType) {
  var parent = this.curContext();
  if (parent === types.f_expr || parent === types.f_stat)
    { return true }
  if (prevType === types$1.colon && (parent === types.b_stat || parent === types.b_expr))
    { return !parent.isExpr }

  // The check for `tt.name && exprAllowed` detects whether we are
  // after a `yield` or `of` construct. See the `updateContext` for
  // `tt.name`.
  if (prevType === types$1._return || prevType === types$1.name && this.exprAllowed)
    { return lineBreak.test(this.input.slice(this.lastTokEnd, this.start)) }
  if (prevType === types$1._else || prevType === types$1.semi || prevType === types$1.eof || prevType === types$1.parenR || prevType === types$1.arrow)
    { return true }
  if (prevType === types$1.braceL)
    { return parent === types.b_stat }
  if (prevType === types$1._var || prevType === types$1._const || prevType === types$1.name)
    { return false }
  return !this.exprAllowed
};

pp$6.inGeneratorContext = function() {
  for (var i = this.context.length - 1; i >= 1; i--) {
    var context = this.context[i];
    if (context.token === "function")
      { return context.generator }
  }
  return false
};

pp$6.updateContext = function(prevType) {
  var update, type = this.type;
  if (type.keyword && prevType === types$1.dot)
    { this.exprAllowed = false; }
  else if (update = type.updateContext)
    { update.call(this, prevType); }
  else
    { this.exprAllowed = type.beforeExpr; }
};

// Used to handle edge cases when token context could not be inferred correctly during tokenization phase

pp$6.overrideContext = function(tokenCtx) {
  if (this.curContext() !== tokenCtx) {
    this.context[this.context.length - 1] = tokenCtx;
  }
};

// Token-specific context update code

types$1.parenR.updateContext = types$1.braceR.updateContext = function() {
  if (this.context.length === 1) {
    this.exprAllowed = true;
    return
  }
  var out = this.context.pop();
  if (out === types.b_stat && this.curContext().token === "function") {
    out = this.context.pop();
  }
  this.exprAllowed = !out.isExpr;
};

types$1.braceL.updateContext = function(prevType) {
  this.context.push(this.braceIsBlock(prevType) ? types.b_stat : types.b_expr);
  this.exprAllowed = true;
};

types$1.dollarBraceL.updateContext = function() {
  this.context.push(types.b_tmpl);
  this.exprAllowed = true;
};

types$1.parenL.updateContext = function(prevType) {
  var statementParens = prevType === types$1._if || prevType === types$1._for || prevType === types$1._with || prevType === types$1._while;
  this.context.push(statementParens ? types.p_stat : types.p_expr);
  this.exprAllowed = true;
};

types$1.incDec.updateContext = function() {
  // tokExprAllowed stays unchanged
};

types$1._function.updateContext = types$1._class.updateContext = function(prevType) {
  if (prevType.beforeExpr && prevType !== types$1._else &&
      !(prevType === types$1.semi && this.curContext() !== types.p_stat) &&
      !(prevType === types$1._return && lineBreak.test(this.input.slice(this.lastTokEnd, this.start))) &&
      !((prevType === types$1.colon || prevType === types$1.braceL) && this.curContext() === types.b_stat))
    { this.context.push(types.f_expr); }
  else
    { this.context.push(types.f_stat); }
  this.exprAllowed = false;
};

types$1.colon.updateContext = function() {
  if (this.curContext().token === "function") { this.context.pop(); }
  this.exprAllowed = true;
};

types$1.backQuote.updateContext = function() {
  if (this.curContext() === types.q_tmpl)
    { this.context.pop(); }
  else
    { this.context.push(types.q_tmpl); }
  this.exprAllowed = false;
};

types$1.star.updateContext = function(prevType) {
  if (prevType === types$1._function) {
    var index = this.context.length - 1;
    if (this.context[index] === types.f_expr)
      { this.context[index] = types.f_expr_gen; }
    else
      { this.context[index] = types.f_gen; }
  }
  this.exprAllowed = true;
};

types$1.name.updateContext = function(prevType) {
  var allowed = false;
  if (this.options.ecmaVersion >= 6 && prevType !== types$1.dot) {
    if (this.value === "of" && !this.exprAllowed ||
        this.value === "yield" && this.inGeneratorContext())
      { allowed = true; }
  }
  this.exprAllowed = allowed;
};

// A recursive descent parser operates by defining functions for all
// syntactic elements, and recursively calling those, each function
// advancing the input stream and returning an AST node. Precedence
// of constructs (for example, the fact that `!x[1]` means `!(x[1])`
// instead of `(!x)[1]` is handled by the fact that the parser
// function that parses unary prefix operators is called first, and
// in turn calls the function that parses `[]` subscripts — that
// way, it'll receive the node for `x[1]` already parsed, and wraps
// *that* in the unary operator node.
//
// Acorn uses an [operator precedence parser][opp] to handle binary
// operator precedence, because it is much more compact than using
// the technique outlined above, which uses different, nesting
// functions to specify precedence, for all of the ten binary
// precedence levels that JavaScript defines.
//
// [opp]: http://en.wikipedia.org/wiki/Operator-precedence_parser


var pp$5 = Parser.prototype;

// Check if property name clashes with already added.
// Object/class getters and setters are not allowed to clash —
// either with each other or with an init property — and in
// strict mode, init properties are also not allowed to be repeated.

pp$5.checkPropClash = function(prop, propHash, refDestructuringErrors) {
  if (this.options.ecmaVersion >= 9 && prop.type === "SpreadElement")
    { return }
  if (this.options.ecmaVersion >= 6 && (prop.computed || prop.method || prop.shorthand))
    { return }
  var key = prop.key;
  var name;
  switch (key.type) {
  case "Identifier": name = key.name; break
  case "Literal": name = String(key.value); break
  default: return
  }
  var kind = prop.kind;
  if (this.options.ecmaVersion >= 6) {
    if (name === "__proto__" && kind === "init") {
      if (propHash.proto) {
        if (refDestructuringErrors) {
          if (refDestructuringErrors.doubleProto < 0) {
            refDestructuringErrors.doubleProto = key.start;
          }
        } else {
          this.raiseRecoverable(key.start, "Redefinition of __proto__ property");
        }
      }
      propHash.proto = true;
    }
    return
  }
  name = "$" + name;
  var other = propHash[name];
  if (other) {
    var redefinition;
    if (kind === "init") {
      redefinition = this.strict && other.init || other.get || other.set;
    } else {
      redefinition = other.init || other[kind];
    }
    if (redefinition)
      { this.raiseRecoverable(key.start, "Redefinition of property"); }
  } else {
    other = propHash[name] = {
      init: false,
      get: false,
      set: false
    };
  }
  other[kind] = true;
};

// ### Expression parsing

// These nest, from the most general expression type at the top to
// 'atomic', nondivisible expression types at the bottom. Most of
// the functions will simply let the function(s) below them parse,
// and, *if* the syntactic construct they handle is present, wrap
// the AST node that the inner parser gave them in another node.

// Parse a full expression. The optional arguments are used to
// forbid the `in` operator (in for loops initalization expressions)
// and provide reference for storing '=' operator inside shorthand
// property assignment in contexts where both object expression
// and object pattern might appear (so it's possible to raise
// delayed syntax error at correct position).

pp$5.parseExpression = function(forInit, refDestructuringErrors) {
  var this$1$1 = this;

  return this.catchStackOverflow(function () {
    var startPos = this$1$1.start, startLoc = this$1$1.startLoc;
    var expr = this$1$1.parseMaybeAssign(forInit, refDestructuringErrors);
    if (this$1$1.type === types$1.comma) {
      var node = this$1$1.startNodeAt(startPos, startLoc);
      node.expressions = [expr];
      while (this$1$1.eat(types$1.comma)) { node.expressions.push(this$1$1.parseMaybeAssign(forInit, refDestructuringErrors)); }
      return this$1$1.finishNode(node, "SequenceExpression")
    }
    return expr
  })
};

// Parse an assignment expression. This includes applications of
// operators like `+=`.

pp$5.parseMaybeAssign = function(forInit, refDestructuringErrors, afterLeftParse) {
  if (this.isContextual("yield")) {
    if (this.inGenerator) { return this.parseYield(forInit) }
    // The tokenizer will assume an expression is allowed after
    // `yield`, but this isn't that kind of yield
    else { this.exprAllowed = false; }
  }

  var ownDestructuringErrors = false, oldParenAssign = -1, oldTrailingComma = -1, oldDoubleProto = -1;
  if (refDestructuringErrors) {
    oldParenAssign = refDestructuringErrors.parenthesizedAssign;
    oldTrailingComma = refDestructuringErrors.trailingComma;
    oldDoubleProto = refDestructuringErrors.doubleProto;
    refDestructuringErrors.parenthesizedAssign = refDestructuringErrors.trailingComma = -1;
  } else {
    refDestructuringErrors = new DestructuringErrors;
    ownDestructuringErrors = true;
  }

  var startPos = this.start, startLoc = this.startLoc;
  if (this.type === types$1.parenL || this.type === types$1.name) {
    this.potentialArrowAt = this.start;
    this.potentialArrowInForAwait = forInit === "await";
  }
  var left = this.parseMaybeConditional(forInit, refDestructuringErrors);
  if (afterLeftParse) { left = afterLeftParse.call(this, left, startPos, startLoc); }
  if (this.type.isAssign) {
    var node = this.startNodeAt(startPos, startLoc);
    node.operator = this.value;
    if (this.type === types$1.eq)
      { left = this.toAssignable(left, false, refDestructuringErrors); }
    if (!ownDestructuringErrors) {
      refDestructuringErrors.parenthesizedAssign = refDestructuringErrors.trailingComma = -1;
      // reset these when detected inside this expression
      if (refDestructuringErrors.shorthandAssign >= left.start) { refDestructuringErrors.shorthandAssign = -1; }
      if (refDestructuringErrors.doubleProto >= left.start) { refDestructuringErrors.doubleProto = -1; }
    }
    if (this.type === types$1.eq)
      { this.checkLValPattern(left); }
    else
      { this.checkLValSimple(left); }
    node.left = left;
    this.next();
    node.right = this.parseMaybeAssign(forInit);
    if (oldDoubleProto > -1) { refDestructuringErrors.doubleProto = oldDoubleProto; }
    return this.finishNode(node, "AssignmentExpression")
  } else {
    if (ownDestructuringErrors) { this.checkExpressionErrors(refDestructuringErrors, true); }
  }
  if (oldParenAssign > -1) { refDestructuringErrors.parenthesizedAssign = oldParenAssign; }
  if (oldTrailingComma > -1) { refDestructuringErrors.trailingComma = oldTrailingComma; }
  return left
};

// Parse a ternary conditional (`?:`) operator.

pp$5.parseMaybeConditional = function(forInit, refDestructuringErrors) {
  var startPos = this.start, startLoc = this.startLoc;
  var expr = this.parseExprOps(forInit, refDestructuringErrors);
  if (this.checkExpressionErrors(refDestructuringErrors)) { return expr }
  if (!(expr.type === "ArrowFunctionExpression" && expr.start === startPos) && this.eat(types$1.question)) {
    var node = this.startNodeAt(startPos, startLoc);
    node.test = expr;
    node.consequent = this.parseMaybeAssign();
    this.expect(types$1.colon);
    node.alternate = this.parseMaybeAssign(forInit);
    return this.finishNode(node, "ConditionalExpression")
  }
  return expr
};

// Start the precedence parser.

pp$5.parseExprOps = function(forInit, refDestructuringErrors) {
  var startPos = this.start, startLoc = this.startLoc;
  var expr = this.parseMaybeUnary(refDestructuringErrors, false, false, forInit);
  if (this.checkExpressionErrors(refDestructuringErrors)) { return expr }
  return expr.start === startPos && expr.type === "ArrowFunctionExpression" ? expr : this.parseExprOp(expr, startPos, startLoc, -1, forInit)
};

// Parse binary operators with the operator precedence parsing
// algorithm. `left` is the left-hand side of the operator.
// `minPrec` provides context that allows the function to stop and
// defer further parser to one of its callers when it encounters an
// operator that has a lower precedence than the set it is parsing.

pp$5.parseExprOp = function(left, leftStartPos, leftStartLoc, minPrec, forInit) {
  var prec = this.type.binop;
  if (prec != null && (!forInit || this.type !== types$1._in)) {
    if (prec > minPrec) {
      var logical = this.type === types$1.logicalOR || this.type === types$1.logicalAND;
      var coalesce = this.type === types$1.coalesce;
      if (coalesce) {
        // Handle the precedence of `tt.coalesce` as equal to the range of logical expressions.
        // In other words, `node.right` shouldn't contain logical expressions in order to check the mixed error.
        prec = types$1.logicalAND.binop;
      }
      var op = this.value;
      this.next();
      var startPos = this.start, startLoc = this.startLoc;
      var right = this.parseExprOp(this.parseMaybeUnary(null, false, false, forInit), startPos, startLoc, prec, forInit);
      var node = this.buildBinary(leftStartPos, leftStartLoc, left, right, op, logical || coalesce);
      if ((logical && this.type === types$1.coalesce) || (coalesce && (this.type === types$1.logicalOR || this.type === types$1.logicalAND))) {
        this.raiseRecoverable(this.start, "Logical expressions and coalesce expressions cannot be mixed. Wrap either by parentheses");
      }
      return this.parseExprOp(node, leftStartPos, leftStartLoc, minPrec, forInit)
    }
  }
  return left
};

pp$5.buildBinary = function(startPos, startLoc, left, right, op, logical) {
  if (right.type === "PrivateIdentifier") { this.raise(right.start, "Private identifier can only be left side of binary expression"); }
  var node = this.startNodeAt(startPos, startLoc);
  node.left = left;
  node.operator = op;
  node.right = right;
  return this.finishNode(node, logical ? "LogicalExpression" : "BinaryExpression")
};

// Parse unary operators, both prefix and postfix.

pp$5.parseMaybeUnary = function(refDestructuringErrors, sawUnary, incDec, forInit) {
  var startPos = this.start, startLoc = this.startLoc, expr;
  if (this.isContextual("await") && this.canAwait) {
    expr = this.parseAwait(forInit);
    sawUnary = true;
  } else if (this.type.prefix) {
    var node = this.startNode(), update = this.type === types$1.incDec;
    node.operator = this.value;
    node.prefix = true;
    this.next();
    node.argument = this.parseMaybeUnary(null, true, update, forInit);
    this.checkExpressionErrors(refDestructuringErrors, true);
    if (update) { this.checkLValSimple(node.argument); }
    else if (this.strict && node.operator === "delete" && isLocalVariableAccess(node.argument))
      { this.raiseRecoverable(node.start, "Deleting local variable in strict mode"); }
    else if (node.operator === "delete" && isPrivateFieldAccess(node.argument))
      { this.raiseRecoverable(node.start, "Private fields can not be deleted"); }
    else { sawUnary = true; }
    expr = this.finishNode(node, update ? "UpdateExpression" : "UnaryExpression");
  } else if (!sawUnary && this.type === types$1.privateId) {
    if ((forInit || this.privateNameStack.length === 0) && this.options.checkPrivateFields) { this.unexpected(); }
    expr = this.parsePrivateIdent();
    // only could be private fields in 'in', such as #x in obj
    if (this.type !== types$1._in) { this.unexpected(); }
  } else {
    expr = this.parseExprSubscripts(refDestructuringErrors, forInit);
    if (this.checkExpressionErrors(refDestructuringErrors)) { return expr }
    while (this.type.postfix && !this.canInsertSemicolon()) {
      var node$1 = this.startNodeAt(startPos, startLoc);
      node$1.operator = this.value;
      node$1.prefix = false;
      node$1.argument = expr;
      this.checkLValSimple(expr);
      this.next();
      expr = this.finishNode(node$1, "UpdateExpression");
    }
  }

  if (!incDec && !(expr.type === "ArrowFunctionExpression" && expr.start === startPos) && this.eat(types$1.starstar)) {
    if (sawUnary)
      { this.unexpected(this.lastTokStart); }
    else
      { return this.buildBinary(startPos, startLoc, expr, this.parseMaybeUnary(null, false, false, forInit), "**", false) }
  } else {
    return expr
  }
};

function isLocalVariableAccess(node) {
  return (
    node.type === "Identifier" ||
    node.type === "ParenthesizedExpression" && isLocalVariableAccess(node.expression)
  )
}

function isPrivateFieldAccess(node) {
  return (
    node.type === "MemberExpression" && node.property.type === "PrivateIdentifier" ||
    node.type === "ChainExpression" && isPrivateFieldAccess(node.expression) ||
    node.type === "ParenthesizedExpression" && isPrivateFieldAccess(node.expression)
  )
}

// Parse call, dot, and `[]`-subscript expressions.

pp$5.parseExprSubscripts = function(refDestructuringErrors, forInit) {
  var startPos = this.start, startLoc = this.startLoc;
  var oldDoubleProto = -1, oldShorthandAssign = -1;
  if (refDestructuringErrors) {
    oldDoubleProto = refDestructuringErrors.doubleProto;
    oldShorthandAssign = refDestructuringErrors.shorthandAssign;
    refDestructuringErrors.doubleProto = refDestructuringErrors.shorthandAssign = -1;
  }
  var expr = this.parseExprAtom(refDestructuringErrors, forInit);
  if (expr.type === "ArrowFunctionExpression" && this.input.slice(this.lastTokStart, this.lastTokEnd) !== ")")
    { return expr }
  var result = this.parseSubscripts(expr, startPos, startLoc, false, forInit);
  if (refDestructuringErrors) {
    if (result.end > expr.end) {
      this.checkExpressionErrors(refDestructuringErrors, true);
      if (refDestructuringErrors.parenthesizedAssign >= result.start) { refDestructuringErrors.parenthesizedAssign = -1; }
      if (refDestructuringErrors.parenthesizedBind >= result.start) { refDestructuringErrors.parenthesizedBind = -1; }
      if (refDestructuringErrors.trailingComma >= result.start) { refDestructuringErrors.trailingComma = -1; }
    }
    if (oldDoubleProto > -1) { refDestructuringErrors.doubleProto = oldDoubleProto; }
    if (oldShorthandAssign > -1) { refDestructuringErrors.shorthandAssign = oldShorthandAssign; }
  }
  return result
};

pp$5.parseSubscripts = function(base, startPos, startLoc, noCalls, forInit) {
  var maybeAsyncArrow = this.options.ecmaVersion >= 8 && base.type === "Identifier" && base.name === "async" &&
      this.lastTokEnd === base.end && !this.canInsertSemicolon() && base.end - base.start === 5 &&
      this.potentialArrowAt === base.start;
  var optionalChained = false;

  while (true) {
    var element = this.parseSubscript(base, startPos, startLoc, noCalls, maybeAsyncArrow, optionalChained, forInit);

    if (element.optional) { optionalChained = true; }
    if (element.end === base.end || element.type === "ArrowFunctionExpression") {
      if (optionalChained) {
        var chainNode = this.startNodeAt(startPos, startLoc);
        chainNode.expression = element;
        element = this.finishNode(chainNode, "ChainExpression");
      }
      return element
    }

    base = element;
    maybeAsyncArrow = false;
  }
};

pp$5.shouldParseAsyncArrow = function() {
  return !this.canInsertSemicolon() && this.eat(types$1.arrow)
};

pp$5.parseSubscriptAsyncArrow = function(startPos, startLoc, exprList, forInit) {
  return this.parseArrowExpression(this.startNodeAt(startPos, startLoc), exprList, true, forInit)
};

pp$5.parseSubscript = function(base, startPos, startLoc, noCalls, maybeAsyncArrow, optionalChained, forInit) {
  var optionalSupported = this.options.ecmaVersion >= 11;
  var optional = optionalSupported && this.eat(types$1.questionDot);
  if (noCalls && optional) { this.raise(this.lastTokStart, "Optional chaining cannot appear in the callee of new expressions"); }

  var computed = this.eat(types$1.bracketL);
  if (computed || (optional && this.type !== types$1.parenL && this.type !== types$1.backQuote) || this.eat(types$1.dot)) {
    var node = this.startNodeAt(startPos, startLoc);
    node.object = base;
    if (computed) {
      node.property = this.parseExpression();
      this.expect(types$1.bracketR);
    } else if (this.type === types$1.privateId && base.type !== "Super") {
      node.property = this.parsePrivateIdent();
    } else {
      node.property = this.parseIdent(this.options.allowReserved !== "never");
    }
    node.computed = !!computed;
    if (optionalSupported) {
      node.optional = optional;
    }
    base = this.finishNode(node, "MemberExpression");
  } else if (!noCalls && this.eat(types$1.parenL)) {
    var refDestructuringErrors = new DestructuringErrors, oldYieldPos = this.yieldPos, oldAwaitPos = this.awaitPos, oldAwaitIdentPos = this.awaitIdentPos;
    this.yieldPos = 0;
    this.awaitPos = 0;
    this.awaitIdentPos = 0;
    var exprList = this.parseExprList(types$1.parenR, this.options.ecmaVersion >= 8, false, refDestructuringErrors);
    if (maybeAsyncArrow && !optional && this.shouldParseAsyncArrow()) {
      this.checkPatternErrors(refDestructuringErrors, false);
      this.checkYieldAwaitInDefaultParams();
      if (this.awaitIdentPos > 0)
        { this.raise(this.awaitIdentPos, "Cannot use 'await' as identifier inside an async function"); }
      this.yieldPos = oldYieldPos;
      this.awaitPos = oldAwaitPos;
      this.awaitIdentPos = oldAwaitIdentPos;
      return this.parseSubscriptAsyncArrow(startPos, startLoc, exprList, forInit)
    }
    this.checkExpressionErrors(refDestructuringErrors, true);
    this.yieldPos = oldYieldPos || this.yieldPos;
    this.awaitPos = oldAwaitPos || this.awaitPos;
    this.awaitIdentPos = oldAwaitIdentPos || this.awaitIdentPos;
    var node$1 = this.startNodeAt(startPos, startLoc);
    node$1.callee = base;
    node$1.arguments = exprList;
    if (optionalSupported) {
      node$1.optional = optional;
    }
    base = this.finishNode(node$1, "CallExpression");
  } else if (this.type === types$1.backQuote) {
    if (optional || optionalChained) {
      this.raise(this.start, "Optional chaining cannot appear in the tag of tagged template expressions");
    }
    var node$2 = this.startNodeAt(startPos, startLoc);
    node$2.tag = base;
    node$2.quasi = this.parseTemplate({isTagged: true});
    base = this.finishNode(node$2, "TaggedTemplateExpression");
  }
  return base
};

// Parse an atomic expression — either a single token that is an
// expression, an expression started by a keyword like `function` or
// `new`, or an expression wrapped in punctuation like `()`, `[]`,
// or `{}`.

pp$5.parseExprAtom = function(refDestructuringErrors, forInit, forNew) {
  // If a division operator appears in an expression position, the
  // tokenizer got confused, and we force it to read a regexp instead.
  if (this.type === types$1.slash) { this.readRegexp(); }

  var node, canBeArrow = this.potentialArrowAt === this.start;
  switch (this.type) {
  case types$1._super:
    if (!this.allowSuper)
      { this.raise(this.start, "'super' keyword outside a method"); }
    node = this.startNode();
    this.next();
    if (this.type === types$1.parenL && !this.allowDirectSuper)
      { this.raise(node.start, "super() call outside constructor of a subclass"); }
    // The `super` keyword can appear at below:
    // SuperProperty:
    //     super [ Expression ]
    //     super . IdentifierName
    // SuperCall:
    //     super ( Arguments )
    if (this.type !== types$1.dot && this.type !== types$1.bracketL && this.type !== types$1.parenL)
      { this.unexpected(); }
    return this.finishNode(node, "Super")

  case types$1._this:
    node = this.startNode();
    this.next();
    return this.finishNode(node, "ThisExpression")

  case types$1.name:
    var startPos = this.start, startLoc = this.startLoc, containsEsc = this.containsEsc;
    var id = this.parseIdent(false);
    if (this.options.ecmaVersion >= 8 && !containsEsc && id.name === "async" && !this.canInsertSemicolon() && this.eat(types$1._function)) {
      this.overrideContext(types.f_expr);
      return this.parseFunction(this.startNodeAt(startPos, startLoc), 0, false, true, forInit)
    }
    if (canBeArrow && !this.canInsertSemicolon()) {
      if (this.eat(types$1.arrow))
        { return this.parseArrowExpression(this.startNodeAt(startPos, startLoc), [id], false, forInit) }
      if (this.options.ecmaVersion >= 8 && id.name === "async" && this.type === types$1.name && !containsEsc &&
          (!this.potentialArrowInForAwait || this.value !== "of" || this.containsEsc)) {
        id = this.parseIdent(false);
        if (this.canInsertSemicolon() || !this.eat(types$1.arrow))
          { this.unexpected(); }
        return this.parseArrowExpression(this.startNodeAt(startPos, startLoc), [id], true, forInit)
      }
    }
    return id

  case types$1.regexp:
    var value = this.value;
    node = this.parseLiteral(value.value);
    node.regex = {pattern: value.pattern, flags: value.flags};
    return node

  case types$1.num: case types$1.string:
    return this.parseLiteral(this.value)

  case types$1._null: case types$1._true: case types$1._false:
    node = this.startNode();
    node.value = this.type === types$1._null ? null : this.type === types$1._true;
    node.raw = this.type.keyword;
    this.next();
    return this.finishNode(node, "Literal")

  case types$1.parenL:
    var start = this.start, expr = this.parseParenAndDistinguishExpression(canBeArrow, forInit);
    if (refDestructuringErrors) {
      if (refDestructuringErrors.parenthesizedAssign < 0 && !this.isSimpleAssignTarget(expr))
        { refDestructuringErrors.parenthesizedAssign = start; }
      if (refDestructuringErrors.parenthesizedBind < 0)
        { refDestructuringErrors.parenthesizedBind = start; }
    }
    return expr

  case types$1.bracketL:
    node = this.startNode();
    this.next();
    node.elements = this.parseExprList(types$1.bracketR, true, true, refDestructuringErrors);
    return this.finishNode(node, "ArrayExpression")

  case types$1.braceL:
    this.overrideContext(types.b_expr);
    return this.parseObj(false, refDestructuringErrors)

  case types$1._function:
    node = this.startNode();
    this.next();
    return this.parseFunction(node, 0)

  case types$1._class:
    return this.parseClass(this.startNode(), false)

  case types$1._new:
    return this.parseNew()

  case types$1.backQuote:
    return this.parseTemplate()

  case types$1._import:
    if (this.options.ecmaVersion >= 11) {
      return this.parseExprImport(forNew)
    } else {
      return this.unexpected()
    }

  default:
    return this.parseExprAtomDefault()
  }
};

pp$5.parseExprAtomDefault = function() {
  this.unexpected();
};

pp$5.parseExprImport = function(forNew) {
  var node = this.startNode();

  // Consume `import` as an identifier for `import.meta`.
  // Because `this.parseIdent(true)` doesn't check escape sequences, it needs the check of `this.containsEsc`.
  if (this.containsEsc) { this.raiseRecoverable(this.start, "Escape sequence in keyword import"); }
  this.next();

  if (this.type === types$1.parenL && !forNew) {
    return this.parseDynamicImport(node)
  } else if (this.type === types$1.dot) {
    var meta = this.startNodeAt(node.start, node.loc && node.loc.start);
    meta.name = "import";
    node.meta = this.finishNode(meta, "Identifier");
    return this.parseImportMeta(node)
  } else {
    this.unexpected();
  }
};

pp$5.parseDynamicImport = function(node) {
  this.next(); // skip `(`

  // Parse node.source.
  node.source = this.parseMaybeAssign();

  if (this.options.ecmaVersion >= 16) {
    if (!this.eat(types$1.parenR)) {
      this.expect(types$1.comma);
      if (!this.afterTrailingComma(types$1.parenR)) {
        node.options = this.parseMaybeAssign();
        if (!this.eat(types$1.parenR)) {
          this.expect(types$1.comma);
          if (!this.afterTrailingComma(types$1.parenR)) {
            this.unexpected();
          }
        }
      } else {
        node.options = null;
      }
    } else {
      node.options = null;
    }
  } else {
    // Verify ending.
    if (!this.eat(types$1.parenR)) {
      var errorPos = this.start;
      if (this.eat(types$1.comma) && this.eat(types$1.parenR)) {
        this.raiseRecoverable(errorPos, "Trailing comma is not allowed in import()");
      } else {
        this.unexpected(errorPos);
      }
    }
  }

  return this.finishNode(node, "ImportExpression")
};

pp$5.parseImportMeta = function(node) {
  this.next(); // skip `.`

  var containsEsc = this.containsEsc;
  node.property = this.parseIdent(true);

  if (node.property.name !== "meta")
    { this.raiseRecoverable(node.property.start, "The only valid meta property for import is 'import.meta'"); }
  if (containsEsc)
    { this.raiseRecoverable(node.start, "'import.meta' must not contain escaped characters"); }
  if (this.options.sourceType !== "module" && !this.options.allowImportExportEverywhere)
    { this.raiseRecoverable(node.start, "Cannot use 'import.meta' outside a module"); }

  return this.finishNode(node, "MetaProperty")
};

pp$5.parseLiteral = function(value) {
  var node = this.startNode();
  node.value = value;
  node.raw = this.input.slice(this.start, this.end);
  if (node.raw.charCodeAt(node.raw.length - 1) === 110)
    { node.bigint = node.value != null ? node.value.toString() : node.raw.slice(0, -1).replace(/_/g, ""); }
  this.next();
  return this.finishNode(node, "Literal")
};

pp$5.parseParenExpression = function() {
  this.expect(types$1.parenL);
  var val = this.parseExpression();
  this.expect(types$1.parenR);
  return val
};

pp$5.shouldParseArrow = function(exprList) {
  return !this.canInsertSemicolon()
};

pp$5.parseParenAndDistinguishExpression = function(canBeArrow, forInit) {
  var startPos = this.start, startLoc = this.startLoc, val, allowTrailingComma = this.options.ecmaVersion >= 8;
  if (this.options.ecmaVersion >= 6) {
    this.next();

    var innerStartPos = this.start, innerStartLoc = this.startLoc;
    var exprList = [], first = true, lastIsComma = false;
    var refDestructuringErrors = new DestructuringErrors, oldYieldPos = this.yieldPos, oldAwaitPos = this.awaitPos, spreadStart;
    this.yieldPos = 0;
    this.awaitPos = 0;
    // Do not save awaitIdentPos to allow checking awaits nested in parameters
    while (this.type !== types$1.parenR) {
      first ? first = false : this.expect(types$1.comma);
      if (allowTrailingComma && this.afterTrailingComma(types$1.parenR, true)) {
        lastIsComma = true;
        break
      } else if (this.type === types$1.ellipsis) {
        spreadStart = this.start;
        exprList.push(this.parseParenItem(this.parseRestBinding()));
        if (this.type === types$1.comma) {
          this.raiseRecoverable(
            this.start,
            "Comma is not permitted after the rest element"
          );
        }
        break
      } else {
        exprList.push(this.parseMaybeAssign(false, refDestructuringErrors, this.parseParenItem));
      }
    }
    var innerEndPos = this.lastTokEnd, innerEndLoc = this.lastTokEndLoc;
    this.expect(types$1.parenR);

    if (canBeArrow && this.shouldParseArrow(exprList) && this.eat(types$1.arrow)) {
      this.checkPatternErrors(refDestructuringErrors, false);
      this.checkYieldAwaitInDefaultParams();
      this.yieldPos = oldYieldPos;
      this.awaitPos = oldAwaitPos;
      return this.parseParenArrowList(startPos, startLoc, exprList, forInit)
    }

    if (!exprList.length || lastIsComma) { this.unexpected(this.lastTokStart); }
    if (spreadStart) { this.unexpected(spreadStart); }
    this.checkExpressionErrors(refDestructuringErrors, true);
    this.yieldPos = oldYieldPos || this.yieldPos;
    this.awaitPos = oldAwaitPos || this.awaitPos;

    if (exprList.length > 1) {
      val = this.startNodeAt(innerStartPos, innerStartLoc);
      val.expressions = exprList;
      this.finishNodeAt(val, "SequenceExpression", innerEndPos, innerEndLoc);
    } else {
      val = exprList[0];
    }
  } else {
    val = this.parseParenExpression();
  }

  if (this.options.preserveParens) {
    var par = this.startNodeAt(startPos, startLoc);
    par.expression = val;
    return this.finishNode(par, "ParenthesizedExpression")
  } else {
    return val
  }
};

pp$5.parseParenItem = function(item) {
  return item
};

pp$5.parseParenArrowList = function(startPos, startLoc, exprList, forInit) {
  return this.parseArrowExpression(this.startNodeAt(startPos, startLoc), exprList, false, forInit)
};

// New's precedence is slightly tricky. It must allow its argument to
// be a `[]` or dot subscript expression, but not a call — at least,
// not without wrapping it in parentheses. Thus, it uses the noCalls
// argument to parseSubscripts to prevent it from consuming the
// argument list.

var empty = [];

pp$5.parseNew = function() {
  if (this.containsEsc) { this.raiseRecoverable(this.start, "Escape sequence in keyword new"); }
  var node = this.startNode();
  this.next();
  if (this.options.ecmaVersion >= 6 && this.type === types$1.dot) {
    var meta = this.startNodeAt(node.start, node.loc && node.loc.start);
    meta.name = "new";
    node.meta = this.finishNode(meta, "Identifier");
    this.next();
    var containsEsc = this.containsEsc;
    node.property = this.parseIdent(true);
    if (node.property.name !== "target")
      { this.raiseRecoverable(node.property.start, "The only valid meta property for new is 'new.target'"); }
    if (containsEsc)
      { this.raiseRecoverable(node.start, "'new.target' must not contain escaped characters"); }
    if (!this.allowNewDotTarget)
      { this.raiseRecoverable(node.start, "'new.target' can only be used in functions and class static block"); }
    return this.finishNode(node, "MetaProperty")
  }
  var startPos = this.start, startLoc = this.startLoc;
  node.callee = this.parseSubscripts(this.parseExprAtom(null, false, true), startPos, startLoc, true, false);
  if (node.callee.type === "Super")
    { this.raiseRecoverable(startPos, "Invalid use of 'super'"); }
  if (this.eat(types$1.parenL)) { node.arguments = this.parseExprList(types$1.parenR, this.options.ecmaVersion >= 8, false); }
  else { node.arguments = empty; }
  return this.finishNode(node, "NewExpression")
};

// Parse template expression.

pp$5.parseTemplateElement = function(ref) {
  var isTagged = ref.isTagged;

  var elem = this.startNode();
  if (this.type === types$1.invalidTemplate) {
    if (!isTagged) {
      this.raiseRecoverable(this.start, "Bad escape sequence in untagged template literal");
    }
    elem.value = {
      raw: this.value.replace(/\r\n?/g, "\n"),
      cooked: null
    };
  } else {
    elem.value = {
      raw: this.input.slice(this.start, this.end).replace(/\r\n?/g, "\n"),
      cooked: this.value
    };
  }
  this.next();
  elem.tail = this.type === types$1.backQuote;
  return this.finishNode(elem, "TemplateElement")
};

pp$5.parseTemplate = function(ref) {
  if ( ref === void 0 ) ref = {};
  var isTagged = ref.isTagged; if ( isTagged === void 0 ) isTagged = false;

  var node = this.startNode();
  this.next();
  node.expressions = [];
  var curElt = this.parseTemplateElement({isTagged: isTagged});
  node.quasis = [curElt];
  while (!curElt.tail) {
    if (this.type === types$1.eof) { this.raise(this.pos, "Unterminated template literal"); }
    this.expect(types$1.dollarBraceL);
    node.expressions.push(this.parseExpression());
    this.expect(types$1.braceR);
    node.quasis.push(curElt = this.parseTemplateElement({isTagged: isTagged}));
  }
  this.next();
  return this.finishNode(node, "TemplateLiteral")
};

pp$5.isAsyncProp = function(prop) {
  return !prop.computed && prop.key.type === "Identifier" && prop.key.name === "async" &&
    (this.type === types$1.name || this.type === types$1.num || this.type === types$1.string || this.type === types$1.bracketL || this.type.keyword || (this.options.ecmaVersion >= 9 && this.type === types$1.star)) &&
    !lineBreak.test(this.input.slice(this.lastTokEnd, this.start))
};

// Parse an object literal or binding pattern.

pp$5.parseObj = function(isPattern, refDestructuringErrors) {
  var node = this.startNode(), first = true, propHash = {};
  node.properties = [];
  this.next();
  while (!this.eat(types$1.braceR)) {
    if (!first) {
      this.expect(types$1.comma);
      if (this.options.ecmaVersion >= 5 && this.afterTrailingComma(types$1.braceR)) { break }
    } else { first = false; }

    var prop = this.parseProperty(isPattern, refDestructuringErrors);
    if (!isPattern) { this.checkPropClash(prop, propHash, refDestructuringErrors); }
    node.properties.push(prop);
  }
  return this.finishNode(node, isPattern ? "ObjectPattern" : "ObjectExpression")
};

pp$5.parseProperty = function(isPattern, refDestructuringErrors) {
  var prop = this.startNode(), isGenerator, isAsync, startPos, startLoc;
  if (this.options.ecmaVersion >= 9 && this.eat(types$1.ellipsis)) {
    if (isPattern) {
      prop.argument = this.parseIdent(false);
      if (this.type === types$1.comma) {
        this.raiseRecoverable(this.start, "Comma is not permitted after the rest element");
      }
      return this.finishNode(prop, "RestElement")
    }
    // Parse argument.
    prop.argument = this.parseMaybeAssign(false, refDestructuringErrors);
    // To disallow trailing comma via `this.toAssignable()`.
    if (this.type === types$1.comma && refDestructuringErrors && refDestructuringErrors.trailingComma < 0) {
      refDestructuringErrors.trailingComma = this.start;
    }
    // Finish
    return this.finishNode(prop, "SpreadElement")
  }
  if (this.options.ecmaVersion >= 6) {
    prop.method = false;
    prop.shorthand = false;
    if (isPattern || refDestructuringErrors) {
      startPos = this.start;
      startLoc = this.startLoc;
    }
    if (!isPattern)
      { isGenerator = this.eat(types$1.star); }
  }
  var containsEsc = this.containsEsc;
  this.parsePropertyName(prop);
  if (!isPattern && !containsEsc && this.options.ecmaVersion >= 8 && !isGenerator && this.isAsyncProp(prop)) {
    isAsync = true;
    isGenerator = this.options.ecmaVersion >= 9 && this.eat(types$1.star);
    this.parsePropertyName(prop);
  } else {
    isAsync = false;
  }
  this.parsePropertyValue(prop, isPattern, isGenerator, isAsync, startPos, startLoc, refDestructuringErrors, containsEsc);
  return this.finishNode(prop, "Property")
};

pp$5.parseGetterSetter = function(prop) {
  var kind = prop.key.name;
  this.parsePropertyName(prop);
  prop.value = this.parseMethod(false);
  prop.kind = kind;
  var paramCount = prop.kind === "get" ? 0 : 1;
  if (prop.value.params.length !== paramCount) {
    var start = prop.value.start;
    if (prop.kind === "get")
      { this.raiseRecoverable(start, "getter should have no params"); }
    else
      { this.raiseRecoverable(start, "setter should have exactly one param"); }
  } else {
    if (prop.kind === "set" && prop.value.params[0].type === "RestElement")
      { this.raiseRecoverable(prop.value.params[0].start, "Setter cannot use rest params"); }
  }
};

pp$5.parsePropertyValue = function(prop, isPattern, isGenerator, isAsync, startPos, startLoc, refDestructuringErrors, containsEsc) {
  if ((isGenerator || isAsync) && this.type === types$1.colon)
    { this.unexpected(); }

  if (this.eat(types$1.colon)) {
    prop.value = isPattern ? this.parseMaybeDefault(this.start, this.startLoc) : this.parseMaybeAssign(false, refDestructuringErrors);
    prop.kind = "init";
  } else if (this.options.ecmaVersion >= 6 && this.type === types$1.parenL) {
    if (isPattern) { this.unexpected(); }
    prop.method = true;
    prop.value = this.parseMethod(isGenerator, isAsync);
    prop.kind = "init";
  } else if (!isPattern && !containsEsc &&
             this.options.ecmaVersion >= 5 && !prop.computed && prop.key.type === "Identifier" &&
             (prop.key.name === "get" || prop.key.name === "set") &&
             (this.type !== types$1.comma && this.type !== types$1.braceR && this.type !== types$1.eq)) {
    if (isGenerator || isAsync) { this.unexpected(); }
    this.parseGetterSetter(prop);
  } else if (this.options.ecmaVersion >= 6 && !prop.computed && prop.key.type === "Identifier") {
    if (isGenerator || isAsync) { this.unexpected(); }
    this.checkUnreserved(prop.key);
    if (prop.key.name === "await" && !this.awaitIdentPos)
      { this.awaitIdentPos = startPos; }
    if (isPattern) {
      prop.value = this.parseMaybeDefault(startPos, startLoc, this.copyNode(prop.key));
    } else if (this.type === types$1.eq && refDestructuringErrors) {
      if (refDestructuringErrors.shorthandAssign < 0)
        { refDestructuringErrors.shorthandAssign = this.start; }
      prop.value = this.parseMaybeDefault(startPos, startLoc, this.copyNode(prop.key));
    } else {
      prop.value = this.copyNode(prop.key);
    }
    prop.kind = "init";
    prop.shorthand = true;
  } else { this.unexpected(); }
};

pp$5.parsePropertyName = function(prop) {
  if (this.options.ecmaVersion >= 6) {
    if (this.eat(types$1.bracketL)) {
      prop.computed = true;
      prop.key = this.parseMaybeAssign();
      this.expect(types$1.bracketR);
      return prop.key
    } else {
      prop.computed = false;
    }
  }
  return prop.key = this.type === types$1.num || this.type === types$1.string ? this.parseExprAtom() : this.parseIdent(this.options.allowReserved !== "never")
};

// Initialize empty function node.

pp$5.initFunction = function(node) {
  node.id = null;
  if (this.options.ecmaVersion >= 6) { node.generator = node.expression = false; }
  if (this.options.ecmaVersion >= 8) { node.async = false; }
};

// Parse object or class method.

pp$5.parseMethod = function(isGenerator, isAsync, allowDirectSuper) {
  var node = this.startNode(), oldYieldPos = this.yieldPos, oldAwaitPos = this.awaitPos, oldAwaitIdentPos = this.awaitIdentPos;

  this.initFunction(node);
  if (this.options.ecmaVersion >= 6)
    { node.generator = isGenerator; }
  if (this.options.ecmaVersion >= 8)
    { node.async = !!isAsync; }

  this.yieldPos = 0;
  this.awaitPos = 0;
  this.awaitIdentPos = 0;
  this.enterScope(functionFlags(isAsync, node.generator) | SCOPE_SUPER | (allowDirectSuper ? SCOPE_DIRECT_SUPER : 0));

  this.expect(types$1.parenL);
  node.params = this.parseBindingList(types$1.parenR, false, this.options.ecmaVersion >= 8);
  this.checkYieldAwaitInDefaultParams();
  this.parseFunctionBody(node, false, true, false);

  this.yieldPos = oldYieldPos;
  this.awaitPos = oldAwaitPos;
  this.awaitIdentPos = oldAwaitIdentPos;
  return this.finishNode(node, "FunctionExpression")
};

// Parse arrow function expression with given parameters.

pp$5.parseArrowExpression = function(node, params, isAsync, forInit) {
  var oldYieldPos = this.yieldPos, oldAwaitPos = this.awaitPos, oldAwaitIdentPos = this.awaitIdentPos;

  this.enterScope(functionFlags(isAsync, false) | SCOPE_ARROW);
  this.initFunction(node);
  if (this.options.ecmaVersion >= 8) { node.async = !!isAsync; }

  this.yieldPos = 0;
  this.awaitPos = 0;
  this.awaitIdentPos = 0;

  node.params = this.toAssignableList(params, true);
  this.parseFunctionBody(node, true, false, forInit);

  this.yieldPos = oldYieldPos;
  this.awaitPos = oldAwaitPos;
  this.awaitIdentPos = oldAwaitIdentPos;
  return this.finishNode(node, "ArrowFunctionExpression")
};

// Parse function body and check parameters.

pp$5.parseFunctionBody = function(node, isArrowFunction, isMethod, forInit) {
  var isExpression = isArrowFunction && this.type !== types$1.braceL;
  var oldStrict = this.strict, useStrict = false;

  if (isExpression) {
    node.body = this.parseMaybeAssign(forInit);
    node.expression = true;
    this.checkParams(node, false);
  } else {
    var nonSimple = this.options.ecmaVersion >= 7 && !this.isSimpleParamList(node.params);
    if (!oldStrict || nonSimple) {
      useStrict = this.strictDirective(this.end);
      // If this is a strict mode function, verify that argument names
      // are not repeated, and it does not try to bind the words `eval`
      // or `arguments`.
      if (useStrict && nonSimple)
        { this.raiseRecoverable(node.start, "Illegal 'use strict' directive in function with non-simple parameter list"); }
    }
    // Start a new scope with regard to labels and the `inFunction`
    // flag (restore them to their old value afterwards).
    var oldLabels = this.labels;
    this.labels = [];
    if (useStrict) { this.strict = true; }

    // Add the params to varDeclaredNames to ensure that an error is thrown
    // if a let/const declaration in the function clashes with one of the params.
    this.checkParams(node, !oldStrict && !useStrict && !isArrowFunction && !isMethod && this.isSimpleParamList(node.params));
    // Ensure the function name isn't a forbidden identifier in strict mode, e.g. 'eval'
    if (this.strict && node.id) { this.checkLValSimple(node.id, BIND_OUTSIDE); }
    node.body = this.parseBlock(false, undefined, useStrict && !oldStrict);
    node.expression = false;
    this.adaptDirectivePrologue(node.body.body);
    this.labels = oldLabels;
  }
  this.exitScope();
};

pp$5.isSimpleParamList = function(params) {
  for (var i = 0, list = params; i < list.length; i += 1)
    {
    var param = list[i];

    if (param.type !== "Identifier") { return false
  } }
  return true
};

// Checks function params for various disallowed patterns such as using "eval"
// or "arguments" and duplicate parameters.

pp$5.checkParams = function(node, allowDuplicates) {
  var nameHash = Object.create(null);
  for (var i = 0, list = node.params; i < list.length; i += 1)
    {
    var param = list[i];

    this.checkLValInnerPattern(param, BIND_VAR, allowDuplicates ? null : nameHash);
  }
};

// Parses a comma-separated list of expressions, and returns them as
// an array. `close` is the token type that ends the list, and
// `allowEmpty` can be turned on to allow subsequent commas with
// nothing in between them to be parsed as `null` (which is needed
// for array literals).

pp$5.parseExprList = function(close, allowTrailingComma, allowEmpty, refDestructuringErrors) {
  var elts = [], first = true;
  while (!this.eat(close)) {
    if (!first) {
      this.expect(types$1.comma);
      if (allowTrailingComma && this.afterTrailingComma(close)) { break }
    } else { first = false; }

    var elt = (void 0);
    if (allowEmpty && this.type === types$1.comma)
      { elt = null; }
    else if (this.type === types$1.ellipsis) {
      elt = this.parseSpread(refDestructuringErrors);
      if (refDestructuringErrors && this.type === types$1.comma && refDestructuringErrors.trailingComma < 0)
        { refDestructuringErrors.trailingComma = this.start; }
    } else {
      elt = this.parseMaybeAssign(false, refDestructuringErrors);
    }
    elts.push(elt);
  }
  return elts
};

pp$5.checkUnreserved = function(ref) {
  var start = ref.start;
  var end = ref.end;
  var name = ref.name;

  if (this.inGenerator && name === "yield")
    { this.raiseRecoverable(start, "Cannot use 'yield' as identifier inside a generator"); }
  if (this.inAsync && name === "await")
    { this.raiseRecoverable(start, "Cannot use 'await' as identifier inside an async function"); }
  if (!(this.currentThisScope().flags & SCOPE_VAR) && name === "arguments")
    { this.raiseRecoverable(start, "Cannot use 'arguments' in class field initializer"); }
  if (this.inClassStaticBlock && (name === "arguments" || name === "await"))
    { this.raise(start, ("Cannot use " + name + " in class static initialization block")); }
  if (this.keywords.test(name))
    { this.raise(start, ("Unexpected keyword '" + name + "'")); }
  if (this.options.ecmaVersion < 6 &&
    this.input.slice(start, end).indexOf("\\") !== -1) { return }
  var re = this.strict ? this.reservedWordsStrict : this.reservedWords;
  if (re.test(name)) {
    if (!this.inAsync && name === "await")
      { this.raiseRecoverable(start, "Cannot use keyword 'await' outside an async function"); }
    this.raiseRecoverable(start, ("The keyword '" + name + "' is reserved"));
  }
};

// Parse the next token as an identifier. If `liberal` is true (used
// when parsing properties), it will also convert keywords into
// identifiers.

pp$5.parseIdent = function(liberal) {
  var node = this.parseIdentNode();
  this.next(!!liberal);
  this.finishNode(node, "Identifier");
  if (!liberal) {
    this.checkUnreserved(node);
    if (node.name === "await" && !this.awaitIdentPos)
      { this.awaitIdentPos = node.start; }
  }
  return node
};

pp$5.parseIdentNode = function() {
  var node = this.startNode();
  if (this.type === types$1.name) {
    node.name = this.value;
  } else if (this.type.keyword) {
    node.name = this.type.keyword;

    // To fix https://github.com/acornjs/acorn/issues/575
    // `class` and `function` keywords push new context into this.context.
    // But there is no chance to pop the context if the keyword is consumed as an identifier such as a property name.
    // If the previous token is a dot, this does not apply because the context-managing code already ignored the keyword
    if ((node.name === "class" || node.name === "function") &&
      (this.lastTokEnd !== this.lastTokStart + 1 || this.input.charCodeAt(this.lastTokStart) !== 46)) {
      this.context.pop();
    }
    this.type = types$1.name;
  } else {
    this.unexpected();
  }
  return node
};

pp$5.parsePrivateIdent = function() {
  var node = this.startNode();
  if (this.type === types$1.privateId) {
    node.name = this.value;
  } else {
    this.unexpected();
  }
  this.next();
  this.finishNode(node, "PrivateIdentifier");

  // For validating existence
  if (this.options.checkPrivateFields) {
    if (this.privateNameStack.length === 0) {
      this.raise(node.start, ("Private field '#" + (node.name) + "' must be declared in an enclosing class"));
    } else {
      this.privateNameStack[this.privateNameStack.length - 1].used.push(node);
    }
  }

  return node
};

// Parses yield expression inside generator.

pp$5.parseYield = function(forInit) {
  if (!this.yieldPos) { this.yieldPos = this.start; }

  var node = this.startNode();
  this.next();
  if (this.type === types$1.semi || this.canInsertSemicolon() || (this.type !== types$1.star && !this.type.startsExpr)) {
    node.delegate = false;
    node.argument = null;
  } else {
    node.delegate = this.eat(types$1.star);
    node.argument = this.parseMaybeAssign(forInit);
  }
  return this.finishNode(node, "YieldExpression")
};

pp$5.parseAwait = function(forInit) {
  if (!this.awaitPos) { this.awaitPos = this.start; }

  var node = this.startNode();
  this.next();
  node.argument = this.parseMaybeUnary(null, true, false, forInit);
  return this.finishNode(node, "AwaitExpression")
};

var pp$4 = Parser.prototype;

// This function is used to raise exceptions on parse errors. It
// takes an offset integer (into the current `input`) to indicate
// the location of the error, attaches the position to the end
// of the error message, and then raises a `SyntaxError` with that
// message.

pp$4.raise = function(pos, message) {
  var loc = getLineInfo(this.input, pos);
  message += " (" + loc.line + ":" + loc.column + ")";
  if (this.sourceFile) {
    message += " in " + this.sourceFile;
  }
  var err = new SyntaxError(message);
  err.pos = pos; err.loc = loc; err.raisedAt = this.pos;
  throw err
};

pp$4.raiseRecoverable = pp$4.raise;

pp$4.curPosition = function() {
  if (this.options.locations) {
    return new Position(this.curLine, this.pos - this.lineStart)
  }
};

var pp$3 = Parser.prototype;

var Scope = function Scope(flags) {
  this.flags = flags;
  // A list of var-declared names in the current lexical scope
  this.var = [];
  // A list of lexically-declared names in the current lexical scope
  this.lexical = [];
  // A list of lexically-declared FunctionDeclaration names in the current lexical scope
  this.functions = [];
};

// The functions in this module keep track of declared variables in the current scope in order to detect duplicate variable names.

pp$3.enterScope = function(flags) {
  this.scopeStack.push(new Scope(flags));
};

pp$3.exitScope = function() {
  this.scopeStack.pop();
};

// The spec says:
// > At the top level of a function, or script, function declarations are
// > treated like var declarations rather than like lexical declarations.
pp$3.treatFunctionsAsVarInScope = function(scope) {
  return (scope.flags & SCOPE_FUNCTION) || !this.inModule && (scope.flags & SCOPE_TOP)
};

pp$3.declareName = function(name, bindingType, pos) {
  var redeclared = false;
  if (bindingType === BIND_LEXICAL) {
    var scope = this.currentScope();
    redeclared = scope.lexical.indexOf(name) > -1 || scope.functions.indexOf(name) > -1 || scope.var.indexOf(name) > -1;
    scope.lexical.push(name);
    if (this.inModule && (scope.flags & SCOPE_TOP))
      { delete this.undefinedExports[name]; }
  } else if (bindingType === BIND_SIMPLE_CATCH) {
    var scope$1 = this.currentScope();
    scope$1.lexical.push(name);
  } else if (bindingType === BIND_FUNCTION) {
    var scope$2 = this.currentScope();
    if (this.treatFunctionsAsVar)
      { redeclared = scope$2.lexical.indexOf(name) > -1; }
    else
      { redeclared = scope$2.lexical.indexOf(name) > -1 || scope$2.var.indexOf(name) > -1; }
    scope$2.functions.push(name);
  } else {
    for (var i = this.scopeStack.length - 1; i >= 0; --i) {
      var scope$3 = this.scopeStack[i];
      if (scope$3.lexical.indexOf(name) > -1 && !((scope$3.flags & SCOPE_SIMPLE_CATCH) && scope$3.lexical[0] === name) ||
          !this.treatFunctionsAsVarInScope(scope$3) && scope$3.functions.indexOf(name) > -1) {
        redeclared = true;
        break
      }
      scope$3.var.push(name);
      if (this.inModule && (scope$3.flags & SCOPE_TOP))
        { delete this.undefinedExports[name]; }
      if (scope$3.flags & SCOPE_VAR) { break }
    }
  }
  if (redeclared) { this.raiseRecoverable(pos, ("Identifier '" + name + "' has already been declared")); }
};

pp$3.checkLocalExport = function(id) {
  // scope.functions must be empty as Module code is always strict.
  if (this.scopeStack[0].lexical.indexOf(id.name) === -1 &&
      this.scopeStack[0].var.indexOf(id.name) === -1) {
    this.undefinedExports[id.name] = id;
  }
};

pp$3.currentScope = function() {
  return this.scopeStack[this.scopeStack.length - 1]
};

pp$3.currentVarScope = function() {
  for (var i = this.scopeStack.length - 1;; i--) {
    var scope = this.scopeStack[i];
    if (scope.flags & (SCOPE_VAR | SCOPE_CLASS_FIELD_INIT | SCOPE_CLASS_STATIC_BLOCK)) { return scope }
  }
};

// Could be useful for `this`, `new.target`, `super()`, `super.property`, and `super[property]`.
pp$3.currentThisScope = function() {
  for (var i = this.scopeStack.length - 1;; i--) {
    var scope = this.scopeStack[i];
    if (scope.flags & (SCOPE_VAR | SCOPE_CLASS_FIELD_INIT | SCOPE_CLASS_STATIC_BLOCK) &&
        !(scope.flags & SCOPE_ARROW)) { return scope }
  }
};

var Node = function Node(parser, pos, loc) {
  this.type = "";
  this.start = pos;
  this.end = 0;
  if (parser.options.locations)
    { this.loc = new SourceLocation(parser, loc); }
  if (parser.options.directSourceFile)
    { this.sourceFile = parser.options.directSourceFile; }
  if (parser.options.ranges)
    { this.range = [pos, 0]; }
};

// Start an AST node, attaching a start offset.

var pp$2 = Parser.prototype;

pp$2.startNode = function() {
  return new Node(this, this.start, this.startLoc)
};

pp$2.startNodeAt = function(pos, loc) {
  return new Node(this, pos, loc)
};

// Finish an AST node, adding `type` and `end` properties.

function finishNodeAt(node, type, pos, loc) {
  node.type = type;
  node.end = pos;
  if (this.options.locations)
    { node.loc.end = loc; }
  if (this.options.ranges)
    { node.range[1] = pos; }
  return node
}

pp$2.finishNode = function(node, type) {
  return finishNodeAt.call(this, node, type, this.lastTokEnd, this.lastTokEndLoc)
};

// Finish node at given position

pp$2.finishNodeAt = function(node, type, pos, loc) {
  return finishNodeAt.call(this, node, type, pos, loc)
};

pp$2.copyNode = function(node) {
  var newNode = new Node(this, node.start, this.startLoc);
  for (var prop in node) { newNode[prop] = node[prop]; }
  return newNode
};

// This file was generated by "bin/generate-unicode-script-values.js". Do not modify manually!
var scriptValuesAddedInUnicode = "Berf Beria_Erfe Gara Garay Gukh Gurung_Khema Hrkt Katakana_Or_Hiragana Kawi Kirat_Rai Krai Nag_Mundari Nagm Ol_Onal Onao Sidetic Sidt Sunu Sunuwar Tai_Yo Tayo Todhri Todr Tolong_Siki Tols Tulu_Tigalari Tutg Unknown Zzzz";

// This file contains Unicode properties extracted from the ECMAScript specification.
// The lists are extracted like so:
// $$('#table-binary-unicode-properties > figure > table > tbody > tr > td:nth-child(1) code').map(el => el.innerText)

// #table-binary-unicode-properties
var ecma9BinaryProperties = "ASCII ASCII_Hex_Digit AHex Alphabetic Alpha Any Assigned Bidi_Control Bidi_C Bidi_Mirrored Bidi_M Case_Ignorable CI Cased Changes_When_Casefolded CWCF Changes_When_Casemapped CWCM Changes_When_Lowercased CWL Changes_When_NFKC_Casefolded CWKCF Changes_When_Titlecased CWT Changes_When_Uppercased CWU Dash Default_Ignorable_Code_Point DI Deprecated Dep Diacritic Dia Emoji Emoji_Component Emoji_Modifier Emoji_Modifier_Base Emoji_Presentation Extender Ext Grapheme_Base Gr_Base Grapheme_Extend Gr_Ext Hex_Digit Hex IDS_Binary_Operator IDSB IDS_Trinary_Operator IDST ID_Continue IDC ID_Start IDS Ideographic Ideo Join_Control Join_C Logical_Order_Exception LOE Lowercase Lower Math Noncharacter_Code_Point NChar Pattern_Syntax Pat_Syn Pattern_White_Space Pat_WS Quotation_Mark QMark Radical Regional_Indicator RI Sentence_Terminal STerm Soft_Dotted SD Terminal_Punctuation Term Unified_Ideograph UIdeo Uppercase Upper Variation_Selector VS White_Space space XID_Continue XIDC XID_Start XIDS";
var ecma10BinaryProperties = ecma9BinaryProperties + " Extended_Pictographic";
var ecma11BinaryProperties = ecma10BinaryProperties;
var ecma12BinaryProperties = ecma11BinaryProperties + " EBase EComp EMod EPres ExtPict";
var ecma13BinaryProperties = ecma12BinaryProperties;
var ecma14BinaryProperties = ecma13BinaryProperties;

var unicodeBinaryProperties = {
  9: ecma9BinaryProperties,
  10: ecma10BinaryProperties,
  11: ecma11BinaryProperties,
  12: ecma12BinaryProperties,
  13: ecma13BinaryProperties,
  14: ecma14BinaryProperties
};

// #table-binary-unicode-properties-of-strings
var ecma14BinaryPropertiesOfStrings = "Basic_Emoji Emoji_Keycap_Sequence RGI_Emoji_Modifier_Sequence RGI_Emoji_Flag_Sequence RGI_Emoji_Tag_Sequence RGI_Emoji_ZWJ_Sequence RGI_Emoji";

var unicodeBinaryPropertiesOfStrings = {
  9: "",
  10: "",
  11: "",
  12: "",
  13: "",
  14: ecma14BinaryPropertiesOfStrings
};

// #table-unicode-general-category-values
var unicodeGeneralCategoryValues = "Cased_Letter LC Close_Punctuation Pe Connector_Punctuation Pc Control Cc cntrl Currency_Symbol Sc Dash_Punctuation Pd Decimal_Number Nd digit Enclosing_Mark Me Final_Punctuation Pf Format Cf Initial_Punctuation Pi Letter L Letter_Number Nl Line_Separator Zl Lowercase_Letter Ll Mark M Combining_Mark Math_Symbol Sm Modifier_Letter Lm Modifier_Symbol Sk Nonspacing_Mark Mn Number N Open_Punctuation Ps Other C Other_Letter Lo Other_Number No Other_Punctuation Po Other_Symbol So Paragraph_Separator Zp Private_Use Co Punctuation P punct Separator Z Space_Separator Zs Spacing_Mark Mc Surrogate Cs Symbol S Titlecase_Letter Lt Unassigned Cn Uppercase_Letter Lu";

// #table-unicode-script-values
var ecma9ScriptValues = "Adlam Adlm Ahom Anatolian_Hieroglyphs Hluw Arabic Arab Armenian Armn Avestan Avst Balinese Bali Bamum Bamu Bassa_Vah Bass Batak Batk Bengali Beng Bhaiksuki Bhks Bopomofo Bopo Brahmi Brah Braille Brai Buginese Bugi Buhid Buhd Canadian_Aboriginal Cans Carian Cari Caucasian_Albanian Aghb Chakma Cakm Cham Cham Cherokee Cher Common Zyyy Coptic Copt Qaac Cuneiform Xsux Cypriot Cprt Cyrillic Cyrl Deseret Dsrt Devanagari Deva Duployan Dupl Egyptian_Hieroglyphs Egyp Elbasan Elba Ethiopic Ethi Georgian Geor Glagolitic Glag Gothic Goth Grantha Gran Greek Grek Gujarati Gujr Gurmukhi Guru Han Hani Hangul Hang Hanunoo Hano Hatran Hatr Hebrew Hebr Hiragana Hira Imperial_Aramaic Armi Inherited Zinh Qaai Inscriptional_Pahlavi Phli Inscriptional_Parthian Prti Javanese Java Kaithi Kthi Kannada Knda Katakana Kana Kayah_Li Kali Kharoshthi Khar Khmer Khmr Khojki Khoj Khudawadi Sind Lao Laoo Latin Latn Lepcha Lepc Limbu Limb Linear_A Lina Linear_B Linb Lisu Lisu Lycian Lyci Lydian Lydi Mahajani Mahj Malayalam Mlym Mandaic Mand Manichaean Mani Marchen Marc Masaram_Gondi Gonm Meetei_Mayek Mtei Mende_Kikakui Mend Meroitic_Cursive Merc Meroitic_Hieroglyphs Mero Miao Plrd Modi Mongolian Mong Mro Mroo Multani Mult Myanmar Mymr Nabataean Nbat New_Tai_Lue Talu Newa Newa Nko Nkoo Nushu Nshu Ogham Ogam Ol_Chiki Olck Old_Hungarian Hung Old_Italic Ital Old_North_Arabian Narb Old_Permic Perm Old_Persian Xpeo Old_South_Arabian Sarb Old_Turkic Orkh Oriya Orya Osage Osge Osmanya Osma Pahawh_Hmong Hmng Palmyrene Palm Pau_Cin_Hau Pauc Phags_Pa Phag Phoenician Phnx Psalter_Pahlavi Phlp Rejang Rjng Runic Runr Samaritan Samr Saurashtra Saur Sharada Shrd Shavian Shaw Siddham Sidd SignWriting Sgnw Sinhala Sinh Sora_Sompeng Sora Soyombo Soyo Sundanese Sund Syloti_Nagri Sylo Syriac Syrc Tagalog Tglg Tagbanwa Tagb Tai_Le Tale Tai_Tham Lana Tai_Viet Tavt Takri Takr Tamil Taml Tangut Tang Telugu Telu Thaana Thaa Thai Thai Tibetan Tibt Tifinagh Tfng Tirhuta Tirh Ugaritic Ugar Vai Vaii Warang_Citi Wara Yi Yiii Zanabazar_Square Zanb";
var ecma10ScriptValues = ecma9ScriptValues + " Dogra Dogr Gunjala_Gondi Gong Hanifi_Rohingya Rohg Makasar Maka Medefaidrin Medf Old_Sogdian Sogo Sogdian Sogd";
var ecma11ScriptValues = ecma10ScriptValues + " Elymaic Elym Nandinagari Nand Nyiakeng_Puachue_Hmong Hmnp Wancho Wcho";
var ecma12ScriptValues = ecma11ScriptValues + " Chorasmian Chrs Diak Dives_Akuru Khitan_Small_Script Kits Yezi Yezidi";
var ecma13ScriptValues = ecma12ScriptValues + " Cypro_Minoan Cpmn Old_Uyghur Ougr Tangsa Tnsa Toto Vithkuqi Vith";
var ecma14ScriptValues = ecma13ScriptValues + " " + scriptValuesAddedInUnicode;

var unicodeScriptValues = {
  9: ecma9ScriptValues,
  10: ecma10ScriptValues,
  11: ecma11ScriptValues,
  12: ecma12ScriptValues,
  13: ecma13ScriptValues,
  14: ecma14ScriptValues
};

var data = {};
function buildUnicodeData(ecmaVersion) {
  var d = data[ecmaVersion] = {
    binary: wordsRegexp(unicodeBinaryProperties[ecmaVersion] + " " + unicodeGeneralCategoryValues),
    binaryOfStrings: wordsRegexp(unicodeBinaryPropertiesOfStrings[ecmaVersion]),
    nonBinary: {
      General_Category: wordsRegexp(unicodeGeneralCategoryValues),
      Script: wordsRegexp(unicodeScriptValues[ecmaVersion])
    }
  };
  d.nonBinary.Script_Extensions = d.nonBinary.Script;

  d.nonBinary.gc = d.nonBinary.General_Category;
  d.nonBinary.sc = d.nonBinary.Script;
  d.nonBinary.scx = d.nonBinary.Script_Extensions;
}

for (var i = 0, list = [9, 10, 11, 12, 13, 14]; i < list.length; i += 1) {
  var ecmaVersion = list[i];

  buildUnicodeData(ecmaVersion);
}

var pp$1 = Parser.prototype;

// Track disjunction structure to determine whether a duplicate
// capture group name is allowed because it is in a separate branch.
var BranchID = function BranchID(parent, base) {
  // Parent disjunction branch
  this.parent = parent;
  // Identifies this set of sibling branches
  this.base = base || this;
};

BranchID.prototype.separatedFrom = function separatedFrom (alt) {
  // A branch is separate from another branch if they or any of
  // their parents are siblings in a given disjunction
  for (var self = this; self; self = self.parent) {
    for (var other = alt; other; other = other.parent) {
      if (self.base === other.base && self !== other) { return true }
    }
  }
  return false
};

BranchID.prototype.sibling = function sibling () {
  return new BranchID(this.parent, this.base)
};

var RegExpValidationState = function RegExpValidationState(parser) {
  this.parser = parser;
  this.validFlags = "gim" + (parser.options.ecmaVersion >= 6 ? "uy" : "") + (parser.options.ecmaVersion >= 9 ? "s" : "") + (parser.options.ecmaVersion >= 13 ? "d" : "") + (parser.options.ecmaVersion >= 15 ? "v" : "");
  this.unicodeProperties = data[parser.options.ecmaVersion >= 14 ? 14 : parser.options.ecmaVersion];
  this.source = "";
  this.flags = "";
  this.start = 0;
  this.switchU = false;
  this.switchV = false;
  this.switchN = false;
  this.pos = 0;
  this.lastIntValue = 0;
  this.lastStringValue = "";
  this.lastAssertionIsQuantifiable = false;
  this.numCapturingParens = 0;
  this.maxBackReference = 0;
  this.groupNames = Object.create(null);
  this.backReferenceNames = [];
  this.branchID = null;
};

RegExpValidationState.prototype.reset = function reset (start, pattern, flags) {
  var unicodeSets = flags.indexOf("v") !== -1;
  var unicode = flags.indexOf("u") !== -1;
  this.start = start | 0;
  this.source = pattern + "";
  this.flags = flags;
  if (unicodeSets && this.parser.options.ecmaVersion >= 15) {
    this.switchU = true;
    this.switchV = true;
    this.switchN = true;
  } else {
    this.switchU = unicode && this.parser.options.ecmaVersion >= 6;
    this.switchV = false;
    this.switchN = unicode && this.parser.options.ecmaVersion >= 9;
  }
};

RegExpValidationState.prototype.raise = function raise (message) {
  this.parser.raiseRecoverable(this.start, ("Invalid regular expression: /" + (this.source) + "/: " + message));
};

// If u flag is given, this returns the code point at the index (it combines a surrogate pair).
// Otherwise, this returns the code unit of the index (can be a part of a surrogate pair).
RegExpValidationState.prototype.at = function at (i, forceU) {
    if ( forceU === void 0 ) forceU = false;

  var s = this.source;
  var l = s.length;
  if (i >= l) {
    return -1
  }
  var c = s.charCodeAt(i);
  if (!(forceU || this.switchU) || c <= 0xD7FF || c >= 0xE000 || i + 1 >= l) {
    return c
  }
  var next = s.charCodeAt(i + 1);
  return next >= 0xDC00 && next <= 0xDFFF ? (c << 10) + next - 0x35FDC00 : c
};

RegExpValidationState.prototype.nextIndex = function nextIndex (i, forceU) {
    if ( forceU === void 0 ) forceU = false;

  var s = this.source;
  var l = s.length;
  if (i >= l) {
    return l
  }
  var c = s.charCodeAt(i), next;
  if (!(forceU || this.switchU) || c <= 0xD7FF || c >= 0xE000 || i + 1 >= l ||
      (next = s.charCodeAt(i + 1)) < 0xDC00 || next > 0xDFFF) {
    return i + 1
  }
  return i + 2
};

RegExpValidationState.prototype.current = function current (forceU) {
    if ( forceU === void 0 ) forceU = false;

  return this.at(this.pos, forceU)
};

RegExpValidationState.prototype.lookahead = function lookahead (forceU) {
    if ( forceU === void 0 ) forceU = false;

  return this.at(this.nextIndex(this.pos, forceU), forceU)
};

RegExpValidationState.prototype.advance = function advance (forceU) {
    if ( forceU === void 0 ) forceU = false;

  this.pos = this.nextIndex(this.pos, forceU);
};

RegExpValidationState.prototype.eat = function eat (ch, forceU) {
    if ( forceU === void 0 ) forceU = false;

  if (this.current(forceU) === ch) {
    this.advance(forceU);
    return true
  }
  return false
};

RegExpValidationState.prototype.eatChars = function eatChars (chs, forceU) {
    if ( forceU === void 0 ) forceU = false;

  var pos = this.pos;
  for (var i = 0, list = chs; i < list.length; i += 1) {
    var ch = list[i];

      var current = this.at(pos, forceU);
    if (current === -1 || current !== ch) {
      return false
    }
    pos = this.nextIndex(pos, forceU);
  }
  this.pos = pos;
  return true
};

/**
 * Validate the flags part of a given RegExpLiteral.
 *
 * @param {RegExpValidationState} state The state to validate RegExp.
 * @returns {void}
 */
pp$1.validateRegExpFlags = function(state) {
  var validFlags = state.validFlags;
  var flags = state.flags;

  var u = false;
  var v = false;

  for (var i = 0; i < flags.length; i++) {
    var flag = flags.charAt(i);
    if (validFlags.indexOf(flag) === -1) {
      this.raise(state.start, "Invalid regular expression flag");
    }
    if (flags.indexOf(flag, i + 1) > -1) {
      this.raise(state.start, "Duplicate regular expression flag");
    }
    if (flag === "u") { u = true; }
    if (flag === "v") { v = true; }
  }
  if (this.options.ecmaVersion >= 15 && u && v) {
    this.raise(state.start, "Invalid regular expression flag");
  }
};

function hasProp(obj) {
  for (var _ in obj) { return true }
  return false
}

/**
 * Validate the pattern part of a given RegExpLiteral.
 *
 * @param {RegExpValidationState} state The state to validate RegExp.
 * @returns {void}
 */
pp$1.validateRegExpPattern = function(state) {
  this.regexp_pattern(state);

  // The goal symbol for the parse is |Pattern[~U, ~N]|. If the result of
  // parsing contains a |GroupName|, reparse with the goal symbol
  // |Pattern[~U, +N]| and use this result instead. Throw a *SyntaxError*
  // exception if _P_ did not conform to the grammar, if any elements of _P_
  // were not matched by the parse, or if any Early Error conditions exist.
  if (!state.switchN && this.options.ecmaVersion >= 9 && hasProp(state.groupNames)) {
    state.switchN = true;
    this.regexp_pattern(state);
  }
};

// https://www.ecma-international.org/ecma-262/8.0/#prod-Pattern
pp$1.regexp_pattern = function(state) {
  state.pos = 0;
  state.lastIntValue = 0;
  state.lastStringValue = "";
  state.lastAssertionIsQuantifiable = false;
  state.numCapturingParens = 0;
  state.maxBackReference = 0;
  state.groupNames = Object.create(null);
  state.backReferenceNames.length = 0;
  state.branchID = null;

  this.regexp_disjunction(state);

  if (state.pos !== state.source.length) {
    // Make the same messages as V8.
    if (state.eat(0x29 /* ) */)) {
      state.raise("Unmatched ')'");
    }
    if (state.eat(0x5D /* ] */) || state.eat(0x7D /* } */)) {
      state.raise("Lone quantifier brackets");
    }
  }
  if (state.maxBackReference > state.numCapturingParens) {
    state.raise("Invalid escape");
  }
  for (var i = 0, list = state.backReferenceNames; i < list.length; i += 1) {
    var name = list[i];

    if (!state.groupNames[name]) {
      state.raise("Invalid named capture referenced");
    }
  }
};

// https://www.ecma-international.org/ecma-262/8.0/#prod-Disjunction
pp$1.regexp_disjunction = function(state) {
  var trackDisjunction = this.options.ecmaVersion >= 16;
  if (trackDisjunction) { state.branchID = new BranchID(state.branchID, null); }
  this.regexp_alternative(state);
  while (state.eat(0x7C /* | */)) {
    if (trackDisjunction) { state.branchID = state.branchID.sibling(); }
    this.regexp_alternative(state);
  }
  if (trackDisjunction) { state.branchID = state.branchID.parent; }

  // Make the same message as V8.
  if (this.regexp_eatQuantifier(state, true)) {
    state.raise("Nothing to repeat");
  }
  if (state.eat(0x7B /* { */)) {
    state.raise("Lone quantifier brackets");
  }
};

// https://www.ecma-international.org/ecma-262/8.0/#prod-Alternative
pp$1.regexp_alternative = function(state) {
  while (state.pos < state.source.length && this.regexp_eatTerm(state)) {}
};

// https://www.ecma-international.org/ecma-262/8.0/#prod-annexB-Term
pp$1.regexp_eatTerm = function(state) {
  if (this.regexp_eatAssertion(state)) {
    // Handle `QuantifiableAssertion Quantifier` alternative.
    // `state.lastAssertionIsQuantifiable` is true if the last eaten Assertion
    // is a QuantifiableAssertion.
    if (state.lastAssertionIsQuantifiable && this.regexp_eatQuantifier(state)) {
      // Make the same message as V8.
      if (state.switchU) {
        state.raise("Invalid quantifier");
      }
    }
    return true
  }

  if (state.switchU ? this.regexp_eatAtom(state) : this.regexp_eatExtendedAtom(state)) {
    this.regexp_eatQuantifier(state);
    return true
  }

  return false
};

// https://www.ecma-international.org/ecma-262/8.0/#prod-annexB-Assertion
pp$1.regexp_eatAssertion = function(state) {
  var start = state.pos;
  state.lastAssertionIsQuantifiable = false;

  // ^, $
  if (state.eat(0x5E /* ^ */) || state.eat(0x24 /* $ */)) {
    return true
  }

  // \b \B
  if (state.eat(0x5C /* \ */)) {
    if (state.eat(0x42 /* B */) || state.eat(0x62 /* b */)) {
      return true
    }
    state.pos = start;
  }

  // Lookahead / Lookbehind
  if (state.eat(0x28 /* ( */) && state.eat(0x3F /* ? */)) {
    var lookbehind = false;
    if (this.options.ecmaVersion >= 9) {
      lookbehind = state.eat(0x3C /* < */);
    }
    if (state.eat(0x3D /* = */) || state.eat(0x21 /* ! */)) {
      this.regexp_disjunction(state);
      if (!state.eat(0x29 /* ) */)) {
        state.raise("Unterminated group");
      }
      state.lastAssertionIsQuantifiable = !lookbehind;
      return true
    }
  }

  state.pos = start;
  return false
};

// https://www.ecma-international.org/ecma-262/8.0/#prod-Quantifier
pp$1.regexp_eatQuantifier = function(state, noError) {
  if ( noError === void 0 ) noError = false;

  if (this.regexp_eatQuantifierPrefix(state, noError)) {
    state.eat(0x3F /* ? */);
    return true
  }
  return false
};

// https://www.ecma-international.org/ecma-262/8.0/#prod-QuantifierPrefix
pp$1.regexp_eatQuantifierPrefix = function(state, noError) {
  return (
    state.eat(0x2A /* * */) ||
    state.eat(0x2B /* + */) ||
    state.eat(0x3F /* ? */) ||
    this.regexp_eatBracedQuantifier(state, noError)
  )
};
pp$1.regexp_eatBracedQuantifier = function(state, noError) {
  var start = state.pos;
  if (state.eat(0x7B /* { */)) {
    var min = 0, max = -1;
    if (this.regexp_eatDecimalDigits(state)) {
      min = state.lastIntValue;
      if (state.eat(0x2C /* , */) && this.regexp_eatDecimalDigits(state)) {
        max = state.lastIntValue;
      }
      if (state.eat(0x7D /* } */)) {
        // SyntaxError in https://www.ecma-international.org/ecma-262/8.0/#sec-term
        if (max !== -1 && max < min && !noError) {
          state.raise("numbers out of order in {} quantifier");
        }
        return true
      }
    }
    if (state.switchU && !noError) {
      state.raise("Incomplete quantifier");
    }
    state.pos = start;
  }
  return false
};

// https://www.ecma-international.org/ecma-262/8.0/#prod-Atom
pp$1.regexp_eatAtom = function(state) {
  return (
    this.regexp_eatPatternCharacters(state) ||
    state.eat(0x2E /* . */) ||
    this.regexp_eatReverseSolidusAtomEscape(state) ||
    this.regexp_eatCharacterClass(state) ||
    this.regexp_eatUncapturingGroup(state) ||
    this.regexp_eatCapturingGroup(state)
  )
};
pp$1.regexp_eatReverseSolidusAtomEscape = function(state) {
  var start = state.pos;
  if (state.eat(0x5C /* \ */)) {
    if (this.regexp_eatAtomEscape(state)) {
      return true
    }
    state.pos = start;
  }
  return false
};
pp$1.regexp_eatUncapturingGroup = function(state) {
  var start = state.pos;
  if (state.eat(0x28 /* ( */)) {
    if (state.eat(0x3F /* ? */)) {
      if (this.options.ecmaVersion >= 16) {
        var addModifiers = this.regexp_eatModifiers(state);
        var hasHyphen = state.eat(0x2D /* - */);
        if (addModifiers || hasHyphen) {
          for (var i = 0; i < addModifiers.length; i++) {
            var modifier = addModifiers.charAt(i);
            if (addModifiers.indexOf(modifier, i + 1) > -1) {
              state.raise("Duplicate regular expression modifiers");
            }
          }
          if (hasHyphen) {
            var removeModifiers = this.regexp_eatModifiers(state);
            if (!addModifiers && !removeModifiers && state.current() === 0x3A /* : */) {
              state.raise("Invalid regular expression modifiers");
            }
            for (var i$1 = 0; i$1 < removeModifiers.length; i$1++) {
              var modifier$1 = removeModifiers.charAt(i$1);
              if (
                removeModifiers.indexOf(modifier$1, i$1 + 1) > -1 ||
                addModifiers.indexOf(modifier$1) > -1
              ) {
                state.raise("Duplicate regular expression modifiers");
              }
            }
          }
        }
      }
      if (state.eat(0x3A /* : */)) {
        this.regexp_disjunction(state);
        if (state.eat(0x29 /* ) */)) {
          return true
        }
        state.raise("Unterminated group");
      }
    }
    state.pos = start;
  }
  return false
};
pp$1.regexp_eatCapturingGroup = function(state) {
  if (state.eat(0x28 /* ( */)) {
    if (this.options.ecmaVersion >= 9) {
      this.regexp_groupSpecifier(state);
    } else if (state.current() === 0x3F /* ? */) {
      state.raise("Invalid group");
    }
    this.regexp_disjunction(state);
    if (state.eat(0x29 /* ) */)) {
      state.numCapturingParens += 1;
      return true
    }
    state.raise("Unterminated group");
  }
  return false
};
// RegularExpressionModifiers ::
//   [empty]
//   RegularExpressionModifiers RegularExpressionModifier
pp$1.regexp_eatModifiers = function(state) {
  var modifiers = "";
  var ch = 0;
  while ((ch = state.current()) !== -1 && isRegularExpressionModifier(ch)) {
    modifiers += codePointToString(ch);
    state.advance();
  }
  return modifiers
};
// RegularExpressionModifier :: one of
//   `i` `m` `s`
function isRegularExpressionModifier(ch) {
  return ch === 0x69 /* i */ || ch === 0x6d /* m */ || ch === 0x73 /* s */
}

// https://www.ecma-international.org/ecma-262/8.0/#prod-annexB-ExtendedAtom
pp$1.regexp_eatExtendedAtom = function(state) {
  return (
    state.eat(0x2E /* . */) ||
    this.regexp_eatReverseSolidusAtomEscape(state) ||
    this.regexp_eatCharacterClass(state) ||
    this.regexp_eatUncapturingGroup(state) ||
    this.regexp_eatCapturingGroup(state) ||
    this.regexp_eatInvalidBracedQuantifier(state) ||
    this.regexp_eatExtendedPatternCharacter(state)
  )
};

// https://www.ecma-international.org/ecma-262/8.0/#prod-annexB-InvalidBracedQuantifier
pp$1.regexp_eatInvalidBracedQuantifier = function(state) {
  if (this.regexp_eatBracedQuantifier(state, true)) {
    state.raise("Nothing to repeat");
  }
  return false
};

// https://www.ecma-international.org/ecma-262/8.0/#prod-SyntaxCharacter
pp$1.regexp_eatSyntaxCharacter = function(state) {
  var ch = state.current();
  if (isSyntaxCharacter(ch)) {
    state.lastIntValue = ch;
    state.advance();
    return true
  }
  return false
};
function isSyntaxCharacter(ch) {
  return (
    ch === 0x24 /* $ */ ||
    ch >= 0x28 /* ( */ && ch <= 0x2B /* + */ ||
    ch === 0x2E /* . */ ||
    ch === 0x3F /* ? */ ||
    ch >= 0x5B /* [ */ && ch <= 0x5E /* ^ */ ||
    ch >= 0x7B /* { */ && ch <= 0x7D /* } */
  )
}

// https://www.ecma-international.org/ecma-262/8.0/#prod-PatternCharacter
// But eat eager.
pp$1.regexp_eatPatternCharacters = function(state) {
  var start = state.pos;
  var ch = 0;
  while ((ch = state.current()) !== -1 && !isSyntaxCharacter(ch)) {
    state.advance();
  }
  return state.pos !== start
};

// https://www.ecma-international.org/ecma-262/8.0/#prod-annexB-ExtendedPatternCharacter
pp$1.regexp_eatExtendedPatternCharacter = function(state) {
  var ch = state.current();
  if (
    ch !== -1 &&
    ch !== 0x24 /* $ */ &&
    !(ch >= 0x28 /* ( */ && ch <= 0x2B /* + */) &&
    ch !== 0x2E /* . */ &&
    ch !== 0x3F /* ? */ &&
    ch !== 0x5B /* [ */ &&
    ch !== 0x5E /* ^ */ &&
    ch !== 0x7C /* | */
  ) {
    state.advance();
    return true
  }
  return false
};

// GroupSpecifier ::
//   [empty]
//   `?` GroupName
pp$1.regexp_groupSpecifier = function(state) {
  if (state.eat(0x3F /* ? */)) {
    if (!this.regexp_eatGroupName(state)) { state.raise("Invalid group"); }
    var trackDisjunction = this.options.ecmaVersion >= 16;
    var known = state.groupNames[state.lastStringValue];
    if (known) {
      if (trackDisjunction) {
        for (var i = 0, list = known; i < list.length; i += 1) {
          var altID = list[i];

          if (!altID.separatedFrom(state.branchID))
            { state.raise("Duplicate capture group name"); }
        }
      } else {
        state.raise("Duplicate capture group name");
      }
    }
    if (trackDisjunction) {
      (known || (state.groupNames[state.lastStringValue] = [])).push(state.branchID);
    } else {
      state.groupNames[state.lastStringValue] = true;
    }
  }
};

// GroupName ::
//   `<` RegExpIdentifierName `>`
// Note: this updates `state.lastStringValue` property with the eaten name.
pp$1.regexp_eatGroupName = function(state) {
  state.lastStringValue = "";
  if (state.eat(0x3C /* < */)) {
    if (this.regexp_eatRegExpIdentifierName(state) && state.eat(0x3E /* > */)) {
      return true
    }
    state.raise("Invalid capture group name");
  }
  return false
};

// RegExpIdentifierName ::
//   RegExpIdentifierStart
//   RegExpIdentifierName RegExpIdentifierPart
// Note: this updates `state.lastStringValue` property with the eaten name.
pp$1.regexp_eatRegExpIdentifierName = function(state) {
  state.lastStringValue = "";
  if (this.regexp_eatRegExpIdentifierStart(state)) {
    state.lastStringValue += codePointToString(state.lastIntValue);
    while (this.regexp_eatRegExpIdentifierPart(state)) {
      state.lastStringValue += codePointToString(state.lastIntValue);
    }
    return true
  }
  return false
};

// RegExpIdentifierStart ::
//   UnicodeIDStart
//   `$`
//   `_`
//   `\` RegExpUnicodeEscapeSequence[+U]
pp$1.regexp_eatRegExpIdentifierStart = function(state) {
  var start = state.pos;
  var forceU = this.options.ecmaVersion >= 11;
  var ch = state.current(forceU);
  state.advance(forceU);

  if (ch === 0x5C /* \ */ && this.regexp_eatRegExpUnicodeEscapeSequence(state, forceU)) {
    ch = state.lastIntValue;
  }
  if (isRegExpIdentifierStart(ch)) {
    state.lastIntValue = ch;
    return true
  }

  state.pos = start;
  return false
};
function isRegExpIdentifierStart(ch) {
  return isIdentifierStart(ch, true) || ch === 0x24 /* $ */ || ch === 0x5F /* _ */
}

// RegExpIdentifierPart ::
//   UnicodeIDContinue
//   `$`
//   `_`
//   `\` RegExpUnicodeEscapeSequence[+U]
//   <ZWNJ>
//   <ZWJ>
pp$1.regexp_eatRegExpIdentifierPart = function(state) {
  var start = state.pos;
  var forceU = this.options.ecmaVersion >= 11;
  var ch = state.current(forceU);
  state.advance(forceU);

  if (ch === 0x5C /* \ */ && this.regexp_eatRegExpUnicodeEscapeSequence(state, forceU)) {
    ch = state.lastIntValue;
  }
  if (isRegExpIdentifierPart(ch)) {
    state.lastIntValue = ch;
    return true
  }

  state.pos = start;
  return false
};
function isRegExpIdentifierPart(ch) {
  return isIdentifierChar(ch, true) || ch === 0x24 /* $ */ || ch === 0x5F /* _ */ || ch === 0x200C /* <ZWNJ> */ || ch === 0x200D /* <ZWJ> */
}

// https://www.ecma-international.org/ecma-262/8.0/#prod-annexB-AtomEscape
pp$1.regexp_eatAtomEscape = function(state) {
  if (
    this.regexp_eatBackReference(state) ||
    this.regexp_eatCharacterClassEscape(state) ||
    this.regexp_eatCharacterEscape(state) ||
    (state.switchN && this.regexp_eatKGroupName(state))
  ) {
    return true
  }
  if (state.switchU) {
    // Make the same message as V8.
    if (state.current() === 0x63 /* c */) {
      state.raise("Invalid unicode escape");
    }
    state.raise("Invalid escape");
  }
  return false
};
pp$1.regexp_eatBackReference = function(state) {
  var start = state.pos;
  if (this.regexp_eatDecimalEscape(state)) {
    var n = state.lastIntValue;
    if (state.switchU) {
      // For SyntaxError in https://www.ecma-international.org/ecma-262/8.0/#sec-atomescape
      if (n > state.maxBackReference) {
        state.maxBackReference = n;
      }
      return true
    }
    if (n <= state.numCapturingParens) {
      return true
    }
    state.pos = start;
  }
  return false
};
pp$1.regexp_eatKGroupName = function(state) {
  if (state.eat(0x6B /* k */)) {
    if (this.regexp_eatGroupName(state)) {
      state.backReferenceNames.push(state.lastStringValue);
      return true
    }
    state.raise("Invalid named reference");
  }
  return false
};

// https://www.ecma-international.org/ecma-262/8.0/#prod-annexB-CharacterEscape
pp$1.regexp_eatCharacterEscape = function(state) {
  return (
    this.regexp_eatControlEscape(state) ||
    this.regexp_eatCControlLetter(state) ||
    this.regexp_eatZero(state) ||
    this.regexp_eatHexEscapeSequence(state) ||
    this.regexp_eatRegExpUnicodeEscapeSequence(state, false) ||
    (!state.switchU && this.regexp_eatLegacyOctalEscapeSequence(state)) ||
    this.regexp_eatIdentityEscape(state)
  )
};
pp$1.regexp_eatCControlLetter = function(state) {
  var start = state.pos;
  if (state.eat(0x63 /* c */)) {
    if (this.regexp_eatControlLetter(state)) {
      return true
    }
    state.pos = start;
  }
  return false
};
pp$1.regexp_eatZero = function(state) {
  if (state.current() === 0x30 /* 0 */ && !isDecimalDigit(state.lookahead())) {
    state.lastIntValue = 0;
    state.advance();
    return true
  }
  return false
};

// https://www.ecma-international.org/ecma-262/8.0/#prod-ControlEscape
pp$1.regexp_eatControlEscape = function(state) {
  var ch = state.current();
  if (ch === 0x74 /* t */) {
    state.lastIntValue = 0x09; /* \t */
    state.advance();
    return true
  }
  if (ch === 0x6E /* n */) {
    state.lastIntValue = 0x0A; /* \n */
    state.advance();
    return true
  }
  if (ch === 0x76 /* v */) {
    state.lastIntValue = 0x0B; /* \v */
    state.advance();
    return true
  }
  if (ch === 0x66 /* f */) {
    state.lastIntValue = 0x0C; /* \f */
    state.advance();
    return true
  }
  if (ch === 0x72 /* r */) {
    state.lastIntValue = 0x0D; /* \r */
    state.advance();
    return true
  }
  return false
};

// https://www.ecma-international.org/ecma-262/8.0/#prod-ControlLetter
pp$1.regexp_eatControlLetter = function(state) {
  var ch = state.current();
  if (isControlLetter(ch)) {
    state.lastIntValue = ch % 0x20;
    state.advance();
    return true
  }
  return false
};
function isControlLetter(ch) {
  return (
    (ch >= 0x41 /* A */ && ch <= 0x5A /* Z */) ||
    (ch >= 0x61 /* a */ && ch <= 0x7A /* z */)
  )
}

// https://www.ecma-international.org/ecma-262/8.0/#prod-RegExpUnicodeEscapeSequence
pp$1.regexp_eatRegExpUnicodeEscapeSequence = function(state, forceU) {
  if ( forceU === void 0 ) forceU = false;

  var start = state.pos;
  var switchU = forceU || state.switchU;

  if (state.eat(0x75 /* u */)) {
    if (this.regexp_eatFixedHexDigits(state, 4)) {
      var lead = state.lastIntValue;
      if (switchU && lead >= 0xD800 && lead <= 0xDBFF) {
        var leadSurrogateEnd = state.pos;
        if (state.eat(0x5C /* \ */) && state.eat(0x75 /* u */) && this.regexp_eatFixedHexDigits(state, 4)) {
          var trail = state.lastIntValue;
          if (trail >= 0xDC00 && trail <= 0xDFFF) {
            state.lastIntValue = (lead - 0xD800) * 0x400 + (trail - 0xDC00) + 0x10000;
            return true
          }
        }
        state.pos = leadSurrogateEnd;
        state.lastIntValue = lead;
      }
      return true
    }
    if (
      switchU &&
      state.eat(0x7B /* { */) &&
      this.regexp_eatHexDigits(state) &&
      state.eat(0x7D /* } */) &&
      isValidUnicode(state.lastIntValue)
    ) {
      return true
    }
    if (switchU) {
      state.raise("Invalid unicode escape");
    }
    state.pos = start;
  }

  return false
};
function isValidUnicode(ch) {
  return ch >= 0 && ch <= 0x10FFFF
}

// https://www.ecma-international.org/ecma-262/8.0/#prod-annexB-IdentityEscape
pp$1.regexp_eatIdentityEscape = function(state) {
  if (state.switchU) {
    if (this.regexp_eatSyntaxCharacter(state)) {
      return true
    }
    if (state.eat(0x2F /* / */)) {
      state.lastIntValue = 0x2F; /* / */
      return true
    }
    return false
  }

  var ch = state.current();
  if (ch !== 0x63 /* c */ && (!state.switchN || ch !== 0x6B /* k */)) {
    state.lastIntValue = ch;
    state.advance();
    return true
  }

  return false
};

// https://www.ecma-international.org/ecma-262/8.0/#prod-DecimalEscape
pp$1.regexp_eatDecimalEscape = function(state) {
  state.lastIntValue = 0;
  var ch = state.current();
  if (ch >= 0x31 /* 1 */ && ch <= 0x39 /* 9 */) {
    do {
      state.lastIntValue = 10 * state.lastIntValue + (ch - 0x30 /* 0 */);
      state.advance();
    } while ((ch = state.current()) >= 0x30 /* 0 */ && ch <= 0x39 /* 9 */)
    return true
  }
  return false
};

// Return values used by character set parsing methods, needed to
// forbid negation of sets that can match strings.
var CharSetNone = 0; // Nothing parsed
var CharSetOk = 1; // Construct parsed, cannot contain strings
var CharSetString = 2; // Construct parsed, can contain strings

// https://www.ecma-international.org/ecma-262/8.0/#prod-CharacterClassEscape
pp$1.regexp_eatCharacterClassEscape = function(state) {
  var ch = state.current();

  if (isCharacterClassEscape(ch)) {
    state.lastIntValue = -1;
    state.advance();
    return CharSetOk
  }

  var negate = false;
  if (
    state.switchU &&
    this.options.ecmaVersion >= 9 &&
    ((negate = ch === 0x50 /* P */) || ch === 0x70 /* p */)
  ) {
    state.lastIntValue = -1;
    state.advance();
    var result;
    if (
      state.eat(0x7B /* { */) &&
      (result = this.regexp_eatUnicodePropertyValueExpression(state)) &&
      state.eat(0x7D /* } */)
    ) {
      if (negate && result === CharSetString) { state.raise("Invalid property name"); }
      return result
    }
    state.raise("Invalid property name");
  }

  return CharSetNone
};

function isCharacterClassEscape(ch) {
  return (
    ch === 0x64 /* d */ ||
    ch === 0x44 /* D */ ||
    ch === 0x73 /* s */ ||
    ch === 0x53 /* S */ ||
    ch === 0x77 /* w */ ||
    ch === 0x57 /* W */
  )
}

// UnicodePropertyValueExpression ::
//   UnicodePropertyName `=` UnicodePropertyValue
//   LoneUnicodePropertyNameOrValue
pp$1.regexp_eatUnicodePropertyValueExpression = function(state) {
  var start = state.pos;

  // UnicodePropertyName `=` UnicodePropertyValue
  if (this.regexp_eatUnicodePropertyName(state) && state.eat(0x3D /* = */)) {
    var name = state.lastStringValue;
    if (this.regexp_eatUnicodePropertyValue(state)) {
      var value = state.lastStringValue;
      this.regexp_validateUnicodePropertyNameAndValue(state, name, value);
      return CharSetOk
    }
  }
  state.pos = start;

  // LoneUnicodePropertyNameOrValue
  if (this.regexp_eatLoneUnicodePropertyNameOrValue(state)) {
    var nameOrValue = state.lastStringValue;
    return this.regexp_validateUnicodePropertyNameOrValue(state, nameOrValue)
  }
  return CharSetNone
};

pp$1.regexp_validateUnicodePropertyNameAndValue = function(state, name, value) {
  if (!hasOwn(state.unicodeProperties.nonBinary, name))
    { state.raise("Invalid property name"); }
  if (!state.unicodeProperties.nonBinary[name].test(value))
    { state.raise("Invalid property value"); }
};

pp$1.regexp_validateUnicodePropertyNameOrValue = function(state, nameOrValue) {
  if (state.unicodeProperties.binary.test(nameOrValue)) { return CharSetOk }
  if (state.switchV && state.unicodeProperties.binaryOfStrings.test(nameOrValue)) { return CharSetString }
  state.raise("Invalid property name");
};

// UnicodePropertyName ::
//   UnicodePropertyNameCharacters
pp$1.regexp_eatUnicodePropertyName = function(state) {
  var ch = 0;
  state.lastStringValue = "";
  while (isUnicodePropertyNameCharacter(ch = state.current())) {
    state.lastStringValue += codePointToString(ch);
    state.advance();
  }
  return state.lastStringValue !== ""
};

function isUnicodePropertyNameCharacter(ch) {
  return isControlLetter(ch) || ch === 0x5F /* _ */
}

// UnicodePropertyValue ::
//   UnicodePropertyValueCharacters
pp$1.regexp_eatUnicodePropertyValue = function(state) {
  var ch = 0;
  state.lastStringValue = "";
  while (isUnicodePropertyValueCharacter(ch = state.current())) {
    state.lastStringValue += codePointToString(ch);
    state.advance();
  }
  return state.lastStringValue !== ""
};
function isUnicodePropertyValueCharacter(ch) {
  return isUnicodePropertyNameCharacter(ch) || isDecimalDigit(ch)
}

// LoneUnicodePropertyNameOrValue ::
//   UnicodePropertyValueCharacters
pp$1.regexp_eatLoneUnicodePropertyNameOrValue = function(state) {
  return this.regexp_eatUnicodePropertyValue(state)
};

// https://www.ecma-international.org/ecma-262/8.0/#prod-CharacterClass
pp$1.regexp_eatCharacterClass = function(state) {
  if (state.eat(0x5B /* [ */)) {
    var negate = state.eat(0x5E /* ^ */);
    var result = this.regexp_classContents(state);
    if (!state.eat(0x5D /* ] */))
      { state.raise("Unterminated character class"); }
    if (negate && result === CharSetString)
      { state.raise("Negated character class may contain strings"); }
    return true
  }
  return false
};

// https://tc39.es/ecma262/#prod-ClassContents
// https://www.ecma-international.org/ecma-262/8.0/#prod-ClassRanges
pp$1.regexp_classContents = function(state) {
  if (state.current() === 0x5D /* ] */) { return CharSetOk }
  if (state.switchV) { return this.regexp_classSetExpression(state) }
  this.regexp_nonEmptyClassRanges(state);
  return CharSetOk
};

// https://www.ecma-international.org/ecma-262/8.0/#prod-NonemptyClassRanges
// https://www.ecma-international.org/ecma-262/8.0/#prod-NonemptyClassRangesNoDash
pp$1.regexp_nonEmptyClassRanges = function(state) {
  while (this.regexp_eatClassAtom(state)) {
    var left = state.lastIntValue;
    if (state.eat(0x2D /* - */) && this.regexp_eatClassAtom(state)) {
      var right = state.lastIntValue;
      if (state.switchU && (left === -1 || right === -1)) {
        state.raise("Invalid character class");
      }
      if (left !== -1 && right !== -1 && left > right) {
        state.raise("Range out of order in character class");
      }
    }
  }
};

// https://www.ecma-international.org/ecma-262/8.0/#prod-ClassAtom
// https://www.ecma-international.org/ecma-262/8.0/#prod-ClassAtomNoDash
pp$1.regexp_eatClassAtom = function(state) {
  var start = state.pos;

  if (state.eat(0x5C /* \ */)) {
    if (this.regexp_eatClassEscape(state)) {
      return true
    }
    if (state.switchU) {
      // Make the same message as V8.
      var ch$1 = state.current();
      if (ch$1 === 0x63 /* c */ || isOctalDigit(ch$1)) {
        state.raise("Invalid class escape");
      }
      state.raise("Invalid escape");
    }
    state.pos = start;
  }

  var ch = state.current();
  if (ch !== 0x5D /* ] */) {
    state.lastIntValue = ch;
    state.advance();
    return true
  }

  return false
};

// https://www.ecma-international.org/ecma-262/8.0/#prod-annexB-ClassEscape
pp$1.regexp_eatClassEscape = function(state) {
  var start = state.pos;

  if (state.eat(0x62 /* b */)) {
    state.lastIntValue = 0x08; /* <BS> */
    return true
  }

  if (state.switchU && state.eat(0x2D /* - */)) {
    state.lastIntValue = 0x2D; /* - */
    return true
  }

  if (!state.switchU && state.eat(0x63 /* c */)) {
    if (this.regexp_eatClassControlLetter(state)) {
      return true
    }
    state.pos = start;
  }

  return (
    this.regexp_eatCharacterClassEscape(state) ||
    this.regexp_eatCharacterEscape(state)
  )
};

// https://tc39.es/ecma262/#prod-ClassSetExpression
// https://tc39.es/ecma262/#prod-ClassUnion
// https://tc39.es/ecma262/#prod-ClassIntersection
// https://tc39.es/ecma262/#prod-ClassSubtraction
pp$1.regexp_classSetExpression = function(state) {
  var result = CharSetOk, subResult;
  if (this.regexp_eatClassSetRange(state)) ; else if (subResult = this.regexp_eatClassSetOperand(state)) {
    if (subResult === CharSetString) { result = CharSetString; }
    // https://tc39.es/ecma262/#prod-ClassIntersection
    var start = state.pos;
    while (state.eatChars([0x26, 0x26] /* && */)) {
      if (
        state.current() !== 0x26 /* & */ &&
        (subResult = this.regexp_eatClassSetOperand(state))
      ) {
        if (subResult !== CharSetString) { result = CharSetOk; }
        continue
      }
      state.raise("Invalid character in character class");
    }
    if (start !== state.pos) { return result }
    // https://tc39.es/ecma262/#prod-ClassSubtraction
    while (state.eatChars([0x2D, 0x2D] /* -- */)) {
      if (this.regexp_eatClassSetOperand(state)) { continue }
      state.raise("Invalid character in character class");
    }
    if (start !== state.pos) { return result }
  } else {
    state.raise("Invalid character in character class");
  }
  // https://tc39.es/ecma262/#prod-ClassUnion
  for (;;) {
    if (this.regexp_eatClassSetRange(state)) { continue }
    subResult = this.regexp_eatClassSetOperand(state);
    if (!subResult) { return result }
    if (subResult === CharSetString) { result = CharSetString; }
  }
};

// https://tc39.es/ecma262/#prod-ClassSetRange
pp$1.regexp_eatClassSetRange = function(state) {
  var start = state.pos;
  if (this.regexp_eatClassSetCharacter(state)) {
    var left = state.lastIntValue;
    if (state.eat(0x2D /* - */) && this.regexp_eatClassSetCharacter(state)) {
      var right = state.lastIntValue;
      if (left !== -1 && right !== -1 && left > right) {
        state.raise("Range out of order in character class");
      }
      return true
    }
    state.pos = start;
  }
  return false
};

// https://tc39.es/ecma262/#prod-ClassSetOperand
pp$1.regexp_eatClassSetOperand = function(state) {
  if (this.regexp_eatClassSetCharacter(state)) { return CharSetOk }
  return this.regexp_eatClassStringDisjunction(state) || this.regexp_eatNestedClass(state)
};

// https://tc39.es/ecma262/#prod-NestedClass
pp$1.regexp_eatNestedClass = function(state) {
  var start = state.pos;
  if (state.eat(0x5B /* [ */)) {
    var negate = state.eat(0x5E /* ^ */);
    var result = this.regexp_classContents(state);
    if (state.eat(0x5D /* ] */)) {
      if (negate && result === CharSetString) {
        state.raise("Negated character class may contain strings");
      }
      return result
    }
    state.pos = start;
  }
  if (state.eat(0x5C /* \ */)) {
    var result$1 = this.regexp_eatCharacterClassEscape(state);
    if (result$1) {
      return result$1
    }
    state.pos = start;
  }
  return null
};

// https://tc39.es/ecma262/#prod-ClassStringDisjunction
pp$1.regexp_eatClassStringDisjunction = function(state) {
  var start = state.pos;
  if (state.eatChars([0x5C, 0x71] /* \q */)) {
    if (state.eat(0x7B /* { */)) {
      var result = this.regexp_classStringDisjunctionContents(state);
      if (state.eat(0x7D /* } */)) {
        return result
      }
    } else {
      // Make the same message as V8.
      state.raise("Invalid escape");
    }
    state.pos = start;
  }
  return null
};

// https://tc39.es/ecma262/#prod-ClassStringDisjunctionContents
pp$1.regexp_classStringDisjunctionContents = function(state) {
  var result = this.regexp_classString(state);
  while (state.eat(0x7C /* | */)) {
    if (this.regexp_classString(state) === CharSetString) { result = CharSetString; }
  }
  return result
};

// https://tc39.es/ecma262/#prod-ClassString
// https://tc39.es/ecma262/#prod-NonEmptyClassString
pp$1.regexp_classString = function(state) {
  var count = 0;
  while (this.regexp_eatClassSetCharacter(state)) { count++; }
  return count === 1 ? CharSetOk : CharSetString
};

// https://tc39.es/ecma262/#prod-ClassSetCharacter
pp$1.regexp_eatClassSetCharacter = function(state) {
  var start = state.pos;
  if (state.eat(0x5C /* \ */)) {
    if (
      this.regexp_eatCharacterEscape(state) ||
      this.regexp_eatClassSetReservedPunctuator(state)
    ) {
      return true
    }
    if (state.eat(0x62 /* b */)) {
      state.lastIntValue = 0x08; /* <BS> */
      return true
    }
    state.pos = start;
    return false
  }
  var ch = state.current();
  if (ch < 0 || ch === state.lookahead() && isClassSetReservedDoublePunctuatorCharacter(ch)) { return false }
  if (isClassSetSyntaxCharacter(ch)) { return false }
  state.advance();
  state.lastIntValue = ch;
  return true
};

// https://tc39.es/ecma262/#prod-ClassSetReservedDoublePunctuator
function isClassSetReservedDoublePunctuatorCharacter(ch) {
  return (
    ch === 0x21 /* ! */ ||
    ch >= 0x23 /* # */ && ch <= 0x26 /* & */ ||
    ch >= 0x2A /* * */ && ch <= 0x2C /* , */ ||
    ch === 0x2E /* . */ ||
    ch >= 0x3A /* : */ && ch <= 0x40 /* @ */ ||
    ch === 0x5E /* ^ */ ||
    ch === 0x60 /* ` */ ||
    ch === 0x7E /* ~ */
  )
}

// https://tc39.es/ecma262/#prod-ClassSetSyntaxCharacter
function isClassSetSyntaxCharacter(ch) {
  return (
    ch === 0x28 /* ( */ ||
    ch === 0x29 /* ) */ ||
    ch === 0x2D /* - */ ||
    ch === 0x2F /* / */ ||
    ch >= 0x5B /* [ */ && ch <= 0x5D /* ] */ ||
    ch >= 0x7B /* { */ && ch <= 0x7D /* } */
  )
}

// https://tc39.es/ecma262/#prod-ClassSetReservedPunctuator
pp$1.regexp_eatClassSetReservedPunctuator = function(state) {
  var ch = state.current();
  if (isClassSetReservedPunctuator(ch)) {
    state.lastIntValue = ch;
    state.advance();
    return true
  }
  return false
};

// https://tc39.es/ecma262/#prod-ClassSetReservedPunctuator
function isClassSetReservedPunctuator(ch) {
  return (
    ch === 0x21 /* ! */ ||
    ch === 0x23 /* # */ ||
    ch === 0x25 /* % */ ||
    ch === 0x26 /* & */ ||
    ch === 0x2C /* , */ ||
    ch === 0x2D /* - */ ||
    ch >= 0x3A /* : */ && ch <= 0x3E /* > */ ||
    ch === 0x40 /* @ */ ||
    ch === 0x60 /* ` */ ||
    ch === 0x7E /* ~ */
  )
}

// https://www.ecma-international.org/ecma-262/8.0/#prod-annexB-ClassControlLetter
pp$1.regexp_eatClassControlLetter = function(state) {
  var ch = state.current();
  if (isDecimalDigit(ch) || ch === 0x5F /* _ */) {
    state.lastIntValue = ch % 0x20;
    state.advance();
    return true
  }
  return false
};

// https://www.ecma-international.org/ecma-262/8.0/#prod-HexEscapeSequence
pp$1.regexp_eatHexEscapeSequence = function(state) {
  var start = state.pos;
  if (state.eat(0x78 /* x */)) {
    if (this.regexp_eatFixedHexDigits(state, 2)) {
      return true
    }
    if (state.switchU) {
      state.raise("Invalid escape");
    }
    state.pos = start;
  }
  return false
};

// https://www.ecma-international.org/ecma-262/8.0/#prod-DecimalDigits
pp$1.regexp_eatDecimalDigits = function(state) {
  var start = state.pos;
  var ch = 0;
  state.lastIntValue = 0;
  while (isDecimalDigit(ch = state.current())) {
    state.lastIntValue = 10 * state.lastIntValue + (ch - 0x30 /* 0 */);
    state.advance();
  }
  return state.pos !== start
};
function isDecimalDigit(ch) {
  return ch >= 0x30 /* 0 */ && ch <= 0x39 /* 9 */
}

// https://www.ecma-international.org/ecma-262/8.0/#prod-HexDigits
pp$1.regexp_eatHexDigits = function(state) {
  var start = state.pos;
  var ch = 0;
  state.lastIntValue = 0;
  while (isHexDigit(ch = state.current())) {
    state.lastIntValue = 16 * state.lastIntValue + hexToInt(ch);
    state.advance();
  }
  return state.pos !== start
};
function isHexDigit(ch) {
  return (
    (ch >= 0x30 /* 0 */ && ch <= 0x39 /* 9 */) ||
    (ch >= 0x41 /* A */ && ch <= 0x46 /* F */) ||
    (ch >= 0x61 /* a */ && ch <= 0x66 /* f */)
  )
}
function hexToInt(ch) {
  if (ch >= 0x41 /* A */ && ch <= 0x46 /* F */) {
    return 10 + (ch - 0x41 /* A */)
  }
  if (ch >= 0x61 /* a */ && ch <= 0x66 /* f */) {
    return 10 + (ch - 0x61 /* a */)
  }
  return ch - 0x30 /* 0 */
}

// https://www.ecma-international.org/ecma-262/8.0/#prod-annexB-LegacyOctalEscapeSequence
// Allows only 0-377(octal) i.e. 0-255(decimal).
pp$1.regexp_eatLegacyOctalEscapeSequence = function(state) {
  if (this.regexp_eatOctalDigit(state)) {
    var n1 = state.lastIntValue;
    if (this.regexp_eatOctalDigit(state)) {
      var n2 = state.lastIntValue;
      if (n1 <= 3 && this.regexp_eatOctalDigit(state)) {
        state.lastIntValue = n1 * 64 + n2 * 8 + state.lastIntValue;
      } else {
        state.lastIntValue = n1 * 8 + n2;
      }
    } else {
      state.lastIntValue = n1;
    }
    return true
  }
  return false
};

// https://www.ecma-international.org/ecma-262/8.0/#prod-OctalDigit
pp$1.regexp_eatOctalDigit = function(state) {
  var ch = state.current();
  if (isOctalDigit(ch)) {
    state.lastIntValue = ch - 0x30; /* 0 */
    state.advance();
    return true
  }
  state.lastIntValue = 0;
  return false
};
function isOctalDigit(ch) {
  return ch >= 0x30 /* 0 */ && ch <= 0x37 /* 7 */
}

// https://www.ecma-international.org/ecma-262/8.0/#prod-Hex4Digits
// https://www.ecma-international.org/ecma-262/8.0/#prod-HexDigit
// And HexDigit HexDigit in https://www.ecma-international.org/ecma-262/8.0/#prod-HexEscapeSequence
pp$1.regexp_eatFixedHexDigits = function(state, length) {
  var start = state.pos;
  state.lastIntValue = 0;
  for (var i = 0; i < length; ++i) {
    var ch = state.current();
    if (!isHexDigit(ch)) {
      state.pos = start;
      return false
    }
    state.lastIntValue = 16 * state.lastIntValue + hexToInt(ch);
    state.advance();
  }
  return true
};

// Object type used to represent tokens. Note that normally, tokens
// simply exist as properties on the parser object. This is only
// used for the onToken callback and the external tokenizer.

var Token = function Token(p) {
  this.type = p.type;
  this.value = p.value;
  this.start = p.start;
  this.end = p.end;
  if (p.options.locations)
    { this.loc = new SourceLocation(p, p.startLoc, p.endLoc); }
  if (p.options.ranges)
    { this.range = [p.start, p.end]; }
};

// ## Tokenizer

var pp = Parser.prototype;

// Move to the next token

pp.next = function(ignoreEscapeSequenceInKeyword) {
  if (!ignoreEscapeSequenceInKeyword && this.type.keyword && this.containsEsc)
    { this.raiseRecoverable(this.start, "Escape sequence in keyword " + this.type.keyword); }
  if (this.options.onToken)
    { this.options.onToken(new Token(this)); }

  this.lastTokEnd = this.end;
  this.lastTokStart = this.start;
  this.lastTokEndLoc = this.endLoc;
  this.lastTokStartLoc = this.startLoc;
  this.nextToken();
};

pp.getToken = function() {
  this.next();
  return new Token(this)
};

// If we're in an ES6 environment, make parsers iterable
if (typeof Symbol !== "undefined")
  { pp[Symbol.iterator] = function() {
    var this$1$1 = this;

    return {
      next: function () {
        var token = this$1$1.getToken();
        return {
          done: token.type === types$1.eof,
          value: token
        }
      }
    }
  }; }

// Toggle strict mode. Re-reads the next number or string to please
// pedantic tests (`"use strict"; 010;` should fail).

// Read a single token, updating the parser object's token-related
// properties.

pp.nextToken = function() {
  var curContext = this.curContext();
  if (!curContext || !curContext.preserveSpace) { this.skipSpace(); }

  this.start = this.pos;
  if (this.options.locations) { this.startLoc = this.curPosition(); }
  if (this.pos >= this.input.length) { return this.finishToken(types$1.eof) }

  if (curContext.override) { return curContext.override(this) }
  else { this.readToken(this.fullCharCodeAtPos()); }
};

pp.readToken = function(code) {
  // Identifier or keyword. '\uXXXX' sequences are allowed in
  // identifiers, so '\' also dispatches to that.
  if (isIdentifierStart(code, this.options.ecmaVersion >= 6) || code === 92 /* '\' */)
    { return this.readWord() }

  return this.getTokenFromCode(code)
};

pp.fullCharCodeAt = function(pos) {
  var code = this.input.charCodeAt(pos);
  if (code <= 0xd7ff || code >= 0xdc00) { return code }
  var next = this.input.charCodeAt(pos + 1);
  return next <= 0xdbff || next >= 0xe000 ? code : (code << 10) + next - 0x35fdc00
};

pp.fullCharCodeAtPos = function() {
  return this.fullCharCodeAt(this.pos)
};

pp.skipBlockComment = function() {
  var startLoc = this.options.onComment && this.curPosition();
  var start = this.pos, end = this.input.indexOf("*/", this.pos += 2);
  if (end === -1) { this.raise(this.pos - 2, "Unterminated comment"); }
  this.pos = end + 2;
  if (this.options.locations) {
    for (var nextBreak = (void 0), pos = start; (nextBreak = nextLineBreak(this.input, pos, this.pos)) > -1;) {
      ++this.curLine;
      pos = this.lineStart = nextBreak;
    }
  }
  if (this.options.onComment)
    { this.options.onComment(true, this.input.slice(start + 2, end), start, this.pos,
                           startLoc, this.curPosition()); }
};

pp.skipLineComment = function(startSkip) {
  var start = this.pos;
  var startLoc = this.options.onComment && this.curPosition();
  var ch = this.input.charCodeAt(this.pos += startSkip);
  while (this.pos < this.input.length && !isNewLine(ch)) {
    ch = this.input.charCodeAt(++this.pos);
  }
  if (this.options.onComment)
    { this.options.onComment(false, this.input.slice(start + startSkip, this.pos), start, this.pos,
                           startLoc, this.curPosition()); }
};

// Called at the start of the parse and after every token. Skips
// whitespace and comments, and.

pp.skipSpace = function() {
  loop: while (this.pos < this.input.length) {
    var ch = this.input.charCodeAt(this.pos);
    switch (ch) {
    case 32: case 160: // ' '
      ++this.pos;
      break
    case 13:
      if (this.input.charCodeAt(this.pos + 1) === 10) {
        ++this.pos;
      }
    case 10: case 8232: case 8233:
      ++this.pos;
      if (this.options.locations) {
        ++this.curLine;
        this.lineStart = this.pos;
      }
      break
    case 47: // '/'
      switch (this.input.charCodeAt(this.pos + 1)) {
      case 42: // '*'
        this.skipBlockComment();
        break
      case 47:
        this.skipLineComment(2);
        break
      default:
        break loop
      }
      break
    default:
      if (ch > 8 && ch < 14 || ch >= 5760 && nonASCIIwhitespace.test(String.fromCharCode(ch))) {
        ++this.pos;
      } else {
        break loop
      }
    }
  }
};

// Called at the end of every token. Sets `end`, `val`, and
// maintains `context` and `exprAllowed`, and skips the space after
// the token, so that the next one's `start` will point at the
// right position.

pp.finishToken = function(type, val) {
  this.end = this.pos;
  if (this.options.locations) { this.endLoc = this.curPosition(); }
  var prevType = this.type;
  this.type = type;
  this.value = val;

  this.updateContext(prevType);
};

// ### Token reading

// This is the function that is called to fetch the next token. It
// is somewhat obscure, because it works in character codes rather
// than characters, and because operator parsing has been inlined
// into it.
//
// All in the name of speed.
//
pp.readToken_dot = function() {
  var next = this.input.charCodeAt(this.pos + 1);
  if (next >= 48 && next <= 57) { return this.readNumber(true) }
  var next2 = this.input.charCodeAt(this.pos + 2);
  if (this.options.ecmaVersion >= 6 && next === 46 && next2 === 46) { // 46 = dot '.'
    this.pos += 3;
    return this.finishToken(types$1.ellipsis)
  } else {
    ++this.pos;
    return this.finishToken(types$1.dot)
  }
};

pp.readToken_slash = function() { // '/'
  var next = this.input.charCodeAt(this.pos + 1);
  if (this.exprAllowed) { ++this.pos; return this.readRegexp() }
  if (next === 61) { return this.finishOp(types$1.assign, 2) }
  return this.finishOp(types$1.slash, 1)
};

pp.readToken_mult_modulo_exp = function(code) { // '%*'
  var next = this.input.charCodeAt(this.pos + 1);
  var size = 1;
  var tokentype = code === 42 ? types$1.star : types$1.modulo;

  // exponentiation operator ** and **=
  if (this.options.ecmaVersion >= 7 && code === 42 && next === 42) {
    ++size;
    tokentype = types$1.starstar;
    next = this.input.charCodeAt(this.pos + 2);
  }

  if (next === 61) { return this.finishOp(types$1.assign, size + 1) }
  return this.finishOp(tokentype, size)
};

pp.readToken_pipe_amp = function(code) { // '|&'
  var next = this.input.charCodeAt(this.pos + 1);
  if (next === code) {
    if (this.options.ecmaVersion >= 12) {
      var next2 = this.input.charCodeAt(this.pos + 2);
      if (next2 === 61) { return this.finishOp(types$1.assign, 3) }
    }
    return this.finishOp(code === 124 ? types$1.logicalOR : types$1.logicalAND, 2)
  }
  if (next === 61) { return this.finishOp(types$1.assign, 2) }
  return this.finishOp(code === 124 ? types$1.bitwiseOR : types$1.bitwiseAND, 1)
};

pp.readToken_caret = function() { // '^'
  var next = this.input.charCodeAt(this.pos + 1);
  if (next === 61) { return this.finishOp(types$1.assign, 2) }
  return this.finishOp(types$1.bitwiseXOR, 1)
};

pp.readToken_plus_min = function(code) { // '+-'
  var next = this.input.charCodeAt(this.pos + 1);
  if (next === code) {
    if (next === 45 && !this.inModule && this.input.charCodeAt(this.pos + 2) === 62 &&
        (this.lastTokEnd === 0 || lineBreak.test(this.input.slice(this.lastTokEnd, this.pos)))) {
      // A `-->` line comment
      this.skipLineComment(3);
      this.skipSpace();
      return this.nextToken()
    }
    return this.finishOp(types$1.incDec, 2)
  }
  if (next === 61) { return this.finishOp(types$1.assign, 2) }
  return this.finishOp(types$1.plusMin, 1)
};

pp.readToken_lt_gt = function(code) { // '<>'
  var next = this.input.charCodeAt(this.pos + 1);
  var size = 1;
  if (next === code) {
    size = code === 62 && this.input.charCodeAt(this.pos + 2) === 62 ? 3 : 2;
    if (this.input.charCodeAt(this.pos + size) === 61) { return this.finishOp(types$1.assign, size + 1) }
    return this.finishOp(types$1.bitShift, size)
  }
  if (next === 33 && code === 60 && !this.inModule && this.input.charCodeAt(this.pos + 2) === 45 &&
      this.input.charCodeAt(this.pos + 3) === 45) {
    // `<!--`, an XML-style comment that should be interpreted as a line comment
    this.skipLineComment(4);
    this.skipSpace();
    return this.nextToken()
  }
  if (next === 61) { size = 2; }
  return this.finishOp(types$1.relational, size)
};

pp.readToken_eq_excl = function(code) { // '=!'
  var next = this.input.charCodeAt(this.pos + 1);
  if (next === 61) { return this.finishOp(types$1.equality, this.input.charCodeAt(this.pos + 2) === 61 ? 3 : 2) }
  if (code === 61 && next === 62 && this.options.ecmaVersion >= 6) { // '=>'
    this.pos += 2;
    return this.finishToken(types$1.arrow)
  }
  return this.finishOp(code === 61 ? types$1.eq : types$1.prefix, 1)
};

pp.readToken_question = function() { // '?'
  var ecmaVersion = this.options.ecmaVersion;
  if (ecmaVersion >= 11) {
    var next = this.input.charCodeAt(this.pos + 1);
    if (next === 46) {
      var next2 = this.input.charCodeAt(this.pos + 2);
      if (next2 < 48 || next2 > 57) { return this.finishOp(types$1.questionDot, 2) }
    }
    if (next === 63) {
      if (ecmaVersion >= 12) {
        var next2$1 = this.input.charCodeAt(this.pos + 2);
        if (next2$1 === 61) { return this.finishOp(types$1.assign, 3) }
      }
      return this.finishOp(types$1.coalesce, 2)
    }
  }
  return this.finishOp(types$1.question, 1)
};

pp.readToken_numberSign = function() { // '#'
  var ecmaVersion = this.options.ecmaVersion;
  var code = 35; // '#'
  if (ecmaVersion >= 13) {
    ++this.pos;
    code = this.fullCharCodeAtPos();
    if (isIdentifierStart(code, true) || code === 92 /* '\' */) {
      return this.finishToken(types$1.privateId, this.readWord1())
    }
  }

  this.raise(this.pos, "Unexpected character '" + codePointToString(code) + "'");
};

pp.getTokenFromCode = function(code) {
  switch (code) {
  // The interpretation of a dot depends on whether it is followed
  // by a digit or another two dots.
  case 46: // '.'
    return this.readToken_dot()

  // Punctuation tokens.
  case 40: ++this.pos; return this.finishToken(types$1.parenL)
  case 41: ++this.pos; return this.finishToken(types$1.parenR)
  case 59: ++this.pos; return this.finishToken(types$1.semi)
  case 44: ++this.pos; return this.finishToken(types$1.comma)
  case 91: ++this.pos; return this.finishToken(types$1.bracketL)
  case 93: ++this.pos; return this.finishToken(types$1.bracketR)
  case 123: ++this.pos; return this.finishToken(types$1.braceL)
  case 125: ++this.pos; return this.finishToken(types$1.braceR)
  case 58: ++this.pos; return this.finishToken(types$1.colon)

  case 96: // '`'
    if (this.options.ecmaVersion < 6) { break }
    ++this.pos;
    return this.finishToken(types$1.backQuote)

  case 48: // '0'
    var next = this.input.charCodeAt(this.pos + 1);
    if (next === 120 || next === 88) { return this.readRadixNumber(16) } // '0x', '0X' - hex number
    if (this.options.ecmaVersion >= 6) {
      if (next === 111 || next === 79) { return this.readRadixNumber(8) } // '0o', '0O' - octal number
      if (next === 98 || next === 66) { return this.readRadixNumber(2) } // '0b', '0B' - binary number
    }

  // Anything else beginning with a digit is an integer, octal
  // number, or float.
  case 49: case 50: case 51: case 52: case 53: case 54: case 55: case 56: case 57: // 1-9
    return this.readNumber(false)

  // Quotes produce strings.
  case 34: case 39: // '"', "'"
    return this.readString(code)

  // Operators are parsed inline in tiny state machines. '=' (61) is
  // often referred to. `finishOp` simply skips the amount of
  // characters it is given as second argument, and returns a token
  // of the type given by its first argument.
  case 47: // '/'
    return this.readToken_slash()

  case 37: case 42: // '%*'
    return this.readToken_mult_modulo_exp(code)

  case 124: case 38: // '|&'
    return this.readToken_pipe_amp(code)

  case 94: // '^'
    return this.readToken_caret()

  case 43: case 45: // '+-'
    return this.readToken_plus_min(code)

  case 60: case 62: // '<>'
    return this.readToken_lt_gt(code)

  case 61: case 33: // '=!'
    return this.readToken_eq_excl(code)

  case 63: // '?'
    return this.readToken_question()

  case 126: // '~'
    return this.finishOp(types$1.prefix, 1)

  case 35: // '#'
    return this.readToken_numberSign()
  }

  this.raise(this.pos, "Unexpected character '" + codePointToString(code) + "'");
};

pp.finishOp = function(type, size) {
  var str = this.input.slice(this.pos, this.pos + size);
  this.pos += size;
  return this.finishToken(type, str)
};

pp.readRegexp = function() {
  var escaped, inClass, start = this.pos;
  for (;;) {
    if (this.pos >= this.input.length) { this.raise(start, "Unterminated regular expression"); }
    var ch = this.input.charAt(this.pos);
    if (lineBreak.test(ch)) { this.raise(start, "Unterminated regular expression"); }
    if (!escaped) {
      if (ch === "[") { inClass = true; }
      else if (ch === "]" && inClass) { inClass = false; }
      else if (ch === "/" && !inClass) { break }
      escaped = ch === "\\";
    } else { escaped = false; }
    ++this.pos;
  }
  var pattern = this.input.slice(start, this.pos);
  ++this.pos;
  var flagsStart = this.pos;
  var flags = this.readWord1();
  if (this.containsEsc) { this.unexpected(flagsStart); }

  // Validate pattern
  var state = this.regexpState || (this.regexpState = new RegExpValidationState(this));
  state.reset(start, pattern, flags);
  this.validateRegExpFlags(state);
  this.validateRegExpPattern(state);

  // Create Literal#value property value.
  var value = null;
  try {
    value = new RegExp(pattern, flags);
  } catch (e) {
    // ESTree requires null if it failed to instantiate RegExp object.
    // https://github.com/estree/estree/blob/a27003adf4fd7bfad44de9cef372a2eacd527b1c/es5.md#regexpliteral
  }

  return this.finishToken(types$1.regexp, {pattern: pattern, flags: flags, value: value})
};

// Read an integer in the given radix. Return null if zero digits
// were read, the integer value otherwise. When `len` is given, this
// will return `null` unless the integer has exactly `len` digits.

pp.readInt = function(radix, len, maybeLegacyOctalNumericLiteral) {
  // `len` is used for character escape sequences. In that case, disallow separators.
  var allowSeparators = this.options.ecmaVersion >= 12 && len === undefined;

  // `maybeLegacyOctalNumericLiteral` is true if it doesn't have prefix (0x,0o,0b)
  // and isn't fraction part nor exponent part. In that case, if the first digit
  // is zero then disallow separators.
  var isLegacyOctalNumericLiteral = maybeLegacyOctalNumericLiteral && this.input.charCodeAt(this.pos) === 48;

  var start = this.pos, total = 0, lastCode = 0;
  for (var i = 0, e = len == null ? Infinity : len; i < e; ++i, ++this.pos) {
    var code = this.input.charCodeAt(this.pos), val = (void 0);

    if (allowSeparators && code === 95) {
      if (isLegacyOctalNumericLiteral) { this.raiseRecoverable(this.pos, "Numeric separator is not allowed in legacy octal numeric literals"); }
      if (lastCode === 95) { this.raiseRecoverable(this.pos, "Numeric separator must be exactly one underscore"); }
      if (i === 0) { this.raiseRecoverable(this.pos, "Numeric separator is not allowed at the first of digits"); }
      lastCode = code;
      continue
    }

    if (code >= 97) { val = code - 97 + 10; } // a
    else if (code >= 65) { val = code - 65 + 10; } // A
    else if (code >= 48 && code <= 57) { val = code - 48; } // 0-9
    else { val = Infinity; }
    if (val >= radix) { break }
    lastCode = code;
    total = total * radix + val;
  }

  if (allowSeparators && lastCode === 95) { this.raiseRecoverable(this.pos - 1, "Numeric separator is not allowed at the last of digits"); }
  if (this.pos === start || len != null && this.pos - start !== len) { return null }

  return total
};

function stringToNumber(str, isLegacyOctalNumericLiteral) {
  if (isLegacyOctalNumericLiteral) {
    return parseInt(str, 8)
  }

  // `parseFloat(value)` stops parsing at the first numeric separator then returns a wrong value.
  return parseFloat(str.replace(/_/g, ""))
}

function stringToBigInt(str) {
  if (typeof BigInt !== "function") {
    return null
  }

  // `BigInt(value)` throws syntax error if the string contains numeric separators.
  return BigInt(str.replace(/_/g, ""))
}

pp.readRadixNumber = function(radix) {
  var start = this.pos;
  this.pos += 2; // 0x
  var val = this.readInt(radix);
  if (val == null) { this.raise(this.start + 2, "Expected number in radix " + radix); }
  if (this.options.ecmaVersion >= 11 && this.input.charCodeAt(this.pos) === 110) {
    val = stringToBigInt(this.input.slice(start, this.pos));
    ++this.pos;
  } else if (isIdentifierStart(this.fullCharCodeAtPos())) { this.raise(this.pos, "Identifier directly after number"); }
  return this.finishToken(types$1.num, val)
};

// Read an integer, octal integer, or floating-point number.

pp.readNumber = function(startsWithDot) {
  var start = this.pos;
  if (!startsWithDot && this.readInt(10, undefined, true) === null) { this.raise(start, "Invalid number"); }
  var octal = this.pos - start >= 2 && this.input.charCodeAt(start) === 48;
  if (octal && this.strict) { this.raise(start, "Invalid number"); }
  var next = this.input.charCodeAt(this.pos);
  if (!octal && !startsWithDot && this.options.ecmaVersion >= 11 && next === 110) {
    var val$1 = stringToBigInt(this.input.slice(start, this.pos));
    ++this.pos;
    if (isIdentifierStart(this.fullCharCodeAtPos())) { this.raise(this.pos, "Identifier directly after number"); }
    return this.finishToken(types$1.num, val$1)
  }
  if (octal && /[89]/.test(this.input.slice(start, this.pos))) { octal = false; }
  if (next === 46 && !octal) { // '.'
    ++this.pos;
    this.readInt(10);
    next = this.input.charCodeAt(this.pos);
  }
  if ((next === 69 || next === 101) && !octal) { // 'eE'
    next = this.input.charCodeAt(++this.pos);
    if (next === 43 || next === 45) { ++this.pos; } // '+-'
    if (this.readInt(10) === null) { this.raise(start, "Invalid number"); }
  }
  if (isIdentifierStart(this.fullCharCodeAtPos())) { this.raise(this.pos, "Identifier directly after number"); }

  var val = stringToNumber(this.input.slice(start, this.pos), octal);
  return this.finishToken(types$1.num, val)
};

// Read a string value, interpreting backslash-escapes.

pp.readCodePoint = function() {
  var ch = this.input.charCodeAt(this.pos), code;

  if (ch === 123) { // '{'
    if (this.options.ecmaVersion < 6) { this.unexpected(); }
    var codePos = ++this.pos;
    code = this.readHexChar(this.input.indexOf("}", this.pos) - this.pos);
    ++this.pos;
    if (code > 0x10FFFF) { this.invalidStringToken(codePos, "Code point out of bounds"); }
  } else {
    code = this.readHexChar(4);
  }
  return code
};

pp.readString = function(quote) {
  var out = "", chunkStart = ++this.pos;
  for (;;) {
    if (this.pos >= this.input.length) { this.raise(this.start, "Unterminated string constant"); }
    var ch = this.input.charCodeAt(this.pos);
    if (ch === quote) { break }
    if (ch === 92) { // '\'
      out += this.input.slice(chunkStart, this.pos);
      out += this.readEscapedChar(false);
      chunkStart = this.pos;
    } else if (ch === 0x2028 || ch === 0x2029) {
      if (this.options.ecmaVersion < 10) { this.raise(this.start, "Unterminated string constant"); }
      ++this.pos;
      if (this.options.locations) {
        this.curLine++;
        this.lineStart = this.pos;
      }
    } else {
      if (isNewLine(ch)) { this.raise(this.start, "Unterminated string constant"); }
      ++this.pos;
    }
  }
  out += this.input.slice(chunkStart, this.pos++);
  return this.finishToken(types$1.string, out)
};

// Reads template string tokens.

var INVALID_TEMPLATE_ESCAPE_ERROR = {};

pp.tryReadTemplateToken = function() {
  this.inTemplateElement = true;
  try {
    this.readTmplToken();
  } catch (err) {
    if (err === INVALID_TEMPLATE_ESCAPE_ERROR) {
      this.readInvalidTemplateToken();
    } else {
      throw err
    }
  }

  this.inTemplateElement = false;
};

pp.invalidStringToken = function(position, message) {
  if (this.inTemplateElement && this.options.ecmaVersion >= 9) {
    throw INVALID_TEMPLATE_ESCAPE_ERROR
  } else {
    this.raise(position, message);
  }
};

pp.readTmplToken = function() {
  var out = "", chunkStart = this.pos;
  for (;;) {
    if (this.pos >= this.input.length) { this.raise(this.start, "Unterminated template"); }
    var ch = this.input.charCodeAt(this.pos);
    if (ch === 96 || ch === 36 && this.input.charCodeAt(this.pos + 1) === 123) { // '`', '${'
      if (this.pos === this.start && (this.type === types$1.template || this.type === types$1.invalidTemplate)) {
        if (ch === 36) {
          this.pos += 2;
          return this.finishToken(types$1.dollarBraceL)
        } else {
          ++this.pos;
          return this.finishToken(types$1.backQuote)
        }
      }
      out += this.input.slice(chunkStart, this.pos);
      return this.finishToken(types$1.template, out)
    }
    if (ch === 92) { // '\'
      out += this.input.slice(chunkStart, this.pos);
      out += this.readEscapedChar(true);
      chunkStart = this.pos;
    } else if (isNewLine(ch)) {
      out += this.input.slice(chunkStart, this.pos);
      ++this.pos;
      switch (ch) {
      case 13:
        if (this.input.charCodeAt(this.pos) === 10) { ++this.pos; }
      case 10:
        out += "\n";
        break
      default:
        out += String.fromCharCode(ch);
        break
      }
      if (this.options.locations) {
        ++this.curLine;
        this.lineStart = this.pos;
      }
      chunkStart = this.pos;
    } else {
      ++this.pos;
    }
  }
};

// Reads a template token to search for the end, without validating any escape sequences
pp.readInvalidTemplateToken = function() {
  for (; this.pos < this.input.length; this.pos++) {
    switch (this.input[this.pos]) {
    case "\\":
      ++this.pos;
      break

    case "$":
      if (this.input[this.pos + 1] !== "{") { break }
      // fall through
    case "`":
      return this.finishToken(types$1.invalidTemplate, this.input.slice(this.start, this.pos))

    case "\r":
      if (this.input[this.pos + 1] === "\n") { ++this.pos; }
      // fall through
    case "\n": case "\u2028": case "\u2029":
      ++this.curLine;
      this.lineStart = this.pos + 1;
      break
    }
  }
  this.raise(this.start, "Unterminated template");
};

// Used to read escaped characters

pp.readEscapedChar = function(inTemplate) {
  var ch = this.input.charCodeAt(++this.pos);
  ++this.pos;
  switch (ch) {
  case 110: return "\n" // 'n' -> '\n'
  case 114: return "\r" // 'r' -> '\r'
  case 120: return String.fromCharCode(this.readHexChar(2)) // 'x'
  case 117: return codePointToString(this.readCodePoint()) // 'u'
  case 116: return "\t" // 't' -> '\t'
  case 98: return "\b" // 'b' -> '\b'
  case 118: return "\u000b" // 'v' -> '\u000b'
  case 102: return "\f" // 'f' -> '\f'
  case 13: if (this.input.charCodeAt(this.pos) === 10) { ++this.pos; } // '\r\n'
  case 10: // ' \n'
    if (this.options.locations) { this.lineStart = this.pos; ++this.curLine; }
    return ""
  case 56:
  case 57:
    if (this.strict) {
      this.invalidStringToken(
        this.pos - 1,
        "Invalid escape sequence"
      );
    }
    if (inTemplate) {
      var codePos = this.pos - 1;

      this.invalidStringToken(
        codePos,
        "Invalid escape sequence in template string"
      );
    }
  default:
    if (ch >= 48 && ch <= 55) {
      var octalStr = this.input.substr(this.pos - 1, 3).match(/^[0-7]+/)[0];
      var octal = parseInt(octalStr, 8);
      if (octal > 255) {
        octalStr = octalStr.slice(0, -1);
        octal = parseInt(octalStr, 8);
      }
      this.pos += octalStr.length - 1;
      ch = this.input.charCodeAt(this.pos);
      if ((octalStr !== "0" || ch === 56 || ch === 57) && (this.strict || inTemplate)) {
        this.invalidStringToken(
          this.pos - 1 - octalStr.length,
          inTemplate
            ? "Octal literal in template string"
            : "Octal literal in strict mode"
        );
      }
      return String.fromCharCode(octal)
    }
    if (isNewLine(ch)) {
      // Unicode new line characters after \ get removed from output in both
      // template literals and strings
      if (this.options.locations) { this.lineStart = this.pos; ++this.curLine; }
      return ""
    }
    return String.fromCharCode(ch)
  }
};

// Used to read character escape sequences ('\x', '\u', '\U').

pp.readHexChar = function(len) {
  var codePos = this.pos;
  var n = this.readInt(16, len);
  if (n === null) { this.invalidStringToken(codePos, "Bad character escape sequence"); }
  return n
};

// Read an identifier, and return it as a string. Sets `this.containsEsc`
// to whether the word contained a '\u' escape.
//
// Incrementally adds only escaped chars, adding other chunks as-is
// as a micro-optimization.

pp.readWord1 = function() {
  this.containsEsc = false;
  var word = "", first = true, chunkStart = this.pos;
  var astral = this.options.ecmaVersion >= 6;
  while (this.pos < this.input.length) {
    var ch = this.fullCharCodeAtPos();
    if (isIdentifierChar(ch, astral)) {
      this.pos += ch <= 0xffff ? 1 : 2;
    } else if (ch === 92) { // "\"
      this.containsEsc = true;
      word += this.input.slice(chunkStart, this.pos);
      var escStart = this.pos;
      if (this.input.charCodeAt(++this.pos) !== 117) // "u"
        { this.invalidStringToken(this.pos, "Expecting Unicode escape sequence \\uXXXX"); }
      ++this.pos;
      var esc = this.readCodePoint();
      if (!(first ? isIdentifierStart : isIdentifierChar)(esc, astral))
        { this.invalidStringToken(escStart, "Invalid Unicode escape"); }
      word += codePointToString(esc);
      chunkStart = this.pos;
    } else {
      break
    }
    first = false;
  }
  return word + this.input.slice(chunkStart, this.pos)
};

// Read an identifier or keyword token. Will check for reserved
// words when necessary.

pp.readWord = function() {
  var word = this.readWord1();
  var type = types$1.name;
  if (this.keywords.test(word)) {
    type = keywords[word];
  }
  return this.finishToken(type, word)
};

// Acorn is a tiny, fast JavaScript parser written in JavaScript.
//
// Acorn was written by Marijn Haverbeke, Ingvar Stepanyan, and
// various contributors and released under an MIT license.
//
// Git repositories for Acorn are available at
//
//     http://marijnhaverbeke.nl/git/acorn
//     https://github.com/acornjs/acorn.git
//
// Please use the [github bug tracker][ghbt] to report issues.
//
// [ghbt]: https://github.com/acornjs/acorn/issues


var version = "8.19.0";

Parser.acorn = {
  Parser: Parser,
  version: version,
  defaultOptions: defaultOptions,
  Position: Position,
  SourceLocation: SourceLocation,
  getLineInfo: getLineInfo,
  Node: Node,
  TokenType: TokenType,
  tokTypes: types$1,
  keywordTypes: keywords,
  TokContext: TokContext,
  tokContexts: types,
  isIdentifierChar: isIdentifierChar,
  isIdentifierStart: isIdentifierStart,
  Token: Token,
  isNewLine: isNewLine,
  lineBreak: lineBreak,
  lineBreakG: lineBreakG,
  nonASCIIwhitespace: nonASCIIwhitespace
};

// The main exported interface (under `self.acorn` when in the
// browser) is a `parse` function that takes a code string and returns
// an abstract syntax tree as specified by the [ESTree spec][estree].
//
// [estree]: https://github.com/estree/estree

function parse(input, options) {
  return Parser.parse(input, options)
}

// This function tries to parse a single expression at a given
// offset in a string. Useful for parsing mixed-language formats
// that embed JavaScript expressions.

function parseExpressionAt(input, pos, options) {
  return Parser.parseExpressionAt(input, pos, options)
}

// Acorn is organized as a tokenizer and a recursive-descent parser.
// The `tokenizer` export provides an interface to the tokenizer.

function tokenizer(input, options) {
  return Parser.tokenizer(input, options)
}



return {get ["Node"](){return Node},get ["Parser"](){return Parser},get ["Position"](){return Position},get ["SourceLocation"](){return SourceLocation},get ["TokContext"](){return TokContext},get ["Token"](){return Token},get ["TokenType"](){return TokenType},get ["defaultOptions"](){return defaultOptions},get ["getLineInfo"](){return getLineInfo},get ["isIdentifierChar"](){return isIdentifierChar},get ["isIdentifierStart"](){return isIdentifierStart},get ["isNewLine"](){return isNewLine},get ["keywordTypes"](){return keywords},get ["lineBreak"](){return lineBreak},get ["lineBreakG"](){return lineBreakG},get ["nonASCIIwhitespace"](){return nonASCIIwhitespace},get ["parse"](){return parse},get ["parseExpressionAt"](){return parseExpressionAt},get ["tokContexts"](){return types},get ["tokTypes"](){return types$1},get ["tokenizer"](){return tokenizer},get ["version"](){return version}};
})();
// MODULE node_modules/acorn-walk/dist/walk.mjs
__mods["node_modules/acorn-walk/dist/walk.mjs"]=(()=>{

// AST walker module for ESTree compatible trees

// A simple walk is one where you simply specify callbacks to be
// called on specific nodes. The last two arguments are optional. A
// simple use would be
//
//     walk.simple(myTree, {
//         Expression: function(node) { ... }
//     });
//
// to do something with all expressions. All ESTree node types
// can be used to identify node types, as well as Expression and
// Statement, which denote categories of nodes.
//
// The base argument can be used to pass a custom (recursive)
// walker, and state can be used to give this walked an initial
// state.

function simple(node, visitors, baseVisitor, state, override) {
  if (!baseVisitor) { baseVisitor = base
  ; }(function c(node, st, override) {
    var type = override || node.type;
    visitNode(baseVisitor, type, node, st, c);
    if (visitors[type]) { visitors[type](node, st); }
  })(node, state, override);
}

// An ancestor walk keeps an array of ancestor nodes (including the
// current node) and passes them to the callback as third parameter
// (and also as state parameter when no other state is present).
function ancestor(node, visitors, baseVisitor, state, override) {
  var ancestors = [];
  if (!baseVisitor) { baseVisitor = base
  ; }(function c(node, st, override) {
    var type = override || node.type;
    var isNew = node !== ancestors[ancestors.length - 1];
    if (isNew) { ancestors.push(node); }
    visitNode(baseVisitor, type, node, st, c);
    if (visitors[type]) { visitors[type](node, st || ancestors, ancestors); }
    if (isNew) { ancestors.pop(); }
  })(node, state, override);
}

// A recursive walk is one where your functions override the default
// walkers. They can modify and replace the state parameter that's
// threaded through the walk, and can opt how and whether to walk
// their child nodes (by calling their third argument on these
// nodes).
function recursive(node, state, funcs, baseVisitor, override) {
  var visitor = funcs ? make(funcs, baseVisitor || undefined) : baseVisitor
  ;(function c(node, st, override) {
    visitor[override || node.type](node, st, c);
  })(node, state, override);
}

function makeTest(test) {
  if (typeof test === "string")
    { return function (type) { return type === test; } }
  else if (!test)
    { return function () { return true; } }
  else
    { return test }
}

var Found = function Found(node, state) { this.node = node; this.state = state; };

// A full walk triggers the callback on each node
function full(node, callback, baseVisitor, state, override) {
  if (!baseVisitor) { baseVisitor = base; }
  var last
  ;(function c(node, st, override) {
    var type = override || node.type;
    visitNode(baseVisitor, type, node, st, c);
    if (last !== node) {
      callback(node, st, type);
      last = node;
    }
  })(node, state, override);
}

// An fullAncestor walk is like an ancestor walk, but triggers
// the callback on each node
function fullAncestor(node, callback, baseVisitor, state) {
  if (!baseVisitor) { baseVisitor = base; }
  var ancestors = [], last
  ;(function c(node, st, override) {
    var type = override || node.type;
    var isNew = node !== ancestors[ancestors.length - 1];
    if (isNew) { ancestors.push(node); }
    visitNode(baseVisitor, type, node, st, c);
    if (last !== node) {
      callback(node, st || ancestors, ancestors, type);
      last = node;
    }
    if (isNew) { ancestors.pop(); }
  })(node, state);
}

// Find a node with a given start, end, and type (all are optional,
// null can be used as wildcard). Returns a {node, state} object, or
// undefined when it doesn't find a matching node.
function findNodeAt(node, start, end, test, baseVisitor, state) {
  if (!baseVisitor) { baseVisitor = base; }
  test = makeTest(test);
  try {
    (function c(node, st, override) {
      var type = override || node.type;
      if ((start == null || node.start <= start) &&
          (end == null || node.end >= end))
        { visitNode(baseVisitor, type, node, st, c); }
      if ((start == null || node.start === start) &&
          (end == null || node.end === end) &&
          test(type, node))
        { throw new Found(node, st) }
    })(node, state);
  } catch (e) {
    if (e instanceof Found) { return e }
    throw e
  }
}

// Find the innermost node of a given type that contains the given
// position. Interface similar to findNodeAt.
function findNodeAround(node, pos, test, baseVisitor, state) {
  test = makeTest(test);
  if (!baseVisitor) { baseVisitor = base; }
  try {
    (function c(node, st, override) {
      var type = override || node.type;
      if (node.start > pos || node.end < pos) { return }
      visitNode(baseVisitor, type, node, st, c);
      if (test(type, node)) { throw new Found(node, st) }
    })(node, state);
  } catch (e) {
    if (e instanceof Found) { return e }
    throw e
  }
}

// Find the outermost matching node after a given position.
function findNodeAfter(node, pos, test, baseVisitor, state) {
  test = makeTest(test);
  if (!baseVisitor) { baseVisitor = base; }
  try {
    (function c(node, st, override) {
      if (node.end < pos) { return }
      var type = override || node.type;
      if (node.start >= pos && test(type, node)) { throw new Found(node, st) }
      visitNode(baseVisitor, type, node, st, c);
    })(node, state);
  } catch (e) {
    if (e instanceof Found) { return e }
    throw e
  }
}

// Find the outermost matching node before a given position.
function findNodeBefore(node, pos, test, baseVisitor, state) {
  test = makeTest(test);
  if (!baseVisitor) { baseVisitor = base; }
  var max
  ;(function c(node, st, override) {
    if (node.start > pos) { return }
    var type = override || node.type;
    if (node.end <= pos && (!max || max.node.end < node.end) && test(type, node))
      { max = new Found(node, st); }
    visitNode(baseVisitor, type, node, st, c);
  })(node, state);
  return max
}

// Used to create a custom walker. Will fill in all missing node
// type properties with the defaults.
function make(funcs, baseVisitor) {
  var visitor = Object.create(baseVisitor || base);
  for (var type in funcs) { visitor[type] = funcs[type]; }
  return visitor
}

function skipThrough(node, st, c) { c(node, st); }
function ignore(_node, _st, _c) {}

function visitNode(baseVisitor, type, node, st, c) {
  if (baseVisitor[type] == null) { throw new Error(("No walker function defined for node type " + type)) }
  baseVisitor[type](node, st, c);
}

// Node walkers.

var base = {};

base.Program = base.BlockStatement = base.StaticBlock = function (node, st, c) {
  for (var i = 0, list = node.body; i < list.length; i += 1)
    {
    var stmt = list[i];

    c(stmt, st, "Statement");
  }
};
base.Statement = skipThrough;
base.EmptyStatement = ignore;
base.ExpressionStatement = base.ParenthesizedExpression = base.ChainExpression =
  function (node, st, c) { return c(node.expression, st, "Expression"); };
base.IfStatement = function (node, st, c) {
  c(node.test, st, "Expression");
  c(node.consequent, st, "Statement");
  if (node.alternate) { c(node.alternate, st, "Statement"); }
};
base.LabeledStatement = function (node, st, c) { return c(node.body, st, "Statement"); };
base.BreakStatement = base.ContinueStatement = ignore;
base.WithStatement = function (node, st, c) {
  c(node.object, st, "Expression");
  c(node.body, st, "Statement");
};
base.SwitchStatement = function (node, st, c) {
  c(node.discriminant, st, "Expression");
  for (var i = 0, list = node.cases; i < list.length; i += 1) {
    var cs = list[i];

    c(cs, st);
  }
};
base.SwitchCase = function (node, st, c) {
  if (node.test) { c(node.test, st, "Expression"); }
  for (var i = 0, list = node.consequent; i < list.length; i += 1)
    {
    var cons = list[i];

    c(cons, st, "Statement");
  }
};
base.ReturnStatement = base.YieldExpression = base.AwaitExpression = function (node, st, c) {
  if (node.argument) { c(node.argument, st, "Expression"); }
};
base.ThrowStatement = base.SpreadElement =
  function (node, st, c) { return c(node.argument, st, "Expression"); };
base.TryStatement = function (node, st, c) {
  c(node.block, st, "Statement");
  if (node.handler) { c(node.handler, st); }
  if (node.finalizer) { c(node.finalizer, st, "Statement"); }
};
base.CatchClause = function (node, st, c) {
  if (node.param) { c(node.param, st, "Pattern"); }
  c(node.body, st, "Statement");
};
base.WhileStatement = base.DoWhileStatement = function (node, st, c) {
  c(node.test, st, "Expression");
  c(node.body, st, "Statement");
};
base.ForStatement = function (node, st, c) {
  if (node.init) { c(node.init, st, "ForInit"); }
  if (node.test) { c(node.test, st, "Expression"); }
  if (node.update) { c(node.update, st, "Expression"); }
  c(node.body, st, "Statement");
};
base.ForInStatement = base.ForOfStatement = function (node, st, c) {
  c(node.left, st, "ForInit");
  c(node.right, st, "Expression");
  c(node.body, st, "Statement");
};
base.ForInit = function (node, st, c) {
  if (node.type === "VariableDeclaration") { c(node, st); }
  else { c(node, st, "Expression"); }
};
base.DebuggerStatement = ignore;

base.FunctionDeclaration = function (node, st, c) { return c(node, st, "Function"); };
base.VariableDeclaration = function (node, st, c) {
  for (var i = 0, list = node.declarations; i < list.length; i += 1)
    {
    var decl = list[i];

    c(decl, st);
  }
};
base.VariableDeclarator = function (node, st, c) {
  c(node.id, st, "Pattern");
  if (node.init) { c(node.init, st, "Expression"); }
};

base.Function = function (node, st, c) {
  if (node.id) { c(node.id, st, "Pattern"); }
  for (var i = 0, list = node.params; i < list.length; i += 1)
    {
    var param = list[i];

    c(param, st, "Pattern");
  }
  c(node.body, st, node.expression ? "Expression" : "Statement");
};

base.Pattern = function (node, st, c) {
  if (node.type === "Identifier")
    { c(node, st, "VariablePattern"); }
  else if (node.type === "MemberExpression")
    { c(node, st, "MemberPattern"); }
  else
    { c(node, st); }
};
base.VariablePattern = ignore;
base.MemberPattern = skipThrough;
base.RestElement = function (node, st, c) { return c(node.argument, st, "Pattern"); };
base.ArrayPattern = function (node, st, c) {
  for (var i = 0, list = node.elements; i < list.length; i += 1) {
    var elt = list[i];

    if (elt) { c(elt, st, "Pattern"); }
  }
};
base.ObjectPattern = function (node, st, c) {
  for (var i = 0, list = node.properties; i < list.length; i += 1) {
    var prop = list[i];

    if (prop.type === "Property") {
      if (prop.computed) { c(prop.key, st, "Expression"); }
      c(prop.value, st, "Pattern");
    } else if (prop.type === "RestElement") {
      c(prop.argument, st, "Pattern");
    }
  }
};

base.Expression = skipThrough;
base.ThisExpression = base.Super = base.MetaProperty = ignore;
base.ArrayExpression = function (node, st, c) {
  for (var i = 0, list = node.elements; i < list.length; i += 1) {
    var elt = list[i];

    if (elt) { c(elt, st, "Expression"); }
  }
};
base.ObjectExpression = function (node, st, c) {
  for (var i = 0, list = node.properties; i < list.length; i += 1)
    {
    var prop = list[i];

    c(prop, st);
  }
};
base.FunctionExpression = base.ArrowFunctionExpression = base.FunctionDeclaration;
base.SequenceExpression = function (node, st, c) {
  for (var i = 0, list = node.expressions; i < list.length; i += 1)
    {
    var expr = list[i];

    c(expr, st, "Expression");
  }
};
base.TemplateLiteral = function (node, st, c) {
  for (var i = 0, list = node.quasis; i < list.length; i += 1)
    {
    var quasi = list[i];

    c(quasi, st);
  }

  for (var i$1 = 0, list$1 = node.expressions; i$1 < list$1.length; i$1 += 1)
    {
    var expr = list$1[i$1];

    c(expr, st, "Expression");
  }
};
base.TemplateElement = ignore;
base.UnaryExpression = base.UpdateExpression = function (node, st, c) {
  c(node.argument, st, "Expression");
};
base.BinaryExpression = base.LogicalExpression = function (node, st, c) {
  c(node.left, st, "Expression");
  c(node.right, st, "Expression");
};
base.AssignmentExpression = base.AssignmentPattern = function (node, st, c) {
  c(node.left, st, "Pattern");
  c(node.right, st, "Expression");
};
base.ConditionalExpression = function (node, st, c) {
  c(node.test, st, "Expression");
  c(node.consequent, st, "Expression");
  c(node.alternate, st, "Expression");
};
base.NewExpression = base.CallExpression = function (node, st, c) {
  c(node.callee, st, "Expression");
  if (node.arguments)
    { for (var i = 0, list = node.arguments; i < list.length; i += 1)
      {
        var arg = list[i];

        c(arg, st, "Expression");
      } }
};
base.MemberExpression = function (node, st, c) {
  c(node.object, st, "Expression");
  if (node.computed) { c(node.property, st, "Expression"); }
};
base.ExportNamedDeclaration = base.ExportDefaultDeclaration = function (node, st, c) {
  if (node.declaration)
    { c(node.declaration, st, node.type === "ExportNamedDeclaration" || node.declaration.id ? "Statement" : "Expression"); }
  if (node.source) { c(node.source, st, "Expression"); }
  if (node.attributes)
    { for (var i = 0, list = node.attributes; i < list.length; i += 1)
      {
        var attr = list[i];

        c(attr, st);
      } }
};
base.ExportAllDeclaration = function (node, st, c) {
  if (node.exported)
    { c(node.exported, st); }
  c(node.source, st, "Expression");
  if (node.attributes)
    { for (var i = 0, list = node.attributes; i < list.length; i += 1)
      {
        var attr = list[i];

        c(attr, st);
      } }
};
base.ImportAttribute = function (node, st, c) {
  c(node.value, st, "Expression");
};
base.ImportDeclaration = function (node, st, c) {
  for (var i = 0, list = node.specifiers; i < list.length; i += 1)
    {
    var spec = list[i];

    c(spec, st);
  }
  c(node.source, st, "Expression");
  if (node.attributes)
    { for (var i$1 = 0, list$1 = node.attributes; i$1 < list$1.length; i$1 += 1)
      {
        var attr = list$1[i$1];

        c(attr, st);
      } }
};
base.ImportExpression = function (node, st, c) {
  c(node.source, st, "Expression");
  if (node.options) { c(node.options, st, "Expression"); }
};
base.ImportSpecifier = base.ImportDefaultSpecifier = base.ImportNamespaceSpecifier = base.Identifier = base.PrivateIdentifier = base.Literal = ignore;

base.TaggedTemplateExpression = function (node, st, c) {
  c(node.tag, st, "Expression");
  c(node.quasi, st, "Expression");
};
base.ClassDeclaration = base.ClassExpression = function (node, st, c) { return c(node, st, "Class"); };
base.Class = function (node, st, c) {
  if (node.id) { c(node.id, st, "Pattern"); }
  if (node.superClass) { c(node.superClass, st, "Expression"); }
  c(node.body, st);
};
base.ClassBody = function (node, st, c) {
  for (var i = 0, list = node.body; i < list.length; i += 1)
    {
    var elt = list[i];

    c(elt, st);
  }
};
base.MethodDefinition = base.PropertyDefinition = base.Property = function (node, st, c) {
  if (node.computed) { c(node.key, st, "Expression"); }
  if (node.value) { c(node.value, st, "Expression"); }
};



return {get ["ancestor"](){return ancestor},get ["base"](){return base},get ["findNodeAfter"](){return findNodeAfter},get ["findNodeAround"](){return findNodeAround},get ["findNodeAt"](){return findNodeAt},get ["findNodeBefore"](){return findNodeBefore},get ["full"](){return full},get ["fullAncestor"](){return fullAncestor},get ["make"](){return make},get ["recursive"](){return recursive},get ["simple"](){return simple}};
})();
// MODULE vendor_synthia/reading.js
__mods["vendor_synthia/reading.js"]=(()=>{

// reading.js — every unit reads with its own AUTOLING (Klein 1968: learn a language's rules by asking an informant
// "can you say this?"). The units already carry AUTOLING-shaped culture for touches (klein_local.js); this gives them
// LANGUAGE: sentence patterns learned from what they read, kept per unit, passed only by contact.
//   informant  = the file itself. A token the file says more than once is a FRAME word (part of the grammar);
//                a token said once is a SLOT ($) — the place where different words go. (Distributional, no network.)
//   pattern    = a line with its slots abstracted:  "import x from 'y'"  →  import $ from ' $ '
//   understood = a line whose pattern the swarm already holds (from earlier reading) or that the file uses again.
//   gap        = a line whose pattern no unit holds and the file never repeats: what the swarm cannot place yet.
const READ = { OFFER: 3, MIN_FRAME: 2 };
const tokens = line => (String(line).toLowerCase().match(/[a-z_]+|\d+|[^\s\w]/g) ?? []);

/** Frame words: what the informant (the file) says at least MIN_FRAME times, plus words the unit already knows as frame. */
function frameOf(lines, known = new Set()) {
  const df = new Map(); for (const l of lines) for (const t of new Set(tokens(l))) df.set(t, (df.get(t) ?? 0) + 1);
  const f = new Set(known); for (const [t, n] of df) if (n >= READ.MIN_FRAME) f.add(t); return f;
}
function patternOf(line, frame) {
  const out = []; for (const t of tokens(line)) { const p = frame.has(t) ? t : "$"; if (p === "$" && out.at(-1) === "$") continue; out.push(p); }
  return out.join(" ");
}
const grammar = u => (u.grammar ??= { patterns: new Map(), frame: new Set(), read: 0 });

/** The file is read across the swarm: line i goes to the i-th live particle (each unit reads only its share). */
function readFile(S, file) {
  const live = S.units.filter(u => !u.broken && u.particle !== false), lines = String(file.text).split(/\r?\n|(?<=[.!?;])\s+/).map(s => s.trim()).filter(Boolean);
  if (!live.length || !lines.length) return { lines: 0, understood: 0, gaps: [] };
  const known = new Set(); for (const u of live) for (const t of grammar(u).frame) known.add(t);
  const frame = frameOf(lines, known);
  // what the swarm held BEFORE reading this file: the test of understanding
  const held = new Set(); for (const u of live) for (const p of grammar(u).patterns.keys()) held.add(p);
  const pats = lines.map(l => patternOf(l, frame)), count = new Map(); for (const p of pats) count.set(p, (count.get(p) ?? 0) + 1);
  const gaps = [];
  lines.forEach((l, i) => { const u = live[i % live.length], g = grammar(u), p = pats[i];
    g.patterns.set(p, (g.patterns.get(p) ?? 0) + 1); for (const t of p.split(" ")) if (t !== "$") g.frame.add(t); g.read++;
    if (!held.has(p) && count.get(p) < 2) gaps.push({ line: l, pattern: p, unit: u.id }); });
  return { lines: lines.length, understood: 1 - gaps.length / lines.length, heldBefore: pats.filter(p => held.has(p)).length, gaps, patterns: count.size };
}

/** Contact only: each unit offers its strongest patterns to the units it is bonded to. */
function gossipGrammar(S) {
  const inbox = new Map();
  for (const u of S.units) { if (u.broken || !u.grammar) continue;
    const offer = [...u.grammar.patterns].sort((a, b) => b[1] - a[1]).slice(0, READ.OFFER);
    for (const e of u.bonds ?? []) { const n = S.units[e.a === u.id ? e.b : e.a]; if (!n || n.broken) continue;
      (inbox.get(n.id) ?? inbox.set(n.id, []).get(n.id)).push(...offer.map(([p, f]) => [p, f * (e.strength ?? 0.5) * 0.5])); } }
  for (const [id, offers] of inbox) { const g = grammar(S.units[id]);
    for (const [p, f] of offers) { g.patterns.set(p, (g.patterns.get(p) ?? 0) + f); for (const t of p.split(" ")) if (t !== "$") g.frame.add(t); } }
}

/** Which units can place a line (hold its pattern) — the swarm answering "can you say this?" */
function whoCanSay(S, line) {
  const known = new Set(); for (const u of S.units) for (const t of u.grammar?.frame ?? []) known.add(t);
  const p = patternOf(line, known); return S.units.filter(u => u.grammar?.patterns.has(p)).map(u => u.id);
}

return {get ["READ"](){return READ},get ["tokens"](){return tokens},get ["frameOf"](){return frameOf},get ["patternOf"](){return patternOf},get ["readFile"](){return readFile},get ["gossipGrammar"](){return gossipGrammar},get ["whoCanSay"](){return whoCanSay}};
})();
// MODULE vendor_synthia/klein-computer/klein_ato.js
__mods["vendor_synthia/klein-computer/klein_ato.js"]=(()=>{

/*
 * klein_ato.js -- the semantic-computer engine, pure JavaScript, zero deps,
 * no backend / GPU / workers. Runs in Node (ESM) and in any browser.
 *
 * Built from Sheldon Klein, "The Analogical Foundations of Creativity in
 * Language, Culture & the Arts: the Upper Paleolithic to 2100CE" (2002).
 * Port of the Python klein_ato package; same rules, same tests.
 *
 *   ATO (Klein's "*")      strong equivalence (XNOR) or XOR
 *   analogy                D = *C*AB
 *   16 Boolean operators   the closed relation set
 *   FeatureSpace           named features -> hypercube coordinates
 *   BooleanCategorialGrammar   Table 8, Figs 8-12, Table 9 resolution
 *   plan / hierarchy       planning by analogy, Table 10
 *   ClassificationScheme   analogy by table lookup
 *   ATONet, BinaryEncoder  hidden-layer net learns the ATO; learned
 *                          Boolean codes for any raw input
 *   renderIconSVG / renderSequenceSVG / animateOnCanvas   pictures + video
 *   SemanticComputer       kernel: memory, instruction set, tool bus
 *
 * Vectors are bit strings or BV objects, MSB first as Klein prints them.
 * Arbitrary width (BigInt inside).
 */

// ---------------------------------------------------------------------------
// 1. Boolean vectors + the 16 operators
// ---------------------------------------------------------------------------
const OPERATORS = {
  FALSE: [0, 0, 0, 0], AND: [0, 0, 0, 1], A_AND_NOT_B: [0, 0, 1, 0], A: [0, 0, 1, 1],
  NOT_A_AND_B: [0, 1, 0, 0], B: [0, 1, 0, 1], XOR: [0, 1, 1, 0], OR: [0, 1, 1, 1],
  NOR: [1, 0, 0, 0], XNOR: [1, 0, 0, 1], NOT_B: [1, 0, 1, 0], A_OR_NOT_B: [1, 0, 1, 1],
  NOT_A: [1, 1, 0, 0], NOT_A_OR_B: [1, 1, 0, 1], NAND: [1, 1, 1, 0], TRUE: [1, 1, 1, 1],
};

class BV {
  constructor(bits, n) { this.bits = BigInt(bits); this.n = n; Object.freeze(this); }
  static of(s) {
    if (s instanceof BV) return s;
    s = String(s).replace(/\s/g, '');
    if (!/^[01]+$/.test(s)) throw new Error(`not a Boolean vector: ${s}`);
    return new BV(BigInt('0b' + s), s.length);
  }
  static fromList(xs) { return BV.of(xs.map(x => (x ? '1' : '0')).join('')); }
  get mask() { return (1n << BigInt(this.n)) - 1n; }
  toString() { return this.bits.toString(2).padStart(this.n, '0'); }
  toList() { return [...this.toString()].map(Number); }
  equals(o) { o = BV.of(o); return o.n === this.n && o.bits === this.bits; }
  _chk(o) { if (o.n !== this.n) throw new Error(`width mismatch ${this.n} vs ${o.n}`); }
  xor(o) { o = BV.of(o); this._chk(o); return new BV(this.bits ^ o.bits, this.n); }
  xnor(o) { o = BV.of(o); this._chk(o); return new BV(~(this.bits ^ o.bits) & this.mask, this.n); }
  op(o, name) {
    o = BV.of(o); this._chk(o);
    const t = OPERATORS[name]; if (!t) throw new Error(`unknown operator ${name}`);
    const b = o.toList();
    return BV.fromList(this.toList().map((x, i) => t[x * 2 + b[i]]));
  }
  hamming(o) {
    o = BV.of(o); this._chk(o);
    let x = this.bits ^ o.bits, c = 0; while (x) { c += Number(x & 1n); x >>= 1n; } return c;
  }
  flip(i) { return new BV(this.bits ^ (1n << BigInt(i)), this.n); }
  concat(o) { o = BV.of(o); return new BV((this.bits << BigInt(o.n)) | o.bits, this.n + o.n); }
  split(...w) {
    if (w.reduce((a, b) => a + b, 0) !== this.n) throw new Error('widths must sum to width');
    const s = this.toString(); let i = 0;
    return w.map(k => BV.of(s.slice(i, (i += k))));
  }
}
const bv = x => BV.of(x);

// ---------------------------------------------------------------------------
// 2. The ATO
// ---------------------------------------------------------------------------
class ATO {
  constructor(mode = 'xnor') {
    if (!['xnor', 'xor'].includes(mode)) throw new Error("mode must be 'xnor' or 'xor'");
    this.mode = mode;
  }
  star(...vs) {
    if (vs.length < 2) throw new Error('star needs at least two vectors');
    let acc = bv(vs[0]);
    for (const v of vs.slice(1)) acc = this.mode === 'xnor' ? acc.xnor(v) : acc.xor(v);
    return acc;
  }
  identity(n) { return this.mode === 'xnor' ? new BV((1n << BigInt(n)) - 1n, n) : new BV(0n, n); }
  /** A : B :: C : ?  ->  *C*AB */
  solve(a, b, c) { return this.star(c, this.star(a, b)); }
  groupTable(n = 2) {
    const e = [...Array(2 ** n)].map((_, i) => new BV(i, n));
    return e.map(r => e.map(c => this.star(r, c)));
  }
  /** Table 10: level k, position i = *S_i,S_i+k (pattern governing that span). */
  hierarchy(seq) {
    const s = seq.map(bv), out = [s];
    for (let k = 1; k < s.length; k++)
      out.push(s.slice(0, s.length - k).map((x, i) => this.star(x, s[i + k])));
    return out;
  }
  /** Planning by analogy: keep *AB,*BC,*CD; new start *A*DE ends at E. */
  plan(seq, goal) {
    const s = seq.map(bv), shift = this.star(s[s.length - 1], goal);
    return [...s.slice(0, -1).map(x => this.star(x, shift)), bv(goal)];
  }
  runTransitions(start, ops) {
    const out = [bv(start)];
    for (const o of ops) out.push(this.star(out[out.length - 1], o));
    return out;
  }
}

// ---------------------------------------------------------------------------
// 3. Feature spaces
// ---------------------------------------------------------------------------
class FeatureSpace {
  constructor(features) {
    this.features = [...features]; this.n = features.length;
    this.index = Object.fromEntries(features.map((f, i) => [f, i]));
    this.concepts = {};
  }
  encode(...on) {
    const b = Array(this.n).fill(0);
    for (const f of on) { if (!(f in this.index)) throw new Error(`unknown feature ${f}`); b[this.index[f]] = 1; }
    return BV.fromList(b);
  }
  decode(v) { const l = bv(v).toList(); return this.features.filter((_, i) => l[i]); }
  define(name, v) { return (this.concepts[name] = bv(v)); }
  nearest(v, k = 1) {
    v = bv(v);
    return Object.entries(this.concepts).map(([n, c]) => [n, v.hamming(c)])
      .sort((a, b) => a[1] - b[1]).slice(0, k);
  }
  neighbors(v) { v = bv(v); return [...Array(v.n)].map((_, i) => v.flip(i)); }
}

// ---------------------------------------------------------------------------
// 4. Boolean categorial grammar (dual notation)
// ---------------------------------------------------------------------------
class Node {
  constructor({ cat, sem, word = null, kids = [], label = null, expr = null, source = null }) {
    Object.assign(this, { cat, sem, word, kids, label, expr, source });
  }
  leaves() { return this.kids.length ? this.kids.flatMap(k => k.leaves()) : [this]; }
  text() { return this.leaves().map(l => l.word ?? `?[${l.expr ?? l.sem}]`).join(' '); }
  show(d = 0) {
    let h = `${'  '.repeat(d)}${this.label ?? ''} ${this.cat}/${this.sem}`;
    if (this.word) h += `  ${this.word}`; else if (this.expr && !this.kids.length) h += `  ?${this.expr}`;
    return [h, ...this.kids.map(k => k.show(d + 1))].join('\n');
  }
}

class BooleanCategorialGrammar {
  constructor(ato = new ATO('xnor')) {
    this.ato = ato; this.categories = {}; this.rules = []; this.lexicon = {}; this.analogies = [];
  }
  category(name, v) { this.categories[name] = bv(v); }
  rule(x, y, z, check = true) {
    if (check) {
      const got = this.ato.star(this.categories[y], this.categories[z]);
      if (!got.equals(this.categories[x])) throw new Error(`${x} != *${y},${z}: ${got} vs ${this.categories[x]}`);
    }
    this.rules.push([x, y, z]);
  }
  word(w, cat, sem) { this.lexicon[w.toLowerCase()] = [cat, bv(sem)]; }
  addAnalogy(a, b) { this.analogies.push([a.toLowerCase(), b.toLowerCase()]); }
  /** cat(Y) for X -> Y Z when X, Z known: *X,Z */
  missingCategory(x, z) { return this.ato.star(this.categories[x], this.categories[z]); }

  leaf(w) {
    const e = this.lexicon[w.toLowerCase()]; if (!e) throw new Error(`unknown word ${w}`);
    return new Node({ cat: this.categories[e[0]], sem: e[1], word: w, label: e[0] });
  }
  /** CKY by Boolean cancellation; returns all S parses. */
  parse(sentence) {
    const words = sentence.replace(/\./g, '').trim().split(/\s+/), n = words.length, ch = {};
    words.forEach((w, i) => { ch[`${i},${i + 1}`] = [this.leaf(w)]; });
    for (let span = 2; span <= n; span++)
      for (let i = 0; i + span <= n; i++) {
        const j = i + span, cell = [];
        for (let k = i + 1; k < j; k++)
          for (const L of ch[`${i},${k}`] || []) for (const R of ch[`${k},${j}`] || []) {
            const cat = this.ato.star(L.cat, R.cat);
            for (const [x, y, z] of this.rules)
              if (this.categories[y].equals(L.cat) && this.categories[z].equals(R.cat) && this.categories[x].equals(cat))
                cell.push(new Node({ cat, sem: this.ato.star(L.sem, R.sem), kids: [L, R], label: x }));
          }
        ch[`${i},${j}`] = cell;
      }
    const top = this.categories.S;
    return (ch[`0,${n}`] || []).filter(t => !top || t.cat.equals(top));
  }
  /** Fig 11: *AB on corresponding nodes. */
  treeATO(a, b) {
    if (a.kids.length !== b.kids.length) throw new Error('trees are not isomorphic');
    let expr = null;
    if (a.word && b.word) expr = a.word.toLowerCase() === b.word.toLowerCase() ? '1' : `*${a.word},${b.word}`;
    return new Node({ cat: this.ato.star(a.cat, b.cat), sem: this.ato.star(a.sem, b.sem),
      kids: a.kids.map((k, i) => this.treeATO(k, b.kids[i])), expr });
  }
  /** Fig 12: ? = *C(*AB) node by node, then lexical lookup. */
  applyTree(op, c) {
    if (op.kids.length !== c.kids.length) throw new Error('trees are not isomorphic');
    const cat = this.ato.star(c.cat, op.cat), sem = this.ato.star(c.sem, op.sem);
    const node = new Node({ cat, sem, kids: op.kids.map((o, i) => this.applyTree(o, c.kids[i])), label: c.label });
    if (!c.kids.length) {
      let w = this.lookup(cat, sem);
      if (w && c.word && /^[A-Z]/.test(c.word)) w = w[0].toUpperCase() + w.slice(1);
      node.word = w;
      if (!w) {
        node.expr = op.expr && op.expr !== '1' ? `*${c.word},${op.expr}` : String(sem);
        node.source = [c.word, op.expr];
      }
    }
    return node;
  }
  lookup(cat, sem) {
    for (const [w, [cn, s]] of Object.entries(this.lexicon))
      if (this.categories[cn].equals(cat) && s.equals(sem)) return w;
    return null;
  }
  /** Table 9: leaf *c,*a,b decoded via known (a::b)::(c::d): d = *leaf,*(*a,b),(*c,d). */
  resolve(tree) {
    const fixed = [];
    const pairs = [...this.analogies, ...this.analogies.map(([p, q]) => [q, p])];
    const has = (a, b) => pairs.some(([p, q]) => p === a && q === b);
    for (const leaf of tree.leaves()) {
      if (leaf.word || !leaf.source) continue;
      const [cw, opx] = leaf.source;
      if (!opx || !opx.startsWith('*')) continue;
      const [aw, bw] = opx.slice(1).split(',').map(s => s.toLowerCase());
      if (!has(aw, bw)) continue;
      for (const [p, q] of pairs) {
        if (p !== cw.toLowerCase()) continue;
        const k1 = this.ato.star(this.lexicon[aw][1], this.lexicon[bw][1]);
        const k2 = this.ato.star(this.lexicon[p][1], this.lexicon[q][1]);
        const d = this.ato.star(leaf.sem, this.ato.star(k1, k2));
        const w = this.lookup(leaf.cat, d);
        if (w) { Object.assign(leaf, { word: w, sem: d, expr: null }); fixed.push([cw, w]); break; }
      }
    }
    this._recompose(tree);
    return fixed;
  }
  _recompose(n) {
    if (!n.kids.length) return;
    n.kids.forEach(k => this._recompose(k));
    n.sem = this.ato.star(n.kids[0].sem, n.kids[1].sem);
  }
  sentenceAnalogy(a, b, c) {
    const [ta] = this.parse(a), [tb] = this.parse(b), [tc] = this.parse(c);
    const q = this.applyTree(this.treeATO(ta, tb), tc);
    this.resolve(q);
    return q;
  }
}

/** Klein's Table 8 grammar; a = 011010 (Figs 8-9), an = 111010 (Figs 10, 12). */
function kleinTable8Grammar() {
  const g = new BooleanCategorialGrammar();
  for (const [n, v] of [['Det', '10011'], ['Adj', '11111'], ['N', '01111'], ['V', '11001'],
    ['NPP', '01111'], ['NP', '00011'], ['VP', '00101'], ['S', '11001']]) g.category(n, v);
  g.rule('N', 'Adj', 'N'); g.rule('NP', 'Det', 'N'); g.rule('VP', 'V', 'NP'); g.rule('S', 'NP', 'VP');
  for (const [w, c, s] of [['the', 'Det', '011011'], ['a', 'Det', '011010'], ['an', 'Det', '111010'],
    ['small', 'Adj', '001111'], ['large', 'Adj', '001100'], ['new', 'Adj', '011001'], ['old', 'Adj', '000110'],
    ['mouse', 'N', '000011'], ['lion', 'N', '111000'], ['student', 'N', '011000'], ['exam', 'N', '011110'],
    ['fears', 'V', '110110'], ['likes', 'V', '110000']]) g.word(w, c, s);
  return g;
}

// ---------------------------------------------------------------------------
// 5. Global classification scheme (analogy by lookup)
// ---------------------------------------------------------------------------
class ClassificationScheme {
  constructor(ato = new ATO('xnor')) { this.ato = ato; this.rows = {}; this.where = {}; }
  add(key, domains) {
    const k = String(bv(key));
    this.rows[k] = { ...(this.rows[k] || {}), ...domains };
    for (const [d, item] of Object.entries(domains)) this.where[`${d}\u0000${item}`] = k;
  }
  keyOf(domain, item) {
    const k = this.where[`${domain}\u0000${item}`];
    if (!k) throw new Error(`${domain}:${item} not in scheme`);
    return BV.of(k);
  }
  analogy(a, b, c, outDomain) {
    const d = this.ato.solve(this.keyOf(...a), this.keyOf(...b), this.keyOf(...c));
    return this.rows[String(d)]?.[outDomain] ?? null;
  }
  translate(domain, item, to) { return this.rows[String(this.keyOf(domain, item))]?.[to] ?? null; }
}

/** Eight trigrams, lines bottom->top, yang = 1. Add further sourced domains with .add(). */
function trigramScheme() {
  const s = new ClassificationScheme();
  for (const [b, n] of [['111', 'Heaven'], ['000', 'Earth'], ['100', 'Thunder'], ['010', 'Water'],
    ['001', 'Mountain'], ['011', 'Wind'], ['101', 'Fire'], ['110', 'Lake']]) s.add(b, { trigram: n });
  return s;
}

// ---------------------------------------------------------------------------
// 6. DNA as a Boolean group
// ---------------------------------------------------------------------------
const DNA = { a: '00', c: '01', g: '10', t: '11' };
const DNA_R = Object.fromEntries(Object.entries(DNA).map(([k, v]) => [v, k]));
const dnaEncode = s => BV.of([...s.toLowerCase()].map(c => DNA[c]).join(''));
const dnaDecode = v => String(v).match(/../g).map(p => DNA_R[p]).join('');
function dnaComplement(seq) {
  const v = dnaEncode(seq); return dnaDecode(new ATO('xnor').star(v, new BV(0n, v.n)));
}

// ---------------------------------------------------------------------------
// 7. Neural side (plain arrays, seeded RNG -- no GPU, no workers)
// ---------------------------------------------------------------------------
function rng(seed = 0) {                       // mulberry32 + Box-Muller
  let a = seed >>> 0;
  const u = () => { a = (a + 0x6D2B79F5) >>> 0; let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  return { uniform: u, normal: (m = 0, s = 1) => m + s * Math.sqrt(-2 * Math.log(u() || 1e-12)) * Math.cos(2 * Math.PI * u()) };
}
const mat = (r, c, f) => Array.from({ length: r }, () => Array.from({ length: c }, f));
const sig = x => 1 / (1 + Math.exp(-x));

/** 2-H-1 MLP; the hidden layer is what lets it learn XNOR/XOR (paper, factor 1). */
class ATONet {
  constructor(hidden = 4, seed = 0) {
    const R = rng(seed); this.H = hidden;
    this.W1 = mat(2, hidden, () => R.normal()); this.b1 = Array(hidden).fill(0);
    this.W2 = Array.from({ length: hidden }, () => R.normal()); this.b2 = 0;
  }
  forward(x) {
    const h = this.W1[0].map((_, j) => Math.tanh(x[0] * this.W1[0][j] + x[1] * this.W1[1][j] + this.b1[j]));
    return [h, sig(h.reduce((s, v, j) => s + v * this.W2[j], this.b2))];
  }
  train(truth = [1, 0, 0, 1], epochs = 4000, lr = 0.5) {
    const X = [[0, 0], [0, 1], [1, 0], [1, 1]];
    for (let e = 0; e < epochs; e++) {
      const gW1 = mat(2, this.H, () => 0), gb1 = Array(this.H).fill(0), gW2 = Array(this.H).fill(0); let gb2 = 0;
      X.forEach((x, i) => {
        const [h, p] = this.forward(x), d2 = (p - truth[i]) / 4;
        for (let j = 0; j < this.H; j++) {
          gW2[j] += d2 * h[j];
          const d1 = d2 * this.W2[j] * (1 - h[j] ** 2);
          gW1[0][j] += x[0] * d1; gW1[1][j] += x[1] * d1; gb1[j] += d1;
        }
        gb2 += d2;
      });
      for (let j = 0; j < this.H; j++) {
        this.W2[j] -= lr * gW2[j]; this.b1[j] -= lr * gb1[j];
        this.W1[0][j] -= lr * gW1[0][j]; this.W1[1][j] -= lr * gW1[1][j];
      }
      this.b2 -= lr * gb2;
    }
    return X.filter((x, i) => (this.forward(x)[1] > 0.5) === (truth[i] > 0.5)).length / 4;
  }
  star(a, b) {
    const A = bv(a).toList(), B = bv(b).toList();
    return BV.fromList(A.map((x, i) => (this.forward([x, B[i]])[1] > 0.5 ? 1 : 0)));
  }
}

/** Autoencoder with an n-bit Boolean bottleneck (straight-through estimator).
 *  encode(x) -> BV, decode(BV) -> reconstruction, for any modality. */
class BinaryEncoder {
  constructor(dIn, nBits, hidden = 64, seed = 0) {
    const R = rng(seed), s = (a, b) => mat(a, b, () => R.normal(0, 1 / Math.sqrt(a)));
    Object.assign(this, { dIn, n: nBits, hd: hidden,
      E1: s(dIn, hidden), e1: Array(hidden).fill(0), E2: s(hidden, nBits), e2: Array(nBits).fill(0),
      D1: s(nBits, hidden), d1: Array(hidden).fill(0), D2: s(hidden, dIn), d2: Array(dIn).fill(0) });
  }
  static _lin(x, W, b, f) {
    const out = b.slice();
    for (let i = 0; i < x.length; i++) { const xi = x[i]; if (!xi) continue; const r = W[i];
      for (let j = 0; j < out.length; j++) out[j] += xi * r[j]; }
    return f ? out.map(f) : out;
  }
  _enc(x) {
    const h = BinaryEncoder._lin(x, this.E1, this.e1, Math.tanh);
    const z = BinaryEncoder._lin(h, this.E2, this.e2, Math.tanh);
    return [h, z, z.map(v => (v > 0 ? 1 : 0))];
  }
  _dec(b) {
    const g = BinaryEncoder._lin(b, this.D1, this.d1, Math.tanh);
    return [g, BinaryEncoder._lin(g, this.D2, this.d2, sig)];
  }
  fit(X, epochs = 2000, lr = 0.05, batch = 64, seed = 0) {
    const R = rng(seed), B = Math.min(batch, X.length);
    for (let ep = 0; ep < epochs; ep++) {
      const g = { E1: mat(this.dIn, this.hd, () => 0), e1: Array(this.hd).fill(0),
        E2: mat(this.hd, this.n, () => 0), e2: Array(this.n).fill(0),
        D1: mat(this.n, this.hd, () => 0), d1: Array(this.hd).fill(0),
        D2: mat(this.hd, this.dIn, () => 0), d2: Array(this.dIn).fill(0) };
      for (let s = 0; s < B; s++) {
        const x = X[Math.floor(R.uniform() * X.length)];
        const [h, z, b] = this._enc(x), [gg, y] = this._dec(b);
        const dy = y.map((v, i) => (v - x[i]) / B);
        const dg = gg.map((v, j) => this.D2[j].reduce((a, w, i) => a + w * dy[i], 0) * (1 - v * v));
        const dz = z.map((v, k) => this.D1[k].reduce((a, w, j) => a + w * dg[j], 0) * (1 - v * v));
        const dh = h.map((v, j) => this.E2[j].reduce((a, w, k) => a + w * dz[k], 0) * (1 - v * v));
        for (let j = 0; j < this.hd; j++) for (let i = 0; i < this.dIn; i++) g.D2[j][i] += gg[j] * dy[i];
        dy.forEach((v, i) => (g.d2[i] += v));
        for (let k = 0; k < this.n; k++) if (b[k]) for (let j = 0; j < this.hd; j++) g.D1[k][j] += dg[j];
        dg.forEach((v, j) => (g.d1[j] += v));
        for (let j = 0; j < this.hd; j++) for (let k = 0; k < this.n; k++) g.E2[j][k] += h[j] * dz[k];
        dz.forEach((v, k) => (g.e2[k] += v));
        for (let i = 0; i < this.dIn; i++) if (x[i]) for (let j = 0; j < this.hd; j++) g.E1[i][j] += x[i] * dh[j];
        dh.forEach((v, j) => (g.e1[j] += v));
      }
      for (const k of ['E1', 'E2', 'D1', 'D2']) this[k].forEach((r, i) => r.forEach((_, j) => (r[j] -= lr * g[k][i][j])));
      for (const k of ['e1', 'e2', 'd1', 'd2']) this[k].forEach((_, i) => (this[k][i] -= lr * g[k][i]));
    }
    return this.error(X);
  }
  error(X) {
    let s = 0; for (const x of X) { const y = this._dec(this._enc(x)[2])[1]; x.forEach((v, i) => (s += Math.abs(y[i] - v))); }
    return s / (X.length * this.dIn);
  }
  encode(x) { return BV.fromList(this._enc(x)[2]); }
  decode(v) { return this._dec(bv(v).toList())[1]; }
}

// ---------------------------------------------------------------------------
// 8. Iconographic rendering (Fig 2): pictures and video
// ---------------------------------------------------------------------------
const PAL = ['#d64541', '#f1a93b', '#f0dc50', '#50aa5a', '#3c82c8', '#6e50b4', '#c85aa0', '#5a5a5a'];

function hexagramText(v) {
  return [...String(bv(v))].reverse().map(c => (c === '1' ? '━━━━━━━' : '━━━ ━━━')).join('\n');
}

/** One vector as an SVG: bit i = element i (solid = 1, broken = 0), bottom line first. */
function renderIconSVG(v, size = 256, palette = PAL) {
  const bits = bv(v).toList().reverse(), n = bits.length, pad = size / 10, h = (size - 2 * pad) / n;
  let body = '';
  bits.forEach((b, i) => {
    const y = size - pad - (i + 1) * h + h * 0.2, hh = h * 0.6, col = palette[i % palette.length], mid = size / 2;
    body += b
      ? `<rect x="${pad}" y="${y}" width="${size - 2 * pad}" height="${hh}" fill="${col}"/>`
      : `<rect x="${pad}" y="${y}" width="${mid - h * 0.3 - pad}" height="${hh}" fill="${col}"/>` +
        `<rect x="${mid + h * 0.3}" y="${y}" width="${size - pad - mid - h * 0.3}" height="${hh}" fill="${col}"/>`;
  });
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 ${size} ${size}">` +
    `<rect width="100%" height="100%" fill="#faf8f0"/>${body}</svg>`;
}

/** Frames between states: bits flip one at a time along a shortest hypercube path. */
function sequenceFrames(states, stepsBetween = 6) {
  const s = states.map(bv), frames = [];
  s.forEach((a, k) => {
    const b = s[k + 1] ?? a; let cur = a;
    for (let i = 0; i < stepsBetween; i++) frames.push(cur);
    for (let i = 0; i < a.n; i++) if (((a.bits ^ b.bits) >> BigInt(i)) & 1n) frames.push((cur = cur.flip(i)));
  });
  return frames;
}

/** Self-playing animated SVG (SMIL) -- a video file with no deps. */
function renderSequenceSVG(states, size = 256, msPerFrame = 80) {
  const frames = sequenceFrames(states), total = frames.length * msPerFrame;
  const g = frames.map((f, i) => {
    const inner = renderIconSVG(f, size).replace(/^<svg[^>]*>|<\/svg>$/g, '');
    const kt = [0, i / frames.length, (i + 1) / frames.length, 1].map(x => +x.toFixed(5)).join(';');
    return `<g opacity="0">${inner}<animate attributeName="opacity" values="0;1;0;0" keyTimes="${kt}" ` +
      `calcMode="discrete" dur="${total}ms" repeatCount="indefinite"/></g>`;
  }).join('');
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 ${size} ${size}">${g}</svg>`;
}

/** Browser: play a state sequence on a <canvas>. Returns a stop() function. */
function animateOnCanvas(canvas, states, msPerFrame = 80, palette = PAL) {
  const ctx = canvas.getContext('2d'), frames = sequenceFrames(states), size = canvas.width;
  let i = 0;
  const draw = () => {
    const bits = frames[i++ % frames.length].toList().reverse(), n = bits.length, pad = size / 10, h = (size - 2 * pad) / n;
    ctx.fillStyle = '#faf8f0'; ctx.fillRect(0, 0, size, size);
    bits.forEach((b, k) => {
      const y = size - pad - (k + 1) * h + h * 0.2, hh = h * 0.6, mid = size / 2;
      ctx.fillStyle = palette[k % palette.length];
      if (b) ctx.fillRect(pad, y, size - 2 * pad, hh);
      else { ctx.fillRect(pad, y, mid - h * 0.3 - pad, hh); ctx.fillRect(mid + h * 0.3, y, size - pad - mid - h * 0.3, hh); }
    });
  };
  const id = setInterval(draw, msPerFrame); draw();
  return () => clearInterval(id);
}

// ---------------------------------------------------------------------------
// 9. SemanticComputer -- the kernel MESSY and the tools sit on
// ---------------------------------------------------------------------------
class SemanticComputer {
  static INSTRUCTIONS = ['SET', 'STAR', 'OP', 'SOLVE', 'DIST', 'PLAN', 'HIER',
    'PARSE', 'SENT_ANALOGY', 'LOOKUP', 'NEAREST', 'CALL'];

  constructor({ ato = new ATO('xnor'), grammar = kleinTable8Grammar(), space = null, scheme = null } = {}) {
    Object.assign(this, { ato, grammar, space, scheme, mem: {}, tools: {}, trace: [], listeners: [] });
  }
  /** Tool bus: tool(computer, ...args) may read/write mem and call step(). */
  register(name, tool) { this.tools[name] = tool; }
  onStep(fn) { this.listeners.push(fn); }

  _v(x) {
    if (typeof x === 'string' && x in this.mem) return this.mem[x];
    if (typeof x === 'string' && this.space && x in this.space.concepts) return this.space.concepts[x];
    if (Array.isArray(x)) return x.map(i => this._v(i));
    try { return bv(x); } catch { return x; }
  }
  step(instr, ...args) {
    let out = null;
    const last = args[args.length - 1];
    if (typeof last === 'string' && last.startsWith('->')) { out = last.slice(2); args = args.slice(0, -1); }
    const a = args.map(x => this._v(x)), I = instr.toUpperCase();
    let r;
    switch (I) {
      case 'SET': r = a[0]; break;
      case 'STAR': r = this.ato.star(...a); break;
      case 'OP': r = a[0].op(a[1], args[2]); break;
      case 'SOLVE': r = this.ato.solve(...a); break;
      case 'DIST': r = a[0].hamming(a[1]); break;
      case 'PLAN': r = this.ato.plan(a[0], a[1]); break;
      case 'HIER': r = this.ato.hierarchy(a[0]); break;
      case 'PARSE': r = this.grammar.parse(args[0]); break;
      case 'SENT_ANALOGY': r = this.grammar.sentenceAnalogy(...args.slice(0, 3)); break;
      case 'LOOKUP': r = this.scheme.analogy(...args); break;
      case 'NEAREST': r = this.space.nearest(a[0], a[1] ?? 1); break;
      case 'CALL': {
        const t = this.tools[args[0]]; if (!t) throw new Error(`no tool ${args[0]}`);
        r = t(this, ...args.slice(1)); break;
      }
      default: throw new Error(`unknown instruction ${instr}`);
    }
    if (out) this.mem[out] = r;
    const rec = [I, args, out, r];
    this.trace.push(rec); this.listeners.forEach(f => f(rec));
    return r;
  }
  run(program) { let r = null; for (const ins of program) r = this.step(...ins); return r; }
}

return {get ["OPERATORS"](){return OPERATORS},get ["BV"](){return BV},get ["bv"](){return bv},get ["ATO"](){return ATO},get ["FeatureSpace"](){return FeatureSpace},get ["Node"](){return Node},get ["BooleanCategorialGrammar"](){return BooleanCategorialGrammar},get ["kleinTable8Grammar"](){return kleinTable8Grammar},get ["ClassificationScheme"](){return ClassificationScheme},get ["trigramScheme"](){return trigramScheme},get ["dnaEncode"](){return dnaEncode},get ["dnaDecode"](){return dnaDecode},get ["dnaComplement"](){return dnaComplement},get ["rng"](){return rng},get ["ATONet"](){return ATONet},get ["BinaryEncoder"](){return BinaryEncoder},get ["hexagramText"](){return hexagramText},get ["renderIconSVG"](){return renderIconSVG},get ["sequenceFrames"](){return sequenceFrames},get ["renderSequenceSVG"](){return renderSequenceSVG},get ["animateOnCanvas"](){return animateOnCanvas},get ["SemanticComputer"](){return SemanticComputer}};
})();
// MODULE vendor_klein/diseminer-engine.js
__mods["vendor_klein/diseminer-engine.js"]=(()=>{

// ESM copy of the user's klein_fixes/js/diseminer-engine.js (klein_tools_contact_model_v15): only the CommonJS export/require lines changed.
"use strict";
/**
 * ============================================================
 * DISEMINER — Distributional Semantics Inference Maker
 * ============================================================
 *
 * Original (Klein, Lieman, Lindstrom 1968):
 * "A system capable of learning distribution classes of lexical items
 * through processing of text, and using distributional criteria to answer
 * questions that are broader than the context of the text processed."
 *
 * Core Algorithm: Warshall Transitive Closure
 * M = T* + T* × I
 * Where T = transitive links, I = intransitive links, T* = transitive closure
 *
 * Modern: Vector embeddings + graph neural networks + sparse matrix ops
 */
class DISEMINER {
    constructor() {
        this.stemDictionary = new Map();
        this.transitiveMatrix = new Map();
        this.intransitiveMatrix = new Map();
        this.mergedMatrix = new Map();
        this.vectorIndex = new Map();
        this.inferenceWeights = new Map();
    }
    /**
     * Warshall Transitive Closure Algorithm (1962)
     *
     * Klein's implementation: "For each stem, form all paths of length two
     * passing through the stem, counting paths formed previously as paths
     * of length one."
     *
     * Time complexity: O(n³) worst case, O(n²) for sparse matrices
     * Space complexity: O(n²)
     */
    computeClosure() {
        const stems = Array.from(this.stemDictionary.keys());
        const n = stems.length;
        // Initialize T* (transitive closure) from T
        const tStar = new Map();
        for (const [i, row] of this.transitiveMatrix) {
            tStar.set(i, new Map(row));
        }
        // Warshall algorithm
        for (const k of stems) {
            for (const i of stems) {
                if (!tStar.get(i)?.get(k))
                    continue; // Optimization: skip if no path i→k
                for (const j of stems) {
                    if (!tStar.get(k)?.get(j))
                        continue; // Optimization: skip if no path k→j
                    // Path i→k→j exists, so path i→j exists
                    const currentPath = tStar.get(i).get(j) || 0;
                    const throughK = tStar.get(i).get(k) * tStar.get(k).get(j);
                    // Use max (boolean OR) for closure
                    tStar.get(i).set(j, Math.max(currentPath, throughK));
                }
            }
        }
        // M = T* + T* × I (Klein's formula)
        this.mergedMatrix = new Map();
        for (const i of stems) {
            const row = new Map();
            for (const j of stems) {
                // Direct transitive path
                const directPath = tStar.get(i)?.get(j) || 0;
                // Transitive path with final intransitive link
                let intransitivePath = 0;
                for (const k of stems) {
                    const tPath = tStar.get(i)?.get(k) || 0;
                    const iLink = this.intransitiveMatrix.get(k)?.get(j) || 0;
                    intransitivePath = Math.max(intransitivePath, tPath * iLink);
                }
                // M[i][j] = direct OR intransitive
                row.set(j, Math.max(directPath, intransitivePath));
            }
            this.mergedMatrix.set(i, row);
        }
        // Store T* for future reference
        this.transitiveMatrix = tStar;
    }
    /**
     * Process text to learn distributional patterns
     * Klein: "The parsing routine provides as output a collection of stem links"
     */
    processText(text, parseResult) {
        for (const link of parseResult.dependencyLinks) {
            // Add to stem dictionary
            if (!this.stemDictionary.has(link.from)) {
                this.stemDictionary.set(link.from, {
                    stem: link.from,
                    posTriples: [],
                    dependencyLinks: [],
                    semanticEmbedding: this.computeEmbedding(link.from)
                });
            }
            if (!this.stemDictionary.has(link.to)) {
                this.stemDictionary.set(link.to, {
                    stem: link.to,
                    posTriples: [],
                    dependencyLinks: [],
                    semanticEmbedding: this.computeEmbedding(link.to)
                });
            }
            // Add dependency link
            this.stemDictionary.get(link.from).dependencyLinks.push(link);
            // Add to appropriate matrix
            if (link.isTransitive) {
                this.addToMatrix(this.transitiveMatrix, link.from, link.to, link.frequency);
            }
            else {
                this.addToMatrix(this.intransitiveMatrix, link.from, link.to, link.frequency);
            }
        }
        // Recompute closure after learning
        this.computeClosure();
    }
    addToMatrix(matrix, from, to, weight) {
        if (!matrix.has(from)) {
            matrix.set(from, new Map());
        }
        const row = matrix.get(from);
        row.set(to, Math.max(row.get(to) || 0, weight));
    }
    /**
     * Answer semantic plausibility questions
     * Klein: "Is it possible that...?"
     *
     * Uses distributional criteria to infer semantic plausibility.
     * If the vocabulary and dependency relations in one text are included
     * in the dependency relations of another, then the meaning of one
     * is included in the other.
     */
    infer(query) {
        switch (query.type) {
            case 'plausibility':
                return this.inferPlausibility(query);
            case 'boolean':
                return this.inferBoolean(query);
            case 'listing':
                return this.inferListing(query);
            case 'analogy':
                return this.inferAnalogy(query);
            default:
                return {
                    plausible: false,
                    confidence: 0,
                    path: [],
                    semanticDistance: Infinity,
                    alternativePaths: [],
                    anomalyFlag: false
                };
        }
    }
    inferPlausibility(query) {
        // Find path in merged matrix
        const subject = query.subject;
        const object = query.object;
        const directPath = this.mergedMatrix.get(subject)?.get(object) || 0;
        if (directPath > 0) {
            // Direct path exists
            return {
                plausible: true,
                confidence: directPath,
                path: this.reconstructPath(subject, object),
                semanticDistance: 1,
                alternativePaths: [],
                anomalyFlag: false
            };
        }
        // Try indirect paths via semantic similarity
        const subjectEntry = this.stemDictionary.get(subject);
        const objectEntry = this.stemDictionary.get(object);
        if (subjectEntry && objectEntry) {
            const similarity = subjectEntry.semanticEmbedding.cosineSimilarity(objectEntry.semanticEmbedding);
            // Klein: "If the vocabulary and dependency relations in one text are
            // included in the dependency relations of another, then the meaning
            // of one is included in the other"
            if (similarity > 0.5) {
                return {
                    plausible: true,
                    confidence: similarity * 0.7, // Reduced confidence for analogical inference
                    path: [],
                    semanticDistance: 1 - similarity,
                    alternativePaths: [],
                    anomalyFlag: similarity > 0.9 // High similarity might indicate anomaly
                };
            }
        }
        // No plausible inference
        return {
            plausible: false,
            confidence: 0,
            path: [],
            semanticDistance: Infinity,
            alternativePaths: [],
            anomalyFlag: false
        };
    }
    inferBoolean(query) {
        // Boolean: AND/OR/NOT of conditions
        const result = this.inferPlausibility(query);
        if (query.constraints) {
            // Check constraints
            for (const constraint of query.constraints) {
                const constraintResult = this.inferPlausibility({
                    type: 'plausibility',
                    subject: constraint
                });
                if (!constraintResult.plausible) {
                    return {
                        ...result,
                        plausible: false,
                        confidence: result.confidence * 0.3
                    };
                }
            }
        }
        return result;
    }
    inferListing(query) {
        // "Who [What V1 (and) V2 (and) ... Vn]"
        // Return list of items matching the pattern
        const results = [];
        for (const [stem, entry] of this.stemDictionary) {
            // Check if stem matches query pattern
            const matches = this.matchesPattern(stem, query);
            if (matches) {
                results.push({
                    plausible: true,
                    confidence: matches,
                    path: entry.dependencyLinks,
                    semanticDistance: 0,
                    alternativePaths: [],
                    anomalyFlag: false
                });
            }
        }
        return results.sort((a, b) => b.confidence - a.confidence);
    }
    inferAnalogy(query) {
        // Klein 1999/2002: Boolean group analogical reasoning
        // ATO: Analogical Transformation Operator
        const source = query.subject;
        const target = query.object;
        // Compute feature vectors
        const sourceFeatures = this.extractFeatures(source);
        const targetFeatures = this.extractFeatures(target);
        // Klein-4 group operation: *ab (strong equivalence)
        const transformation = this.xorVectors(sourceFeatures, targetFeatures);
        // Apply to find analog
        const analogFeatures = this.applyTransformation(sourceFeatures, transformation);
        // Find closest match in dictionary
        let bestMatch = null;
        let bestScore = -1;
        for (const [stem, entry] of this.stemDictionary) {
            const stemFeatures = this.extractFeatures(stem);
            const score = this.cosineSimilarity(analogFeatures, stemFeatures);
            if (score > bestScore) {
                bestScore = score;
                bestMatch = stem;
            }
        }
        return {
            plausible: bestScore > 0.5,
            confidence: bestScore,
            path: bestMatch ? this.reconstructPath(source, bestMatch) : [],
            semanticDistance: 1 - bestScore,
            alternativePaths: [],
            anomalyFlag: false
        };
    }
    // Helper methods
    reconstructPath(from, to) {
        // BFS to reconstruct actual path
        const visited = new Set();
        const queue = [
            { node: from, path: [] }
        ];
        while (queue.length > 0) {
            const { node, path } = queue.shift();
            if (node === to)
                return path;
            if (visited.has(node))
                continue;
            visited.add(node);
            const entry = this.stemDictionary.get(node);
            if (!entry)
                continue;
            for (const link of entry.dependencyLinks) {
                queue.push({
                    node: link.to,
                    path: [...path, link]
                });
            }
        }
        return [];
    }
    computeEmbedding(stem) {
        // Modern: Use pre-trained embeddings or compute from context
        // For now, return a random embedding (would be replaced with actual model)
        const dim = 128;
        const data = new Float32Array(dim);
        for (let i = 0; i < dim; i++) {
            data[i] = (Math.random() - 0.5) * 2;
        }
        return {
            data,
            dimension: dim,
            add: (other) => this.computeEmbedding(stem), // Placeholder
            dot: (other) => 0, // Placeholder
            normalize: () => this.computeEmbedding(stem), // Placeholder
            cosineSimilarity: (other) => {
                let dot = 0;
                let normA = 0;
                let normB = 0;
                for (let i = 0; i < dim; i++) {
                    dot += data[i] * other.data[i];
                    normA += data[i] * data[i];
                    normB += other.data[i] * other.data[i];
                }
                return dot / (Math.sqrt(normA) * Math.sqrt(normB) + 1e-8);
            }
        };
    }
    extractFeatures(stem) {
        // Extract Boolean feature vector from stem's distribution
        const entry = this.stemDictionary.get(stem);
        if (!entry)
            return [];
        // Use dependency patterns as features
        const features = [];
        for (const link of entry.dependencyLinks) {
            features.push(link.isTransitive ? 1 : 0);
            features.push(link.frequency);
        }
        return features;
    }
    xorVectors(a, b) {
        const maxLen = Math.max(a.length, b.length);
        const result = [];
        for (let i = 0; i < maxLen; i++) {
            result.push((a[i] || 0) !== (b[i] || 0) ? 1 : 0);
        }
        return result;
    }
    applyTransformation(features, transform) {
        // Klein-4: *a*ab = b (self-inverse property)
        return this.xorVectors(features, transform);
    }
    cosineSimilarity(a, b) {
        let dot = 0;
        let normA = 0;
        let normB = 0;
        const maxLen = Math.max(a.length, b.length);
        for (let i = 0; i < maxLen; i++) {
            const ai = a[i] || 0;
            const bi = b[i] || 0;
            dot += ai * bi;
            normA += ai * ai;
            normB += bi * bi;
        }
        return dot / (Math.sqrt(normA) * Math.sqrt(normB) + 1e-8);
    }
    matchesPattern(stem, query) {
        // Check if stem matches query constraints
        // Returns confidence score (0 = no match, >0 = match with confidence)
        const entry = this.stemDictionary.get(stem);
        if (!entry)
            return 0;
        // Check if stem has required relations
        if (query.relation) {
            const hasRelation = entry.dependencyLinks.some(l => l.relation === query.relation);
            if (!hasRelation)
                return 0;
        }
        // Compute match confidence based on distribution overlap
        return entry.dependencyLinks.length / 10; // Normalize
    }
}



return {get ["DISEMINER"](){return DISEMINER}};
})();
// MODULE vendor_klein/diseminer-engine.fixed.js
__mods["vendor_klein/diseminer-engine.fixed.js"]=(()=>{
const diseminer_engine_1=__mods["vendor_klein/diseminer-engine.js"];
// ESM copy of the user's klein_fixes/js/diseminer-engine.fixed.js (klein_tools_contact_model_v15): only the CommonJS export/require lines changed.
"use strict";
/**
 * diseminer-engine.fixed.ts : your DISEMINER, corrected to the 1968 paper, as a SUBCLASS.
 * diseminer-engine.ts is untouched; this file imports it and overrides two things.
 *
 *  1. computeClosure(): the paper's merged matrix M holds every transitive path, every transitive path with a
 *     final intransitive link, AND every single intransitive link (formula (1): the last link is "t or i" for any
 *     path of two or more nodes). The original left the single intransitive links out.
 *  2. infer({type:'plausibility'}): the 1968 system answers from M only. The original also says "plausible"
 *     when two stems' embeddings are similar (> 0.5) with no dependency path. strictPlausibility (default true)
 *     answers from M only; set it false to get the original behaviour back.
 *
 * Added, from the paper:  allLinksTrue(pairs)  (questions: every dependency pair must be in M, else the missing
 * ones are listed) and  riddle(stems, nouns)  (the intersection of the sets {t : stem -> t in M}).
 * Verified against the paper and against klein_diseminer.py: see klein_fixes/parity_test.js.
 */

class DISEMINERFixed extends diseminer_engine_1.DISEMINER {
    constructor() {
        super(...arguments);
        this.strictPlausibility = true;
    }
    computeClosure() {
        super.computeClosure();
        for (const [i, row] of this.intransitiveMatrix) {
            if (!this.mergedMatrix.has(i))
                this.mergedMatrix.set(i, new Map());
            const m = this.mergedMatrix.get(i);
            for (const [j, w] of row)
                m.set(j, Math.max(m.get(j) || 0, w));
        }
    }
    inLinked(x, y) {
        return (this.mergedMatrix.get(x)?.get(y) || 0) > 0;
    }
    allLinksTrue(pairs) {
        const missing = pairs.filter(([x, y]) => !this.inLinked(x, y));
        return { possible: missing.length === 0, missing };
    }
    riddle(stems, nouns) {
        // note: the original merged matrix stores a 0 for every stem pair with no link, so only weights above 0 count
        const sets = stems.map(s => new Set([...(this.mergedMatrix.get(s) || new Map()).entries()].filter(([, w]) => w > 0).map(([t]) => t)));
        if (!sets.length)
            return [];
        return [...sets[0]].filter(t => sets.every(s => s.has(t)) && nouns.has(t)).sort();
    }
    infer(query) {
        if (this.strictPlausibility && query.type === 'plausibility') {
            const ok = this.inLinked(query.subject, query.object);
            return { plausible: ok, confidence: ok ? 1 : 0, path: [], semanticDistance: ok ? 1 : Infinity, alternativePaths: [], anomalyFlag: false };
        }
        return super.infer(query);
    }
}



return {get ["DISEMINERFixed"](){return DISEMINERFixed}};
})();
// MODULE hextemporal.mjs
__mods["hextemporal.mjs"]=(()=>{

// hextemporal.mjs — ORDER AS STATE, from the temporal logic gate the user shared (a then b != b then a).
// Each event changes the state, and a state can remove what a later event needed (the excision in the figure:
// b first cuts out a's site, so a later does nothing). Rules only: an event acts if its site is still there,
// and acting can remove other sites.
class TemporalGate {
  /** rules: { [event]: { needs: site, removes: [sites], outputIfAlone, then: { [laterEvent]: output } } } */
  constructor(rules, sites) { this.rules = rules; this.sites = new Set(sites); this.history = []; this.output = null; }
  fire(e) {
    const r = this.rules[e]; if (!r || !this.sites.has(r.needs)) { this.history.push(e + "(no site)"); return this.output; }
    this.history.push(e);
    const prev = this.history.filter(h => !h.includes("(")).slice(0, -1);
    const before = prev[prev.length - 1];
    this.output = before && this.rules[before]?.then?.[e] !== undefined ? this.rules[before].then[e] : (prev.length ? this.output : r.outputIfAlone ?? null);
    for (const s of r.removes ?? []) this.sites.delete(s);
    return this.output;
  }
  get state() { return "S" + (this.history.filter(h => !h.includes("(")).join("") || "o"); }
}

/** The figure's gate: a only -> RFP, a then b -> GFP, b only -> none, b then a -> none (b removed a's site). */
const figureGate = () => new TemporalGate({
  a: { needs: "attA", removes: ["attA"], outputIfAlone: "RFP", then: { b: "GFP" } },
  b: { needs: "attB", removes: ["attB", "attA"], outputIfAlone: null },
}, ["attA", "attB"]);

return {get ["TemporalGate"](){return TemporalGate},get ["figureGate"](){return figureGate}};
})();
// MODULE hexcodec.mjs
__mods["hexcodec.mjs"]=(()=>{

// hexcodec.js — JavaScript port of hexcodec.py (same layers, same numbers).
// Address packer, Fuxi/Walsh hexagram block codec, tiers, reversible XOR
// video, extraction and transition recorder. No GPU, no AI model, no deps.
// Works in Node and in the browser (ES module).

const DIMENSIONS = ["Movement", "Evolution", "Being", "Design", "Space"];
const PLANETS = ["Sun", "Earth", "Moon", "North Node", "South Node", "Mercury", "Venus",
  "Mars", "Jupiter", "Saturn", "Uranus", "Neptune", "Pluto"];
const ZODIAC = ["Aries", "Taurus", "Gemini", "Cancer", "Leo", "Virgo", "Libra",
  "Scorpio", "Sagittarius", "Capricorn", "Aquarius", "Pisces"];
const ARCSEC_PER_CIRCLE = 360 * 3600;
const RADIX = [["dimension", 5], ["planet", 13], ["house", 12], ["second", 60], ["position", ARCSEC_PER_CIRCLE]];
const TOTAL_STATES = RADIX.reduce((p, [, r]) => p * r, 1);   // 60,652,800,000 (< 2^53, safe)
const ADDRESS_BITS = Math.ceil(Math.log2(TOTAL_STATES));     // 36

// ---------------------------------------------------------------- 1. ADDRESS
class Address {
  constructor(dimension, planet, house, second, position) {
    Object.assign(this, { dimension, planet, house, second, position });
  }
  pack() {
    const v = { dimension: this.dimension, planet: this.planet, house: this.house - 1, second: this.second, position: this.position };
    let n = 0;
    for (const [name, r] of RADIX) {
      if (!(v[name] >= 0 && v[name] < r)) throw new RangeError(`${name}=${v[name]} out of range`);
      n = n * r + v[name];
    }
    return n;
  }
  static unpack(n) {
    if (!(n >= 0 && n < TOTAL_STATES)) throw new RangeError("outside the address space");
    const v = {};
    for (const [name, r] of [...RADIX].reverse()) { v[name] = n % r; n = Math.floor(n / r); }
    return new Address(v.dimension, v.planet, v.house + 1, v.second, v.position);
  }
  step(k = 1) { return Address.unpack(((this.pack() + k) % TOTAL_STATES + TOTAL_STATES) % TOTAL_STATES); }
  readings(wheelOffsetArcsec = 0) {
    const p = this.position;
    const zod = Math.floor(p / 108000), inSign = p % 108000;
    const deg = Math.floor(inSign / 3600), rem = inSign % 3600;
    const q = ((p - wheelOffsetArcsec) % ARCSEC_PER_CIRCLE + ARCSEC_PER_CIRCLE) % ARCSEC_PER_CIRCLE;
    const unit = Math.floor(q * 4 / 75);                     // one base = 18.75"
    const slot = Math.floor(unit / 1080); let r = unit % 1080;
    const line = Math.floor(r / 180); r %= 180;
    const color = Math.floor(r / 30); r %= 30;
    const tone = Math.floor(r / 5), base = r % 5;
    return { dimension: DIMENSIONS[this.dimension], planet: PLANETS[this.planet], zodiac: ZODIAC[zod],
      degree: deg, minute: Math.floor(rem / 60), arc_second: rem % 60, time_second: this.second,
      wheel_slot: slot, line: line + 1, color: color + 1, tone: tone + 1, base: base + 1, house: this.house };
  }
  asHexagrams() { const n = this.pack(); return [5, 4, 3, 2, 1, 0].map(i => Math.floor(n / 2 ** (6 * i)) % 64); }
  asParams() { const n = this.pack(); return [8, 7, 6, 5, 4, 3, 2, 1, 0].map(i => Math.floor(n / 2 ** (4 * i)) % 16); }
}

// ------------------------------------------------------------- 2. PATTERNS
const popcount = x => { let c = 0; while (x) { c += x & 1; x >>= 1; } return c; };
const walsh = (i, x) => (popcount(i & x) % 2 ? -1 : 1);
const hexagramPattern = h => {
  const lower = h & 7, upper = h >> 3;
  return Array.from({ length: 8 }, (_, y) => Array.from({ length: 8 }, (_, x) => walsh(upper, y) * walsh(lower, x)));
};
const PATTERNS = Array.from({ length: 64 }, (_, h) => hexagramPattern(h));

function fwht8(v) {
  v = v.slice();
  for (let h = 1; h < 8; h *= 2)
    for (let i = 0; i < 8; i += h * 2)
      for (let j = i; j < i + h; j++) { const a = v[j], b = v[j + h]; v[j] = a + b; v[j + h] = a - b; }
  return v;
}
function blockTransform(block) {
  const rows = block.map(fwht8);
  const cols = Array.from({ length: 8 }, (_, u) => fwht8(rows.map(r => r[u])));
  return Array.from({ length: 64 }, (_, h) => cols[h & 7][h >> 3]);
}
function blockInverse(coeffs) {
  const out = Array.from({ length: 8 }, () => new Array(8).fill(0));
  coeffs.forEach((c, h) => {
    if (!c) return;
    const P = PATTERNS[h];
    for (let y = 0; y < 8; y++) for (let x = 0; x < 8; x++) out[y][x] += c * P[y][x];
  });
  return out.map(r => r.map(v => v / 64));
}

// ---------------------------------------------------------- 3. BLOCK CODEC
const TIERS = { line: 6, color: 36, tone: 216, base: 1080 };
const MAX_AMP = 255 * 64;
const pyRound = x => { const f = Math.floor(x), d = x - f; return d > 0.5 ? f + 1 : d < 0.5 ? f : (f % 2 === 0 ? f : f + 1); }; // matches Python round()

function encodeBlock(block, tier = "tone", keep = 4) {
  const levels = TIERS[tier], c = blockTransform(block);
  const ranked = Array.from({ length: 63 }, (_, i) => i + 1).sort((a, b) => Math.abs(c[b]) - Math.abs(c[a]) || a - b).slice(0, keep);
  const terms = [];
  for (const h of ranked) {
    const lv = pyRound(c[h] / MAX_AMP * levels);
    if (lv) terms.push([h, Math.max(-levels, Math.min(levels, lv))]);
  }
  return { fill: c[0], terms };
}
function decodeBlock(state, tier = "tone") {
  const levels = TIERS[tier], coeffs = new Array(64).fill(0);
  coeffs[0] = state.fill;
  for (const [h, lv] of state.terms) if (lv && h) coeffs[h] = lv / levels * MAX_AMP;
  return blockInverse(coeffs);
}
const primary = s => (s.terms.length ? s.terms[0][0] : 0);

function splitBlocks(img, w, h) {
  const out = [];
  for (let by = 0; by < h / 8; by++) {
    const row = [];
    for (let bx = 0; bx < w / 8; bx++) row.push(Array.from({ length: 8 }, (_, y) => img[by * 8 + y].slice(bx * 8, bx * 8 + 8)));
    out.push(row);
  }
  return out;
}
function joinBlocks(blocks) {
  const out = [];
  for (const brow of blocks) for (let y = 0; y < 8; y++) out.push(brow.flatMap(b => b[y].map(v => Math.max(0, Math.min(255, pyRound(v))))));
  return out;
}
const encodeFrame = (img, w, h, tier = "tone", keep = 4) => splitBlocks(img, w, h).map(r => r.map(b => encodeBlock(b, tier, keep)));
const decodeFrame = (states, tier = "tone") => joinBlocks(states.map(r => r.map(s => decodeBlock(s, tier))));

// ------------------------------------------------------------ 4. XOR VIDEO
const pad = (terms, k) => [...terms, ...Array(Math.max(0, k - terms.length)).fill([0, 0])];
function deltaBetween(a, b, k) {
  const ta = pad(a.terms, k), tb = pad(b.terms, k);
  return { hexMasks: ta.map((x, i) => x[0] ^ tb[i][0]), fillDelta: b.fill - a.fill, levelDeltas: ta.map((x, i) => tb[i][1] - x[1]) };
}
function applyDelta(s, d, k, reverse = false) {
  const sign = reverse ? -1 : 1;
  const t = pad(s.terms, k);
  return { fill: s.fill + sign * d.fillDelta, terms: t.map(([hx, lv], i) => [hx ^ d.hexMasks[i], lv + sign * d.levelDeltas[i]]) };
}
const isStill = d => d.fillDelta === 0 && !d.hexMasks.some(Boolean) && !d.levelDeltas.some(Boolean);
const masksBetween = (a, b, k) => a.map((r, y) => r.map((s, x) => deltaBetween(s, b[y][x], k)));
const applyMasks = (states, deltas, k, reverse = false) => states.map((r, y) => r.map((s, x) => applyDelta(s, deltas[y][x], k, reverse)));

class HexVideo {
  constructor(keyframe, keep = 4) { this.keyframe = keyframe; this.keep = keep; this.masks = []; this.frameIndex = 0; this.current = keyframe; }
  forward() {
    if (this.frameIndex < this.masks.length) this.current = applyMasks(this.current, this.masks[this.frameIndex++], this.keep);
    return this.current;
  }
  back() {   // the back button
    if (this.frameIndex > 0) this.current = applyMasks(this.current, this.masks[--this.frameIndex], this.keep, true);
    return this.current;
  }
  maskGrids() { return this.masks.map(g => g.map(r => r.map(d => d.hexMasks[0] || 0))); }
  stats() {
    const blocks = this.keyframe.reduce((n, r) => n + r.length, 0);
    const changed = this.masks.reduce((n, g) => n + g.reduce((m, r) => m + r.filter(d => !isStill(d)).length, 0), 0);
    return { blocks_per_frame: blocks, frames: this.masks.length + 1, changed_blocks: changed, still_blocks: blocks * this.masks.length - changed };
  }
}

// ---------------------------------------------------------- 5. EXTRACTION
function videoFromFrames(frames, w, h, tier = "tone", keep = 4) {
  const encoded = frames.map(f => encodeFrame(f, w, h, tier, keep));
  const vid = new HexVideo(encoded[0], keep);
  for (let i = 1; i < encoded.length; i++) vid.masks.push(masksBetween(encoded[i - 1], encoded[i], keep));
  vid.encoded = encoded;
  return vid;
}

// ------------------------------------------------------------ 6. RECORDER
class TransitionRecorder {
  constructor(n = 3) { this.n = n; this.overall = new Map(); this.byBlock = new Map(); }
  watch(stream) {
    if (!stream.length) return;
    const H = stream[0].length, W = stream[0][0].length;
    for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
      const seq = stream.map(g => g[y][x]);
      for (let i = 0; i + this.n <= seq.length; i++) {
        const gram = seq.slice(i, i + this.n);
        if (!gram.some(Boolean)) continue;
        const key = gram.join(",");
        this.overall.set(key, (this.overall.get(key) || 0) + 1);
        const bk = `${y},${x}`;
        if (!this.byBlock.has(bk)) this.byBlock.set(bk, new Map());
        const m = this.byBlock.get(bk); m.set(key, (m.get(key) || 0) + 1);
      }
    }
  }
  mostCommon(k = 10) { return [...this.overall.entries()].sort((a, b) => b[1] - a[1]).slice(0, k); }
}

function psnr(a, b) {
  let se = 0; for (let y = 0; y < a.length; y++) for (let x = 0; x < a[0].length; x++) se += (a[y][x] - b[y][x]) ** 2;
  return se === 0 ? Infinity : 10 * Math.log10(255 ** 2 / (se / (a.length * a[0].length)));
}

return {get ["DIMENSIONS"](){return DIMENSIONS},get ["PLANETS"](){return PLANETS},get ["ZODIAC"](){return ZODIAC},get ["ARCSEC_PER_CIRCLE"](){return ARCSEC_PER_CIRCLE},get ["RADIX"](){return RADIX},get ["TOTAL_STATES"](){return TOTAL_STATES},get ["ADDRESS_BITS"](){return ADDRESS_BITS},get ["Address"](){return Address},get ["hexagramPattern"](){return hexagramPattern},get ["PATTERNS"](){return PATTERNS},get ["blockTransform"](){return blockTransform},get ["blockInverse"](){return blockInverse},get ["TIERS"](){return TIERS},get ["encodeBlock"](){return encodeBlock},get ["decodeBlock"](){return decodeBlock},get ["primary"](){return primary},get ["splitBlocks"](){return splitBlocks},get ["joinBlocks"](){return joinBlocks},get ["encodeFrame"](){return encodeFrame},get ["decodeFrame"](){return decodeFrame},get ["deltaBetween"](){return deltaBetween},get ["applyDelta"](){return applyDelta},get ["masksBetween"](){return masksBetween},get ["applyMasks"](){return applyMasks},get ["HexVideo"](){return HexVideo},get ["videoFromFrames"](){return videoFromFrames},get ["TransitionRecorder"](){return TransitionRecorder},get ["psnr"](){return psnr}};
})();
// MODULE hexternary.mjs
__mods["hexternary.mjs"]=(()=>{

// hexternary.mjs — balanced ternary (- 0 +) for Design, from the ternary logic table the user shared.
// Trits are -1, 0, +1. Every operation is a rule, no lookup table.
const T = { NEG: -1, ZERO: 0, POS: 1 };
const sign = x => (x > 0) - (x < 0);

const neg = a => -a;                                   // inversion
const and = (a, b) => Math.min(a, b);                  // AND = min
const or = (a, b) => Math.max(a, b);                   // OR = max
const cmp = (a, b) => sign(a - b);                     // comparison: a>b +, a=b 0, a<b -
const imp = (a, b) => Math.max(-a, b);                // implication (Kleene form: not-a OR b); the shared table's cells were not legible enough to copy
const mul = (a, b) => a * b;                           // multiplication = conditional negation
/** half adder: sum is ternary XOR (a+b folded back into -1..+1), carry is what spills over */
function halfAdd(a, b) { const s = a + b; return s > 1 ? { sum: s - 3, carry: 1 } : s < -1 ? { sum: s + 3, carry: -1 } : { sum: s, carry: 0 }; }

/** Balanced-ternary number <-> integer (least significant trit first). */
function toTrits(n, width) {
  const out = [];
  for (let i = 0; i < width; i++) { let r = ((n % 3) + 3) % 3; if (r === 2) r = -1; out.push(r); n = (n - r) / 3; }
  return out;
}
const fromTrits = t => t.reduce((s, x, i) => s + x * 3 ** i, 0);

/** Design's change: add a ternary step with carry, place by place (like a count rolling over). */
function addTrits(a, b) {
  const out = []; let carry = 0;
  for (let i = 0; i < Math.max(a.length, b.length); i++) {
    const h1 = halfAdd(a[i] ?? 0, b[i] ?? 0), h2 = halfAdd(h1.sum, carry);
    out.push(h2.sum); carry = h1.carry + h2.carry;
  }
  if (carry) out.push(carry);
  return out;
}

return {get ["T"](){return T},get ["neg"](){return neg},get ["and"](){return and},get ["or"](){return or},get ["cmp"](){return cmp},get ["imp"](){return imp},get ["mul"](){return mul},get ["halfAdd"](){return halfAdd},get ["toTrits"](){return toTrits},get ["fromTrits"](){return fromTrits},get ["addTrits"](){return addTrits}};
})();
// MODULE vendor_synthia/lifecycle.js
__mods["vendor_synthia/lifecycle.js"]=(()=>{

// EARLIER ATTEMPT (kept, not the organism): a side pipeline with its own search. Superseded by morphogenesis.js, which runs the same cycle on the organism's own builder. runHost/observe/discover here are still used by hosts.js.
// lifecycle.js — Enter → Observe → Discover → Experiment → Construct → Test → Learn → Clone → Integrate → Extract → Reuse
// (user's spec, Nov 22). No neural network: toolmaking by trying arrangements of the swarm's own primitive and keeping what works.
// Domain built so every step is CHECKED, not claimed: the host is a set of JS files; a missing function is one the host
// imports/calls but nothing defines, and the host's own asserts say what it must do. The primitive is the swarm's bond
// operator, NAND (functionally complete), one swarm unit per gate; an arrangement is a NAND circuit made of units.
// Limits (stated, not hidden): Boolean functions (0/1 inputs and output), up to MAX_GATES gates; a small module loader
// that handles `import {a} from './x.js'`, `export function`, `export const` — enough to run hosts like these, not all JS.
const LIFE = { MAX_GATES: 6, MAX_INPUTS: 3 };

// ---------- OBSERVE: what the host has, what it imports, what it promises (asserts) ----------
function observe(host) {
  const defined = new Map(), imports = [], asserts = [];
  for (const f of host) {
    for (const m of f.text.matchAll(/export\s+(?:function|const|let)\s+([A-Za-z_$][\w$]*)/g)) defined.set(m[1], f.path);
    for (const m of f.text.matchAll(/import\s*\{([^}]*)\}\s*from\s*['"]([^'"]+)['"]/g))
      for (const n of m[1].split(",").map(s => s.trim()).filter(Boolean)) imports.push({ name: n, from: m[2], in: f.path });
    for (const m of f.text.matchAll(/assert\(\s*([A-Za-z_$][\w$]*)\(([^)]*)\)\s*===\s*([01]|true|false)\s*\)/g))
      asserts.push({ name: m[1], args: m[2].split(",").map(s => +(/true|1/.test(s.trim()))), out: +(/true|1/.test(m[3])), in: f.path });
  }
  return { files: host.map(f => f.path), defined, imports, asserts };
}

// ---------- DISCOVER: imported or asserted, defined nowhere, with cases that say what it must do ----------
function discover(obs) {
  const names = new Set([...obs.imports.map(i => i.name), ...obs.asserts.map(a => a.name)].filter(n => !obs.defined.has(n)));
  return [...names].map(name => { const cases = obs.asserts.filter(a => a.name === name), arity = Math.max(0, ...cases.map(c => c.args.length));
    const imp = obs.imports.find(i => i.name === name); return { name, arity, cases, path: imp ? resolve(imp.in, imp.from) : `${name}.js` }; })
    .filter(n => n.cases.length && n.arity >= 1 && n.arity <= LIFE.MAX_INPUTS);
}
const resolve = (from, rel) => { const base = from.split("/").slice(0, -1); for (const p of rel.split("/")) { if (p === "." || !p) continue; if (p === "..") base.pop(); else base.push(p); } return base.join("/"); };
const signature = need => need.arity + ":" + need.cases.map(c => c.args.join("") + ">" + c.out).sort().join(",");

// ---------- EXPERIMENT / CONSTRUCT / TEST: arrangements of NAND units, smallest first ----------
/** A circuit: gates[i] = [a, b] indices into (inputs ++ earlier gates); output = last gate. */
// A gate is [a, b] (NAND) or [a, b, op] where op is a learned 2-input arrangement used as ONE unit: learned solutions
// become parts of bigger constructions.
const runCircuit = (gates, ins, ops = {}) => { const v = [...ins];
  for (const [a, b, op] of gates) v.push(op ? runSolution(ops[op], [v[a], v[b]], ops) : +!(v[a] && v[b])); return v[v.length - 1]; };
const runSolution = (sol, ins, ops) => sol.wire !== undefined ? ins[sol.wire] : runCircuit(sol.gates, ins, ops);
const passes = (gates, cases, ops = {}) => cases.every(c => runCircuit(gates, c.args, ops) === c.out);
function experiment(need, maxGates = LIFE.MAX_GATES, learned = {}) {
  const opNames = [null, ...Object.keys(learned)];
  let tried = 0;
  if (need.arity === 1 || true) { /* a wire alone: output = an input, needs no gate */
    for (let i = 0; i < need.arity; i++) { tried++; if (need.cases.every(c => c.args[i] === c.out)) return { gates: [], wire: i, tried }; } }
  for (let g = 1; g <= maxGates; g++) {
    const gates = []; let found = null;
    const rec = k => { if (found) return; if (k === g) { tried++; if (passes(gates, need.cases, learned)) found = gates.map(x => [...x]); return; }
      const n = need.arity + k; for (const op of opNames) for (let a = 0; a < n; a++) for (let b = a; b < n; b++) { gates.push(op ? [a, b, op] : [a, b]); rec(k + 1); gates.pop(); if (found) return; } };
    rec(0); if (found) return { gates: found, tried, uses: [...new Set(found.map(x => x[2]).filter(Boolean))] };
  }
  return { gates: null, tried };
}

// ---------- CLONE: the arrangement written out as its own units, standalone (no swarm needed to run) ----------
function cloneModule(name, arity, sol, learned = {}) {
  const ins = Array.from({ length: arity }, (_, i) => String.fromCharCode(97 + i)), v = [...ins], lines = [];
  if (sol.wire !== undefined) return `// grown by the swarm: ${name} = input ${ins[sol.wire]} (no gate needed)\nexport function ${name}(${ins.join(", ")}) { return ${ins[sol.wire]} ? 1 : 0; }\n`;
  const helpers = [];
  for (const op of new Set(sol.gates.map(g => g[2]).filter(Boolean))) helpers.push(cloneModule(`__${op}`, 2, learned[op], learned).replace(/^\/\/.*\n/, "").replace("export function", "function"));
  sol.gates.forEach(([a, b, op], i) => { lines.push(op ? `  const g${i} = __${op}(${v[a]}, ${v[b]});   // unit ${i}: learned '${op}'` : `  const g${i} = (${v[a]} && ${v[b]}) ? 0 : 1;   // unit ${i}: NAND`); v.push(`g${i}`); });
  if (helpers.length) return `// grown by the swarm from ${sol.gates.length} unit(s), some of them learned arrangements; standalone\n${helpers.join("")}export function ${name}(${ins.join(", ")}) {\n${lines.join("\n")}\n  return ${v[v.length - 1]};\n}\n`;
  return `// grown by the swarm from ${sol.gates.length} NAND unit(s); standalone — no swarm code is needed to run it\nexport function ${name}(${ins.join(", ")}) {\n${lines.join("\n")}\n  return ${v[v.length - 1]};\n}\n`;
}

// ---------- INTEGRATE / VERIFY: run the host's own asserts with a small loader (host files only) ----------
function runHost(host) {
  const files = new Map(host.map(f => [f.path, f.text])), cache = new Map(), failures = [];
  const load = path => { if (cache.has(path)) return cache.get(path); const src = files.get(path); if (src === undefined) throw new Error("missing module " + path);
    const exp = {}; cache.set(path, exp); const deps = [];
    let body = src.replace(/import\s*\{([^}]*)\}\s*from\s*['"]([^'"]+)['"];?/g, (_, n, from) => { deps.push([n, resolve(path, from)]); return ""; })
      .replace(/export\s+function\s+([\w$]+)/g, (_, n) => `__exp.${n} = ${n}; function ${n}`).replace(/export\s+(const|let)\s+([\w$]+)/g, (_, k, n) => `${k} ${n}`);
    const names = [...src.matchAll(/export\s+(?:const|let)\s+([\w$]+)/g)].map(m => m[1]);
    const pre = deps.map(([n, p]) => `const {${n}} = __load(${JSON.stringify(p)});`).join("\n");
    new Function("__exp", "__load", "assert", pre + "\n" + body + "\n" + names.map(n => `__exp.${n} = ${n};`).join("\n"))(exp, load,
      (ok, ...rest) => { if (!ok) failures.push({ in: path }); });
    return exp; };
  try { for (const f of host) load(f.path); return { ok: failures.length === 0, failures, error: null }; }
  catch (e) { return { ok: false, failures, error: String(e.message ?? e) }; }
}

/** Learned 2-input arrangements, by name, usable as single units in new constructions. */
const learnedOps = lib => Object.fromEntries(Object.values(lib.entries).filter(e => e.arity === 2).map(e => [e.name, e.solution]));

// ---------- the whole lifecycle; `units` are real swarm units that stand in as the gates while it is built ----------
function lifecycle(host, library = { entries: {} }, units = []) {
  const report = { steps: [] }, step = (name, data) => report.steps.push({ step: name, ...data });
  const before = runHost(host); step("enter", { hostRuns: before.ok, error: before.error });
  const obs = observe(host); step("observe", { files: obs.files.length, defines: obs.defined.size, imports: obs.imports.length, asserts: obs.asserts.length });
  const needs = discover(obs); step("discover", { missing: needs.map(n => `${n.name}/${n.arity} (${n.cases.length} cases)`) });
  let out = host.map(f => ({ ...f })); const built = [];
  for (const need of needs) {
    const sig = signature(need), known = library.entries[sig];
    let sol, from;
    if (known) { sol = known.solution; from = "reused"; known.uses++; step("reuse", { name: need.name, learnedAs: known.name, gates: sol.gates?.length ?? 0 }); }
    else { const r = experiment(need, LIFE.MAX_GATES, learnedOps(library)); step("experiment", { name: need.name, tried: r.tried, found: !!r.gates || r.wire !== undefined });
      if (!r.gates && r.wire === undefined) { step("fail", { name: need.name, reason: `no arrangement of ≤ ${LIFE.MAX_GATES} NAND units meets its asserts` }); continue; }
      sol = r; from = "constructed"; }
    if (!passes(sol.gates ?? [], need.cases, learnedOps(library)) && sol.wire === undefined) { step("fail", { name: need.name, reason: "did not pass its own test" }); continue; }
    step("test", { name: need.name, cases: need.cases.length, passed: true });
    const gateUnits = units.slice(0, sol.gates?.length ?? 0).map(u => u.id); units.slice(0, gateUnits.length).forEach((u, i) => u.role = { builds: need.name, gate: i });
    const code = cloneModule(need.name, need.arity, sol, learnedOps(library)); step("clone", { name: need.name, units: gateUnits, lines: code.split("\n").length });
    const exists = out.find(f => f.path === need.path);
    if (exists) exists.text += "\n" + code; else out.push({ path: need.path, text: code, grown: true });
    built.push({ need, sol, code, sig, from });
  }
  const after = runHost(out); step("integrate", { hostRuns: after.ok, error: after.error, failures: after.failures.length });
  // EXTRACT: the gate units leave; the host is run again with nothing of the swarm attached
  for (const u of units) delete u.role;
  const clean = out.map(f => ({ path: f.path, text: f.text }));
  const alone = runHost(clean); step("extract", { hostRunsWithoutSwarm: alone.ok, swarmCodeInHost: clean.some(f => /living\.js|organism|swarm\./.test(f.text)) });
  // LEARN: only what worked inside the host is kept
  if (alone.ok) for (const b of built) if (b.from === "constructed") library.entries[b.sig] = { name: b.need.name, arity: b.need.arity, solution: b.sol, builtFrom: b.sol.uses ?? [], learnedIn: host.map(f => f.path), uses: 0 };
  step("learn", { library: Object.keys(library.entries).length });
  return { host: clean, ok: alone.ok, report, library };
}

return {get ["LIFE"](){return LIFE},get ["observe"](){return observe},get ["discover"](){return discover},get ["signature"](){return signature},get ["runCircuit"](){return runCircuit},get ["passes"](){return passes},get ["experiment"](){return experiment},get ["cloneModule"](){return cloneModule},get ["runHost"](){return runHost},get ["learnedOps"](){return learnedOps},get ["lifecycle"](){return lifecycle}};
})();
// MODULE primitives.mjs
__mods["primitives.mjs"]=(()=>{
const acorn=__mods["node_modules/acorn/dist/acorn.mjs"];
const walk=__mods["node_modules/acorn-walk/dist/walk.mjs"];
const tokens=__mods["vendor_synthia/reading.js"]["tokens"];
const ATO=__mods["vendor_synthia/klein-computer/klein_ato.js"]["ATO"];
const bv=__mods["vendor_synthia/klein-computer/klein_ato.js"]["bv"];
const DISEMINERFixed=__mods["vendor_klein/diseminer-engine.fixed.js"]["DISEMINERFixed"];
const figureGate=__mods["hextemporal.mjs"]["figureGate"];
const Address=__mods["hexcodec.mjs"]["Address"];
const cmp=__mods["hexternary.mjs"]["cmp"];
const runHost=__mods["vendor_synthia/lifecycle.js"]["runHost"];
// primitives.mjs — the swarm's capability primitives, set aside on their own (Dec 5 2026).
// The 20 names are the user's candidate inventory (KLEIN_PRIMITIVES_NEXT.md). Wherever the user's own code already
// does the job, the primitive CALLS that code (imported, unchanged). Seven were missing as standalone units and are
// written here: Regex, Async, Iterator, Generator, Mapper, Unifier, Dispatcher.
// Every primitive takes ONE input (a tuple when it needs several) so any two can be chained.
// Higher-order primitives (Mapper, Reducer, Combinator, Dispatcher) name OTHER primitives, so composition stays
// inside this set — no outside functions are passed in.
// Nothing else in the repo was changed.










const P = new Map();
const def = (name, source, run, probes, opts = {}) => P.set(name, { name, source, run, probes, ...opts });
const call = (name, x) => { const p = P.get(name); if (!p) throw new Error("no primitive " + name); return p.run(x); };

// ---- reading
def("Tokenizer", "reading.js tokens (user's)", s => tokens(s),
  [["a = 12;", ["a", "=", "12", ";"]], ["Gate 34 line 2", ["gate", "34", "line", "2"]]]);
def("Lexer", "new: tokens + kind of each", s => tokens(s).map(t => [t, /^\d+$/.test(t) ? "num" : /^[a-z_]+$/.test(t) ? "word" : "sym"]),
  [["a = 12;", [["a", "word"], ["=", "sym"], ["12", "num"], [";", "sym"]]]]);
def("Parser", "acorn (as ast_reader.mjs uses it)", src => acorn.parse(src, { ecmaVersion: "latest", sourceType: "module" }),
  [["let x = 1;", v => v.type === "Program" && v.body[0].type === "VariableDeclaration"]]);
def("AST", "acorn-walk: node kinds in visiting order", ast => { const out = []; walk.full(ast, n => out.push(n.type)); return out; },
  [[acorn.parse("x = 1", { ecmaVersion: "latest" }), ["Identifier", "Literal", "AssignmentExpression", "ExpressionStatement", "Program"]]]);
def("Regex", "new", ([pattern, text]) => [...String(text).matchAll(new RegExp(pattern, "g"))].map(m => m[0]),
  [[["\\d+", "gate 34 line 2"], ["34", "2"]], [["[A-Z]\\w+", "Sun Earth moon"], ["Sun", "Earth"]]]);

// ---- Klein
def("ATO", "klein_ato.js ATO xnor (user's, Klein 1983)", ([a, b]) => new ATO("xnor").star(bv(a), bv(b)).toString(),
  [[["1100", "1010"], "1001"], [["111", "111"], "111"]]);
def("Resolver", "DISEMINERFixed closure + allLinksTrue (user's, Klein 1968)", ({ links, ask }) => {
  const d = new DISEMINERFixed(), words = [...new Set(links.flat())];
  d.processText(words.join(" "), { dependencyLinks: links.map(([from, to]) => ({ from, to, isTransitive: true, frequency: 1 })) });
  d.computeClosure(); return d.allLinksTrue(ask);
}, [[{ links: [["a", "b"], ["b", "c"]], ask: [["a", "c"]] }, { possible: true, missing: [] }],
    [{ links: [["a", "b"]], ask: [["b", "a"]] }, { possible: false, missing: [["b", "a"]] }]]);
def("Automaton", "hextemporal.mjs TemporalGate (user's): order is state", events => { const g = figureGate(); let o = null; for (const e of events) o = g.fire(e); return o; },
  [[["a"], "RFP"], [["a", "b"], "GFP"], [["b", "a"], null]]);

// ---- address
def("Encoder", "hexcodec.mjs Address.pack (user's)", f => new Address(f.dimension, f.planet, f.house, f.second, f.position).pack(),
  [[{ dimension: 0, planet: 0, house: 1, second: 0, position: 0 }, 0], [{ dimension: 0, planet: 0, house: 1, second: 0, position: 5 }, 5]]);
def("Decoder", "hexcodec.mjs Address.unpack (user's)", n => { const a = Address.unpack(n); return { dimension: a.dimension, planet: a.planet, house: a.house, second: a.second, position: a.position }; },
  [[5, { dimension: 0, planet: 0, house: 1, second: 0, position: 5 }]]);
def("Comparator", "hexternary.mjs cmp (user's, Design's ternary)", ([a, b]) => cmp(a, b), [[[3, 1], 1], [[1, 1], 0], [[0, 2], -1]]);

// ---- traversal and production
def("Iterator", "new: walk any collection in order", c => c instanceof Map ? [...c.entries()] : Array.isArray(c) || typeof c === "string" ? [...c].map((v, i) => [i, v]) : Object.entries(c),
  [[["x", "y"], [[0, "x"], [1, "y"]]], [{ a: 1 }, [["a", 1]]]]);
def("Generator", "new: successive states (function*)", ([start, n, step]) => { function* g() { let v = start; for (let i = 0; i < n; i++) { yield v; v += step; } } return [...g()]; },
  [[[1, 4, 3], [1, 4, 7, 10]]]);
def("Mapper", "new: apply a named primitive to each element", ([list, name], dispatch = call) => list.map(x => dispatch(name, x)),
  [[[[[3, 1], [1, 1]], "Comparator"], [1, 0]]]);
def("Reducer", "new: fold a list with a named two-input primitive", ([list, name], dispatch = call) => list.reduce((acc, x) => dispatch(name, [acc, x])),
  [[[["1100", "1010", "1111"], "ATO"], "1001"]]);
def("Combinator", "new: B after A (as compose.mjs does it)", ([a, b, x], dispatch = call) => dispatch(b, dispatch(a, x)),
  [[["Tokenizer", "Iterator", "a b"], [[0, "a"], [1, "b"]]]]);
def("Unifier", "new: first-order unification, variables start with ?", ([s, t]) => unify(s, t, {}),
  [[[["love", "?x", "mary"], ["love", "john", "?y"]], { "?x": "john", "?y": "mary" }], [[["a", "?x"], ["b", "c"]], null],
   [[["f", "?x", "?x"], ["f", "a", "b"]], null]]);
def("Dispatcher", "new: first route whose guard matches runs", ([x, routes], dispatch = call) => { for (const [guard, want, act] of routes) if (JSON.stringify(dispatch(guard, x)) === JSON.stringify(want)) return dispatch(act, x); return null; },
  [[[[3, 1], [["Comparator", -1, "ATO"], ["Comparator", 1, "Iterator"]]], [[0, 3], [1, 1]]]]);
def("Evaluator", "lifecycle.js runHost (user's): does a set of files run", host => runHost(host).ok,
  [[[{ path: "./m.js", text: "export function f(a){ return a; }\nassert(f(1) === 1);" }], true],
   [[{ path: "./m.js", text: "assert(1 === 2);" }], false]]);
def("Async", "new: suspend, resume later with the value", x => Promise.resolve(x), [[7, 7]], { async: true });

function unify(s, t, b) {
  if (b === null) return null;
  const isVar = v => typeof v === "string" && v.startsWith("?"), walkVar = v => (isVar(v) && v in b ? walkVar(b[v]) : v);
  s = walkVar(s); t = walkVar(t);
  if (s === t) return b;
  if (isVar(s)) return occurs(s, t, b) ? null : { ...b, [s]: t };
  if (isVar(t)) return occurs(t, s, b) ? null : { ...b, [t]: s };
  if (Array.isArray(s) && Array.isArray(t) && s.length === t.length) { for (let i = 0; i < s.length && b; i++) b = unify(s[i], t[i], b); return b; }
  return null;
}
function occurs(v, t, b) { if (t === v) return true; if (typeof t === "string" && t in b) return occurs(v, b[t], b); return Array.isArray(t) && t.some(x => occurs(v, x, b)); }

// ---- checks (tools that do the work, not claims)
const same = (got, want) => typeof want === "function" ? !!want(got) : JSON.stringify(got) === JSON.stringify(want);

/** Contract: every primitive gives its stated output on its probes. */
async function check() {
  const out = [];
  for (const p of P.values()) {
    let ok = p.probes.length > 0, err = null;          // no probes = not checked (never counts as passing)
    for (const [i, w] of p.probes) { try { const g = await p.run(i); if (!same(g, w)) ok = false; } catch (e) { ok = false; err = e.message; } }
    out.push({ name: p.name, ok, err, source: p.source });
  }
  return out;
}

/** Reducibility: can any other primitive, or any chain of two, give the same outputs on this one's probes?
 *  Only chains of ONE and TWO are searched, and only on these probes — "not reproduced" is evidence, not proof. */
function reducibility() {
  const sig = fn => xs => { try { return JSON.stringify(xs.map(fn)); } catch { return null; } };
  const sync = [...P.values()].filter(p => !p.async && p.probes.length);
  return sync.map(p => {
    const xs = p.probes.map(([i]) => i), target = sig(p.run)(xs), by = [];
    for (const a of sync) if (a !== p) {
      if (sig(a.run)(xs) === target) by.push(a.name);
      for (const b of sync) if (b !== p && sig(x => b.run(a.run(x)))(xs) === target) by.push(`${a.name}>${b.name}`);
    }
    return { name: p.name, reproducedBy: by };
  });
}

// ======================================================================================================
// Added Dec 5 2026 (nothing above changed). Klein's dependency parser + Linker, Rewriter, Sampler,
// a real S/K/I combinator and a concurrent Async. The originals above stay as they were.
// ======================================================================================================

// ---- Klein's phrase-structure + dependency parser, ported from "Automatic Paraphrasing in Essay Format"
// (Klein 1965, Mechanical Translation 8:3/4, pp. 68-71). Table 3 of the paper, exactly as printed:
//   1. Art0 + *N2 = N3    2. Adj0 + *N2 = N2    3. *N1 + Mod1 = N1
//   4. *V1 + N3 = V2      5. *Prep0 + N3 = Mod1  6. *N3 + V2 = S1
// Method, as the paper describes it:
//  - word classes (with subscript 0) are supplied with the input, as in the original;
//  - adjacent units are examined in pairs, left to right; a pair joins under a rule when the codes match and the
//    rule's subscripts are >= the units' subscripts; passes repeat until a pass adds nothing;
//  - a unit may belong to only one higher unit. When a new joining would make a unit a member of two, the unit of
//    minimal rank is kept: same code -> lower subscript wins (the other and every unit built on it are discarded);
//    S is higher than any other code; otherwise the existing grouping stands;
//  - a pair once rejected is not considered again;
//  - dependency: the starred member is the head; the head word of the other member depends on it. The sentence
//    head depends on itself. Output is the paper's list form: each word -> number of the word it depends on.
const KLEIN_TABLE3 = [
  { l: ["Art", 0], r: ["N", 2], out: ["N", 3], head: "r" },
  { l: ["Adj", 0], r: ["N", 2], out: ["N", 2], head: "r" },
  { l: ["N", 1], r: ["Mod", 1], out: ["N", 1], head: "l" },
  { l: ["V", 1], r: ["N", 3], out: ["V", 2], head: "l" },
  { l: ["Prep", 0], r: ["N", 3], out: ["Mod", 1], head: "l" },
  { l: ["N", 3], r: ["V", 2], out: ["S", 1], head: "l" },
];
function kleinParse(words, rules = KLEIN_TABLE3) {
  // words: [[word, class], ...]  e.g. [["The","Art"],["girl","N"],...]
  let id = 0; const U = new Map();
  const mk = (code, sub, from, to, kids, head) => { const u = { id: id++, code, sub, from, to, kids, head, parent: null, alive: true }; U.set(u.id, u); return u; };
  words.forEach(([w, c], i) => mk(c, 0, i, i, [], i));
  const rejected = new Set(), rankLower = (a, b) => a.code === b.code ? a.sub < b.sub : (b.code === "S" && a.code !== "S");
  const discardUp = u => { while (u) { u.alive = false; for (const k of u.kids) if (U.get(k).parent === u.id) U.get(k).parent = null; u = u.parent != null ? U.get(u.parent) : null; } };
  for (let pass = 0, changed = true; changed && pass < 100; pass++) {
    changed = false;
    for (let i = 0; i < words.length - 1; i++) {
      const lefts = [...U.values()].filter(u => u.alive && u.to === i), rights = [...U.values()].filter(u => u.alive && u.from === i + 1);
      for (const a of lefts) for (const b of rights) {
        if (!a.alive || !b.alive) continue;
        const key = `${a.id}+${b.id}`; if (rejected.has(key)) continue;
        const rule = rules.find(r => r.l[0] === a.code && r.r[0] === b.code && r.l[1] >= a.sub && r.r[1] >= b.sub);
        if (!rule) { rejected.add(key); continue; }
        const cand = { code: rule.out[0], sub: rule.out[1] };
        const clash = [a, b].map(x => x.parent != null ? U.get(x.parent) : null).filter(Boolean);
        if (clash.some(p => !rankLower(cand, p))) { rejected.add(key); continue; }
        clash.forEach(discardUp);
        const nu = mk(cand.code, cand.sub, a.from, b.to, [a.id, b.id], rule.head === "l" ? a.head : b.head);
        nu.dep = rule.head === "l" ? [b.head, a.head] : [a.head, b.head];
        a.parent = b.parent = nu.id; changed = true;
      }
    }
  }
  const alive = [...U.values()].filter(u => u.alive), top = alive.filter(u => u.parent == null).sort((x, y) => (y.to - y.from) - (x.to - x.from));
  const dep = words.map((_, i) => i); for (const u of alive) if (u.dep) dep[u.dep[0]] = u.dep[1];
  const show = u => u.kids.length ? `${u.code}${u.sub}(${u.kids.map(k => show(U.get(k))).join(" ")})` : `${u.code}${u.sub}:${words[u.from][0]}`;
  return { complete: top.length === 1 && top[0].code === "S", tree: top.map(show), dependsOn: dep };
}
def("DependencyParser", "Klein 1965 paraphraser parser (Table 3), ported from the paper", words => kleinParse(words).dependsOn,
  [[[["The","Art"],["girl","N"],["wore","V"],["a","Art"],["new","Adj"],["hat","N"]], [1, 1, 1, 5, 5, 2]],
   [[["The","Art"],["fierce","Adj"],["tigers","N"],["in","Prep"],["India","N"],["eat","V"],["meat","N"]], [2, 2, 2, 2, 3, 2, 5]]]);

// ---- Linker: one thing points to another (a link set you can add to and remove from)
def("Linker", "new: add or remove a link; returns the link set", ([links, op, from, to]) => {
  const s = new Set((links ?? []).map(l => l.join("→"))), k = `${from}→${to}`;
  op === "unlink" ? s.delete(k) : s.add(k); return [...s].sort().map(x => x.split("→"));
}, [[[[], "link", "A", "B"], [["A", "B"]]], [[[["A", "B"]], "unlink", "A", "B"], []]]);

// ---- Rewriter: replace what matches a pattern (variables ?x) with a template, using the Unifier above
const subst = (t, b) => Array.isArray(t) ? t.map(x => subst(x, b)) : (typeof t === "string" && t in b ? subst(b[t], b) : t);
def("Rewriter", "new: pattern -> template, matched with the Unifier", ([term, pattern, template]) => { const b = unify(pattern, term, {}); return b ? subst(template, b) : term; },
  [[[["swap", "a", "b"], ["swap", "?x", "?y"], ["swap", "?y", "?x"]], ["swap", "b", "a"]], [[["keep", "a"], ["swap", "?x", "?y"], ["x"]], ["keep", "a"]]]);

// ---- Sampler: weighted choice, seeded so a run can be repeated exactly (Monte Carlo, as in Historical Change)
const seeded = s => () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 2 ** 32; };
def("Sampler", "new: weighted choice with a seed", ([items, weights, seed]) => { const r = seeded(seed)() * weights.reduce((a, b) => a + b, 0); let acc = 0; for (let i = 0; i < items.length; i++) { acc += weights[i]; if (r < acc) return items[i]; } return items.at(-1); },
  [[[["a", "b"], [0, 1], 7], "b"], [[["a", "b"], [1, 0], 7], "a"]]);

// ---- S/K/I over named primitives (the Combinator above stays as plain composition)
def("S", "new: S f g x = f(x, g(x))", ([f, g, x], dispatch = call) => dispatch(f, [x, dispatch(g, x)]), [[["Comparator", "Iterator", 1], null]], { probesOk: true });
P.get("S").probes = [[["Unifier", "Iterator", "x"], null]];   // Unifier("x", [[0,"x"]]) -> null: arrays vs string do not unify
def("K", "new: K a b = a", ([a]) => a, [[[3, 9], 3]]);
def("I", "new: I x = x", x => x, [[5, 5]]);

// ---- AsyncAll: run independent named primitives together and wait for all (concurrent in one thread; true
// multi-core parallelism would need workers, not done here)
def("AsyncAll", "new: start several primitive calls together, collect all results", (jobs, dispatch = call) => Promise.all(jobs.map(([n, x]) => Promise.resolve().then(() => dispatch(n, x)))),
  [[[["K", [1, 2]], ["I", 7]], [1, 7]]], { async: true });

// ======================================================================================================
// MUSIC versions (Dec 5 2026). Same primitives, read in the sound medium. Where a general primitive already does
// the job, the music version CALLS it (same tool, different place). Pitch math is 12-tone equal temperament by
// rule (no lookup tables of notes). Note names: letter + optional #/b + octave, e.g. C4, Bb3; rest = "r"; bar = "|".
// Shadow / mirror / rotation follow the user's own transitions.js: pitchInversion / retrograde / transpose +6.
// ======================================================================================================
const LETTER = { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 };
const NAMES = ["C", "C#", "D", "D#", "E", "F", "F#", "G", "G#", "A", "A#", "B"];
const noteToMidi = n => { const m = /^([A-G])(#|b)?(-?\d)$/.exec(n); if (!m) throw new Error("not a note: " + n); return (+m[3] + 1) * 12 + LETTER[m[1]] + (m[2] === "#" ? 1 : m[2] === "b" ? -1 : 0); };
const midiToNote = k => NAMES[((k % 12) + 12) % 12] + (Math.floor(k / 12) - 1);
const pcBits = pcs => Array.from({ length: 12 }, (_, i) => (pcs.includes(i) ? 1 : 0)).join("");
const bitsPcs = s => [...s].flatMap((b, i) => (b === "1" ? [i] : []));

def("M.Tokenizer", "music: split a line of notes, rests and bars", s => String(s).trim().split(/\s+/),
  [["C4 E4 | r G4", ["C4", "E4", "|", "r", "G4"]]]);
def("M.Lexer", "music: each token plus its kind (note, rest, bar)", s => call("M.Tokenizer", s).map(t => [t, t === "|" ? "bar" : t === "r" ? "rest" : "note"]),
  [["C4 r |", [["C4", "note"], ["r", "rest"], ["|", "bar"]]]]);
def("M.Encoder", "music: note name -> MIDI number (12-TET rule)", noteToMidi, [["C4", 60], ["A4", 69], ["Bb3", 58]]);
def("M.Decoder", "music: MIDI number -> note name", midiToNote, [[60, "C4"], [69, "A4"]]);
def("M.Frequency", "music: MIDI -> Hz, f = 440 * 2^((k-69)/12)", k => +(440 * 2 ** ((k - 69) / 12)).toFixed(2), [[69, 440], [60, 261.63]]);
def("M.Comparator", "music: higher/same/lower pitch, via the ternary Comparator", ([a, b]) => call("Comparator", [noteToMidi(a), noteToMidi(b)]),
  [[["E4", "C4"], 1], [["C4", "C4"], 0], [["C4", "G4"], -1]]);
def("M.Interval", "music: semitones from a to b", ([a, b]) => noteToMidi(b) - noteToMidi(a), [[["C4", "G4"], 7], [["C4", "Eb4"], 3]]);
def("M.Transpose", "music: move a note by k semitones (rotation = +6)", ([n, k]) => midiToNote(noteToMidi(n) + k), [[["C4", 7], "G4"], [["C4", 6], "F#4"]]);
def("M.Invert", "music: shadow = pitch inversion about the first note", notes => { const a = noteToMidi(notes[0]); return notes.map(n => midiToNote(2 * a - noteToMidi(n))); },
  [[["C4", "E4", "G4"], ["C4", "G#3", "F3"]]]);
def("M.Retrograde", "music: mirror = the line backwards", notes => [...notes].reverse(), [[["C4", "D4", "E4"], ["E4", "D4", "C4"]]]);
def("M.Reducer", "music: notes -> their pitch-class set (as 12 bits)", notes => pcBits([...new Set(notes.map(n => ((noteToMidi(n) % 12) + 12) % 12))]),
  [[["C4", "E4", "G4", "C5"], "100010010000"]]);
// Klein's ATO on chords. Each chord is read from its own root (its own perspective), so the relation *AB carries
// across keys: C major : C minor :: G major : G minor. Uses the ATO primitive (klein_ato.js) on 12-bit sets.
const relBits = ([root, notes]) => pcBits(notes.map(n => (((noteToMidi(n) - noteToMidi(root)) % 12) + 12) % 12));
def("M.ATO", "music: Klein's ATO on chords, each read from its own root", ([A, B, C]) => {
  const d = call("ATO", [relBits(C), call("ATO", [relBits(A), relBits(B)])]);
  return bitsPcs(d).map(i => midiToNote(noteToMidi(C[0]) + i));
}, [[[["C4", ["C4", "E4", "G4"]], ["C4", ["C4", "Eb4", "G4"]], ["G4", ["G4", "B4", "D5"]]], ["G4", "A#4", "D5"]]]);
def("M.Generator", "music: successive notes by a repeating step pattern (scales, arpeggios)", ([start, steps, n]) => {
  const out = [noteToMidi(start)]; for (let i = 1; i < n; i++) out.push(out.at(-1) + steps[(i - 1) % steps.length]); return out.map(midiToNote);
}, [[["C4", [2, 2, 1, 2, 2, 2, 1], 8], ["C4", "D4", "E4", "F4", "G4", "A4", "B4", "C5"]]]);
def("M.Iterator", "music: walk the notes of a line, via Iterator", s => call("Iterator", call("M.Tokenizer", s)), [["C4 E4", [[0, "C4"], [1, "E4"]]]]);
// Motif matching that ignores key: a motif is its interval sequence, matched with the Unifier (?x = any interval).
const intervals = notes => notes.slice(1).map((n, i) => noteToMidi(n) - noteToMidi(notes[i]));
def("M.Unifier", "music: does a line fit a motif (intervals, ?x = any)", ([line, motif]) => call("Unifier", [intervals(line), motif]),
  [[[["C4", "E4", "G4"], [4, "?x"]], { "?x": 3 }], [[["C4", "D4"], [4]], null]]);
def("M.Rewriter", "music: replace an interval pattern with a template, via Rewriter", ([line, pattern, template]) => {
  const out = call("Rewriter", [intervals(line), pattern, template]); const start = noteToMidi(line[0]);
  return [start, ...out].reduce((acc, iv, i) => (i ? [...acc, acc.at(-1) + iv] : [iv]), []).map(midiToNote);
}, [[[["C4", "E4", "G4"], ["?a", "?b"], ["?b", "?a"]], ["C4", "D#4", "G4"]]]);
// Voice leading as Klein-style links: each note of chord A links to the nearest note of chord B.
def("M.Linker", "music: voice-leading links, each note to the nearest note of the next chord", ([A, B]) =>
  A.map(a => [a, B.reduce((best, b) => Math.abs(noteToMidi(b) - noteToMidi(a)) < Math.abs(noteToMidi(best) - noteToMidi(a)) ? b : best)]),
  [[[["C4", "E4", "G4"], ["B3", "D4", "G4"]], [["C4", "B3"], ["E4", "D4"], ["G4", "G4"]]]]);
def("M.Sampler", "music: weighted next note with a seed, via Sampler", ([notes, weights, seed]) => call("Sampler", [notes, weights, seed]),
  [[[["C4", "G4"], [0, 1], 3], "G4"]]);
// Not built: a music dependency parser. Klein's Table 3 is an English grammar; a musical rule table has to come
// from your sources before one can be ported. Listed so it is not forgotten:
const UNRESOLVED_MUSIC = ["M.DependencyParser: needs a musical grammar (which note/chord heads which)"];

return {get ["P"](){return P},get ["call"](){return call},get ["check"](){return check},get ["reducibility"](){return reducibility},get ["KLEIN_TABLE3"](){return KLEIN_TABLE3},get ["kleinParse"](){return kleinParse},get ["UNRESOLVED_MUSIC"](){return UNRESOLVED_MUSIC}};
})();
// MODULE vendor_v64/vendor/messy-kernel/kernel.js
__mods["vendor_v64/vendor/messy-kernel/kernel.js"]=(()=>{

/*
 * Synthia/MESSY experimental semantic-simulation kernel v0.1
 * Independent, original implementation of a DELIBERATELY SMALL subset of
 * concepts in Matthew A. Applebaum's Meta-Symbolic Simulation System manual.
 * This is NOT the original MESSY implementation or an interpreter of its syntax.
 * It is NOT an integration into the user's installed Synthia computer.
 * No external libraries, network, eval, or code execution.
 */
(function(root,make){
  const api=make();
  if(typeof module !== 'undefined' && module.exports) module.exports=api;
  if(root) root.SynthiaMessyKernel=api;
})(typeof globalThis !== 'undefined' ? globalThis : this,function(){
  'use strict';
  const clone=x=>JSON.parse(JSON.stringify(x));
  const vars=x=>typeof x==='string' && x.charAt(0)==='?';
  const validText=x=>typeof x==='string' && x.length>0 && x.length<=300;
  function invariant(p,message){if(!p)throw new Error(message)}
  function value(term,b){
    if(vars(term))return Object.hasOwn(b,term)?b[term]:undefined;
    if(term&&typeof term==='object'&&!Array.isArray(term)){
      if(Object.hasOwn(term,'add'))return value(term.add[0],b)+value(term.add[1],b);
      if(Object.hasOwn(term,'mul'))return value(term.mul[0],b)*value(term.mul[1],b);
      if(Object.hasOwn(term,'sub'))return value(term.sub[0],b)-value(term.sub[1],b);
    }
    return term;
  }
  function matchTerm(pattern,actual,b){
    if(vars(pattern)){
      if(Object.hasOwn(b,pattern))return Object.is(b[pattern],actual)?b:null;
      return {...b,[pattern]:actual};
    }
    return Object.is(pattern,actual)?b:null;
  }
  const numericOps={
    double:{in:'number',out:'number',run:x=>x*2},
    add3:{in:'number',out:'number',run:x=>x+3},
    minus1:{in:'number',out:'number',run:x=>x-1},
    square:{in:'number',out:'number',run:x=>x*x}
  };
  class Kernel{
    constructor(seed=23){
      invariant(Number.isInteger(seed),'seed must be an integer');
      this.clock=0;this.seed=seed>>>0;this.nodes={};this.triples=[];
      this.groups={};this.functions={};this.events=[];this.eventId=0;this.tripleId=0;
    }
    event(type,data){const entry={id:++this.eventId,t:this.clock,type,data:clone(data)};this.events.push(entry);return entry;}
    node(id,meta={}){
      invariant(validText(id),'node id must be a non-empty string');
      if(!this.nodes[id]){this.nodes[id]={id,meta:clone(meta)};this.event('NODE',{id});}
      return this.nodes[id];
    }
    // Opaque user-authored meaning address. No invented geometric semantics.
    setAddress(id,address){
      invariant(validText(id)&&typeof address==='string'&&address.length>0&&address.length<=2000,'address must be an opaque, non-empty string');
      const n=this.node(id);n.meta.address=address;
      this.event('ADDRESS',{id,address});return n.meta.address;
    }
    assert(s,p,o,secondary={}){
      invariant(validText(s)&&validText(p),'subject and predicate must be names');
      invariant(o!==undefined && o!==null,'object must be defined');
      this.node(s);if(typeof o==='string')this.node(o);
      const prev=this.triples.find(t=>t.live&&t.s===s&&t.p===p&&Object.is(t.o,o));
      if(prev)return prev;
      const t={id:++this.tripleId,s,p,o,secondary:clone(secondary),created:this.clock,removed:null,live:true};
      this.triples.push(t);this.event('ASSERT',{id:t.id,s,p,o,secondary});return t;
    }
    neg(s,p,o){
      let count=0;
      for(const t of this.triples){if(t.live&&t.s===s&&t.p===p&&(o===undefined||Object.is(t.o,o))){t.live=false;t.removed=this.clock;count++;this.event('NEG',{id:t.id,s:t.s,p:t.p,o:t.o});}}
      return count;
    }
    set(s,p,o){
      invariant(o!==undefined&&o!==null,'SET requires value');
      this.neg(s,p);return this.assert(s,p,o);
    }
    active(){return this.triples.filter(t=>t.live);}
    query({s,p,o}={}){return this.active().filter(t=>(s===undefined||Object.is(t.s,s))&&(p===undefined||Object.is(t.p,p))&&(o===undefined||Object.is(t.o,o)));}
    // A relational join over triples. Variables are bound through the SAME graph.
    solutions(patterns,where=[]){
      invariant(Array.isArray(patterns),'patterns must be an array');
      let solutions=[{}];
      for(const pattern of patterns){
        const next=[];
        for(const b of solutions)for(const t of this.active()){
          let x=matchTerm(pattern.s,t.s,b);if(!x)continue;
          x=matchTerm(pattern.p,t.p,x);if(!x)continue;
          x=matchTerm(pattern.o,t.o,x);if(x)next.push(x);
        }
        solutions=next;
        if(!solutions.length)break;
      }
      return solutions.filter(b=>where.every(w=>{
        const l=value(w.left,b),r=value(w.right,b);
        switch(w.op){
          case 'eq':return Object.is(l,r);
          case 'neq':return !Object.is(l,r);
          case 'gt':return l>r;
          case 'gte':return l>=r;
          case 'lt':return l<r;
          case 'lte':return l<=r;
          default:throw new Error('unsupported where comparison: '+w.op);
        }
      }));
    }
    addGroup(id,{interval=1,enabled=true,rules=[]}={}){
      invariant(validText(id),'group requires id');
      invariant(Number.isInteger(interval)&&interval>0,'interval must be positive integer');
      invariant(Array.isArray(rules),'rules must be an array');
      this.groups[id]={id,interval,enabled:!!enabled,next:this.clock+interval,rules:clone(rules)};
      this.event('GROUP',{id,interval,enabled,rules:rules.length});
    }
    random(){this.seed=(Math.imul(this.seed,1664525)+1013904223)>>>0;return this.seed/4294967296;}
    act(action,b){
      const s=value(action.s,b),p=value(action.p,b),o=value(action.o,b);
      switch(action.op){
        case 'ASSERT':return this.assert(s,p,o,action.secondary||{});
        case 'NEG':return this.neg(s,p,o);
        case 'SET':return this.set(s,p,o);
        case 'ENABLE':invariant(this.groups[s],'missing group: '+s);this.groups[s].enabled=true;this.event('ENABLE',{id:s});return;
        case 'DISABLE':invariant(this.groups[s],'missing group: '+s);this.groups[s].enabled=false;this.event('DISABLE',{id:s});return;
        default:throw new Error('unsupported action: '+action.op);
      }
    }
    tick(){
      this.clock++;
      let firings=0;
      for(const group of Object.values(this.groups)){
        if(!group.enabled||this.clock<group.next)continue;
        group.next=this.clock+group.interval;
        this.event('SCHEDULE',{group:group.id});
        for(const rule of group.rules){
          invariant(Array.isArray(rule.when)&&Array.isArray(rule.then),'rule must have when and then arrays');
          const odds=rule.probability===undefined?1:rule.probability;
          invariant(typeof odds==='number'&&odds>=0&&odds<=1,'probability must be 0..1');
          for(const b of this.solutions(rule.when,rule.where||[])){
            if(this.random()<odds){
              this.event('RULE',{group:group.id,rule:rule.id||null,bindings:b});
              for(const action of rule.then)this.act(action,b);
              firings++;
            }else this.event('SKIP',{group:group.id,rule:rule.id||null,bindings:b});
          }
        }
      }
      this.event('TICK_END',{firings});
      return {clock:this.clock,firings};
    }
    // A hypothetical run that does not affect the live state, event log or RNG.
    lookAhead(steps){
      invariant(Number.isInteger(steps)&&steps>=0&&steps<=1000,'invalid lookahead steps');
      const sim=Kernel.fromJSON(this.toJSON());
      const results=[];for(let i=0;i<steps;i++)results.push(sim.tick());
      return {results,simulated:sim.toJSON(),actualClock:this.clock};
    }
    // Search candidate COMPOSITIONS from approved primitive operations.
    // This is bounded synthesis against examples, not unconstrained AI learning.
    synthesize(id,examples,allowed=['double','add3','minus1','square'],maxDepth=3){
      invariant(validText(id),'function needs id');
      invariant(Array.isArray(examples)&&examples.length>=2,'two or more examples required');
      invariant(examples.every(e=>typeof e.input==='number'&&Number.isFinite(e.input)&&typeof e.output==='number'&&Number.isFinite(e.output)),'numeric examples required');
      invariant(Number.isInteger(maxDepth)&&maxDepth>=1&&maxDepth<=5,'depth must be 1..5');
      const ops=allowed.filter(n=>Object.hasOwn(numericOps,n));
      invariant(ops.length===allowed.length && ops.length>0,'unapproved primitive');
      let layer=[[]];let found=null;
      for(let depth=1;depth<=maxDepth && found===null;depth++){
        const next=[];
        for(const prefix of layer)for(const op of ops){
          const plan=[...prefix,op];
          const pass=examples.every(e=>Object.is(this.evalPlan(plan,e.input),e.output));
          if(pass){found=plan;break}
          next.push(plan);
        }
        layer=next;
      }
      if(!found){this.event('SYNTHESIS_FAILED',{id,examples,allowed,maxDepth});return null}
      const created={id,type:'number->number',plan:found,training:clone(examples),verified:examples.every(e=>Object.is(this.evalPlan(found,e.input),e.output)),provenance:{method:'bounded-enumeration',allowed:clone(allowed),maxDepth,createdAt:this.clock}};
      this.functions[id]=created;this.event('SYNTHESIS',{id,plan:found,examples});return clone(created);
    }
    evalPlan(plan,input){
      invariant(typeof input==='number'&&Number.isFinite(input),'numeric input required');
      let out=input;
      for(const n of plan){invariant(Object.hasOwn(numericOps,n),'unapproved primitive');out=numericOps[n].run(out)}
      return out;
    }
    executeFunction(id,input,{subject='Synthia',predicate='expression'}={}){
      const fn=this.functions[id];invariant(fn,'missing function: '+id);
      const output=this.evalPlan(fn.plan,input);
      invariant(Number.isFinite(output),'non-finite result');
      this.set(subject,predicate,output);
      this.event('EXECUTE',{id,input,output,subject,predicate});
      return output;
    }
    toJSON(){return clone({schema:'synthia-messy-kernel.v0.1',clock:this.clock,seed:this.seed,nodes:this.nodes,triples:this.triples,groups:this.groups,functions:this.functions,events:this.events,eventId:this.eventId,tripleId:this.tripleId});}
    static fromJSON(json){
      const d=typeof json==='string'?JSON.parse(json):clone(json);
      invariant(d&&d.schema==='synthia-messy-kernel.v0.1','unsupported snapshot schema');
      const k=new Kernel(d.seed);k.clock=d.clock;k.seed=d.seed;k.nodes=d.nodes;k.triples=d.triples;k.groups=d.groups;k.functions=d.functions;k.events=d.events;k.eventId=d.eventId;k.tripleId=d.tripleId;
      return k;
    }
  }
  function demoKernel(){
    const k=new Kernel(20261115);
    // A person's identity and expression are aspects of ONE network.
    k.node('Observer',{kind:'being'});k.node('Signal',{kind:'phenomenon'});
    k.assert('Observer','observes','Signal');
    k.set('Signal','level',1);
    k.addGroup('experience',{interval:1,rules:[{
      id:'observe-level',
      when:[{s:'?who',p:'observes',o:'?what'},{s:'?what',p:'level',o:'?level'}],
      where:[{left:'?level',op:'gte',right:1}],
      probability:1,
      then:[
        {op:'ASSERT',s:'?who',p:'experienced',o:'?what'},
        {op:'SET',s:'?what',p:'level',o:{add:['?level',1]}}
      ]
    }]});
    return k;
  }
  return {Kernel,demoKernel,PRIMITIVES:Object.keys(numericOps)};
});

return {};
})();
// MODULE vendor_v64/vendor/klein-js/diseminer-engine.js
__mods["vendor_v64/vendor/klein-js/diseminer-engine.js"]=(()=>{

// ESM copy of the user's klein_fixes/js/diseminer-engine.js (klein_tools_contact_model_v15): only the CommonJS export/require lines changed.
"use strict";
/**
 * ============================================================
 * DISEMINER — Distributional Semantics Inference Maker
 * ============================================================
 *
 * Original (Klein, Lieman, Lindstrom 1968):
 * "A system capable of learning distribution classes of lexical items
 * through processing of text, and using distributional criteria to answer
 * questions that are broader than the context of the text processed."
 *
 * Core Algorithm: Warshall Transitive Closure
 * M = T* + T* × I
 * Where T = transitive links, I = intransitive links, T* = transitive closure
 *
 * Modern: Vector embeddings + graph neural networks + sparse matrix ops
 */
class DISEMINER {
    constructor() {
        this.stemDictionary = new Map();
        this.transitiveMatrix = new Map();
        this.intransitiveMatrix = new Map();
        this.mergedMatrix = new Map();
        this.vectorIndex = new Map();
        this.inferenceWeights = new Map();
    }
    /**
     * Warshall Transitive Closure Algorithm (1962)
     *
     * Klein's implementation: "For each stem, form all paths of length two
     * passing through the stem, counting paths formed previously as paths
     * of length one."
     *
     * Time complexity: O(n³) worst case, O(n²) for sparse matrices
     * Space complexity: O(n²)
     */
    computeClosure() {
        const stems = Array.from(this.stemDictionary.keys());
        const n = stems.length;
        // Initialize T* (transitive closure) from T
        const tStar = new Map();
        for (const [i, row] of this.transitiveMatrix) {
            tStar.set(i, new Map(row));
        }
        // Warshall algorithm
        for (const k of stems) {
            for (const i of stems) {
                if (!tStar.get(i)?.get(k))
                    continue; // Optimization: skip if no path i→k
                for (const j of stems) {
                    if (!tStar.get(k)?.get(j))
                        continue; // Optimization: skip if no path k→j
                    // Path i→k→j exists, so path i→j exists
                    const currentPath = tStar.get(i).get(j) || 0;
                    const throughK = tStar.get(i).get(k) * tStar.get(k).get(j);
                    // Use max (boolean OR) for closure
                    tStar.get(i).set(j, Math.max(currentPath, throughK));
                }
            }
        }
        // M = T* + T* × I (Klein's formula)
        this.mergedMatrix = new Map();
        for (const i of stems) {
            const row = new Map();
            for (const j of stems) {
                // Direct transitive path
                const directPath = tStar.get(i)?.get(j) || 0;
                // Transitive path with final intransitive link
                let intransitivePath = 0;
                for (const k of stems) {
                    const tPath = tStar.get(i)?.get(k) || 0;
                    const iLink = this.intransitiveMatrix.get(k)?.get(j) || 0;
                    intransitivePath = Math.max(intransitivePath, tPath * iLink);
                }
                // M[i][j] = direct OR intransitive
                row.set(j, Math.max(directPath, intransitivePath));
            }
            this.mergedMatrix.set(i, row);
        }
        // Store T* for future reference
        this.transitiveMatrix = tStar;
    }
    /**
     * Process text to learn distributional patterns
     * Klein: "The parsing routine provides as output a collection of stem links"
     */
    processText(text, parseResult) {
        for (const link of parseResult.dependencyLinks) {
            // Add to stem dictionary
            if (!this.stemDictionary.has(link.from)) {
                this.stemDictionary.set(link.from, {
                    stem: link.from,
                    posTriples: [],
                    dependencyLinks: [],
                    semanticEmbedding: this.computeEmbedding(link.from)
                });
            }
            if (!this.stemDictionary.has(link.to)) {
                this.stemDictionary.set(link.to, {
                    stem: link.to,
                    posTriples: [],
                    dependencyLinks: [],
                    semanticEmbedding: this.computeEmbedding(link.to)
                });
            }
            // Add dependency link
            this.stemDictionary.get(link.from).dependencyLinks.push(link);
            // Add to appropriate matrix
            if (link.isTransitive) {
                this.addToMatrix(this.transitiveMatrix, link.from, link.to, link.frequency);
            }
            else {
                this.addToMatrix(this.intransitiveMatrix, link.from, link.to, link.frequency);
            }
        }
        // Recompute closure after learning
        this.computeClosure();
    }
    addToMatrix(matrix, from, to, weight) {
        if (!matrix.has(from)) {
            matrix.set(from, new Map());
        }
        const row = matrix.get(from);
        row.set(to, Math.max(row.get(to) || 0, weight));
    }
    /**
     * Answer semantic plausibility questions
     * Klein: "Is it possible that...?"
     *
     * Uses distributional criteria to infer semantic plausibility.
     * If the vocabulary and dependency relations in one text are included
     * in the dependency relations of another, then the meaning of one
     * is included in the other.
     */
    infer(query) {
        switch (query.type) {
            case 'plausibility':
                return this.inferPlausibility(query);
            case 'boolean':
                return this.inferBoolean(query);
            case 'listing':
                return this.inferListing(query);
            case 'analogy':
                return this.inferAnalogy(query);
            default:
                return {
                    plausible: false,
                    confidence: 0,
                    path: [],
                    semanticDistance: Infinity,
                    alternativePaths: [],
                    anomalyFlag: false
                };
        }
    }
    inferPlausibility(query) {
        // Find path in merged matrix
        const subject = query.subject;
        const object = query.object;
        const directPath = this.mergedMatrix.get(subject)?.get(object) || 0;
        if (directPath > 0) {
            // Direct path exists
            return {
                plausible: true,
                confidence: directPath,
                path: this.reconstructPath(subject, object),
                semanticDistance: 1,
                alternativePaths: [],
                anomalyFlag: false
            };
        }
        // Try indirect paths via semantic similarity
        const subjectEntry = this.stemDictionary.get(subject);
        const objectEntry = this.stemDictionary.get(object);
        if (subjectEntry && objectEntry) {
            const similarity = subjectEntry.semanticEmbedding.cosineSimilarity(objectEntry.semanticEmbedding);
            // Klein: "If the vocabulary and dependency relations in one text are
            // included in the dependency relations of another, then the meaning
            // of one is included in the other"
            if (similarity > 0.5) {
                return {
                    plausible: true,
                    confidence: similarity * 0.7, // Reduced confidence for analogical inference
                    path: [],
                    semanticDistance: 1 - similarity,
                    alternativePaths: [],
                    anomalyFlag: similarity > 0.9 // High similarity might indicate anomaly
                };
            }
        }
        // No plausible inference
        return {
            plausible: false,
            confidence: 0,
            path: [],
            semanticDistance: Infinity,
            alternativePaths: [],
            anomalyFlag: false
        };
    }
    inferBoolean(query) {
        // Boolean: AND/OR/NOT of conditions
        const result = this.inferPlausibility(query);
        if (query.constraints) {
            // Check constraints
            for (const constraint of query.constraints) {
                const constraintResult = this.inferPlausibility({
                    type: 'plausibility',
                    subject: constraint
                });
                if (!constraintResult.plausible) {
                    return {
                        ...result,
                        plausible: false,
                        confidence: result.confidence * 0.3
                    };
                }
            }
        }
        return result;
    }
    inferListing(query) {
        // "Who [What V1 (and) V2 (and) ... Vn]"
        // Return list of items matching the pattern
        const results = [];
        for (const [stem, entry] of this.stemDictionary) {
            // Check if stem matches query pattern
            const matches = this.matchesPattern(stem, query);
            if (matches) {
                results.push({
                    plausible: true,
                    confidence: matches,
                    path: entry.dependencyLinks,
                    semanticDistance: 0,
                    alternativePaths: [],
                    anomalyFlag: false
                });
            }
        }
        return results.sort((a, b) => b.confidence - a.confidence);
    }
    inferAnalogy(query) {
        // Klein 1999/2002: Boolean group analogical reasoning
        // ATO: Analogical Transformation Operator
        const source = query.subject;
        const target = query.object;
        // Compute feature vectors
        const sourceFeatures = this.extractFeatures(source);
        const targetFeatures = this.extractFeatures(target);
        // Klein-4 group operation: *ab (strong equivalence)
        const transformation = this.xorVectors(sourceFeatures, targetFeatures);
        // Apply to find analog
        const analogFeatures = this.applyTransformation(sourceFeatures, transformation);
        // Find closest match in dictionary
        let bestMatch = null;
        let bestScore = -1;
        for (const [stem, entry] of this.stemDictionary) {
            const stemFeatures = this.extractFeatures(stem);
            const score = this.cosineSimilarity(analogFeatures, stemFeatures);
            if (score > bestScore) {
                bestScore = score;
                bestMatch = stem;
            }
        }
        return {
            plausible: bestScore > 0.5,
            confidence: bestScore,
            path: bestMatch ? this.reconstructPath(source, bestMatch) : [],
            semanticDistance: 1 - bestScore,
            alternativePaths: [],
            anomalyFlag: false
        };
    }
    // Helper methods
    reconstructPath(from, to) {
        // BFS to reconstruct actual path
        const visited = new Set();
        const queue = [
            { node: from, path: [] }
        ];
        while (queue.length > 0) {
            const { node, path } = queue.shift();
            if (node === to)
                return path;
            if (visited.has(node))
                continue;
            visited.add(node);
            const entry = this.stemDictionary.get(node);
            if (!entry)
                continue;
            for (const link of entry.dependencyLinks) {
                queue.push({
                    node: link.to,
                    path: [...path, link]
                });
            }
        }
        return [];
    }
    computeEmbedding(stem) {
        // Modern: Use pre-trained embeddings or compute from context
        // For now, return a random embedding (would be replaced with actual model)
        const dim = 128;
        const data = new Float32Array(dim);
        for (let i = 0; i < dim; i++) {
            data[i] = (Math.random() - 0.5) * 2;
        }
        return {
            data,
            dimension: dim,
            add: (other) => this.computeEmbedding(stem), // Placeholder
            dot: (other) => 0, // Placeholder
            normalize: () => this.computeEmbedding(stem), // Placeholder
            cosineSimilarity: (other) => {
                let dot = 0;
                let normA = 0;
                let normB = 0;
                for (let i = 0; i < dim; i++) {
                    dot += data[i] * other.data[i];
                    normA += data[i] * data[i];
                    normB += other.data[i] * other.data[i];
                }
                return dot / (Math.sqrt(normA) * Math.sqrt(normB) + 1e-8);
            }
        };
    }
    extractFeatures(stem) {
        // Extract Boolean feature vector from stem's distribution
        const entry = this.stemDictionary.get(stem);
        if (!entry)
            return [];
        // Use dependency patterns as features
        const features = [];
        for (const link of entry.dependencyLinks) {
            features.push(link.isTransitive ? 1 : 0);
            features.push(link.frequency);
        }
        return features;
    }
    xorVectors(a, b) {
        const maxLen = Math.max(a.length, b.length);
        const result = [];
        for (let i = 0; i < maxLen; i++) {
            result.push((a[i] || 0) !== (b[i] || 0) ? 1 : 0);
        }
        return result;
    }
    applyTransformation(features, transform) {
        // Klein-4: *a*ab = b (self-inverse property)
        return this.xorVectors(features, transform);
    }
    cosineSimilarity(a, b) {
        let dot = 0;
        let normA = 0;
        let normB = 0;
        const maxLen = Math.max(a.length, b.length);
        for (let i = 0; i < maxLen; i++) {
            const ai = a[i] || 0;
            const bi = b[i] || 0;
            dot += ai * bi;
            normA += ai * ai;
            normB += bi * bi;
        }
        return dot / (Math.sqrt(normA) * Math.sqrt(normB) + 1e-8);
    }
    matchesPattern(stem, query) {
        // Check if stem matches query constraints
        // Returns confidence score (0 = no match, >0 = match with confidence)
        const entry = this.stemDictionary.get(stem);
        if (!entry)
            return 0;
        // Check if stem has required relations
        if (query.relation) {
            const hasRelation = entry.dependencyLinks.some(l => l.relation === query.relation);
            if (!hasRelation)
                return 0;
        }
        // Compute match confidence based on distribution overlap
        return entry.dependencyLinks.length / 10; // Normalize
    }
}



return {get ["DISEMINER"](){return DISEMINER}};
})();
// MODULE vendor_v64/vendor/klein-js/diseminer-engine.fixed.js
__mods["vendor_v64/vendor/klein-js/diseminer-engine.fixed.js"]=(()=>{
const diseminer_engine_1=__mods["vendor_v64/vendor/klein-js/diseminer-engine.js"];
// ESM copy of the user's klein_fixes/js/diseminer-engine.fixed.js (klein_tools_contact_model_v15): only the CommonJS export/require lines changed.
"use strict";
/**
 * diseminer-engine.fixed.ts : your DISEMINER, corrected to the 1968 paper, as a SUBCLASS.
 * diseminer-engine.ts is untouched; this file imports it and overrides two things.
 *
 *  1. computeClosure(): the paper's merged matrix M holds every transitive path, every transitive path with a
 *     final intransitive link, AND every single intransitive link (formula (1): the last link is "t or i" for any
 *     path of two or more nodes). The original left the single intransitive links out.
 *  2. infer({type:'plausibility'}): the 1968 system answers from M only. The original also says "plausible"
 *     when two stems' embeddings are similar (> 0.5) with no dependency path. strictPlausibility (default true)
 *     answers from M only; set it false to get the original behaviour back.
 *
 * Added, from the paper:  allLinksTrue(pairs)  (questions: every dependency pair must be in M, else the missing
 * ones are listed) and  riddle(stems, nouns)  (the intersection of the sets {t : stem -> t in M}).
 * Verified against the paper and against klein_diseminer.py: see klein_fixes/parity_test.js.
 */

class DISEMINERFixed extends diseminer_engine_1.DISEMINER {
    constructor() {
        super(...arguments);
        this.strictPlausibility = true;
    }
    computeClosure() {
        super.computeClosure();
        for (const [i, row] of this.intransitiveMatrix) {
            if (!this.mergedMatrix.has(i))
                this.mergedMatrix.set(i, new Map());
            const m = this.mergedMatrix.get(i);
            for (const [j, w] of row)
                m.set(j, Math.max(m.get(j) || 0, w));
        }
    }
    inLinked(x, y) {
        return (this.mergedMatrix.get(x)?.get(y) || 0) > 0;
    }
    allLinksTrue(pairs) {
        const missing = pairs.filter(([x, y]) => !this.inLinked(x, y));
        return { possible: missing.length === 0, missing };
    }
    riddle(stems, nouns) {
        // note: the original merged matrix stores a 0 for every stem pair with no link, so only weights above 0 count
        const sets = stems.map(s => new Set([...(this.mergedMatrix.get(s) || new Map()).entries()].filter(([, w]) => w > 0).map(([t]) => t)));
        if (!sets.length)
            return [];
        return [...sets[0]].filter(t => sets.every(s => s.has(t)) && nouns.has(t)).sort();
    }
    infer(query) {
        if (this.strictPlausibility && query.type === 'plausibility') {
            const ok = this.inLinked(query.subject, query.object);
            return { plausible: ok, confidence: ok ? 1 : 0, path: [], semanticDistance: ok ? 1 : Infinity, alternativePaths: [], anomalyFlag: false };
        }
        return super.infer(query);
    }
}



return {get ["DISEMINERFixed"](){return DISEMINERFixed}};
})();
// MODULE vendor_v64/messy_world.js
__mods["vendor_v64/messy_world.js"]=(()=>{
const DISEMINERFixed=__mods["vendor_v64/vendor/klein-js/diseminer-engine.fixed.js"]["DISEMINERFixed"];
// messy_world.js — MESSY as the world the swarm lives in (layer 1: pure JS, no neural).
// Uses the user's MESSY kernel (vendor/messy-kernel/kernel.js, "Synthia/MESSY experimental kernel v0.1", from
// Appelbaum's 1976 manual: semantic triples, scheduled rule groups, seeded probabilistic firing, look-ahead on a copy).
// Every swarm tick the units are written into the kernel as facts, then the kernel's own clock ticks:
//   uN address "<planetary.dimension.gate.line.color.tone.base…>"   (opaque, the user's order, kernel never interprets it)
//   uN gate G · uN line L · uN dimension D · uN kind K · uN face F · uN alive true|false
//   uA bonded uB   (visible bonds only; removed bonds are NEGated, so the history keeps them)
// Klein tools (or anyone) add rule groups to `world.k`; they fire against the live network. Look-ahead never touches it.
// DISEMINER (vendor/klein-js, the user's DISEMINERFixed: 27/27 questions, 9/9 riddles vs the 1968 paper) reads the
// world: every live triple s-p-o becomes a dependency link s→o, so "what can relate to what" is learned from the world.


const { Kernel } = globalThis.SynthiaMessyKernel;
const ADDR = ["planetary", "dimension", "gate", "line", "color", "tone", "base", "degree", "minute", "second", "arc", "zodiac", "house"];
const id = u => "u" + u.id;

class MessyWorld {
  constructor(seed = 23) { this.k = new Kernel(seed); this.bonds = new Set(); this.D = new DISEMINERFixed(); this.fed = 0; }
  addressOf(u) { return ADDR.map(k => u.address?.[k] ?? "").join("."); }
  /** write the swarm into the world as facts */
  sync(S) {
    const k = this.k, now = new Set();
    for (const u of S.units) {
      const n = id(u); k.node(n, { kind: u.kind }); const a = this.addressOf(u); if (k.nodes[n].meta.address !== a) k.setAddress(n, a);
      for (const [p, v] of [["gate", u.address?.gate], ["line", u.address?.line], ["dimension", u.address?.dimension], ["kind", u.kind], ["face", u.face?.name], ["alive", !u.broken]])
        if (v !== undefined && v !== null && !Object.is(k.query({ s: n, p })[0]?.o, v)) k.set(n, p, v);   // only real changes go into history
      if (!u.broken) for (const e of u.bonds ?? []) if (e.visible) { const o = S.units[e.a === u.id ? e.b : e.a]; if (o && !o.broken) now.add(n < id(o) ? n + "|" + id(o) : id(o) + "|" + n); }
    }
    for (const b of now) if (!this.bonds.has(b)) { const [a, c] = b.split("|"); k.assert(a, "bonded", c); }
    for (const b of this.bonds) if (!now.has(b)) { const [a, c] = b.split("|"); k.neg(a, "bonded", c); }
    this.bonds = now; return this;
  }
  /** one world step: sync, then MESSY's own clock (its rule groups fire on the live network) */
  tick(S) { this.sync(S); return this.k.tick(); }
  query(pattern) { return this.k.query(pattern); }
  ask(patterns, where) { return this.k.solutions(patterns, where); }
  /** what would happen in n steps, on a copy — the real world is not touched */
  lookAhead(n = 3) { return this.k.lookAhead(n); }
  /** DISEMINER reads the world: live triples (object is a name) → dependency links */
  readWorld() {
    const links = this.k.active().filter(t => typeof t.o === "string" || typeof t.o === "number")
      .map(t => ({ from: String(t.s), to: String(t.o), relation: t.p, isTransitive: t.p === "bonded", frequency: 1 }));
    if (!links.length) return 0;
    this.D.processText("world@" + this.k.clock, { dependencyLinks: links, tokens: [], posTags: [] }); this.fed += links.length; return links.length;
  }
  /** what DISEMINER has learned can follow from x (its merged matrix, weight > 0) */
  related(x) { return [...(this.D.mergedMatrix?.get(String(x)) ?? new Map()).entries()].filter(([, w]) => w > 0).sort((a, b) => b[1] - a[1]); }
  export() { return this.k.toJSON(); }
}

return {get ["MessyWorld"](){return MessyWorld}};
})();
// MODULE vendor_r65/address.js
__mods["vendor_r65/address.js"]=(()=>{

// address.js — the exact thirteen-field address and the Human Design connection laws,
// ported 1:1 from hd_swarm.py so the JS swarm is the same organism as the trained one.
// planetary.dimension.gate.line.color.tone.base.degree.minute.second.arc.zodiac.house
const ADDRESS_FIELDS = ["planetary", "dimension", "gate", "line", "color", "tone", "base",
  "degree", "minute", "second", "arc", "zodiac", "house"];

// Five contextual dimensions; Base 1..5 -> dimension and wh-question (Ra, Colors book p.40)
const DIMENSIONS = [
  { name: "Movement", base: 1, wh: "Where" }, { name: "Evolution", base: 2, wh: "What" },
  { name: "Being", base: 3, wh: "When" }, { name: "Design", base: 4, wh: "Why" }, { name: "Space", base: 5, wh: "Who" }];
const BODIES = ["Sun", "Earth", "Moon", "NorthNode", "SouthNode", "Mercury", "Venus", "Mars", "Jupiter",
  "Saturn", "Uranus", "Neptune", "Pluto"];
const SIGNS = ["Aries", "Taurus", "Gemini", "Cancer", "Leo", "Virgo", "Libra", "Scorpio", "Sagittarius",
  "Capricorn", "Aquarius", "Pisces"];

const TABLE = "1 G 8|2 G 14|3 Sacral 60|4 Ajna 63|5 Sacral 15|6 SolarPlexus 59|7 G 31|8 Throat 1|9 Sacral 52|10 G 20,34,57|11 Ajna 56|12 Throat 22|13 G 33|14 Sacral 2|15 G 5|16 Throat 48|17 Ajna 62|18 Spleen 58|19 Root 49|20 Throat 10,34,57|21 Heart 45|22 SolarPlexus 12|23 Throat 43|24 Ajna 61|25 G 51|26 Heart 44|27 Sacral 50|28 Spleen 38|29 Sacral 46|30 SolarPlexus 41|31 Throat 7|32 Spleen 54|33 Throat 13|34 Sacral 10,20,57|35 Throat 36|36 SolarPlexus 35|37 SolarPlexus 40|38 Root 28|39 Root 55|40 Heart 37|41 Root 30|42 Sacral 53|43 Ajna 23|44 Spleen 26|45 Throat 21|46 G 29|47 Ajna 64|48 Spleen 16|49 SolarPlexus 19|50 Spleen 27|51 Heart 25|52 Root 9|53 Root 42|54 Root 32|55 SolarPlexus 39|56 Throat 11|57 Spleen 10,20,34|58 Root 18|59 Sacral 6|60 Root 3|61 Head 24|62 Throat 17|63 Head 4|64 Head 47";
const CENTER = {}, PARTNERS = {};
for (const it of TABLE.split("|")) { const [g, c, p] = it.split(" "); CENTER[+g] = c; PARTNERS[+g] = new Set(p.split(",").map(Number)); }
const WHEEL = [41, 19, 13, 49, 30, 55, 37, 63, 22, 36, 25, 17, 21, 51, 42, 3, 27, 24, 2, 23, 8, 20, 16, 35, 45, 12, 15,
  52, 39, 53, 62, 56, 31, 33, 7, 4, 29, 59, 40, 64, 47, 6, 46, 18, 48, 57, 32, 50, 28, 44, 1, 43, 14, 34, 9, 5, 26, 11, 10,
  58, 38, 54, 61, 60];
const WHEEL_START = 302.0;
const CENTERS = ["Head", "Ajna", "Throat", "G", "Heart", "Sacral", "Spleen", "SolarPlexus", "Root"];

/** Full 13-field address of a body at a longitude. Ascendant (optional) gives equal houses. */
function addressOf(bodyIndex, lon, ascendant = null) {
  const off = (((lon - WHEEL_START) % 360) + 360) % 360, k = Math.floor(off / 5.625), f = (off - k * 5.625) / 5.625;
  const gate = WHEEL[k], line = Math.floor(f * 6) + 1, color = Math.floor(f * 36) % 6 + 1,
    tone = Math.floor(f * 216) % 6 + 1, base = Math.floor(f * 1080) % 5 + 1;
  const L = ((lon % 360) + 360) % 360, inSign = L % 30, degree = Math.floor(inSign);
  const minute = Math.floor((inSign - degree) * 60), secF = ((inSign - degree) * 60 - minute) * 60, second = Math.floor(secF);
  const house = ascendant === null ? null : Math.floor((((L - ascendant) % 360) + 360) % 360 / 30) + 1;
  return { planetary: BODIES[bodyIndex % 13], dimension: DIMENSIONS[base - 1].name, gate, line, color, tone, base,
           degree, minute, second, arc: Math.floor((secF - second) * 100), zodiac: SIGNS[Math.floor(L / 30)], house,
           side: bodyIndex < 13 ? "Personality" : "Design", longitude: L };
}
function formatAddress(a) { return ADDRESS_FIELDS.map(k => a[k] ?? "").join("."); }
function parseAddress(s) {
  const p = s.split("."); if (p.length !== 13) throw new Error("address must have 13 fields");
  const o = {}; ADDRESS_FIELDS.forEach((k, i) => { o[k] = /^\d+$/.test(p[i]) ? +p[i] : p[i]; }); return o;
}

/** No-skip match law: gate lines up (same/harmonic), then line->color->tone->base consecutively, +-1 level shift. */
function matchDepth(a, b) {
  if (!(a.gate === b.gate || PARTNERS[a.gate].has(b.gate))) return 0;
  const A = [a.gate, a.line, a.color, a.tone, a.base], B = [b.gate, b.line, b.color, b.tone, b.base]; let best = 0;
  for (const s of [0, 1, -1]) { let run = 0;
    for (let k = 1; k <= 4; k++) { const j = k + s; if (j >= 1 && j <= 4 && A[k] === B[j]) run++; else break; }
    best = Math.max(best, run); }
  return 1 + best;
}
function arc(a, b) { const d = Math.abs(a - b) % 360; return Math.min(d, 360 - d) / 5.625; }

/** Type by rule from defined channels. */
const TYPES = ["Reflector", "Projector", "Manifestor", "Generator", "Manifesting Generator"];
function hdType(gates) {
  const gs = new Set(gates), adj = {};
  for (const a of gs) for (const b of PARTNERS[a]) if (gs.has(b) && a < b) {
    (adj[CENTER[a]] ??= new Set()).add(CENTER[b]); (adj[CENTER[b]] ??= new Set()).add(CENTER[a]); }
  if (!Object.keys(adj).length) return 0;
  const seen = new Set(["Throat"]), st = ["Throat"];
  while (st.length) for (const c of adj[st.pop()] ?? []) if (!seen.has(c)) { seen.add(c); st.push(c); }
  const mt = "Throat" in adj && ["Sacral", "Heart", "SolarPlexus", "Root"].some(m => seen.has(m));
  return "Sacral" in adj ? (mt ? 4 : 3) : (mt ? 2 : 1);
}

return {get ["ADDRESS_FIELDS"](){return ADDRESS_FIELDS},get ["DIMENSIONS"](){return DIMENSIONS},get ["BODIES"](){return BODIES},get ["CENTER"](){return CENTER},get ["PARTNERS"](){return PARTNERS},get ["WHEEL"](){return WHEEL},get ["WHEEL_START"](){return WHEEL_START},get ["CENTERS"](){return CENTERS},get ["addressOf"](){return addressOf},get ["formatAddress"](){return formatAddress},get ["parseAddress"](){return parseAddress},get ["matchDepth"](){return matchDepth},get ["arc"](){return arc},get ["TYPES"](){return TYPES},get ["hdType"](){return hdType}};
})();
// MODULE dimensions.mjs
__mods["dimensions.mjs"]=(()=>{
const WHEEL=__mods["vendor_r65/address.js"]["WHEEL"];
// dimensions.mjs — each dimension arranges the same 13-field address in its own shape (Dec 5 2026).
// Source: the four pages you sent (Crystals and Monopole p.5, Macro/Micro table p.115, "One. Being..." list,
// Dimension/Nature/Basic Component table). The pages are STRUCTURE: they say what a dimension does.
// The VOCABULARY that moves through it is the address: dimension, planet, zodiac, gate, line, color, tone,
// base, degree, minute, second, arc second, house.
//
// Rules (nothing is a lookup table of results; every shape is computed):
//   LAYERS   a dimension's layer count = the number of distinct terms in its chain ("X is Y is Z ...").
//            Being's chain has "Matter is" (Matter -> Matter): a hold, no new term, so Being comes out at 5.
//   SHAPE    Movement  stacked   — one column, each layer feeds the next (the crystals stacked on one line).
//            Evolution sideways  — every layer is a pair side by side, read across (macro beside micro).
//            Being     sequence  — five layers in one numbered line; the hold layer repeats the one before it.
//            Design    ternary   — layers of three (-, 0, +); its walk is the Tzolk'in.
//            Space     UNRESOLVED — no page given for its shape yet; it keeps the plain order (marked, not invented).
//   ORDER    two levels: the dimension sets the shape, then the gate's place in that dimension's walk rotates
//            the field order inside it. Walk = the gate wheel; Design's walk = the Tzolk'in (13 x 20).


// the order you gave, Dec 5: dimension planet zodiac gate line color tone base degree minute second arc house
const FIELDS = ["dimension", "planetary", "zodiac", "gate", "line", "color", "tone", "base",
  "degree", "minute", "second", "arc", "house"];

// chains as written on the pages (structure, copied as is)
const CHAINS = {
  Movement: "Movement is Energy. Energy is Creation. Creation is Seeing. Seeing is Landscape. Landscape is Environment.",
  Evolution: "Evolution is Gravity. Gravity is Memory. Memory is Taste. Taste is Love. Love is Light.",
  Being: "Being is Matter. Matter is. Matter is Touch. Touch is Sex. Sex is Survival.",
  Design: "Design is Structure. Structure is Progress. Progress is Smelt. Smelling is Life. Life is Art.",
  Space: "Space is Form. Form is Illusion. Illusion is Hearing. Hearing is Music. Music is Freedom.",
};
const SHAPE = { Movement: "stacked", Evolution: "sideways", Being: "sequence", Design: "ternary", Space: "unresolved" };

/** Walk a chain: each "is" step either brings a new term or holds (X is. / X is X). */
function walkChain(text) {
  const steps = [], terms = [];
  const norm = w => w.toLowerCase().replace(/ing$/, "").replace(/t$/, ""); // Smelt / Smelling = one term
  for (const s of text.split(".").map(x => x.trim()).filter(Boolean)) {
    const [from, to] = s.split(/\s+is\s*/).map(x => (x ?? "").trim());
    if (!terms.length) terms.push(from);
    const isNew = to && !terms.some(t => norm(t) === norm(to));
    steps.push({ from, to: to || from, hold: !isNew });
    if (isNew) terms.push(to);
  }
  return { steps, terms, layers: terms.length };
}

/** Where a gate sits in a dimension's own walk. */
function placeInWalk(dim, gate, t = 0) {
  const k = WHEEL.indexOf(gate);
  if (dim === "Design") return { tone: (k + t) % 13 + 1, sign: (k + t) % 20 + 1, k: (k + t) % 260 }; // Tzolk'in
  return { k };
}

const rotate = (a, n) => a.map((_, i) => a[(i + n) % a.length]);

/** Arrange one address in its dimension's shape. Returns layers of field names (with values). */
function arrange(address, dim = address.dimension, t = 0) {
  const chain = walkChain(CHAINS[dim]), place = placeInWalk(dim, address.gate, t);
  const order = rotate(FIELDS, place.k % FIELDS.length);             // level 2: the gate reorders inside
  const cell = f => ({ field: f, value: address[f] ?? null });
  const shape = SHAPE[dim], n = chain.layers;
  let layers;
  if (shape === "stacked") {                                         // one column, n layers, fields fill top to bottom
    layers = Array.from({ length: n }, (_, i) => order.filter((_, j) => j % n === i).map(cell));
  } else if (shape === "sideways") {                                 // n layers, each a pair: left | right
    layers = Array.from({ length: n }, (_, i) => {
      const row = order.filter((_, j) => j % n === i);
      return { left: row.filter((_, j) => j % 2 === 0).map(cell), right: row.filter((_, j) => j % 2 === 1).map(cell) };
    });
  } else if (shape === "sequence") {                                 // Being: one line, the hold repeats the layer before
    const flat = Array.from({ length: n }, (_, i) => order.filter((_, j) => j % n === i).map(cell));
    layers = []; let li = 0;
    for (const s of chain.steps) layers.push(s.hold ? { hold: true, of: li } : flat[li++] ?? []);
    if (li < n) layers.push(flat[li]);
  } else if (shape === "ternary") {                                  // groups of three: -, 0, +
    layers = [];
    for (let i = 0; i < order.length; i += 3) {
      const [m, z, p] = order.slice(i, i + 3).map(cell);
      layers.push({ "-": m ?? null, "0": z ?? null, "+": p ?? null });
    }
  } else layers = [order.map(cell)];                                 // Space: unresolved, plain order
  return { dimension: dim, shape, layers: n, chainTerms: chain.terms, place, arranged: layers, order };
}

/** Same address read through every dimension, so they can be compared. */
const throughAll = (address, t = 0) => Object.fromEntries(Object.keys(CHAINS).map(d => [d, arrange(address, d, t)]));
const UNRESOLVED = ["Space: its shape (no page for it yet)", "Being: which 5 of the 13 fields — here they fill by order"];

return {get ["FIELDS"](){return FIELDS},get ["CHAINS"](){return CHAINS},get ["walkChain"](){return walkChain},get ["placeInWalk"](){return placeInWalk},get ["arrange"](){return arrange},get ["throughAll"](){return throughAll},get ["UNRESOLVED"](){return UNRESOLVED}};
})();
// MODULE swarm_live.mjs
__mods["swarm_live.mjs"]=(()=>{
const P=__mods["primitives.mjs"]["P"];
const call=__mods["primitives.mjs"]["call"];
const cmp=__mods["hexternary.mjs"]["cmp"];
const MessyWorld=__mods["vendor_v64/messy_world.js"]["MessyWorld"];
const addressOf=__mods["vendor_r65/address.js"]["addressOf"];
const WHEEL_START=__mods["vendor_r65/address.js"]["WHEEL_START"];
const arrange=__mods["dimensions.mjs"]["arrange"];
// swarm_live.mjs — stage 1: the FUNCTION layer of the autonomous swarm (Dec 5 2026).
// Runs on its own, tick by tick, with no outside input. Built from the user's pieces, brought in as they are:
//   primitives.mjs            — every unit holds one primitive (46 tested ones, language + music)
//   hexternary.mjs  cmp/mul   — ternary meeting: + pull, 0 contact, - push (Klein Table 2 sign multiplication)
//   vendor_v64/messy_world.js — MESSY as the world the swarm lives in (v64, unchanged): units + bonds become facts
// Rules, each one tick:
//   1 ACTIVATE  Tzolk'in: two wheels turning together, 13 and 20, neither influencing the other. A unit sits at
//               (tone, sign) by its place in the swarm; it fires when today's tone OR today's sign is its own.
//   2 ACT       a fired unit runs its primitive on its own material (its test inputs, taken in turn).
//   3 MEET      fired units meet in order of firing. a meets b: b runs on a's output.
//               runs and gives something new -> + (pull); gives back the same thing -> 0 (contact); fails -> - (push).
//   4 BOND      a pull between the same two kinds, repeated BOND_AT times, makes a bond (a then b).
//   5 GROW      a bond is tried as a new tool "a>b". THE GATE (fixed): kept only if it runs on every test input
//               (at least 2), its outputs are new (no existing primitive gives the same outputs on those inputs —
//               AmpliCI's rule: new only if the existing parts cannot explain it), and it is not identity.
//               Also: a's output must have the shape b takes (measured from b's own test inputs), and no
//               output may be empty. A kept tool becomes a primitive and new units can hold it (recursive: tools of tools).
//   6 SPLIT     a group (units joined by bonds) splits on a real difference that divides it (PacBio phaser rule):
//               the dimension its members sit in; both parts must reach the minimum size. Splits form a tree.
//   7 FEEL      per tick: valence = (pull - push) / meets, arousal = fired / units, control = runs ok / runs tried.
//   8 WORLD     everything is written into MESSY as facts; MESSY's own clock ticks.
//   BACK BUTTON every change is logged with its undo; undo(n) steps back one change at a time.
// Each unit's address: body = i mod 13, place = an equal share of the wheel per starting unit (grown units continue
// with the same step); every other field, dimension included, follows by the user's address.js. Chosen, not sourced (marked): BOND_AT = 3, MIN_GROUP = 2, unit count = one per primitive.




  // each dimension arranges the address in its own shape  // each unit's own 13-field ontological address

const DIMS = ["Movement", "Evolution", "Being", "Design", "Space"];
const BOND_AT = 3, MIN_GROUP = 2;                                  // chosen
const sig = v => { try { return JSON.stringify(v); } catch { return "?"; } };

class LiveSwarm {
  constructor({ seed = 23 } = {}) {
    this.lastActivity = []; this.t = 0; this.units = []; this.log = []; this.born = []; this.feel = []; this.splits = [];
    this.pairCount = new Map(); this.bondsByKind = new Set();
    this.world = new MessyWorld(seed);
    this.localPrimitives = new Map();
    const kinds = [...P.values()].filter(p => !p.async && p.probes.length && p.probes.every(([i]) => typeof i !== "function"));
    this.wheelStep = 360 / kinds.length;                                   // each starting unit gets an equal share of the wheel
    kinds.forEach(p => this._addUnit(p.name, false));
  }
  primitive(name) { return this.localPrimitives.get(name) ?? P.get(name); }
  callPrimitive(name, x) { const p = this.primitive(name); if (!p) throw new Error("no primitive " + name); return p.run(x, (name, value) => this.callPrimitive(name, value)); }
  // ---------- back button
  _do(label, fwd, back) { fwd(); this.log.push({ t: this.t, label, back }); }
  undo(n = 1) { for (let i = 0; i < n && this.log.length; i++) this.log.pop().back(); }

  _addUnit(prim, logged = true) {
    const i = this.units.length;
    const u = { id: i, kind: prim, tone: i % 13 + 1, sign: i % 20 + 1, address: addressOf(i % 13, WHEEL_START + i * this.wheelStep), /* equal shares of the wheel */ bonds: [], k: 0, out: undefined };
    u.shape = arrange(u.address);                                         // its dimension's own shape + the gate's reorder
    const fwd = () => this.units.push(u), back = () => this.units.splice(this.units.indexOf(u), 1);
    logged ? this._do("unit " + prim, fwd, back) : fwd();
    return u;
  }
  today() { return { tone: this.t % 13 + 1, sign: this.t % 20 + 1 }; }

  step() {
    const day = this.today(), fired = this.units.filter(u => u.tone === day.tone || u.sign === day.sign);
    let tried = 0, ok = 0, pull = 0, push = 0, contact = 0;
    const activity = [];
    // 2 ACT
    for (const u of fired) {
      const probes = this.primitive(u.kind)?.probes ?? []; if (!probes.length) continue;
      tried++; try { u.out = this.callPrimitive(u.kind, probes[u.k++ % probes.length][0]); ok++; activity.push({id:u.id,ok:true}); } catch { u.out = undefined; activity.push({id:u.id,ok:false}); }
    }
    // 3 MEET (in order of firing)
    for (let i = 0; i + 1 < fired.length; i++) {
      const a = fired[i], b = fired[i + 1]; if (a.out === undefined || a.kind === b.kind) continue;
      let m; try { const r = this.callPrimitive(b.kind, a.out); m = sig(r) === sig(a.out) ? 0 : 1; } catch { m = -1; }
      m > 0 ? pull++ : m < 0 ? push++ : contact++;
      if (m > 0) this._pull(a, b);
    }
    const meets = pull + push + contact;
    this.feel.push({ t: this.t, valence: meets ? (pull - push) / meets : 0, arousal: fired.length / this.units.length, control: tried ? ok / tried : 1 });
    this._split();
    this.world.tick({ units: this.units.map(u => ({ ...u, bonds: u.bonds.map(e => ({ ...e, visible: true })) })) });
    this.lastActivity = activity;
    this.t++;
    return { day, fired: fired.length, pull, push, contact };
  }
  // 4 BOND + 5 GROW
  _pull(a, b) {
    const key = a.kind + ">" + b.kind, n = (this.pairCount.get(key) ?? 0) + 1;
    this._do("count " + key, () => this.pairCount.set(key, n), () => this.pairCount.set(key, n - 1));
    if (n === BOND_AT && !this.bondsByKind.has(key)) {
      const e = { a: a.id, b: b.id };
      this._do("bond " + key, () => { this.bondsByKind.add(key); a.bonds.push(e); b.bonds.push(e); },
        () => { this.bondsByKind.delete(key); a.bonds.splice(a.bonds.indexOf(e), 1); b.bonds.splice(b.bonds.indexOf(e), 1); });
      this._grow(a.kind, b.kind);
    }
  }
  gate(aKind, bKind) {
    const inputs = (this.primitive(aKind)?.probes ?? []).map(([i]) => i);
    if (inputs.length < 2) return { keep: false, why: "fewer than 2 test inputs" };
    // fit: what a gives must have the shape b actually takes (measured from b's own test inputs)
    const shape = v => v === null ? "null" : Array.isArray(v) ? "array" : typeof v;
    const takes = new Set((this.primitive(bKind)?.probes ?? []).map(([i]) => shape(i)));
    let mids; try { mids = inputs.map(x => this.callPrimitive(aKind, x)); } catch { return { keep: false, why: "a does not run on every input" }; }
    if (!mids.every(m => takes.has(shape(m)))) return { keep: false, why: "a's output does not fit what b takes" };
    let outs; try { outs = inputs.map(x => this.callPrimitive(bKind, this.callPrimitive(aKind, x))); } catch (e) { return { keep: false, why: "does not run on every input" }; }
    if (outs.some(o => o === null || o === undefined || Number.isNaN(o))) return { keep: false, why: "gives no value" };
    const s = sig(outs);
    if (s === sig(inputs)) return { keep: false, why: "identity" };
    for (const p of [...P.values(), ...this.localPrimitives.values()]) {
      if (p.async) continue; let o; try { o = sig(inputs.map(x => this.callPrimitive(p.name, x))); } catch { continue; }
      if (o === s) return { keep: false, why: "already explained by " + p.name };
    }
    return { keep: true, inputs, outs };
  }
  _grow(aKind, bKind) {
    const name = aKind + ">" + bKind, g = this.gate(aKind, bKind);
    this.born.push({ t: this.t, name, ...g, inputs: undefined, outs: undefined });
    if (!g.keep || this.primitive(name)) return;
    const prim = { name, source: "grown by the swarm at t=" + this.t, run: x => this.callPrimitive(bKind, this.callPrimitive(aKind, x)), probes: g.inputs.map((x, i) => [x, g.outs[i]]) };
    this._do("grow " + name, () => this.localPrimitives.set(name, prim), () => this.localPrimitives.delete(name));
    this._addUnit(name);                                               // a unit can now hold the new tool
  }
  // 6 SPLIT (groups = units joined by bonds)
  groups() {
    const seen = new Set(), out = [];
    for (const u of this.units) {
      if (seen.has(u.id) || !u.bonds.length) continue;
      const g = [], q = [u]; seen.add(u.id);
      while (q.length) { const x = q.pop(); g.push(x); for (const e of x.bonds) { const o = this.units.find(v => v.id === (e.a === x.id ? e.b : e.a)); if (o && !seen.has(o.id)) { seen.add(o.id); q.push(o); } } }
      out.push(g);
    }
    return out;
  }
  _split() {
    for (const g of this.groups()) {
      const key = g.map(u => u.id).sort((a, b) => a - b).join(","); if (this.splits.some(s => s.group === key)) continue;
      for (const d of DIMS) {
        const has = g.filter(u => u.address.dimension === d), rest = g.filter(u => u.address.dimension !== d);
        if (has.length >= MIN_GROUP && rest.length >= MIN_GROUP) {
          const rec = { t: this.t, group: key, on: "dimension=" + d, parts: [has.map(u => u.id), rest.map(u => u.id)] };
          this._do("split " + key, () => this.splits.push(rec), () => this.splits.splice(this.splits.indexOf(rec), 1));
          break;
        }
      }
    }
  }
  run(ticks) { for (let i = 0; i < ticks; i++) this.step(); return this; }
  report() {
    const kept = this.born.filter(b => b.keep), f = this.feel.at(-1) ?? {};
    return { ticks: this.t, units: this.units.length, bonds: this.bondsByKind.size, toolsGrown: kept.map(b => b.name),
      rejected: this.born.filter(b => !b.keep).map(b => `${b.name}: ${b.why}`), groups: this.groups().length, splits: this.splits.length,
      feeling: f, worldFacts: this.world.k.active().length, changesLogged: this.log.length };
  }
}

return {get ["DIMS"](){return DIMS},get ["LiveSwarm"](){return LiveSwarm}};
})();
__mods["vendor_r65/lexicon.json"]={default:{"source":"Consciousness Causal Graph Construction Specification (user's Drive doc) + two companion docs + Rave I'Ching Line Companion (384 line keynotes)","gates":{"1":{"gate":1,"name":"The Creative","archetype":"Self-Expression / Originality","base":1,"anchor":"Creation","zodiac":"Scorpio","house":8,"meanings":"Transcendence, Sex, Death/Regeneration","center":"G Center","biology":"Liver","lines":{"1":"Creation","2":"Love","3":"Energy","4":"Alone","5":"Attracting","6":"Self-expression"},"keynotes":{"1":"Creation is independent of will","2":"Love is light","3":"The energy to sustain creative work","4":"Aloneness as the medium of creativity","5":"Attracting society with creation","6":"Objectivity"}},"2":{"gate":2,"name":"The Receptive","archetype":"Direction / Receptivity","base":1,"anchor":"Landscape","zodiac":"Taurus","house":2,"meanings":"Materialism, Practicality, Inertia","center":"G Center","biology":"Liver","lines":{"1":"Intuition","2":"Genius","3":"Patience","4":"Secretiveness","5":"Intelligent Application","6":"Fixation"},"keynotes":{"1":"Intuition","2":"Genius","3":"Patience","4":"Secretiveness","5":"Intelligent application","6":"Fixation"},"linePositions":{"1":"13°15'00\" – 14°11'15\" Taurus","2":"14°11'15\" – 15°07'30\" Taurus","3":"15°07'30\" – 16°03'45\" Taurus","4":"16°03'45\" – 17°00'00\" Taurus","5":"17°00'00\" – 17°56'15\" Taurus","6":"17°56'15\" – 18°52'30\" Taurus"}},"3":{"gate":3,"name":"Difficulty at Beginning","archetype":"Ordering / Mutation","base":4,"anchor":"Structure","zodiac":"Taurus","house":2,"meanings":"Desire/Will, Impulse, Materialism","center":"Sacral","biology":"Ovaries/Testes","lines":{"1":"Synthesis","2":"Immaturity","3":"Survival","4":"Charisma","5":"Victimization","6":"Surrender"},"keynotes":{"1":"Synthesis","2":"Immaturity","3":"Survival","4":"Charisma","5":"Victimization","6":"Surrender"},"linePositions":{"1":"26°22'30\" – 27°18'45\" Aries","2":"27°18'45\" – 28°15'00\" Aries","3":"28°15'00\" – 29°11'15\" Aries","4":"29°11'15\" Aries – 00°07'30\" Taurus","5":"00°07'30\" – 01°03'45\" Taurus","6":"01°03'45\" – 02°00'00\" Taurus"}},"4":{"gate":4,"name":"Youthful Folly","archetype":"Formulization / Logic","base":2,"anchor":"Memory","zodiac":"Leo","house":5,"meanings":"Self-expression, Pleasure, Authority","center":"Ajna","biology":"Pituitary Glands","lines":{"1":"Pleasure","2":"Acceptance","3":"Irresponsibility","4":"The Liar","5":"Seduction","6":"Excess"},"keynotes":{"1":"Pleasure","2":"Acceptance","3":"Irresponsibility","4":"The Liar","5":"Seduction","6":"Excess"},"linePositions":{"1":"18°52'30\" – 19°48'45\" Leo","2":"19°48'45\" – 20°45'00\" Leo","3":"20°45'00\" – 21°41'15\" Leo","4":"21°41'15\" – 22°37'30\" Leo","5":"22°37'30\" – 23°33'45\" Leo","6":"23°33'45\" – 24°30'00\" Leo"}},"5":{"gate":5,"name":"Waiting","archetype":"Rhythms / Natural Timing","base":5,"anchor":"Rhythm / Timing","zodiac":"Sagittarius","house":9,"meanings":"Philosophy, Religion, Idealism","center":"Sacral","biology":"Ovaries/Testes","lines":{"1":"Perseverance","2":"Inner Peace","3":"Compulsiveness","4":"The Hunter","5":"Joy","6":"Yielding"},"keynotes":{"1":"Perseverance","2":"Inner Peace","3":"Compulsiveness","4":"The Hunter","5":"Joy","6":"Yielding"}},"6":{"gate":6,"name":"Friction","archetype":"Friction / Boundaries","base":3,"anchor":"Sex / Survival","zodiac":"Virgo","house":6,"meanings":"Mental Detail, Service, Judgment","center":"Solar Plexus","biology":"Kidney/Pancreas","lines":{"1":"Retreat","2":"The Guerrilla","3":"Allegiance","4":"Triumph","5":"Arbitration","6":"The Peacemaker"},"keynotes":{"1":"Retreat","2":"The Guerilla","3":"Allegiance","4":"Triumph","5":"Arbitration","6":"The Peacemaker"},"linePositions":{"1":"22°37'30\" – 23°33'45\" Virgo","2":"23°33'45\" – 24°30'00\" Virgo","3":"24°30'00\" – 25°26'15\" Virgo","4":"25°26'15\" – 26°22'30\" Virgo","5":"26°22'30\" – 27°18'45\" Virgo","6":"27°18'45\" – 28°15'00\" Virgo"}},"7":{"gate":7,"name":"The Army","archetype":"Direction of the Collective","base":1,"anchor":"Orientation","zodiac":"Leo","house":5,"meanings":"Self-expression, Pleasure, Authority","center":"G Center","biology":"Liver","lines":{"1":"Authoritarian","2":"The Democrat","3":"The Anarchist","4":"The Abdicator","5":"The General","6":"The Administrator"},"keynotes":{"1":"The Authoritarian","2":"The Democrat","3":"The Anarchist","4":"The Abdicator","5":"The General","6":"The Administrator"},"linePositions":{"1":"13°15'00\" – 14°11'15\" Leo","2":"14°11'15\" – 15°07'30\" Leo","3":"15°07'30\" – 16°03'45\" Leo","4":"16°03'45\" – 17°00'00\" Leo","5":"17°00'00\" – 17°56'15\" Leo","6":"17°56'15\" – 18°52'30\" Leo"}},"8":{"gate":8,"name":"Holding Together","archetype":"Contribution / Expression","base":1,"anchor":"Seeing","zodiac":"Taurus","house":2,"meanings":"Materialism, Changeability, Expansion","center":"Throat","biology":"Thyroid","keynotes":{"1":"Honesty","2":"Service","3":"The Phoney","4":"Respect","5":"Dharma","6":"Communion"},"lines":{"1":"Honesty","2":"Service","3":"The phoney","4":"Respect","5":"Dharma","6":"Communion"},"linePositions":{"1":"24°30'00\" – 25°26'15\" Taurus","2":"25°26'15\" – 26°22'30\" Taurus","3":"26°22'30\" – 27°18'45\" Taurus","4":"27°18'45\" – 28°15'00\" Taurus","5":"28°15'00\" – 29°11'15\" Taurus","6":"29°11'15\" Taurus – 00°07'30\" Gemini"}},"9":{"gate":9,"name":"Small Taming","archetype":"Focus / Detail","base":4,"anchor":"Structure","zodiac":"Sagittarius","house":9,"meanings":"Philosophy, Religion, Idealism","center":"Sacral","biology":"Ovaries/Testes","lines":{"1":"Sensibility","2":"Misery Loves Company","3":"The Straw","4":"Dedication","5":"Faith","6":"Gratitude"},"keynotes":{"1":"Sensibility","2":"Misery loves company","3":"The Straw that breaks the camel’s back","4":"Dedication","5":"Faith","6":"Gratitude"}},"10":{"gate":10,"name":"Treading","archetype":"Behavior / Self-Love","base":3,"anchor":"Being","zodiac":"Capricorn","house":10,"meanings":"Philosophy, Ambition, Status","center":"G Center","biology":"Liver","lines":{"1":"Modesty","2":"The Hermit","3":"The Martyr","4":"The Opportunist","5":"The Heretic","6":"The Role Model"},"keynotes":{"1":"Modesty","2":"The Hermit","3":"The Martyr","4":"The Opportunist","5":"The Heretic","6":"The Role Model"}},"11":{"gate":11,"name":"Peace","archetype":"Ideas / Harmony","base":5,"anchor":"Illusion / Form","zodiac":"Sagittarius","house":9,"meanings":"Philosophy, Religion, Idealism","center":"Ajna","biology":"Pituitary Glands","lines":{"1":"Attunement","2":"Rigour","3":"The Realist","4":"The Teacher","5":"The Philanthropist","6":"Adaptability"},"keynotes":{"1":"Attunement","2":"Rigor","3":"The Realist","4":"The Teacher","5":"The Philanthropist","6":"Adaptability"}},"12":{"gate":12,"name":"Standstill","archetype":"Caution / Articulation","base":5,"anchor":"Hearing / Music","zodiac":"Gemini","house":3,"meanings":"Changeability, Duality, Expansion","center":"Throat","biology":"Thyroid","keynotes":{"1":"The Monk","2":"Purification","3":"Confession","4":"The Prophet","5":"The Pragmatist","6":"Metamorphosis"},"lines":{"1":"The Monk","2":"Purification","3":"Confession","4":"The Prophet","5":"The Pragmatist","6":"Metamorphosis"},"linePositions":{"1":"22°37'30\" – 23°33'45\" Gemini","2":"23°33'45\" – 24°30'00\" Gemini","3":"24°30'00\" – 25°26'15\" Gemini","4":"25°26'15\" – 26°22'30\" Gemini","5":"26°22'30\" – 27°18'45\" Gemini","6":"27°18'45\" – 28°15'00\" Gemini"}},"13":{"gate":13,"name":"The Listener","archetype":"Listening / Memory","base":2,"anchor":"Memory","zodiac":"Aquarius","house":11,"meanings":"Science, Humanitarianism, Music","center":"G Center","biology":"Liver","lines":{"1":"Empathy","2":"Bigotry","3":"Pessimism","4":"Fatigue","5":"The Savior","6":"Optimism"},"keynotes":{"1":"Empathy","2":"Bigotry","3":"Pessimism","4":"Fatigue","5":"The Savior","6":"The Optimist"}},"14":{"gate":14,"name":"Possessions in Great Measure","archetype":"Power Skills / Resources","base":4,"anchor":"Progress","zodiac":"Sagittarius","house":9,"meanings":"Transcendence, Philosophy, Idealism","center":"Sacral","biology":"Ovaries/Testes","lines":{"1":"Money","2":"Management","3":"Service","4":"Security","5":"Arrogance","6":"Humility"},"keynotes":{"1":"Money isn’t everything"}},"15":{"gate":15,"name":"Modesty","archetype":"Extremes / Rhythm","base":5,"anchor":"Rhythm","zodiac":"Gemini","house":3,"meanings":"Changeability, Sensitivity, Home/Family","center":"G Center","biology":"Liver","lines":{"1":"Duty","2":"Influence","3":"Ego inflation","4":"The Wallflower","5":"Sensitivity","6":"Self-defense"},"linePositions":{"1":"28°15'00\" – 29°11'15\" Gemini","2":"29°11'15\" Gemini – 00°07'30\" Cancer","3":"00°07'30\" – 01°03'45\" Cancer","4":"01°03'45\" – 02°00'00\" Cancer","5":"02°00'00\" – 02°56'15\" Cancer","6":"02°56'15\" – 03°52'30\" Cancer"}},"16":{"gate":16,"name":"Enthusiasm","archetype":"Selectivity / Skill","base":5,"anchor":"Music / Expression","zodiac":"Aries","house":1,"meanings":"Changeability, Duality, Expansion","center":"Throat","biology":"Thyroid","lines":{"1":"Delusion","2":"The Cynic","3":"Independence","4":"The leader","5":"The Grinch","6":"Gullibility"},"linePositions":{"1":"05°45'00\" – 06°41'15\" Gemini","2":"06°41'15\" – 07°37'30\" Gemini","3":"07°37'30\" – 08°33'45\" Gemini","4":"08°33'45\" – 09°30'00\" Gemini","5":"09°30'00\" – 10°26'15\" Gemini","6":"10°26'15\" – 11°22'30\" Gemini"}},"17":{"gate":17,"name":"Following","archetype":"Opinions / Future Vision","base":2,"anchor":"Gravity","zodiac":"Aries","house":1,"meanings":"Desire, Will, Impulse/Courage","center":"Ajna","biology":"Pituitary Glands","lines":{"1":"Openness","2":"Discrimination","3":"Understanding","4":"Personnel Manager","5":"No man is an island","6":"Bodhisattva"},"linePositions":{"1":"03°52'30\" – 04°48'45\" Aries","2":"04°48'45\" – 05°45'00\" Aries","3":"05°45'00\" – 06°41'15\" Aries","4":"06°41'15\" – 07°37'30\" Aries","5":"07°37'30\" – 08°33'45\" Aries","6":"08°33'45\" – 09°30'00\" Aries"}},"18":{"gate":18,"name":"Work on Spoilt","archetype":"Correction / Editing","base":4,"anchor":"Structure / Decay","zodiac":"Libra","house":7,"meanings":"Comparison, Appreciation, Evaluation","center":"Splenic","biology":"Spleen/Lymph","lines":{"1":"Conservatism","2":"Terminal disease","3":"The zealot","4":"The incompetent","5":"Therapy","6":"Buddhahood"},"linePositions":{"1":"03°52'30\" – 04°48'45\" Libra","2":"04°48'45\" – 05°45'00\" Libra","3":"05°45'00\" – 06°41'15\" Libra","4":"06°41'15\" – 07°37'30\" Libra","5":"07°37'30\" – 08°33'45\" Libra","6":"08°33'45\" – 09°30'00\" Libra"}},"19":{"gate":19,"name":"Approach","archetype":"Wanting / Synthesis","base":3,"anchor":"Touch","zodiac":"Aquarius","house":11,"meanings":"Science, Humanitarianism, Music","center":"Root","biology":"Adrenal Glands","lines":{"1":"Interdependence","2":"Service","3":"Dedication","4":"Teamwork","5":"Sacrifice","6":"Recluse"}},"20":{"gate":20,"name":"Contemplation","archetype":"Presence / Now","base":1,"anchor":"Environment","zodiac":"Gemini","house":3,"meanings":"Changeability, Duality, Expansion","center":"Throat","biology":"Thyroid","lines":{"1":"Superficiality","2":"The dogmatist","3":"Self-awareness","4":"Application","5":"Realism","6":"Wisdom"},"linePositions":{"1":"00°07'30\" – 01°03'45\" Gemini","2":"01°03'45\" – 02°00'00\" Gemini","3":"02°00'00\" – 02°56'15\" Gemini","4":"02°56'15\" – 03°52'30\" Gemini","5":"03°52'30\" – 04°48'45\" Gemini","6":"04°48'45\" – 05°45'00\" Gemini"}},"21":{"gate":21,"name":"Biting Through","archetype":"Control / Authority","base":4,"anchor":"Structure","zodiac":"Aries","house":1,"meanings":"Desire, Will, Impulse/Courage","center":"Heart (Ego)","biology":"Thymus Gland","lines":{"1":"Warning","2":"Might is right","3":"Powerlessness","4":"Strategy","5":"Objectivity","6":"Chaos"},"keynotes":{"1":"Warning","2":"Might is right","3":"Powerlessness","5":"Objectivity","6":"Chaos"},"linePositions":{"1":"09°30'00\" – 10°26'15\" Aries","2":"10°26'15\" – 11°22'30\" Aries","3":"11°22'30\" – 12°18'45\" Aries","4":"12°18'45\" – 13°15'00\" Aries","5":"13°15'00\" – 14°11'15\" Aries","6":"14°11'15\" – 15°07'30\" Aries"}},"22":{"gate":22,"name":"Grace","archetype":"Openness / Emotional Art","base":5,"anchor":"Music / Form","zodiac":"Pisces","house":12,"meanings":"Openness, Devotion, Conflict","center":"Solar Plexus","biology":"Kidney/Pancreas","lines":{"1":"Second Best","2":"Charm","3":"The Enchanter","4":"Sensitivity","5":"Directness","6":"Maturity"}},"23":{"gate":23,"name":"Splitting Apart","archetype":"Assimilation / Clarity","base":2,"anchor":"Light","zodiac":"Taurus","house":2,"meanings":"Materialism, Practicality, Inertia","center":"Throat","biology":"Thyroid","lines":{"1":"Proselytization","2":"Self-defense","3":"Individuality","4":"Fragmentation","5":"Assimilation","6":"Fusion"},"linePositions":{"1":"18°52'30\" – 19°48'45\" Taurus","2":"19°48'45\" – 20°45'00\" Taurus","3":"20°45'00\" – 21°41'15\" Taurus","4":"21°41'15\" – 22°37'30\" Taurus","5":"22°37'30\" – 23°33'45\" Taurus","6":"23°33'45\" – 24°30'00\" Taurus"}},"24":{"gate":24,"name":"Returning","archetype":"Rationalization / Memory","base":2,"anchor":"Memory","zodiac":"Taurus","house":2,"meanings":"Materialism, Practicality, Inertia","center":"Ajna","biology":"Pituitary Glands","lines":{"1":"The Sin of Omission","2":"Recognition","3":"The Addict","4":"The Hermit","5":"Confession","6":"The Gift Horse"},"linePositions":{"1":"07°37'30\" – 08°33'45\" Taurus","2":"08°33'45\" – 09°30'00\" Taurus","3":"09°30'00\" – 10°26'15\" Taurus","4":"10°26'15\" – 11°22'30\" Taurus","5":"11°22'30\" – 12°18'45\" Taurus","6":"12°18'45\" – 13°15'00\" Taurus"}},"25":{"gate":25,"name":"Innocence","archetype":"Spirit / Universal Love","base":2,"anchor":"Love","zodiac":"Aries","house":1,"meanings":"Openness, Desire/Will, Courage","center":"G Center","biology":"Liver","harmonic":"51","lines":{"1":"Selflessness","2":"The Existentialist","3":"Sensibility","4":"Survival","5":"Recuperation","6":"Ignorance"},"linePositions":{"1":"28°15'00\" – 29°11'15\" Pisces","2":"29°11'15\" Pisces – 00°07'30\" Aries","3":"00°07'30\" – 01°03'45\" Aries","4":"01°03'45\" – 02°00'00\" Aries","5":"02°00'00\" – 02°56'15\" Aries","6":"02°56'15\" – 03°52'30\" Aries"}},"26":{"gate":26,"name":"Taming Power of Great","archetype":"Egoist / Trickster","base":4,"anchor":"Life / Art","zodiac":"Sagittarius","house":9,"meanings":"Philosophy, Religion, Idealism","center":"Heart (Ego)","biology":"Thymus Gland","harmonic":"44","lines":{"1":"A Bird in the Hand","2":"The Lessons","3":"Influence","4":"Memory","5":"Adaptability","6":"Authority"}},"27":{"gate":27,"name":"Nourishment","archetype":"Caring / Preservation","base":3,"anchor":"Survival","zodiac":"Aries","house":1,"meanings":"Materialism, Practicality, Inertia","center":"Sacral","biology":"Ovaries/Testes","harmonic":"50","lines":{"1":"Selfishness","2":"Self-sufficiency","3":"Greed","4":"Generosity","5":"The Executor","6":"Wariness"},"keynotes":{"1":"Selfishness"},"linePositions":{"1":"02°00'00\" – 02°56'15\" Taurus","2":"02°56'15\" – 03°52'30\" Taurus","3":"03°52'30\" – 04°48'45\" Taurus","4":"04°48'45\" – 05°45'00\" Taurus","5":"05°45'00\" – 06°41'15\" Taurus","6":"06°41'15\" – 07°37'30\" Taurus"}},"28":{"gate":28,"name":"Great Preponderance","archetype":"Struggle / Purpose","base":3,"anchor":"Survival","zodiac":"Scorpio","house":8,"meanings":"Transcendence, Sex, Death/Regeneration","center":"Splenic","biology":"Spleen/Lymph","harmonic":"38","lines":{"1":"Preparation","2":"Shaking hands","3":"Adventurism","4":"Holding on","5":"Treachery","6":"Blaze of glory"},"linePositions":{"1":"02°00'00\" – 02°56'15\" Scorpio","2":"02°56'15\" – 03°52'30\" Scorpio","3":"03°52'30\" – 04°48'45\" Scorpio","4":"04°48'45\" – 05°45'00\" Scorpio","5":"05°45'00\" – 06°41'15\" Scorpio","6":"06°41'15\" – 07°37'30\" Scorpio"}},"29":{"gate":29,"name":"The Abysmal","archetype":"Commitment / Perseverance","base":3,"anchor":"Matter","zodiac":"Virgo","house":6,"meanings":"Self-expression, Service, Judgment","center":"Sacral","biology":"Ovaries/Testes","harmonic":"46","lines":{"1":"The Draftee","2":"Assessment","3":"Evaluation","4":"Directness","5":"Overreach","6":"Confusion"},"linePositions":{"1":"24°30'00\" – 25°26'15\" Leo","2":"25°26'15\" – 26°22'30\" Leo","3":"26°22'30\" – 27°18'45\" Leo","4":"27°18'45\" – 28°15'00\" Leo","5":"28°15'00\" – 29°11'15\" Leo","6":"29°11'15\" Leo – 00°07'30\" Virgo"}},"30":{"gate":30,"name":"Clinging Fire","archetype":"Passion / Desires","base":5,"anchor":"Fantasy / Form","zodiac":"Aquarius","house":11,"meanings":"Science, Openness, Devotion","center":"Solar Plexus","biology":"Kidney/Pancreas","harmonic":"41","lines":{"1":"Composure","2":"Pragmatism","3":"Resignation","4":"Burnout","5":"Irony","6":"Enforcement"}},"31":{"gate":31,"name":"Leading","archetype":"Influence / Voice","base":1,"anchor":"Orientation","zodiac":"Virgo","house":6,"meanings":"Self-expression, Pleasure, Authority","center":"Throat","biology":"Thyroid","harmonic":"7","lines":{"1":"Manifestation","2":"Arrogance","3":"Selectivity","4":"Intent","5":"Self-righteousness","6":"Application"},"keynotes":{"1":"Manifestation","2":"Arrogance","3":"Selectivity","4":"Intent","5":"Self-righteousness","6":"Application"},"linePositions":{"1":"02°00'00\" – 02°56'15\" Leo","2":"02°56'15\" – 03°52'30\" Leo","3":"03°52'30\" – 04°48'45\" Leo","4":"04°48'45\" – 05°45'00\" Leo","5":"05°45'00\" – 06°41'15\" Leo","6":"06°41'15\" – 07°37'30\" Leo"}},"32":{"gate":32,"name":"Duration","archetype":"Continuity / Preservation","base":4,"anchor":"Continuity","zodiac":"Libra","house":7,"meanings":"Comparison, Appreciation, Evaluation","center":"Splenic","biology":"Spleen/Lymph","harmonic":"54","lines":{"1":"Conservation","2":"Restraint","3":"Lack of continuity","4":"Right is might","5":"Flexibility","6":"Tranquility"},"linePositions":{"1":"20°45'00\" – 21°41'15\" Libra","2":"21°41'15\" – 22°37'30\" Libra","3":"22°37'30\" – 23°33'45\" Libra","4":"23°33'45\" – 24°30'00\" Libra","5":"24°30'00\" – 25°26'15\" Libra","6":"25°26'15\" – 26°22'30\" Libra"}},"33":{"gate":33,"name":"Retreat","archetype":"Retrospect / Privacy","base":2,"anchor":"Memory","zodiac":"Leo","house":5,"meanings":"Self-expression, Pleasure, Authority","center":"Throat","biology":"Thyroid","harmonic":"13","lines":{"1":"Avoidance","2":"Surrender","3":"Spirit","4":"Dignity","5":"Timing","6":"Disassociation"},"linePositions":{"1":"07°37'30\" – 08°33'45\" Leo","2":"08°33'45\" – 09°30'00\" Leo","3":"09°30'00\" – 10°26'15\" Leo","4":"10°26'15\" – 11°22'30\" Leo","5":"11°22'30\" – 12°18'45\" Leo","6":"12°18'45\" – 13°15'00\" Leo"}},"34":{"gate":34,"name":"Power of Great","archetype":"Power / Pure Force","base":3,"anchor":"Matter / Body","zodiac":"Sagittarius","house":9,"meanings":"Philosophy, Religion, Idealism","center":"Sacral","biology":"Ovaries/Testes","harmonic":"10/20/57","lines":{"1":"The Bully","2":"Momentum","3":"Machismo","4":"Triumph","5":"Annihilation","6":"Common Sense"},"lineSources":{"1":"user's page image: Rave I'Ching (pdfcoffee scan, page 79/126), Gate 34 The Power of the Great","2":"user's page image: Rave I'Ching (pdfcoffee scan, page 79/126), Gate 34 The Power of the Great","3":"user's page image: Rave I'Ching (pdfcoffee scan, page 79/126), Gate 34 The Power of the Great","4":"user's page image: Rave I'Ching (pdfcoffee scan, page 79/126), Gate 34 The Power of the Great","5":"user's page image: Rave I'Ching (pdfcoffee scan, page 79/126), Gate 34 The Power of the Great","6":"user's page image: Rave I'Ching (pdfcoffee scan, page 79/126), Gate 34 The Power of the Great"},"linePositions":{"1":"00°07'30\" – 01°03'45\" Sagittarius","2":"01°03'45\" – 02°00'00\" Sagittarius","3":"02°00'00\" – 02°56'15\" Sagittarius","4":"02°56'15\" – 03°52'30\" Sagittarius","5":"03°52'30\" – 04°48'45\" Sagittarius","6":"04°48'45\" – 05°45'00\" Sagittarius"},"lineExaltations":{"1":"Saturn exalted, Pluto detriment","2":"Mars exalted, Venus detriment","3":"Saturn exalted","4":"Pluto exalted, Mars detriment","5":"Mars exalted, Moon detriment","6":"Earth exalted, Jupiter detriment"}},"35":{"gate":35,"name":"Progress","archetype":"Change / Experience","base":4,"anchor":"Progress","zodiac":"Gemini","house":3,"meanings":"Changeability, Duality, Expansion","center":"Throat","biology":"Thyroid","harmonic":"36","lines":{"1":"Humility","2":"Creative block","3":"Collaboration","4":"Hunger","5":"Altruism","6":"Rectification"},"linePositions":{"1":"11°22'30\" – 12°18'45\" Gemini","2":"12°18'45\" – 13°15'00\" Gemini","3":"13°15'00\" – 14°11'15\" Gemini","4":"14°11'15\" – 15°07'30\" Gemini","5":"15°07'30\" – 16°03'45\" Gemini","6":"16°03'45\" – 17°00'00\" Gemini"}},"36":{"gate":36,"name":"Darkening of Light","archetype":"Crisis / Humanity","base":5,"anchor":"Illusion","zodiac":"Pisces","house":12,"meanings":"Openness, Devotion, Conflict","center":"Solar Plexus","biology":"Kidney/Pancreas","harmonic":"35","lines":{"1":"Resistance","2":"Support","3":"Transition","4":"Espionage","5":"The Underground","6":"Justice"}},"37":{"gate":37,"name":"Family","archetype":"Friendship / Community","base":3,"anchor":"Touch","zodiac":"Pisces","house":12,"meanings":"Openness, Devotion, Conflict","center":"Solar Plexus","biology":"Kidney/Pancreas","harmonic":"40","lines":{"1":"Mother/Father","2":"Responsibility","3":"Discipline","4":"Leadership","5":"Love","6":"Purpose"}},"38":{"gate":38,"name":"Opposition","archetype":"Fighter / Integrity","base":3,"anchor":"Survival","zodiac":"Capricorn","house":10,"meanings":"Ambition, Government, Status","center":"Root","biology":"Adrenal Glands","harmonic":"28","lines":{"1":"Qualification","2":"Politeness","3":"Alliance","4":"Investigation","5":"Alienation","6":"The Misunderstood"}},"39":{"gate":39,"name":"Obstruction","archetype":"Provocation / Energy","base":1,"anchor":"Energy","zodiac":"Cancer","house":4,"meanings":"Receptivity, Sensitivity, Home/Family","center":"Root","biology":"Adrenal Glands","harmonic":"55","lines":{"1":"Disengagement","2":"Confrontation","3":"Responsibility","4":"Temperance","5":"Single-mindedness","6":"The Troubleshooter"},"linePositions":{"1":"09°30'00\" – 10°26'15\" Cancer","2":"10°26'15\" – 11°22'30\" Cancer","3":"11°22'30\" – 12°18'45\" Cancer","4":"12°18'45\" – 13°15'00\" Cancer","5":"13°15'00\" – 14°11'15\" Cancer","6":"14°11'15\" – 15°07'30\" Cancer"}},"40":{"gate":40,"name":"Deliverance","archetype":"Aloneness / Willingness","base":4,"anchor":"Ego / Structure","zodiac":"Virgo","house":6,"meanings":"Mental Detail, Service, Judgment","center":"Heart (Ego)","biology":"Thymus Gland","harmonic":"37","lines":{"1":"Recuperation","2":"Resoluteness","3":"Humility","4":"Organization","5":"Rigidity","6":"Decapitation"},"linePositions":{"1":"05°45'00\" – 06°41'15\" Virgo","2":"06°41'15\" – 07°37'30\" Virgo","3":"07°37'30\" – 08°33'45\" Virgo","4":"08°33'45\" – 09°30'00\" Virgo","5":"09°30'00\" – 10°26'15\" Virgo","6":"10°26'15\" – 11°22'30\" Virgo"}},"41":{"gate":41,"name":"Decrease","archetype":"Contraction / Fantasy","base":5,"anchor":"Fantasy","zodiac":"Aquarius","house":11,"meanings":"Science, Humanitarianism, Music","center":"Root","biology":"Adrenal Glands","harmonic":"30","lines":{"1":"Reasonableness","2":"Caution","3":"Efficiency","4":"Correction","5":"Vicariousness","6":"Contemplation"}},"42":{"gate":42,"name":"Increase","archetype":"Growth / Completion","base":4,"anchor":"Growth","zodiac":"Aries","house":1,"meanings":"Desire, Will, Impulse/Courage","center":"Sacral","biology":"Ovaries/Testes","harmonic":"53","lines":{"1":"Diversification","2":"Identification","3":"Trial and error","4":"The middle man","5":"Self-actualization","6":"Nurturing"},"linePositions":{"1":"20°45'00\" – 21°41'15\" Aries","2":"21°41'15\" – 22°37'30\" Aries","3":"22°37'30\" – 23°33'45\" Aries","4":"23°33'45\" – 24°30'00\" Aries","5":"24°30'00\" – 25°26'15\" Aries","6":"25°26'15\" – 26°22'30\" Aries"}},"43":{"gate":43,"name":"Insight","archetype":"Breakthrough / Insight","base":2,"anchor":"Light","zodiac":"Taurus","house":2,"meanings":"Transcendence, Sex, Death/Regeneration","center":"Ajna","biology":"Pituitary Glands","harmonic":"23","lines":{"1":"Patience","2":"Dedication","3":"Expediency","4":"The Mind","5":"Progression","6":"Breakthrough"}},"44":{"gate":44,"name":"Coming to Meet","archetype":"Alertness / Patterns","base":4,"anchor":"Smell / Structure","zodiac":"Scorpio","house":8,"meanings":"Transcendence, Sex, Death/Regeneration","center":"Splenic","biology":"Spleen/Lymph","harmonic":"26","lines":{"1":"Conditions","2":"Management","3":"Interference","4":"Honesty","5":"Manipulation","6":"Aloofness"},"linePositions":{"1":"07°37'30\" – 08°33'45\" Scorpio","2":"08°33'45\" – 09°30'00\" Scorpio","3":"09°30'00\" – 10°26'15\" Scorpio","4":"10°26'15\" – 11°22'30\" Scorpio","5":"11°22'30\" – 12°18'45\" Scorpio","6":"12°18'45\" – 13°15'00\" Scorpio"}},"45":{"gate":45,"name":"Gathering Together","archetype":"Gatherer / Dominance","base":4,"anchor":"Manifestation","zodiac":"Gemini","house":3,"meanings":"Changeability, Duality, Expansion","center":"Throat","biology":"Thyroid","harmonic":"21","lines":{"1":"Canvassing","2":"Consensus","3":"Exclusion","4":"Direction","5":"Leadership","6":"Reconsideration"},"linePositions":{"1":"17°00'00\" – 17°56'15\" Gemini","2":"17°56'15\" – 18°52'30\" Gemini","3":"18°52'30\" – 19°48'45\" Gemini","4":"19°48'45\" – 20°45'00\" Gemini","5":"20°45'00\" – 21°41'15\" Gemini","6":"21°41'15\" – 22°37'30\" Gemini"}},"46":{"gate":46,"name":"Pushing Upward","archetype":"Determination / Body","base":3,"anchor":"Biology / Body","zodiac":"Virgo","house":6,"meanings":"Service, Comparison, Appreciation","center":"G Center","biology":"Liver","harmonic":"29","lines":{"1":"Being Discovered","2":"The Prima Donna","3":"Projection","4":"Impact","5":"Pacing","6":"Integrity"},"linePositions":{"1":"28°15'00\" – 29°11'15\" Virgo","2":"29°11'15\" Virgo – 00°07'30\" Libra","3":"00°07'30\" – 01°03'45\" Libra","4":"01°03'45\" – 02°00'00\" Libra","5":"02°00'00\" – 02°56'15\" Libra","6":"02°56'15\" – 03°52'30\" Libra"}},"47":{"gate":47,"name":"Oppression","archetype":"Realization / Mind","base":2,"anchor":"Memory","zodiac":"Virgo","house":6,"meanings":"Mental Detail, Service, Judgment","center":"Ajna","biology":"Pituitary Glands","harmonic":"64","lines":{"1":"Taking Stock","2":"Ambition","3":"Self-oppression","4":"Repression","5":"The Saint","6":"Futility"},"linePositions":{"1":"17°00'00\" – 17°56'15\" Virgo","2":"17°56'15\" – 18°52'30\" Virgo","3":"18°52'30\" – 19°48'45\" Virgo","4":"19°48'45\" – 20°45'00\" Virgo","5":"20°45'00\" – 21°41'15\" Virgo","6":"21°41'15\" – 22°37'30\" Virgo"}},"48":{"gate":48,"name":"The Well","archetype":"Depth / Solutions","base":4,"anchor":"Structure","zodiac":"Libra","house":7,"meanings":"Comparison, Appreciation, Evaluation","center":"Splenic","biology":"Spleen/Lymph","harmonic":"16","lines":{"1":"Insignificance","2":"Degeneracy","3":"Incommunicado","4":"Restructuring","5":"Action","6":"Self-fulfillment"},"linePositions":{"1":"09°30'00\" – 10°26'15\" Libra","2":"10°26'15\" – 11°22'30\" Libra","3":"11°22'30\" – 12°18'45\" Libra","4":"12°18'45\" – 13°15'00\" Libra","5":"13°15'00\" – 14°11'15\" Libra","6":"14°11'15\" – 15°07'30\" Libra"}},"49":{"gate":49,"name":"Revolution","archetype":"Principles / Rejection","base":3,"anchor":"Survival","zodiac":"Aquarius","house":11,"meanings":"Science, Humanitarianism, Music","center":"Solar Plexus","biology":"Kidney/Pancreas","harmonic":"19","lines":{"1":"Law","2":"The Last Resort","3":"Popularity","4":"Platform","5":"The General","6":"Liberty"}},"50":{"gate":50,"name":"The Cauldron","archetype":"Values / Responsibility","base":4,"anchor":"Structure","zodiac":"Libra","house":7,"meanings":"Appreciation, Transcendence, Sex","center":"Splenic","biology":"Spleen/Lymph","harmonic":"27","lines":{"1":"The Immigrant","2":"Determination","3":"Adaptability","4":"Corruption","5":"Consistency","6":"Leadership"},"linePositions":{"1":"26°22'30\" – 27°18'45\" Libra","2":"27°18'45\" – 28°15'00\" Libra","3":"28°15'00\" – 29°11'15\" Libra","4":"29°11'15\" Libra – 00°07'30\" Scorpio","5":"00°07'30\" – 01°03'45\" Scorpio","6":"01°03'45\" – 02°00'00\" Scorpio"}},"51":{"gate":51,"name":"The Arousing","archetype":"Shock / Initiation","base":1,"anchor":"Energy","zodiac":"Aries","house":1,"meanings":"Desire, Will, Impulse/Courage","center":"Heart (Ego)","biology":"Thymus Gland","harmonic":"25","lines":{"1":"Reference","2":"Withdrawal","3":"Adaption","4":"Limitation","5":"Symmetry","6":"Separation"},"linePositions":{"1":"15°07'30\" – 16°03'45\" Aries","2":"16°03'45\" – 17°00'00\" Aries","3":"17°00'00\" – 17°56'15\" Aries","4":"17°56'15\" – 18°52'30\" Aries","5":"18°52'30\" – 19°48'45\" Aries","6":"19°48'45\" – 20°45'00\" Aries"}},"52":{"gate":52,"name":"Keeping Still","archetype":"Stillness / Concentration","base":4,"anchor":"Structure","zodiac":"Cancer","house":4,"meanings":"Receptivity, Sensitivity, Home/Family","center":"Root","biology":"Adrenal Glands","harmonic":"9","lines":{"1":"Think before you speak","2":"Concern","3":"Controls","4":"Self-discipline","5":"Explanation","6":"Peacefulness"},"linePositions":{"1":"03°52'30\" – 04°48'45\" Cancer","2":"04°48'45\" – 05°45'00\" Cancer","3":"05°45'00\" – 06°41'15\" Cancer","4":"06°41'15\" – 07°37'30\" Cancer","5":"07°37'30\" – 08°33'45\" Cancer","6":"08°33'45\" – 09°30'00\" Cancer"}},"53":{"gate":53,"name":"Development","archetype":"Development / Beginnings","base":4,"anchor":"Progress","zodiac":"Cancer","house":4,"meanings":"Receptivity, Sensitivity, Home/Family","center":"Root","biology":"Adrenal Glands","harmonic":"42","lines":{"1":"Accumulation","2":"Momentum","3":"Practicality","4":"Assuredness","5":"Assertion","6":"Phasing"},"linePositions":{"1":"15°07'30\" – 16°03'45\" Cancer","2":"16°03'45\" – 17°00'00\" Cancer","3":"17°00'00\" – 17°56'15\" Cancer","4":"17°56'15\" – 18°52'30\" Cancer","5":"18°52'30\" – 19°48'45\" Cancer","6":"19°48'45\" – 20°45'00\" Cancer"}},"54":{"gate":54,"name":"Marrying Maiden","archetype":"Ambition / Drive","base":4,"anchor":"Manifestation","zodiac":"Capricorn","house":10,"meanings":"Ambition, Government, Status","center":"Root","biology":"Adrenal Glands","harmonic":"32","lines":{"1":"Influence","2":"Discretion","3":"Interaction","4":"Enlightenment","5":"Magnanimity","6":"Selectivity"}},"55":{"gate":55,"name":"Abundance","archetype":"Spirit / Emotional Wave","base":5,"anchor":"Music / Freedom","zodiac":"Pisces","house":12,"meanings":"Openness, Devotion, Conflict","center":"Solar Plexus","biology":"Kidney/Pancreas","harmonic":"39","lines":{"1":"Cooperation","2":"Distrust","3":"Innocence","4":"Assimilation","5":"Self-centeredness","6":"Selfishness"}},"56":{"gate":56,"name":"The Wanderer","archetype":"Stimulation / Storytelling","base":5,"anchor":"Fantasy / Illusion","zodiac":"Leo","house":5,"meanings":"Sensitivity, Self-expression, Pleasure","center":"Throat","biology":"Thyroid","harmonic":"11","lines":{"1":"Quality","2":"Linkage","3":"Alienation","4":"Expediency","5":"Attracting attention","6":"Caution"},"linePositions":{"1":"26°22'30\" – 27°18'45\" Cancer","2":"27°18'45\" – 28°15'00\" Cancer","3":"28°15'00\" – 29°11'15\" Cancer","4":"29°11'15\" Cancer – 00°07'30\" Leo","5":"00°07'30\" – 01°03'45\" Leo","6":"01°03'45\" – 02°00'00\" Leo"}},"57":{"gate":57,"name":"Gentle","archetype":"Intuitive Clarity","base":4,"anchor":"Smell","zodiac":"Libra","house":7,"meanings":"Comparison, Appreciation, Evaluation","center":"Splenic","biology":"Spleen/Lymph","harmonic":"10, 20, 34","lines":{"1":"Confusion","2":"Cleansing","3":"Acuteness","4":"The Director","5":"Progression","6":"Utilization"},"linePositions":{"1":"15°07'30\" – 16°03'45\" Libra","2":"16°03'45\" – 17°00'00\" Libra","3":"17°00'00\" – 17°56'15\" Libra","4":"17°56'15\" – 18°52'30\" Libra","5":"18°52'30\" – 19°48'45\" Libra","6":"19°48'45\" – 20°45'00\" Libra"}},"58":{"gate":58,"name":"Joyous","archetype":"Vitality / Joy","base":3,"anchor":"Biology","zodiac":"Capricorn","house":10,"meanings":"Ambition, Government, Status","center":"Root","biology":"Adrenal Glands","harmonic":"18","lines":{"1":"Love of Life","2":"Perversion","3":"Electricity","4":"Focus","5":"Defense","6":"Carried Away"}},"59":{"gate":59,"name":"Dispersion","archetype":"Intimacy / Sex","base":3,"anchor":"Sex","zodiac":"Virgo","house":6,"meanings":"Mental Detail, Service, Judgment","center":"Sacral","biology":"Ovaries/Testes","harmonic":"6","lines":{"1":"The Preemptive Strike","2":"Shyness","3":"Openness","4":"Brotherhood/Sisterhood","5":"The Femme Fatale or Casanova","6":"The One Night Stand"},"linePositions":{"1":"00°07'30\" – 01°03'45\" Virgo","2":"01°03'45\" – 02°00'00\" Virgo","3":"02°00'00\" – 02°56'15\" Virgo","4":"02°56'15\" – 03°52'30\" Virgo","5":"03°52'30\" – 04°48'45\" Virgo","6":"04°48'45\" – 05°45'00\" Virgo"}},"60":{"gate":60,"name":"Limitation","archetype":"Acceptance / Limitation","base":1,"anchor":"Limitation","zodiac":"Capricorn","house":10,"meanings":"Ambition, Science, Humanitarianism","center":"Root","biology":"Adrenal Glands","harmonic":"3","lines":{"1":"Acceptance","2":"Decisiveness","3":"Conservatism","4":"Resourcefulness","5":"Leadership","6":"Rigidity"}},"61":{"gate":61,"name":"Inner Truth","archetype":"Mystery / Truth","base":2,"anchor":"Light","zodiac":"Capricorn","house":10,"meanings":"Ambition, Government, Status","center":"Ajna","biology":"Pituitary Glands","harmonic":"24","lines":{"1":"Occult Knowledge","2":"Natural Brilliance","3":"Interdependence","4":"Research","5":"Influence","6":"Appeal"}},"62":{"gate":62,"name":"Small Preponderance","archetype":"Details / Precision","base":5,"anchor":"Form","zodiac":"Cancer","house":4,"meanings":"Receptivity, Sensitivity, Home/Family","center":"Throat","biology":"Thyroid","harmonic":"17","lines":{"1":"Routine","2":"Restraint","3":"Discovery","4":"Asceticism","5":"Metamorphosis","6":"Self-discipline"},"linePositions":{"1":"20°45'00\" – 21°41'15\" Cancer","2":"21°41'15\" – 22°37'30\" Cancer","3":"22°37'30\" – 23°33'45\" Cancer","4":"23°33'45\" – 24°30'00\" Cancer","5":"24°30'00\" – 25°26'15\" Cancer","6":"25°26'15\" – 26°22'30\" Cancer"}},"63":{"gate":63,"name":"After Completion","archetype":"Doubt / Inquiry","base":2,"anchor":"Gravity","zodiac":"Pisces","house":12,"meanings":"Openness, Devotion, Conflict","center":"Ajna","biology":"Pituitary Glands","harmonic":"4","lines":{"1":"Composure","2":"Structuring","3":"Continuance","4":"Memory","5":"Affirmation","6":"Nostalgia"}},"64":{"gate":64,"name":"Before Completion","archetype":"Confusion / Abstract","base":2,"anchor":"Memory","zodiac":"Virgo","house":6,"meanings":"Mental Detail, Service, Judgment","center":"Ajna","biology":"Pituitary Glands","harmonic":"47","lines":{"1":"Conditions","2":"Qualification","3":"Over-extension","4":"Conviction","5":"Promise","6":"Victory"},"linePositions":{"1":"11°22'30\" – 12°18'45\" Virgo","2":"12°18'45\" – 13°15'00\" Virgo","3":"13°15'00\" – 14°11'15\" Virgo","4":"14°11'15\" – 15°07'30\" Virgo","5":"15°07'30\" – 16°03'45\" Virgo","6":"16°03'45\" – 17°00'00\" Virgo"}}},"zodiac":[{"Zodiac Sign":"Aries","Modality":"Cardinal","Element":"Fire","Associated House":"House 1","Primary Environmental Domain":"Emergence / Self-Identity","Core Archetypal Keywords":"Initiative, Spark, Primordial Force, Ignition"},{"Zodiac Sign":"Taurus","Modality":"Fixed","Element":"Earth","Associated House":"House 2","Primary Environmental Domain":"Resources / Material Form","Core Archetypal Keywords":"Persistence, Substance, Value, Grounding"},{"Zodiac Sign":"Gemini","Modality":"Mutable","Element":"Air","Associated House":"House 3","Primary Environmental Domain":"Local Exchange / Duality","Core Archetypal Keywords":"Connectivity, Perception, Duality, Syntax"},{"Zodiac Sign":"Cancer","Modality":"Cardinal","Element":"Water","Associated House":"House 4","Primary Environmental Domain":"Roots / Containment","Core Archetypal Keywords":"Sanctuary, Memory, Container, Ancestry"},{"Zodiac Sign":"Leo","Modality":"Fixed","Element":"Fire","Associated House":"House 5","Primary Environmental Domain":"Radiance / Expression","Core Archetypal Keywords":"Vitality, Sovereignty, Creation, Heart-Core"},{"Zodiac Sign":"Virgo","Modality":"Mutable","Element":"Earth","Associated House":"House 6","Primary Environmental Domain":"Refinement / Synthesis","Core Archetypal Keywords":"Discrimination, Order, Synthesis, Craft"},{"Zodiac Sign":"Libra","Modality":"Cardinal","Element":"Air","Associated House":"House 7","Primary Environmental Domain":"Equanimity / Mirroring","Core Archetypal Keywords":"Harmony, Polarization, Mirroring, Reciprocity"},{"Zodiac Sign":"Scorpio","Modality":"Fixed","Element":"Water","Associated House":"House 8","Primary Environmental Domain":"Transmutation / Depth","Core Archetypal Keywords":"Regeneration, Bonding, Fusion, Catharsis"},{"Zodiac Sign":"Sagittarius","Modality":"Mutable","Element":"Fire","Associated House":"House 9","Primary Environmental Domain":"Vector / Expansion","Core Archetypal Keywords":"Truth, Trajectory, Expansion, Synthesis"},{"Zodiac Sign":"Capricorn","Modality":"Fixed","Element":"Earth","Associated House":"House 10","Primary Environmental Domain":"Architecture / Mastery","Core Archetypal Keywords":"Structure, Integrity, Pinnacle, Crystallization"},{"Zodiac Sign":"Aquarius","Modality":"Fixed","Element":"Air","Associated House":"House 11","Primary Environmental Domain":"Network / Innovation","Core Archetypal Keywords":"Frequency, Universal Mind, Collective, Innovation"},{"Zodiac Sign":"Pisces","Modality":"Mutable","Element":"Water","Associated House":"House 12","Primary Environmental Domain":"Dissolution / Transcendent","Core Archetypal Keywords":"Boundless, Unity, Resonance, Dissolution"}],"axis":[{"Axis Type":"Vertical","Directional Vector":"Spirit–Matter / Transcendent","Primary Associated Bases":"Base 3 (Being), Base 1 (Movement)","Associated Astrological Nodes":"MC / IC, North / South Nodes","Structural Effect on Sentence Traversal":"Establishes the core axial alignment between pure consciousness and physical embodiment."},{"Axis Type":"Horizontal","Directional Vector":"Self–Other / Relational","Primary Associated Bases":"Base 5 (Space), Base 2 (Evolution)","Associated Astrological Nodes":"ASC / DSC, Horizon","Structural Effect on Sentence Traversal":"Defines the relational frequency, governing interaction, projection, and sensory dialogue."},{"Axis Type":"Diagonal","Directional Vector":"Evolutionary / Kinetic","Primary Associated Bases":"Base 4 (Design)","Associated Astrological Nodes":"Vertex / Anti-Vertex, Intercepted Axes","Structural Effect on Sentence Traversal":"Drives non-linear mutations, karmic shifts, and structural adaptation vectors."}],"baseTone":[{"Base":"1. Movement","Tone 1 (Security)":"Valid (Smell/Security)","Tone 2 (Uncertainty)":"Valid (Taste/Discern)","Tone 3 (Action)":"Resonant Anchor (Outer Vision)","Tone 4 (Meditation)":"Valid (Inner Vision)","Tone 5 (Judgement)":"Valid (Feeling)","Tone 6 (Acceptance)":"Valid (Hearing)"},{"Base":"2. Evolution","Tone 1 (Security)":"Valid (Smell/Survival)","Tone 2 (Uncertainty)":"Resonant Anchor (Taste)","Tone 3 (Action)":"Valid (Outer Vision)","Tone 4 (Meditation)":"Valid (Inner Vision)","Tone 5 (Judgement)":"Valid (Feeling)","Tone 6 (Acceptance)":"Valid (Hearing/Sound)"},{"Base":"3. Being","Tone 1 (Security)":"Valid (Smell/Instinct)","Tone 2 (Uncertainty)":"Valid (Taste/Exploration)","Tone 3 (Action)":"Valid (Outer Vision)","Tone 4 (Meditation)":"Valid (Inner Vision)","Tone 5 (Judgement)":"Valid (Feeling)","Tone 6 (Acceptance)":"Resonant Anchor (Touch/Hearing)"},{"Base":"4. Design","Tone 1 (Security)":"Resonant Anchor (Smell)","Tone 2 (Uncertainty)":"Valid (Taste/Doubt)","Tone 3 (Action)":"Valid (Outer Vision)","Tone 4 (Meditation)":"Valid (Inner Vision)","Tone 5 (Judgement)":"Valid (Feeling)","Tone 6 (Acceptance)":"Valid (Hearing)"},{"Base":"5. Space","Tone 1 (Security)":"Valid (Smell/Caution)","Tone 2 (Uncertainty)":"Valid (Taste/Testing)","Tone 3 (Action)":"Valid (Outer Vision)","Tone 4 (Meditation)":"Valid (Inner Vision)","Tone 5 (Judgement)":"Valid (Feeling)","Tone 6 (Acceptance)":"Resonant Anchor (Hearing/Music)"}],"toneColor":[{"Tone":"Tone 1 (Security)","Compatible Colors":"Color 1 (Fear), Color 2 (Hope)","Incompatible Combinations":"Color 6 (Innocence - Passive vs. Alert conflict)","Binary Operational Framing":"Splenic Instinct / Immediate Survival"},{"Tone":"Tone 2 (Uncertainty)","Compatible Colors":"Color 1 (Fear), Color 2 (Hope)","Incompatible Combinations":"Color 4 (Need - Fixity vs. Exploration conflict)","Binary Operational Framing":"Splenic Discrimination / Trial Taste"},{"Tone":"Tone 3 (Action)","Compatible Colors":"Color 3 (Desire), Color 4 (Need)","Incompatible Combinations":"Color 1 (Fear - Paralysis vs. Action conflict)","Binary Operational Framing":"Ajna Outer Focus / Objective Execution"},{"Tone":"Tone 4 (Meditation)","Compatible Colors":"Color 3 (Desire), Color 4 (Need)","Incompatible Combinations":"Color 5 (Guilt - External projection conflict)","Binary Operational Framing":"Ajna Inner Vision / Contemplative Mind"},{"Tone":"Tone 5 (Judgement)","Compatible Colors":"Color 4 (Need), Color 5 (Guilt)","Incompatible Combinations":"Color 2 (Hope - Blind faith vs. Evaluation conflict)","Binary Operational Framing":"Solar Plexus Discernment / Emotional Weight"},{"Tone":"Tone 6 (Acceptance)","Compatible Colors":"Color 5 (Guilt), Color 6 (Innocence)","Incompatible Combinations":"Color 1 (Fear - Defense vs. Integration conflict)","Binary Operational Framing":"Solar Plexus Resonance / Synthesis"}],"lineTrajectory":[{"Line #":"1","Orbital Name":"Foundation","Traversal Angle":"Forward Sequential","Mechanics & Graph Effect":"Starts strictly at Anchor Node; walks forward $N+1$, emphasizing foundational origins."},{"Line #":"2","Orbital Name":"Natural","Traversal Angle":"Unbroken Natural","Mechanics & Graph Effect":"Traverses whole chain seamlessly along natural harmonic gradient without jumping."},{"Line #":"3","Orbital Name":"Experimentation","Traversal Angle":"Non-Linear / Loop","Mechanics & Graph Effect":"Permitted to skip intermediate nodes or execute a recursive loop (e.g., $A to C to B to C$)."},{"Line #":"4","Orbital Name":"Externalization","Traversal Angle":"Outward Projection","Mechanics & Graph Effect":"Emphasizes external nodes (e.g., Environment, Landscape, Communication)."},{"Line #":"5","Orbital Name":"Projection","Traversal Angle":"Universalizing","Mechanics & Graph Effect":"Broadens keyword definitions, projecting output across universalized domains."},{"Line #":"6","Orbital Name":"Transition","Traversal Angle":"Direct Terminal Leap","Mechanics & Graph Effect":"Skips intermediate nodes, jumping directly from the Anchor Node to the terminal link ($A to F$)."}],"missingLines":[]}};
// MODULE vendor_r65/lexicon.js
__mods["vendor_r65/lexicon.js"]=(()=>{
const LEX=__mods["vendor_r65/lexicon.json"].default;
const WHEEL=__mods["vendor_r65/address.js"]["WHEEL"];
const WHEEL_START=__mods["vendor_r65/address.js"]["WHEEL_START"];
// lexicon.js — the words, and the sentence engine from the user's
// Consciousness Causal Graph Construction Specification, section 6 (Execution Engine & Rule O):
//   INPUT (gate, line, color, tone, base, axis, zodiac, house)
//   -> RULE O (base x tone exists; tone x color compatible) -> SELECT BASE CHAIN -> APPLY GATE ANCHOR
//   -> APPLY LINE TRAJECTORY -> APPLY TONE & COLOR LENS -> RESONANCE CHECK (base.sense == tone.sense: 2x)
//   -> ASSEMBLE. "Every output sentence must be rendered solely by following valid edges across the
//   chain network; no token probabilities or arbitrary word insertions."
// Data: lexicon.json, extracted by script from the user's three Drive docs (nothing typed by hand).
// Chains: the Black Book nature + human chains (same words as genesis.js / dimensional-frames.js).



const BASE_DIM = ["Movement", "Evolution", "Being", "Design", "Space"];
const CHAINS = {
  Movement: { nature: ["Energy", "Creation", "Seeing", "Landscape", "Environment"],
              human: ["Individuality", "Activity", "Reaction", "Limitation", "Perspective", "Relation", "Uniqueness"] },
  Evolution: { nature: ["Gravity", "Memory", "Taste", "Love", "Light"],
               human: ["Mind", "Character", "Separation", "Nature", "Integration", "Spirit", "Role"] },
  Being: { nature: ["Matter", "Is", "Touch", "Sex", "Survival"],
           human: ["Body", "Biology", "Chemistry", "Objectivity", "Geometry", "Trajectory", "Genetics"] },
  Design: { nature: ["Structure", "Progress", "Smell", "Life", "Art"],
            human: ["Ego", "Homo Sapiens", "Growth", "Decay", "Continuity", "Manifestation", "Self"] },
  Space: { nature: ["Form", "Illusion", "Hearing", "Music", "Freedom"],
           human: ["Personality", "Type", "Fantasy", "Subjectivity", "Rhythm", "Timing", "Presence"] },
};

const colorNum = s => [...String(s).matchAll(/Color (\d)/g)].map(m => +m[1]);
const colorName = {}; for (const r of LEX.toneColor) for (const m of String(r["Compatible Colors"] + " " + r["Incompatible Combinations"]).matchAll(/Color (\d) \(([^)-]+)/g)) colorName[+m[1]] = m[2].trim();
const cell = (base, tone) => { const row = LEX.baseTone[base - 1]; return row[Object.keys(row)[tone]]; };
const senseOf = c => (String(c).match(/\(([^)]+)\)/) || [, ""])[1];

/** Rule O. Returns { ok, reason }. */
function ruleO(base, tone, color) {
  if (!(base >= 1 && base <= 5 && tone >= 1 && tone <= 6)) return { ok: false, reason: "base/tone out of range" };
  if (!cell(base, tone)) return { ok: false, reason: `Base ${base} x Tone ${tone} not in Section I` };
  const r = LEX.toneColor[tone - 1];
  if (colorNum(r["Incompatible Combinations"]).includes(color)) return { ok: false, reason: `Tone ${tone} x Color ${color}: ${r["Incompatible Combinations"]}` };
  if (!colorNum(r["Compatible Colors"]).includes(color)) return { ok: false, reason: `Color ${color} not compatible with Tone ${tone} (Section J)` };
  return { ok: true };
}

/** The chain the base selects, and where the gate's anchor enters it. */
function anchorIn(gate, base) {
  const dim = BASE_DIM[base - 1], chain = [...CHAINS[dim].nature, ...CHAINS[dim].human];
  const parts = String(LEX.gates[gate].anchor).split("/").map(s => s.trim().toLowerCase());
  let at = chain.findIndex(w => parts.includes(w.toLowerCase()));
  let home = dim;
  if (at < 0) for (const d of BASE_DIM) {                  // anchor word lives in another dimension's chain
    const c = [...CHAINS[d].nature, ...CHAINS[d].human], k = c.findIndex(w => parts.includes(w.toLowerCase()));
    if (k >= 0) { home = d; at = k; break; } }
  return { dim, chain, at, anchorHome: home, anchorWord: LEX.gates[gate].anchor, unplaced: at < 0 };
}

/** Section 5 line trajectories, as index paths through the chain. */
function trajectory(line, chain, at, gate) {
  const a = Math.max(0, at), n = chain.length, end = n - 1;
  switch (line) {
    case 1: return chain.slice(a);                                         // forward from anchor
    case 2: return chain.slice();                                          // whole chain, unbroken
    case 3: { const c = Math.min(a + 2, end), b = Math.min(a + 1, end);     // A -> C -> B -> C
              return [chain[a], chain[c], chain[b], chain[c]]; }
    case 4: return [chain[a], ...CHAINS[BASE_DIM.find(d => CHAINS[d].nature.includes(chain[0])) ?? "Movement"].nature.slice(3)]; // external nodes (nature tail)
    case 5: { const z = LEX.zodiac.find(r => r["Zodiac Sign"] === LEX.gates[gate].zodiac);    // universalize via sign keywords
              return [chain[a], ...(z ? z["Core Archetypal Keywords"].split(",").map(s => s.trim()) : [])]; }
    case 6: return [chain[a], chain[end]];                                 // direct terminal leap
    default: return [];
  }
}

/** The whole Section 6 pipeline for one activation. Deterministic; words only from the tables. */
function sentence({ gate, line, color, tone, base }) {
  const check = ruleO(base, tone, color);
  if (!check.ok) return { halted: true, reason: check.reason };
  const g = LEX.gates[gate], A = anchorIn(gate, base), path = trajectory(line, A.chain, A.at, gate);
  const c = cell(base, tone), resonant = /Resonant Anchor/.test(c);
  const tokens = path.map((w, i) => ({ word: w, weight: i === 0 && resonant ? 2 : 1 }));   // Resonance Law: 2x
  return {
    halted: false, gate, line, color, tone, base, dimension: A.dim, anchor: A.anchorWord, anchorHome: A.anchorHome,
    hexagram: g.name, archetype: g.archetype, expression: g.lines?.[line] ?? null, keynote: g.keynotes?.[line] ?? null,
    lens: { sense: senseOf(c), color: colorName[color] ?? null, binary: LEX.toneColor[tone - 1]["Binary Operational Framing"] },
    resonant, tokens, environment: { zodiac: g.zodiac, house: g.house, meanings: g.meanings, center: g.center, biology: g.biology },
    text: tokens.map(t => t.weight > 1 ? t.word.toUpperCase() : t.word).join(" → "),
  };
}

/** Every valid sentence one hexagram can make (all lines x valid color/tone/base). */
function sentencesFor(gate) {
  const out = [];
  for (let line = 1; line <= 6; line++) for (let base = 1; base <= 5; base++) for (let tone = 1; tone <= 6; tone++)
    for (let color = 1; color <= 6; color++) { const s = sentence({ gate, line, color, tone, base }); if (!s.halted) out.push(s); }
  return out;
}

/** Wheel position of any gate line, derived by rule from the wheel (gate = 5.625°, line = 0.9375°). */

const SIGNS = ["Aries","Taurus","Gemini","Cancer","Leo","Virgo","Libra","Scorpio","Sagittarius","Capricorn","Aquarius","Pisces"];
const dms = L => { L = ((L % 360) + 360) % 360; const s = Math.round((L % 30) * 3600), d = Math.floor(s / 3600), m = Math.floor(s % 3600 / 60), x = s % 60;
  return { sign: SIGNS[Math.floor((L + 1e-9) / 30) % 12], text: `${String(d).padStart(2, "0")}°${String(m).padStart(2, "0")}'${String(x).padStart(2, "0")}"` }; };
function linePosition(gate, line) {
  const k = WHEEL.indexOf(gate), a = WHEEL_START + k * 5.625 + (line - 1) * 0.9375, A = dms(a), B = dms(a + 0.9375);
  return { start: (a % 360 + 360) % 360, end: ((a + 0.9375) % 360 + 360) % 360, text: A.sign === B.sign ? `${A.text} – ${B.text} ${A.sign}` : `${A.text} ${A.sign} – ${B.text} ${B.sign}` };
}

return {get ["LEX"](){return LEX},get ["BASE_DIM"](){return BASE_DIM},get ["CHAINS"](){return CHAINS},get ["ruleO"](){return ruleO},get ["anchorIn"](){return anchorIn},get ["trajectory"](){return trajectory},get ["sentence"](){return sentence},get ["sentencesFor"](){return sentencesFor},get ["linePosition"](){return linePosition}};
})();
// MODULE bantu.mjs
__mods["bantu.mjs"]=(()=>{
const P=__mods["primitives.mjs"]["P"];
const call=__mods["primitives.mjs"]["call"];
const blockTransform=__mods["hexcodec.mjs"]["blockTransform"];
const encodeBlock=__mods["hexcodec.mjs"]["encodeBlock"];
const decodeBlock=__mods["hexcodec.mjs"]["decodeBlock"];
const formatAddress=__mods["vendor_r65/address.js"]["formatAddress"];
const sentence=__mods["vendor_r65/lexicon.js"]["sentence"];
// bantu.mjs — the Bantu layer: every primitive call is a WORD built on a verb template, and the MEDIUM is a
// noun class whose agreement runs through the call (Dec 5 2026).
// Source for the shape: Katushemererwe 2013, "Computational Morphology and Bantu Language Learning: an
// implementation for Runyakitara" (user's Drive): slots counted from the root (slot 0); prefixes to the left
// (negative, subject, tense/aspect, object), suffixes to the right (extensions, verb end); regular parts as
// patterns, irregular surface forms (allomorphs) by REPLACEMENT RULES, composed together.
// Here:
//   ROOT (slot 0)      = a primitive name, e.g. "Tokenizer", "Reducer", "Retrograde", "Encoder"
//   NOUN CLASS         = the medium: text, music, image, video — read from the shape of the input (measured, not told)
//   AGREEMENT          = the class picks the allomorph of the root and of every extension
//   ALLOMORPH RULE     = class prefix + "." + root if that primitive exists (M.Tokenizer for music), else the
//                        general root (one rule, no per-word table) — the same way a causative has several spellings
//   SLOTS              = neg · who (the speaker's ontological address) · tam (time: now / prev / change) · om (what it
//                        acts on) · root · ext (extensions: REV reverses, COARSE goes a level coarser) · fv (end: out/check/store)
//   LABEL              = the speaker's own 13-field address; WHAT IT SAYS = the user's sentence engine over that address
// Image and video allomorphs come from the user's hexcodec (block transform = 64 hexagram patterns, tiers) and
// Klein's ATO (video change = *AB between frames; *A*AB = B gives the frame back).


       // the user's 13-field ontological address (r65, unchanged)
            // the user's sentence engine + Rule O (r65, unchanged)

const CLASSES = { text: "", music: "M", image: "I", video: "V" };

// ---- noun class from the input's own shape
const isNote = t => /^([A-G](#|b)?-?\d|r|\|)$/.test(t);
function nounClass(x) {
  if (typeof x === "string") return x.trim().split(/\s+/).every(isNote) ? "music" : "text";
  if (Array.isArray(x) && x.length === 8 && x.every(r => Array.isArray(r) && r.length === 8 && r.every(v => typeof v === "number"))) return "image";
  if (Array.isArray(x) && x.length > 1 && x.every(f => typeof f === "string" && /^[01]+$/.test(f) && f.length === x[0].length)) return "video";
  if (Array.isArray(x) && x.every(t => typeof t === "string")) return x.every(isNote) ? "music" : "text";
  return "text";
}
// ---- the allomorph rule
function allomorph(root, cls) {
  const pre = CLASSES[cls], special = pre ? `${pre}.${root}` : null;
  if (special && P.has(special)) return special;
  if (P.has(root)) return root;
  throw new Error(`no form of ${root} in class ${cls}`);
}

// ---- replacement rules: the image and video allomorphs (registered as primitives so the swarm can hold them too)
const reg = (name, source, run, probes) => P.set(name, { name, source, run, probes });
const block = (f) => Array.from({ length: 8 }, (_, y) => Array.from({ length: 8 }, (_, x) => f(x, y)));
const ramp = block((x) => x * 32), bars = block((x, y) => (y < 4 ? 255 : 0));
reg("Retrograde", "general reversive: the sequence backwards", s => (typeof s === "string" ? s.trim().split(/\s+/) : s).slice().reverse(), [["a b c", ["c", "b", "a"]], [[1, 2], [2, 1]]]);
reg("Coarse", "general coarse: each token's kind (via Lexer)", s => call("Lexer", s).map(([, k]) => k), [["a 1", ["word", "num"]], ["x y", ["word", "word"]]]);
reg("M.Coarse", "music coarse: the pitch-class set (via M.Reducer)", s => call("M.Reducer", typeof s === "string" ? s.trim().split(/\s+/).filter(t => /^[A-G]/.test(t)) : s), [["C4 E4 G4", "100010010000"], ["C4 C5", "100000000000"]]);
reg("I.Encoder", "image: 8x8 block -> hexagram-pattern state (hexcodec encodeBlock, tone tier)", b => encodeBlock(b, "tone"), [[ramp, encodeBlock(ramp, "tone")], [bars, encodeBlock(bars, "tone")]]);
reg("I.Decoder", "image: state -> 8x8 block (hexcodec decodeBlock)", s => decodeBlock(s, "tone"), [[encodeBlock(bars, "tone"), decodeBlock(encodeBlock(bars, "tone"), "tone")]]);
reg("I.Reducer", "image: the block's strongest hexagram pattern (block transform)", b => { const c = blockTransform(b); let h = 1; for (let i = 2; i < 64; i++) if (Math.abs(c[i]) > Math.abs(c[h])) h = i; return h; }, [[ramp, 4], [bars, 32]]);
reg("I.Retrograde", "image reversive: mirror the block left-right", b => b.map(r => r.slice().reverse()), [[[[1, 2, 3, 4, 5, 6, 7, 8], ...Array(7).fill([0, 0, 0, 0, 0, 0, 0, 0])], [[8, 7, 6, 5, 4, 3, 2, 1], ...Array(7).fill([0, 0, 0, 0, 0, 0, 0, 0])]]]);
reg("I.Coarse", "image coarse: same block at the line tier (coarsest)", b => encodeBlock(b, "line"), [[ramp, encodeBlock(ramp, "line")], [bars, encodeBlock(bars, "line")]]);
reg("V.Change", "video: the change between two frames = Klein's *AB (ATO)", ([a, b]) => call("ATO", [a, b]), [[["1100", "1010"], "1001"], [["1111", "1111"], "1111"]]);
reg("V.Apply", "video: frame + change -> next frame, *A*AB = B (ATO)", ([a, ab]) => call("ATO", [a, ab]), [[["1100", "1001"], "1010"], [["0000", "1111"], "0000"]]);
reg("V.Retrograde", "video reversive: the frames backwards", fr => fr.slice().reverse(), [[["01", "10"], ["10", "01"]], [["1", "0", "1"], ["1", "0", "1"]]]);

// ---- the word
const EXT_ROOT = { REV: "Retrograde", COARSE: "Coarse" };          // extension name -> the root it calls
const memory = new Map();
// shape agreement: hand each form its input in the shape its own test inputs have (measured, not declared).
// A string becomes the class's tokens when the form takes lists; a list becomes a spaced string when it takes text.
function fit(form, v, cls) {
  const takes = (P.get(form)?.probes ?? []).map(([i]) => (Array.isArray(i) ? "array" : typeof i));
  if (typeof v === "string" && takes.length && takes.every(t => t === "array")) return call(allomorph("Tokenizer", cls), v);
  if (Array.isArray(v) && v.every(t => typeof t === "string") && takes.length && takes.every(t => t === "string")) return v.join(" ");
  return v;
}
/** build and run one word. w = { root, om (the input), tam?, ext?: [], fv?, neg?, sm? } */
function speak(w) {
  const cls = nounClass(w.om);                                     // the class comes from what is spoken about
  let input = w.om;
  if (cls === "video" && w.tam) {                                  // TAM is literal time for video
    if (w.tam === "change") input = call("V.Change", w.om.slice(-2));
    else if (w.tam === "prev") input = w.om.at(-2);
    else if (w.tam === "now") input = w.om.at(-1);
  }
  const forms = [allomorph(w.root, cls), ...(w.ext ?? []).map(e => allomorph(EXT_ROOT[e], cls))];   // agreement
  let value = input; for (const f of forms) value = call(f, fit(f, value, cls));
  if (w.neg) value = { not: value };
  // WHO speaks is named by its own ontological address (unique to that person, place or thing), and what it says
  // comes only from the user's vocabulary through their sentence engine (Rule O). If Rule O halts, it says nothing
  // and the reason is given — no words are made up.
  const address = w.who ? formatAddress(w.who) : null;
  let says = null, halted = null;
  if (w.who) { const sn = sentence(w.who); if (sn.halted) halted = sn.reason; else says = { words: sn.text, expression: sn.expression, keynote: sn.keynote, hexagram: sn.hexagram }; }
  const key = (address ?? "") + "|" + forms.join(">");
  if (w.fv === "store") memory.set(key, value);
  const out = { address, says, halted, cls, forms, value, key };
  if (w.fv === "check") out.sameClass = nounClass(value) === cls;
  return out;
}

return {get ["CLASSES"](){return CLASSES},get ["nounClass"](){return nounClass},get ["allomorph"](){return allomorph},get ["memory"](){return memory},get ["speak"](){return speak}};
})();
__mods["vendor_v64/form_particles.json"]={default:{"made":"harvest_forms.cjs (parse only)","sources":77,"tokens":{"colors":[{"value":"#667eea","uses":24,"pages":1},{"value":"#fff","uses":20,"pages":11},{"value":"#333","uses":19,"pages":3},{"value":"#8886","uses":18,"pages":9},{"value":"#00ff88","uses":15,"pages":3},{"value":"#0a0a0f","uses":14,"pages":9},{"value":"#080e17","uses":11,"pages":11},{"value":"#e6f1ff","uses":11,"pages":11},{"value":"#27364a","uses":11,"pages":11},{"value":"#91a8be","uses":11,"pages":11},{"value":"#111b2a","uses":11,"pages":11},{"value":"#26394f","uses":11,"pages":11},{"value":"#2a5478","uses":11,"pages":11},{"value":"#527a99","uses":11,"pages":11},{"value":"#416b8c","uses":11,"pages":11},{"value":"#b6c9dc","uses":11,"pages":11},{"value":"#07111bcf","uses":11,"pages":11},{"value":"#3a4f63","uses":11,"pages":11},{"value":"#ffbba9","uses":11,"pages":11},{"value":"#365774","uses":11,"pages":11},{"value":"#b5d5f0","uses":11,"pages":11},{"value":"#000","uses":11,"pages":6},{"value":"rgba(255,255,255,0.1)","uses":10,"pages":3},{"value":"rgba(0,0,0,0.5)","uses":10,"pages":9},{"value":"#888","uses":10,"pages":8},{"value":"#2e2318","uses":10,"pages":5},{"value":"#c3643c","uses":10,"pages":5},{"value":"#8884","uses":9,"pages":9},{"value":"#8883","uses":9,"pages":9},{"value":"#8882","uses":9,"pages":9},{"value":"rgba(255,255,255,0.08)","uses":8,"pages":4},{"value":"#1a1a2e","uses":8,"pages":4},{"value":"#1a1a1a","uses":8,"pages":3},{"value":"#ffffff","uses":8,"pages":4},{"value":"rgba(139,92,246,0.3)","uses":7,"pages":1},{"value":"rgba(0,0,0,0.3)","uses":7,"pages":5},{"value":"#2d2d2d","uses":7,"pages":3},{"value":"#764ba2","uses":7,"pages":1},{"value":"#eee","uses":7,"pages":3},{"value":"#101215","uses":7,"pages":1},{"value":"#f5c518","uses":7,"pages":1},{"value":"rgba(255,255,255,0.06)","uses":6,"pages":4},{"value":"rgba(0,0,0,0.10)","uses":6,"pages":2},{"value":"#8a2be2","uses":6,"pages":1},{"value":"#e0e0ff","uses":6,"pages":2},{"value":"rgba(10,10,15,0.9)","uses":6,"pages":2},{"value":"#ddd","uses":6,"pages":2},{"value":"#f9f9f9","uses":6,"pages":1},{"value":"#8b5cf6","uses":5,"pages":2},{"value":"rgba(255,255,255,0.05)","uses":5,"pages":3},{"value":"rgba(255,255,255,0.2)","uses":5,"pages":3},{"value":"#120d18","uses":5,"pages":1},{"value":"#646cffaa","uses":5,"pages":5},{"value":"#61dafbaa","uses":5,"pages":5},{"value":"#ff4444","uses":5,"pages":5},{"value":"#1a1310","uses":5,"pages":5},{"value":"#241b15","uses":5,"pages":5},{"value":"#2c2119","uses":5,"pages":5},{"value":"#4a382a","uses":5,"pages":5},{"value":"#d9c98c","uses":5,"pages":5},{"value":"#a6905e","uses":5,"pages":5},{"value":"#7a6a50","uses":5,"pages":5},{"value":"#c28e3c","uses":5,"pages":5},{"value":"#8c4a2f","uses":5,"pages":5},{"value":"#3c6e8c","uses":5,"pages":5},{"value":"#9cb86b","uses":5,"pages":5},{"value":"#f0f0f0","uses":5,"pages":3},{"value":"rgba(255,255,255,0.15)","uses":5,"pages":4},{"value":"#999","uses":5,"pages":1},{"value":"#111","uses":5,"pages":3},{"value":"#c084fc","uses":5,"pages":1},{"value":"#101b23","uses":5,"pages":1},{"value":"#f59e0b","uses":4,"pages":2},{"value":"rgba(255,255,255,0.3)","uses":4,"pages":3},{"value":"#7c3aed","uses":4,"pages":4},{"value":"rgba(139,92,246,0.2)","uses":4,"pages":1},{"value":"#a78bfa","uses":4,"pages":2},{"value":"rgba(255,255,255,.08)","uses":4,"pages":2},{"value":"rgba(116,189,156,.35)","uses":4,"pages":1},{"value":"#7c4dff","uses":4,"pages":2},{"value":"#ff9800","uses":4,"pages":2},{"value":"#e0e0e0","uses":4,"pages":4},{"value":"#212121","uses":4,"pages":2},{"value":"rgba(0,0,0,0.4)","uses":4,"pages":3},{"value":"rgba(0,0,0,0.6)","uses":4,"pages":3},{"value":"rgba(0,0,0,0.06)","uses":4,"pages":2},{"value":"rgba(0,0,0,0.15)","uses":4,"pages":2},{"value":"#d4af37","uses":4,"pages":1},{"value":"#050505","uses":4,"pages":2},{"value":"rgba(255,255,255,0.5)","uses":4,"pages":2},{"value":"#ffd700","uses":4,"pages":4},{"value":"#666","uses":4,"pages":4},{"value":"#00d4aa","uses":4,"pages":2},{"value":"#555","uses":4,"pages":1},{"value":"rgba(7,7,12,0.95)","uses":4,"pages":1},{"value":"#15141f","uses":4,"pages":1},{"value":"rgba(139,92,246,0.5)","uses":3,"pages":1},{"value":"#06b6d4","uses":3,"pages":2},{"value":"#050508","uses":3,"pages":2},{"value":"#e2e8f0","uses":3,"pages":3},{"value":"#0891b2","uses":3,"pages":1},{"value":"#a855f7","uses":3,"pages":3},{"value":"rgba(139,92,246,0.1)","uses":3,"pages":1},{"value":"rgba(245,158,11,0.2)","uses":3,"pages":1},{"value":"#fbbf24","uses":3,"pages":1},{"value":"rgba(245,158,11,0.3)","uses":3,"pages":1},{"value":"rgba(0,0,0,0.8)","uses":3,"pages":3},{"value":"#22c55e","uses":3,"pages":2},{"value":"rgba(217,176,108,.35)","uses":3,"pages":1},{"value":"rgba(165,140,216,.35)","uses":3,"pages":1},{"value":"#100c15","uses":3,"pages":1},{"value":"#a8568c","uses":3,"pages":1},{"value":"#7d5cb8","uses":3,"pages":1},{"value":"rgba(209,127,176,.1)","uses":3,"pages":1},{"value":"#0a0a12","uses":3,"pages":2},{"value":"#2a2a2a","uses":3,"pages":3},{"value":"rgba(255,255,255,0.12)","uses":3,"pages":3},{"value":"#4caf50","uses":3,"pages":3},{"value":"rgba(255,255,255,0.25)","uses":3,"pages":3},{"value":"#8a6d1f","uses":3,"pages":1},{"value":"rgba(10,10,10,0.8)","uses":3,"pages":2},{"value":"rgba(138,43,226,0.3)","uses":3,"pages":1},{"value":"rgba(255,255,255,0.8)","uses":3,"pages":2},{"value":"#2a2a3e","uses":3,"pages":3},{"value":"#e8e8f0","uses":3,"pages":3},{"value":"#5a4630","uses":3,"pages":1},{"value":"#e8921a","uses":3,"pages":1},{"value":"rgba(100,100,150,0.15)","uses":3,"pages":1},{"value":"#10d474","uses":3,"pages":1},{"value":"rgba(0,212,255,0.08)","uses":3,"pages":1},{"value":"#b9a6ff","uses":3,"pages":1},{"value":"#303a4c","uses":2,"pages":1},{"value":"rgba(0,0,0,.35)","uses":2,"pages":2},{"value":"#202433","uses":2,"pages":1},{"value":"#00ffbe66","uses":2,"pages":1},{"value":"#f43f5e","uses":2,"pages":1},{"value":"rgba(15,23,42,0.6)","uses":2,"pages":1},{"value":"#059669","uses":2,"pages":1},{"value":"#d97706","uses":2,"pages":1},{"value":"#ec4899","uses":2,"pages":2},{"value":"#64748b","uses":2,"pages":2},{"value":"rgba(15,23,42,0.7)","uses":2,"pages":1},{"value":"rgba(30,41,59,0.6)","uses":2,"pages":1},{"value":"rgba(15,23,42,0.8)","uses":2,"pages":1},{"value":"rgba(120,119,198,0.3)","uses":2,"pages":1},{"value":"rgba(138,92,246,0.2)","uses":2,"pages":1},{"value":"rgba(56,189,248,0.1)","uses":2,"pages":1},{"value":"rgba(34,197,94,0.2)","uses":2,"pages":1},{"value":"#4ade80","uses":2,"pages":1},{"value":"rgba(34,197,94,0.3)","uses":2,"pages":1},{"value":"rgba(239,68,68,0.2)","uses":2,"pages":1},{"value":"#f87171","uses":2,"pages":1},{"value":"rgba(239,68,68,0.3)","uses":2,"pages":1},{"value":"#ef4444","uses":2,"pages":2},{"value":"rgba(209,127,176,.13)","uses":2,"pages":1},{"value":"#e3c48c","uses":2,"pages":1},{"value":"rgba(224,138,144,.35)","uses":2,"pages":1},{"value":"rgba(255,255,255,.07)","uses":2,"pages":2},{"value":"rgba(116,189,156,.4)","uses":2,"pages":1},{"value":"rgba(217,176,108,.4)","uses":2,"pages":1},{"value":"#1e1e1e","uses":2,"pages":2},{"value":"#242424","uses":2,"pages":2},{"value":"rgba(30,30,30,0.95)","uses":2,"pages":2},{"value":"rgba(124,77,255,0.15)","uses":2,"pages":2},{"value":"#9575ff","uses":2,"pages":2},{"value":"#673ab7","uses":2,"pages":2},{"value":"#ffb74d","uses":2,"pages":2},{"value":"#f44336","uses":2,"pages":2},{"value":"#2196f3","uses":2,"pages":2},{"value":"#9e9e9e","uses":2,"pages":2},{"value":"#616161","uses":2,"pages":2},{"value":"rgba(255,255,255,0.10)","uses":2,"pages":2},{"value":"#fafafa","uses":2,"pages":2},{"value":"rgba(250,250,250,0.95)","uses":2,"pages":2},{"value":"#f5f5f5","uses":2,"pages":2},{"value":"rgba(124,77,255,0.10)","uses":2,"pages":2},{"value":"#757575","uses":2,"pages":2},{"value":"#bdbdbd","uses":2,"pages":2},{"value":"rgba(0,0,0,0.08)","uses":2,"pages":2},{"value":"rgba(0,0,0,0.12)","uses":2,"pages":2},{"value":"rgba(0,0,0,0.25)","uses":2,"pages":2},{"value":"#f8e9a1","uses":2,"pages":1},{"value":"#b8941f","uses":2,"pages":1},{"value":"rgba(212,175,55,0.4)","uses":2,"pages":1},{"value":"rgba(138,43,226,0.15)","uses":2,"pages":1},{"value":"rgba(10,10,10,0.6)","uses":2,"pages":1},{"value":"rgba(212,175,55,0.3)","uses":2,"pages":1},{"value":"#0b0d0c","uses":2,"pages":1},{"value":"#ff8800","uses":2,"pages":2},{"value":"#100d1d","uses":2,"pages":1},{"value":"#1e3a5f","uses":2,"pages":1},{"value":"#374151","uses":2,"pages":1},{"value":"rgba(0,0,0,0.2)","uses":2,"pages":1},{"value":"#ff6b6b","uses":2,"pages":2},{"value":"rgba(102,126,234,0.1)","uses":2,"pages":1},{"value":"#1d2024","uses":2,"pages":1},{"value":"#0f1113","uses":2,"pages":1},{"value":"#171a1e","uses":2,"pages":1},{"value":"#0c0e0f","uses":2,"pages":1},{"value":"#84cc16","uses":2,"pages":2},{"value":"#111118","uses":2,"pages":2},{"value":"#1f1f2e","uses":2,"pages":2},{"value":"#6b7280","uses":2,"pages":2},{"value":"rgba(10,10,15,.95)","uses":2,"pages":2},{"value":"rgba(0,212,170,.1)","uses":2,"pages":2},{"value":"rgba(168,85,247,.08)","uses":2,"pages":2},{"value":"#08080c","uses":2,"pages":2},{"value":"#0a0810","uses":2,"pages":1},{"value":"#0c0b0a","uses":2,"pages":1},{"value":"#ebe4d7","uses":2,"pages":1},{"value":"#8f8576","uses":2,"pages":1},{"value":"#2a241c","uses":2,"pages":1},{"value":"#c9a27a","uses":2,"pages":1},{"value":"#161412","uses":2,"pages":1},{"value":"#2a2218","uses":2,"pages":1},{"value":"#100e0c","uses":2,"pages":1},{"value":"#1a120c","uses":2,"pages":1},{"value":"rgba(100,100,150,0.2)","uses":2,"pages":1},{"value":"#ff5959","uses":2,"pages":1},{"value":"#ccc","uses":2,"pages":2},{"value":"rgba(255,255,255,.035)","uses":2,"pages":1},{"value":"rgba(68,230,255,.2)","uses":2,"pages":1},{"value":"#080817","uses":2,"pages":1},{"value":"rgba(255,255,255,.06)","uses":2,"pages":1},{"value":"rgba(0,212,255,0.025)","uses":2,"pages":1},{"value":"rgba(0,255,136,0.12)","uses":2,"pages":1},{"value":"rgba(255,51,102,0.12)","uses":2,"pages":1},{"value":"rgba(0,212,255,0.04)","uses":2,"pages":1},{"value":"rgba(0,212,255,0.15)","uses":2,"pages":1},{"value":"#d8d8cb","uses":2,"pages":1},{"value":"#0b0b12","uses":2,"pages":1},{"value":"#e8e6f0","uses":2,"pages":1},{"value":"#8a86a0","uses":2,"pages":1},{"value":"#2a2838","uses":2,"pages":1},{"value":"#2b3c44","uses":2,"pages":1},{"value":"#172831","uses":2,"pages":1},{"value":"#112c28","uses":2,"pages":1},{"value":"#b2c8c5","uses":2,"pages":1},{"value":"#111e27","uses":2,"pages":1},{"value":"#13232c","uses":2,"pages":1},{"value":"#10121e","uses":1,"pages":1},{"value":"#eef0ff","uses":1,"pages":1},{"value":"#b5bbd0","uses":1,"pages":1},{"value":"#1b2031","uses":1,"pages":1},{"value":"#3a405a","uses":1,"pages":1},{"value":"#c5c9dc","uses":1,"pages":1},{"value":"#d8acff","uses":1,"pages":1},{"value":"#626d94","uses":1,"pages":1},{"value":"#343d61","uses":1,"pages":1},{"value":"#475482","uses":1,"pages":1},{"value":"#b5e7ed","uses":1,"pages":1},{"value":"#0c1019","uses":1,"pages":1},{"value":"#e7eefa","uses":1,"pages":1},{"value":"#9aaac0","uses":1,"pages":1},{"value":"#131b29","uses":1,"pages":1},{"value":"#c6d4e6","uses":1,"pages":1},{"value":"#25334a","uses":1,"pages":1},{"value":"#526680","uses":1,"pages":1},{"value":"#4266d5","uses":1,"pages":1},{"value":"#7792ed","uses":1,"pages":1},{"value":"#101927d9","uses":1,"pages":1},{"value":"#39465b","uses":1,"pages":1},{"value":"#c7d7ed","uses":1,"pages":1},{"value":"#3e5576","uses":1,"pages":1},{"value":"#aac2ef","uses":1,"pages":1},{"value":"#a9b9ce","uses":1,"pages":1},{"value":"#e9f0ff","uses":1,"pages":1},{"value":"#0b0b10","uses":1,"pages":1},{"value":"#13151d","uses":1,"pages":1},{"value":"#eaeaf2","uses":1,"pages":1},{"value":"#9aa0ab","uses":1,"pages":1},{"value":"#7a7cff","uses":1,"pages":1},{"value":"#2b3042","uses":1,"pages":1},{"value":"#cdd1db","uses":1,"pages":1},{"value":"#0f1117","uses":1,"pages":1},{"value":"#1b2030","uses":1,"pages":1},{"value":"#030307","uses":1,"pages":1},{"value":"#eafff8","uses":1,"pages":1},{"value":"#111827","uses":1,"pages":1},{"value":"#39ff14","uses":1,"pages":1},{"value":"#00ffbe33","uses":1,"pages":1},{"value":"#10b981","uses":1,"pages":1},{"value":"rgba(16,185,129,0.5)","uses":1,"pages":1},{"value":"rgba(245,158,11,0.5)","uses":1,"pages":1},{"value":"rgba(6,182,212,0.5)","uses":1,"pages":1},{"value":"rgba(244,63,94,0.5)","uses":1,"pages":1},{"value":"rgba(139,92,246,0.15)","uses":1,"pages":1},{"value":"rgba(6,182,212,0.1)","uses":1,"pages":1},{"value":"rgba(16,185,129,0.05)","uses":1,"pages":1},{"value":"rgba(30,41,59,0.4)","uses":1,"pages":1},{"value":"#1e1b4b","uses":1,"pages":1},{"value":"#be185d","uses":1,"pages":1},{"value":"#e11d48","uses":1,"pages":1},{"value":"#f97316","uses":1,"pages":1},{"value":"rgba(5,5,8,0.95)","uses":1,"pages":1},{"value":"rgba(16,185,129,0.2)","uses":1,"pages":1},{"value":"#34d399","uses":1,"pages":1},{"value":"rgba(16,185,129,0.3)","uses":1,"pages":1},{"value":"rgba(244,63,94,0.2)","uses":1,"pages":1},{"value":"#fb7185","uses":1,"pages":1}],"fonts":[{"value":"'JetBrains Mono', monospace","uses":85,"pages":3},{"value":"var(--mono)","uses":36,"pages":6},{"value":"var(--font-mono)","uses":12,"pages":3},{"value":"inherit","uses":11,"pages":4},{"value":"'Source Sans 3', sans-serif","uses":6,"pages":2},{"value":"'Courier New', monospace","uses":6,"pages":5},{"value":"Georgia, \"Times New Roman\", serif","uses":5,"pages":5},{"value":"Consolas,monospace","uses":4,"pages":2},{"value":"monospace","uses":4,"pages":1},{"value":"var(--font)","uses":3,"pages":2},{"value":"var(--font-primary)","uses":3,"pages":1},{"value":"system-ui,sans-serif","uses":2,"pages":2},{"value":"ui-monospace,monospace","uses":2,"pages":2},{"value":"'Inter', sans-serif","uses":2,"pages":1},{"value":"'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif","uses":2,"pages":2},{"value":"'Segoe UI', Tahoma, Geneva, Verdana, sans-serif","uses":2,"pages":1},{"value":"Inter,ui-sans-serif,system-ui,-apple-system,BlinkMacSystemFont,\"Segoe UI\",sans-serif","uses":2,"pages":2},{"value":"'Segoe UI',system-ui,sans-serif","uses":2,"pages":2},{"value":"'SF Mono', 'Fira Code', monospace","uses":2,"pages":1},{"value":"system-ui","uses":1,"pages":1},{"value":"'Space Grotesk', sans-serif","uses":1,"pages":1},{"value":"'Inter', system-ui, -apple-system, sans-serif","uses":1,"pages":1},{"value":"'Playfair Display', Georgia, serif","uses":1,"pages":1},{"value":"'ui-mono'","uses":1,"pages":1},{"value":"system-ui,-apple-system,sans-serif","uses":1,"pages":1},{"value":"system-ui, sans-serif","uses":1,"pages":1},{"value":"-apple-system,BlinkMacSystemFont,'Segoe UI',sans-serif","uses":1,"pages":1},{"value":"Inter,system-ui,Segoe UI,Arial,sans-serif","uses":1,"pages":1},{"value":"ui-monospace,SFMono-Regular,Consolas,monospace","uses":1,"pages":1},{"value":"-apple-system, BlinkMacSystemFont, 'SF Pro', 'Segoe UI', Roboto, monospace","uses":1,"pages":1},{"value":"'SF Mono', monospace","uses":1,"pages":1},{"value":"var(--font-ui)","uses":1,"pages":1},{"value":"ui-monospace,SFMono-Regular,monospace","uses":1,"pages":1}],"radii":[{"value":"8px","uses":51,"pages":23},{"value":"12px","uses":37,"pages":13},{"value":"50%","uses":35,"pages":10},{"value":"3px","uses":34,"pages":21},{"value":"6px","uses":31,"pages":7},{"value":"2px","uses":30,"pages":13},{"value":"4px","uses":24,"pages":9},{"value":"10px","uses":23,"pages":11},{"value":"20px","uses":19,"pages":16},{"value":"999px","uses":17,"pages":5},{"value":"9px","uses":16,"pages":15},{"value":"14px","uses":12,"pages":4},{"value":"5px","uses":10,"pages":4},{"value":"7px","uses":7,"pages":3},{"value":"16px","uses":6,"pages":5},{"value":"0","uses":3,"pages":1},{"value":"18px","uses":3,"pages":3},{"value":"1px","uses":3,"pages":2},{"value":"24px 24px 0 0","uses":2,"pages":2},{"value":"var(--radius-lg)","uses":2,"pages":1},{"value":"var(--radius)","uses":2,"pages":1},{"value":"inherit","uses":2,"pages":1},{"value":"9999px","uses":2,"pages":1},{"value":"30px","uses":1,"pages":1},{"value":"18px 18px 11px 11px","uses":1,"pages":1},{"value":"24px","uses":1,"pages":1},{"value":"13px","uses":1,"pages":1},{"value":"2px 2px 0 0","uses":1,"pages":1},{"value":"22px","uses":1,"pages":1},{"value":"16px 16px 0 0","uses":1,"pages":1},{"value":"8px 0 0 8px","uses":1,"pages":1}],"shadows":[{"value":"var(--shadow)","uses":5,"pages":3},{"value":"var(--shadow-soft)","uses":3,"pages":1},{"value":"0 0 20px rgba(139, 92, 246, 0.3), 0 0 40px rgba(139, 92, 246, 0.1)","uses":2,"pages":1},{"value":"0 0 0 2px rgba(139, 92, 246, 0.5)","uses":2,"pages":1},{"value":"0 0 50px rgba(0,0,0,0.5)","uses":2,"pages":1},{"value":"0 0 10px var(--positive)","uses":2,"pages":2},{"value":"0 10px 40px rgba(0,0,0,0.2)","uses":2,"pages":1},{"value":"0 0 0 3px rgba(102, 126, 234, 0.1)","uses":2,"pages":1},{"value":"0 0 20px var(--emerald-glow)","uses":1,"pages":1},{"value":"0 0 40px var(--purple-glow), inset 0 0 20px rgba(255,255,255,0.1)","uses":1,"pages":1},{"value":"0 4px 20px rgba(0,0,0,0.3)","uses":1,"pages":1},{"value":"0 0 30px currentColor","uses":1,"pages":1},{"value":"0 4px 20px var(--purple-glow)","uses":1,"pages":1},{"value":"0 4px 20px var(--emerald-glow)","uses":1,"pages":1},{"value":"0 4px 20px var(--amber-glow)","uses":1,"pages":1},{"value":"0 4px 20px var(--cyan-glow)","uses":1,"pages":1},{"value":"0 0 8px var(--emerald)","uses":1,"pages":1},{"value":"0 0 8px #22c55e","uses":1,"pages":1},{"value":"0 4px 18px rgba(209,127,176,.22)","uses":1,"pages":1},{"value":"0 0 0 3px rgba(209,127,176,.12)","uses":1,"pages":1},{"value":"0 4px 16px rgba(168,86,140,.25)","uses":1,"pages":1},{"value":"0 0 14px rgba(217,176,108,.6)","uses":1,"pages":1},{"value":"0 8px 32px rgba(209,127,176,.1)","uses":1,"pages":1},{"value":"0 -20px 70px rgba(0,0,0,.5)","uses":1,"pages":1},{"value":"inset 0 0 20px rgba(255, 255, 255, 0.05), 0 4px 12px rgba(0, 0, 0, 0.3)","uses":1,"pages":1},{"value":"inset 0 0 0 1px rgba(255, 255, 255, 0.1)","uses":1,"pages":1},{"value":"inset 0 0 30px rgba(255, 255, 255, 0.1), 0 8px 24px rgba(0, 0, 0, 0.4)","uses":1,"pages":1},{"value":"0 4px 0 #8A6D1F, 0 6px 16px rgba(212, 175, 55, 0.4), inset 0 2px 4px rgba(255, 255, 255, 0.5)","uses":1,"pages":1},{"value":"0 6px 0 #8A6D1F, 0 12px 24px rgba(212, 175, 55, 0.6), inset 0 2px 4px rgba(255, 255, 255, 0.5)","uses":1,"pages":1},{"value":"0 0 0 #8A6D1F, 0 0 0 rgba(212, 175, 55, 0.4), inset 0 4px 8px rgba(0, 0, 0, 0.3)","uses":1,"pages":1},{"value":"0 0 0 2px #8A2BE2","uses":1,"pages":1},{"value":"0 4px 24px rgba(0, 0, 0, 0.4)","uses":1,"pages":1},{"value":"0 4px 16px rgba(0, 0, 0, 0.3)","uses":1,"pages":1},{"value":"0 0 10px rgba(138, 43, 226, 0.6)","uses":1,"pages":1},{"value":"0 0 20px rgba(138, 43, 226, 0.3)","uses":1,"pages":1},{"value":"0 0 20px rgba(212, 175, 55, 0.3)","uses":1,"pages":1},{"value":"0 20px 60px rgba(0,0,0,0.3)","uses":1,"pages":1},{"value":"0 0 35px rgba(68,230,255,.2)","uses":1,"pages":1},{"value":"0 10px 35px rgba(0,0,0,.22)","uses":1,"pages":1},{"value":"0 0 12px rgba(68,230,255,.24)","uses":1,"pages":1},{"value":"0 0 16px rgba(68,230,255,.2)","uses":1,"pages":1},{"value":"0 25px 90px rgba(0,0,0,.55)","uses":1,"pages":1},{"value":"0 0 16px rgba(0,212,255,0.25)","uses":1,"pages":1},{"value":"0 0 20px rgba(0,212,255,0.08)","uses":1,"pages":1},{"value":"0 0 8px rgba(0,212,255,0.15)","uses":1,"pages":1},{"value":"0 4px 16px rgba(0,212,255,0.2)","uses":1,"pages":1},{"value":"0 2px 8px rgba(0,212,255,0.15)","uses":1,"pages":1},{"value":"0 20px 60px var(--shadow)","uses":1,"pages":1},{"value":"0 8px 32px var(--shadow)","uses":1,"pages":1},{"value":"0 0 14px #9fd3be44","uses":1,"pages":1},{"value":"0 12px 45px #0006","uses":1,"pages":1},{"value":"0 -8px 40px #0007","uses":1,"pages":1}],"gradients":[{"value":"linear-gradient(135deg, #667eea 0%, #764ba2 100%)","uses":5,"pages":1},{"value":"linear-gradient(135deg, var(--accent), var(--accent3))","uses":5,"pages":1},{"value":"linear-gradient(135deg,var(--accent),var(--accent2))","uses":4,"pages":2},{"value":"linear-gradient(135deg,#a8568c,#7d5cb8)","uses":3,"pages":1},{"value":"linear-gradient(135deg, var(--cyan), #0891b2)","uses":2,"pages":1},{"value":"linear-gradient(135deg, var(--emerald), #059669)","uses":2,"pages":1},{"value":"linear-gradient(135deg, var(--amber), #d97706)","uses":2,"pages":1},{"value":"linear-gradient(135deg, rgba(30, 41, 59, 0.6) 0%, rgba(15, 23, 42, 0.8) 100%)","uses":2,"pages":1},{"value":"radial-gradient(ellipse at 20% 20%, rgba(120, 119, 198, 0.3) 0%, transparent 50%)","uses":2,"pages":1},{"value":"radial-gradient(ellipse at 80% 80%, rgba(138, 92, 246, 0.2) 0%, transparent 50%)","uses":2,"pages":1},{"value":"radial-gradient(ellipse at 50% 50%, rgba(56, 189, 248, 0.1) 0%, transparent 70%)","uses":2,"pages":1},{"value":"linear-gradient(90deg, transparent, rgba(255,255,255,0.2), transparent)","uses":2,"pages":1},{"value":"linear-gradient(0deg, transparent 0, transparent 3px, oklch(0.8 0.03 220 / 0.012) 3px, oklch(0.8 0.03 220 / 0.012) 4px)","uses":2,"pages":2},{"value":"radial-gradient(oklch(0.55 0.035 250 / 0.18) 0.6px, transparent 0.6px)","uses":2,"pages":2},{"value":"linear-gradient(135deg, #D4AF37 0%, #F8E9A1 50%, #B8941F 100%)","uses":2,"pages":1},{"value":"linear-gradient(90deg, var(--accent), var(--accent3))","uses":2,"pages":1},{"value":"radial-gradient(ellipse at 20% 20%, rgba(139, 92, 246, 0.15) 0%, transparent 50%)","uses":1,"pages":1},{"value":"radial-gradient(ellipse at 80% 80%, rgba(6, 182, 212, 0.1) 0%, transparent 50%)","uses":1,"pages":1},{"value":"radial-gradient(ellipse at 50% 50%, rgba(16, 185, 129, 0.05) 0%, transparent 70%)","uses":1,"pages":1},{"value":"linear-gradient(135deg, rgba(30, 41, 59, 0.4) 0%, rgba(15, 23, 42, 0.6) 100%)","uses":1,"pages":1},{"value":"radial-gradient(circle at 30% 30%, var(--purple), #1e1b4b)","uses":1,"pages":1},{"value":"linear-gradient(135deg, #ec4899, #be185d)","uses":1,"pages":1},{"value":"linear-gradient(135deg, #8b5cf6, #7c3aed)","uses":1,"pages":1},{"value":"linear-gradient(135deg, #f43f5e, #e11d48)","uses":1,"pages":1},{"value":"linear-gradient(135deg, #06b6d4, #0891b2)","uses":1,"pages":1},{"value":"linear-gradient(135deg, #f59e0b, #f97316)","uses":1,"pages":1},{"value":"linear-gradient(135deg, var(--purple), #a855f7)","uses":1,"pages":1},{"value":"linear-gradient(90deg, var(--purple), var(--cyan))","uses":1,"pages":1},{"value":"linear-gradient(90deg, transparent, rgba(255,255,255,0.3), transparent)","uses":1,"pages":1},{"value":"linear-gradient(180deg, #1e293b 0%, #0f172a 100%)","uses":1,"pages":1},{"value":"radial-gradient(900px 500px at 15% -5%,rgba(209,127,176,.07),transparent 60%)","uses":1,"pages":1},{"value":"radial-gradient(800px 480px at 88% 8%,rgba(165,140,216,.06),transparent 60%)","uses":1,"pages":1},{"value":"radial-gradient(circle at 35% 28%,#fff 0 3%,#eab0d0 12%,#a4528a 48%,#2e1527 78%)","uses":1,"pages":1},{"value":"linear-gradient(180deg,rgba(30,24,39,.7),rgba(21,17,28,.85))","uses":1,"pages":1},{"value":"linear-gradient(135deg,#96507e,#6a50a6)","uses":1,"pages":1},{"value":"radial-gradient(circle at 50% 75%,rgba(116,189,156,.09),transparent 32%)","uses":1,"pages":1},{"value":"radial-gradient(circle at 50% 40%,rgba(209,127,176,.1),transparent 36%)","uses":1,"pages":1},{"value":"linear-gradient(180deg,#ecd2bc,#c39c88)","uses":1,"pages":1},{"value":"linear-gradient(180deg,#71405f,#35202f)","uses":1,"pages":1},{"value":"linear-gradient(160deg,rgba(209,127,176,.06),transparent 55%)","uses":1,"pages":1},{"value":"radial-gradient(circle at var(--x, 50%) var(--y, 50%), rgba(255, 255, 255, 0.15) 0%, transparent 60%)","uses":1,"pages":1},{"value":"linear-gradient(to bottom, rgba(212, 175, 55, 0.5), rgba(138, 43, 226, 0.5))","uses":1,"pages":1},{"value":"linear-gradient(135deg, #8A2BE2 0%, #00FFFF 100%)","uses":1,"pages":1},{"value":"linear-gradient(90deg,#69478c,#d4a1eb)","uses":1,"pages":1},{"value":"linear-gradient(transparent, rgba(0,0,0,0.85))","uses":1,"pages":1},{"value":"linear-gradient(135deg, #14b8a6, #8b5cf6)","uses":1,"pages":1},{"value":"linear-gradient(135deg,#7a2ea2,#386d7a)","uses":1,"pages":1},{"value":"radial-gradient(circle at 20% 20%,#161626,#0a0a12 55%)","uses":1,"pages":1},{"value":"linear-gradient(135deg,#f5c518,#e8921a,#c084fc)","uses":1,"pages":1},{"value":"linear-gradient(135deg,#f5c518,#e8921a)","uses":1,"pages":1},{"value":"radial-gradient(circle at 10% 4%,rgba(182,108,255,.25),transparent 30%)","uses":1,"pages":1},{"value":"radial-gradient(circle at 85% 12%,rgba(68,230,255,.18),transparent 28%)","uses":1,"pages":1},{"value":"linear-gradient(160deg,#04040d,#09051c 52%,#12061f)","uses":1,"pages":1},{"value":"linear-gradient(135deg,rgba(182,108,255,.95),rgba(68,230,255,.55))","uses":1,"pages":1},{"value":"linear-gradient(180deg,rgba(255,255,255,.067),rgba(255,255,255,.025))","uses":1,"pages":1},{"value":"linear-gradient(rgba(0,212,255,0.025) 1px, transparent 1px)","uses":1,"pages":1},{"value":"linear-gradient(90deg, rgba(0,212,255,0.025) 1px, transparent 1px)","uses":1,"pages":1}],"spacing":[{"value":"8px","uses":77,"pages":29},{"value":"12px","uses":72,"pages":33},{"value":"10px","uses":65,"pages":18},{"value":"6px","uses":53,"pages":26},{"value":"0","uses":27,"pages":15},{"value":"4px","uses":27,"pages":13},{"value":"14px","uses":25,"pages":14},{"value":"5px","uses":23,"pages":6},{"value":"16px","uses":22,"pages":13},{"value":"20px","uses":20,"pages":9},{"value":"7px","uses":20,"pages":4},{"value":"18px","uses":18,"pages":16},{"value":"0.5rem","uses":16,"pages":2},{"value":"11px","uses":15,"pages":15},{"value":"9px","uses":13,"pages":7},{"value":"10px 12px","uses":12,"pages":11},{"value":"3px","uses":11,"pages":8},{"value":"14px 18px","uses":11,"pages":11},{"value":"8px 10px","uses":10,"pages":8},{"value":"4px 8px 4px 0","uses":10,"pages":5},{"value":"1rem","uses":10,"pages":3},{"value":"1.5rem","uses":10,"pages":4},{"value":"12px 14px","uses":9,"pages":8},{"value":"1px 4px","uses":9,"pages":9},{"value":"2px 6px","uses":9,"pages":9},{"value":"0 3px","uses":9,"pages":9},{"value":"0 5px","uses":9,"pages":9},{"value":"0.8rem","uses":9,"pages":2},{"value":"5px 10px","uses":8,"pages":8},{"value":".75rem","uses":8,"pages":3},{"value":"2rem","uses":7,"pages":7},{"value":"0 10px","uses":7,"pages":4},{"value":"15px","uses":7,"pages":2},{"value":"14px 16px","uses":6,"pages":6},{"value":"2px 8px","uses":6,"pages":5},{"value":"12px 16px","uses":6,"pages":3},{"value":"16px 0","uses":6,"pages":4},{"value":"10px 0","uses":6,"pages":3},{"value":"9px 14px","uses":6,"pages":6},{"value":"6px 10px","uses":5,"pages":5},{"value":"6px 12px","uses":5,"pages":4},{"value":"22px","uses":5,"pages":5},{"value":"1.5em","uses":5,"pages":5},{"value":"2em","uses":5,"pages":5},{"value":"0 14px","uses":5,"pages":3},{"value":"28px 32px 12px","uses":5,"pages":5},{"value":"20px 32px 48px","uses":5,"pages":5},{"value":"3px 0","uses":5,"pages":5},{"value":"10px 14px","uses":4,"pages":4},{"value":"9px 6px","uses":4,"pages":2},{"value":"8px 12px","uses":4,"pages":3},{"value":"0.6rem 1rem","uses":4,"pages":1},{"value":"0.6rem","uses":4,"pages":2},{"value":".5rem","uses":4,"pages":2},{"value":"7px 0","uses":4,"pages":2},{"value":"12px 20px","uses":3,"pages":3},{"value":"8px 16px","uses":3,"pages":3},{"value":"24px","uses":3,"pages":3},{"value":"10px 16px","uses":3,"pages":2},{"value":"4px 6px","uses":3,"pages":3},{"value":"22px 20px","uses":3,"pages":3},{"value":"4px 8px","uses":3,"pages":1},{"value":"6px 8px","uses":3,"pages":2},{"value":"8px 0","uses":3,"pages":2},{"value":"0.4rem","uses":3,"pages":2},{"value":"0.4rem 0.8rem","uses":3,"pages":1},{"value":".2rem","uses":3,"pages":1},{"value":".6rem","uses":3,"pages":1},{"value":"8px 14px","uses":3,"pages":3},{"value":"0 22px","uses":3,"pages":1},{"value":"18px 22px","uses":2,"pages":2},{"value":"0 20px","uses":2,"pages":2},{"value":"6px 11px","uses":2,"pages":2},{"value":"4px 12px","uses":2,"pages":2},{"value":"28px 20px","uses":2,"pages":2},{"value":"1px","uses":2,"pages":2},{"value":"10px 18px","uses":2,"pages":2},{"value":"8px 18px","uses":2,"pages":2},{"value":"8px 22px","uses":2,"pages":2},{"value":"7px 20px","uses":2,"pages":2}]},"components":[{"kind":"text","selector":"h1","css":"font-size:1.5rem;margin-bottom:5px","from":"15d83af7-SWARM-OS-Zhouyi-source-pass-2026-10-17-1/SWARM-OS-recursive-primitive-kernel/zhouyi-explorer.html"},{"kind":"card","selector":".panel","css":"background:#1b2031;border:1px solid #3a405a;border-radius:18px;padding:18px;margin:14px 0","from":"15d83af7-SWARM-OS-Zhouyi-source-pass-2026-10-17-1/SWARM-OS-recursive-primitive-kernel/zhouyi-explorer.html"},{"kind":"button","selector":".line:focus-visible,button:focus-visible","css":"outline:3px solid #d8acff","from":"15d83af7-SWARM-OS-Zhouyi-source-pass-2026-10-17-1/SWARM-OS-recursive-primitive-kernel/zhouyi-explorer.html"},{"kind":"button","selector":"button","css":"border:1px solid #626d94;border-radius:10px;background:#343d61;color:white;padding:12px;cursor:pointer","from":"15d83af7-SWARM-OS-Zhouyi-source-pass-2026-10-17-1/SWARM-OS-recursive-primitive-kernel/zhouyi-explorer.html"},{"kind":"button","selector":"button:hover","css":"background:#475482","from":"15d83af7-SWARM-OS-Zhouyi-source-pass-2026-10-17-1/SWARM-OS-recursive-primitive-kernel/zhouyi-explorer.html"},{"kind":"text","selector":".muted","css":"font-size:.85rem","from":"15d83af7-SWARM-OS-Zhouyi-source-pass-2026-10-17-1/SWARM-OS-recursive-primitive-kernel/zhouyi-explorer.html"},{"kind":"input","selector":"input[type=range]","css":"width:100%","from":"15d83af7-SWARM-OS-Zhouyi-source-pass-2026-10-17-1/SWARM-OS-recursive-primitive-kernel/zhouyi-explorer.html"},{"kind":"header","selector":"header","css":"padding:18px 22px;border-bottom:1px solid #303a4c;display:flex;justify-content:space-between;align-items:center","from":"3f9743e4-Morph3D-Standalone_1/morph3d/index.html"},{"kind":"text","selector":"h1","css":"margin:0;font-size:22px","from":"3f9743e4-Morph3D-Standalone_1/morph3d/index.html"},{"kind":"text","selector":"small,.muted","css":"color:#9aaac0","from":"3f9743e4-Morph3D-Standalone_1/morph3d/index.html"},{"kind":"text","selector":"label","css":"display:block;font-size:13px;color:#c6d4e6;margin-bottom:7px","from":"3f9743e4-Morph3D-Standalone_1/morph3d/index.html"},{"kind":"input","selector":"input[type=file]","css":"max-width:100%;font-size:12px","from":"3f9743e4-Morph3D-Standalone_1/morph3d/index.html"},{"kind":"button","selector":"button,select","css":"background:#25334a;color:white;border:1px solid #526680;border-radius:9px;padding:10px;cursor:pointer;width:100%","from":"3f9743e4-Morph3D-Standalone_1/morph3d/index.html"},{"kind":"button","selector":"button.primary","css":"background:#4266d5;border-color:#7792ed","from":"3f9743e4-Morph3D-Standalone_1/morph3d/index.html"},{"kind":"button","selector":"button:hover","css":"filter:brightness(1.18)","from":"3f9743e4-Morph3D-Standalone_1/morph3d/index.html"},{"kind":"list","selector":".row","css":"display:flex;gap:8px","from":"3f9743e4-Morph3D-Standalone_1/morph3d/index.html"},{"kind":"list","selector":".row>*","css":"flex:1;min-width:0","from":"3f9743e4-Morph3D-Standalone_1/morph3d/index.html"},{"kind":"chip","selector":".pill","css":"border:1px solid #3e5576;padding:5px 9px;border-radius:30px;font-size:11px;color:#aac2ef","from":"3f9743e4-Morph3D-Standalone_1/morph3d/index.html"},{"kind":"header","selector":"header","css":"display:flex;align-items:center;justify-content:space-between;padding:14px 18px;border-bottom:1px solid #27364a","from":"5a1dd004-Morph3D-VolumeWorld-v3_1/Morph3D-v3/index.html"},{"kind":"text","selector":"h1","css":"font-size:20px;margin:0","from":"5a1dd004-Morph3D-VolumeWorld-v3_1/Morph3D-v3/index.html"},{"kind":"button","selector":"button,input","css":"width:100%;margin:7px 0 15px","from":"5a1dd004-Morph3D-VolumeWorld-v3_1/Morph3D-v3/index.html"},{"kind":"button","selector":"button","css":"background:#2a5478;border:1px solid #527a99;color:white;padding:12px;border-radius:9px;font-weight:600","from":"5a1dd004-Morph3D-VolumeWorld-v3_1/Morph3D-v3/index.html"},{"kind":"button","selector":"button:active","css":"background:#416b8c","from":"5a1dd004-Morph3D-VolumeWorld-v3_1/Morph3D-v3/index.html"},{"kind":"input","selector":"input[type=file]","css":"font-size:12px","from":"5a1dd004-Morph3D-VolumeWorld-v3_1/Morph3D-v3/index.html"},{"kind":"chip","selector":".tag","css":"font-size:11px;border:1px solid #365774;border-radius:20px;padding:6px;color:#b5d5f0","from":"5a1dd004-Morph3D-VolumeWorld-v3_1/Morph3D-v3/index.html"},{"kind":"header","selector":"header","css":"padding:12px","from":"5a1dd004-Morph3D-VolumeWorld-v3_1/Morph3D-v3/index.html"},{"kind":"text","selector":"h1","css":"font-size:17px","from":"5a1dd004-Morph3D-VolumeWorld-v3_1/Morph3D-v3/index.html"},{"kind":"header","selector":".header","css":"display:flex;justify-content:space-between;gap:16px;align-items:center;margin-bottom:24px","from":"61439fc4-youniverse_yijing_bundle/youniverse_yijing_bundle/assets/style.css"},{"kind":"text","selector":"h1","css":"font-size:28px;margin:0","from":"61439fc4-youniverse_yijing_bundle/youniverse_yijing_bundle/assets/style.css"},{"kind":"button","selector":"button,.badge","css":"background:var(--card);color:var(--text);padding:10px 14px;border:1px solid #202433;border-radius:12px;box-shadow:var(--shadow);cursor:pointer","from":"61439fc4-youniverse_yijing_bundle/youniverse_yijing_bundle/assets/style.css"},{"kind":"button","selector":"button:hover","css":"border-color:#2b3042","from":"61439fc4-youniverse_yijing_bundle/youniverse_yijing_bundle/assets/style.css"},{"kind":"grid","selector":".grid","css":"display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:16px","from":"61439fc4-youniverse_yijing_bundle/youniverse_yijing_bundle/assets/style.css"},{"kind":"card","selector":".card","css":"background:var(--card);border:1px solid #202433;border-radius:16px;padding:18px;box-shadow:var(--shadow)","from":"61439fc4-youniverse_yijing_bundle/youniverse_yijing_bundle/assets/style.css"},{"kind":"card","selector":".card h2","css":"font-size:18px;margin:0 0 10px 0;color:#cdd1db","from":"61439fc4-youniverse_yijing_bundle/youniverse_yijing_bundle/assets/style.css"},{"kind":"tray","selector":".footer","css":"opacity:.7;margin-top:24px;font-size:14px","from":"61439fc4-youniverse_yijing_bundle/youniverse_yijing_bundle/assets/style.css"},{"kind":"button","selector":"button","css":"background:#111827;color:#fff;border:1px solid #00ffbe66;border-radius:9px;padding:10px 12px;margin:4px","from":"89bd1ed2-MorphOS_v28_BEHAVIOR_COMPILER_PATCH_1/MorphOS_v28_BEHAVIOR_COMPILER_PATCH_TEST.html"},{"kind":"input","selector":"textarea","css":"width:100%;height:260px;background:#000;color:#39ff14;border:1px solid #00ffbe33;border-radius:12px;padding:10px","from":"89bd1ed2-MorphOS_v28_BEHAVIOR_COMPILER_PATCH_1/MorphOS_v28_BEHAVIOR_COMPILER_PATCH_TEST.html"},{"kind":"card","selector":".glass-card","css":"background: linear-gradient(135deg, rgba(30, 41, 59, 0.4) 0%, rgba(15, 23, 42, 0.6) 100%); backdrop-filter: blur(12px); border: 1px solid rgba(255, 255, 255, 0.06); transition: all 0.3s ease;","from":"29e93b25-Kimi_Agent_Automated_Server_Setup/stellar-nexus-v3.html"},{"kind":"card","selector":".glass-card:hover","css":"border-color: rgba(139, 92, 246, 0.3); transform: translateY(-2px);","from":"29e93b25-Kimi_Agent_Automated_Server_Setup/stellar-nexus-v3.html"},{"kind":"card","selector":".glass-card.active","css":"border-color: var(--emerald); box-shadow: 0 0 20px var(--emerald-glow);","from":"29e93b25-Kimi_Agent_Automated_Server_Setup/stellar-nexus-v3.html"},{"kind":"button","selector":".btn","css":"padding: 12px 20px; border-radius: 12px; font-weight: 600; cursor: pointer; transition: all 0.2s; border: none; display: inline-flex; align-items: center; justify-content: center; gap: 8px; font-size: 14px;","from":"29e93b25-Kimi_Agent_Automated_Server_Setup/stellar-nexus-v3.html"},{"kind":"button","selector":".btn:active","css":"transform: scale(0.96);","from":"29e93b25-Kimi_Agent_Automated_Server_Setup/stellar-nexus-v3.html"},{"kind":"button","selector":".btn-primary","css":"background: linear-gradient(135deg, var(--purple), #a855f7); color: white; box-shadow: 0 4px 20px var(--purple-glow);","from":"29e93b25-Kimi_Agent_Automated_Server_Setup/stellar-nexus-v3.html"},{"kind":"button","selector":".btn-emerald","css":"background: linear-gradient(135deg, var(--emerald), #059669); color: white; box-shadow: 0 4px 20px var(--emerald-glow);","from":"29e93b25-Kimi_Agent_Automated_Server_Setup/stellar-nexus-v3.html"},{"kind":"button","selector":".btn-amber","css":"background: linear-gradient(135deg, var(--amber), #d97706); color: white; box-shadow: 0 4px 20px var(--amber-glow);","from":"29e93b25-Kimi_Agent_Automated_Server_Setup/stellar-nexus-v3.html"},{"kind":"button","selector":".btn-cyan","css":"background: linear-gradient(135deg, var(--cyan), #0891b2); color: white; box-shadow: 0 4px 20px var(--cyan-glow);","from":"29e93b25-Kimi_Agent_Automated_Server_Setup/stellar-nexus-v3.html"},{"kind":"header","selector":".bottom-nav","css":"position: fixed; bottom: 0; left: 0; right: 0; height: 80px; padding-bottom: env(safe-area-inset-bottom); background: rgba(5, 5, 8, 0.95); backdrop-filter: blur(20px); border-top: 1px solid rgba(255, 255, 255, 0.08); display: flex; justify-content: space-around; align-items: center; z-index: 1000;","from":"29e93b25-Kimi_Agent_Automated_Server_Setup/stellar-nexus-v3.html"},{"kind":"header","selector":".nav-item","css":"display: flex; flex-direction: column; align-items: center; gap: 4px; color: #64748b; font-size: 11px; font-weight: 500; transition: all 0.2s; cursor: pointer; padding: 8px 16px; border-radius: 12px; min-width: 64px; border: none; background: transparent;","from":"29e93b25-Kimi_Agent_Automated_Server_Setup/stellar-nexus-v3.html"},{"kind":"header","selector":".nav-item.active","css":"color: var(--purple); background: rgba(139, 92, 246, 0.1);","from":"29e93b25-Kimi_Agent_Automated_Server_Setup/stellar-nexus-v3.html"},{"kind":"chip","selector":".badge-running","css":"background: rgba(139, 92, 246, 0.2); color: #a78bfa; border: 1px solid rgba(139, 92, 246, 0.3);","from":"29e93b25-Kimi_Agent_Automated_Server_Setup/stellar-nexus-v3.html"},{"kind":"chip","selector":".badge-waiting","css":"background: rgba(245, 158, 11, 0.2); color: #fbbf24; border: 1px solid rgba(245, 158, 11, 0.3);","from":"29e93b25-Kimi_Agent_Automated_Server_Setup/stellar-nexus-v3.html"},{"kind":"chip","selector":".badge-done","css":"background: rgba(16, 185, 129, 0.2); color: #34d399; border: 1px solid rgba(16, 185, 129, 0.3);","from":"29e93b25-Kimi_Agent_Automated_Server_Setup/stellar-nexus-v3.html"},{"kind":"chip","selector":".badge-error","css":"background: rgba(244, 63, 94, 0.2); color: #fb7185; border: 1px solid rgba(244, 63, 94, 0.3);","from":"29e93b25-Kimi_Agent_Automated_Server_Setup/stellar-nexus-v3.html"},{"kind":"modal","selector":".modal-overlay","css":"position: fixed; inset: 0; background: rgba(0,0,0,0.8); backdrop-filter: blur(8px); z-index: 2000; opacity: 0; visibility: hidden; transition: all 0.3s;","from":"29e93b25-Kimi_Agent_Automated_Server_Setup/stellar-nexus-v3.html"},{"kind":"modal","selector":".modal-overlay.active","css":"opacity: 1; visibility: visible;","from":"29e93b25-Kimi_Agent_Automated_Server_Setup/stellar-nexus-v3.html"},{"kind":"modal","selector":".modal-content","css":"position: fixed; bottom: 0; left: 0; right: 0; background: linear-gradient(180deg, #1e293b 0%, #0f172a 100%); border-top: 1px solid rgba(255,255,255,0.1); border-radius: 24px 24px 0 0; padding: 24px; max-height: 85vh; overflow-y: auto; transform: translateY(100%); transition: transform 0.3s cubic-bezier(0.16, 1, 0.3, 1); z-index: 2001;","from":"29e93b25-Kimi_Agent_Automated_Server_Setup/stellar-nexus-v3.html"},{"kind":"modal","selector":".modal-overlay.active .modal-content","css":"transform: translateY(0);","from":"29e93b25-Kimi_Agent_Automated_Server_Setup/stellar-nexus-v3.html"},{"kind":"card","selector":".glass-card","css":"background: linear-gradient(135deg, rgba(30, 41, 59, 0.6) 0%, rgba(15, 23, 42, 0.8) 100%); backdrop-filter: blur(12px); border: 1px solid rgba(255, 255, 255, 0.06);","from":"29e93b25-Kimi_Agent_Automated_Server_Setup/taskflow-mcp.html"},{"kind":"chip","selector":".badge-done","css":"background: rgba(34, 197, 94, 0.2); color: #4ade80; border: 1px solid rgba(34, 197, 94, 0.3);","from":"29e93b25-Kimi_Agent_Automated_Server_Setup/taskflow-mcp.html"},{"kind":"chip","selector":".badge-error","css":"background: rgba(239, 68, 68, 0.2); color: #f87171; border: 1px solid rgba(239, 68, 68, 0.3);","from":"29e93b25-Kimi_Agent_Automated_Server_Setup/taskflow-mcp.html"},{"kind":"chip","selector":".badge-connecting","css":"background: rgba(56, 189, 248, 0.2); color: #38bdf8; border: 1px solid rgba(56, 189, 248, 0.3); animation: pulse 2s infinite;","from":"29e93b25-Kimi_Agent_Automated_Server_Setup/taskflow-mcp.html"},{"kind":"input","selector":"input:focus, textarea:focus, select:focus","css":"outline: none; box-shadow: 0 0 0 2px rgba(139, 92, 246, 0.5);","from":"29e93b25-Kimi_Agent_Automated_Server_Setup/taskflow-mcp.html"},{"kind":"modal","selector":"/* Slide up modal */ .slide-up","css":"animation: slideUp 0.3s cubic-bezier(0.16, 1, 0.3, 1);","from":"29e93b25-Kimi_Agent_Automated_Server_Setup/taskflow.html"},{"kind":"chip","selector":"/* Status badges */ .badge-running","css":"background: rgba(139, 92, 246, 0.2); color: #a78bfa; border: 1px solid rgba(139, 92, 246, 0.3);","from":"29e93b25-Kimi_Agent_Automated_Server_Setup/taskflow.html"},{"kind":"input","selector":"/* Input focus */ input:focus, textarea:focus","css":"outline: none; box-shadow: 0 0 0 2px rgba(139, 92, 246, 0.5);","from":"29e93b25-Kimi_Agent_Automated_Server_Setup/taskflow.html"},{"kind":"button","selector":"button,input,textarea,select","css":"font:inherit;color:inherit","from":"42b55b1c-Kimi_Agent_Polish_App_Monetization_1/polish/stellar.css"},{"kind":"button","selector":"button","css":"cursor:pointer","from":"42b55b1c-Kimi_Agent_Polish_App_Monetization_1/polish/stellar.css"},{"kind":"card","selector":".boot-card","css":"height:100vh;display:flex;align-items:center;justify-content:center;gap:16px","from":"42b55b1c-Kimi_Agent_Polish_App_Monetization_1/polish/stellar.css"},{"kind":"card","selector":".boot-card span","css":"display:block;color:var(--muted);margin-top:6px;font-size:13px","from":"42b55b1c-Kimi_Agent_Polish_App_Monetization_1/polish/stellar.css"},{"kind":"chip","selector":".plan-badge","css":"font-size:11px;font-weight:600;padding:6px 12px;border-radius:999px;border:1px solid var(--line);background:var(--panel2);color:var(--muted);transition:border-color .15s,color .15s","from":"42b55b1c-Kimi_Agent_Polish_App_Monetization_1/polish/stellar.css"},{"kind":"chip","selector":".plan-badge:hover","css":"border-color:var(--fuchsia);color:var(--text)","from":"42b55b1c-Kimi_Agent_Polish_App_Monetization_1/polish/stellar.css"},{"kind":"chip","selector":".plan-badge.tier-pro,.plan-badge.tier-lab","css":"color:var(--amber);border-color:rgba(217,176,108,.35)","from":"42b55b1c-Kimi_Agent_Polish_App_Monetization_1/polish/stellar.css"},{"kind":"chip","selector":".plan-badge.tier-creator","css":"color:var(--violet);border-color:rgba(165,140,216,.35)","from":"42b55b1c-Kimi_Agent_Polish_App_Monetization_1/polish/stellar.css"},{"kind":"card","selector":".card","css":"background:linear-gradient(180deg,rgba(30,24,39,.7),rgba(21,17,28,.85));border:1px solid var(--line);border-radius:var(--radius-lg);box-shadow:var(--shadow-soft)","from":"42b55b1c-Kimi_Agent_Polish_App_Monetization_1/polish/stellar.css"},{"kind":"list","selector":".eyebrow","css":"font-size:10.5px;color:var(--amber);letter-spacing:.16em;text-transform:uppercase;font-weight:600","from":"42b55b1c-Kimi_Agent_Polish_App_Monetization_1/polish/stellar.css"},{"kind":"text","selector":".hero h1","css":"font-size:clamp(24px,3.4vw,32px);line-height:1.15;font-weight:650;letter-spacing:-.01em;margin:10px 0 10px;max-width:640px","from":"42b55b1c-Kimi_Agent_Polish_App_Monetization_1/polish/stellar.css"},{"kind":"card","selector":".panel","css":"display:none;animation:fadeUp .25s ease","from":"42b55b1c-Kimi_Agent_Polish_App_Monetization_1/polish/stellar.css"},{"kind":"card","selector":".panel.active","css":"display:block","from":"42b55b1c-Kimi_Agent_Polish_App_Monetization_1/polish/stellar.css"},{"kind":"grid","selector":"/* Layout primitives */ .grid","css":"display:grid;grid-template-columns:repeat(12,1fr);gap:16px","from":"42b55b1c-Kimi_Agent_Polish_App_Monetization_1/polish/stellar.css"},{"kind":"text","selector":".section h2,.section h3","css":"margin:0 0 12px","from":"42b55b1c-Kimi_Agent_Polish_App_Monetization_1/polish/stellar.css"},{"kind":"text","selector":".section h2","css":"font-size:19px;font-weight:650;letter-spacing:-.01em","from":"42b55b1c-Kimi_Agent_Polish_App_Monetization_1/polish/stellar.css"},{"kind":"text","selector":".section h3","css":"font-size:14px;font-weight:600;color:var(--text)","from":"42b55b1c-Kimi_Agent_Polish_App_Monetization_1/polish/stellar.css"},{"kind":"text","selector":".muted","css":"color:var(--muted);line-height:1.55;font-size:13.5px","from":"42b55b1c-Kimi_Agent_Polish_App_Monetization_1/polish/stellar.css"},{"kind":"list","selector":".row","css":"display:flex;gap:8px;align-items:center;flex-wrap:wrap","from":"42b55b1c-Kimi_Agent_Polish_App_Monetization_1/polish/stellar.css"},{"kind":"text","selector":".field label","css":"font-size:10.5px;color:var(--muted);text-transform:uppercase;letter-spacing:.08em;font-weight:600","from":"42b55b1c-Kimi_Agent_Polish_App_Monetization_1/polish/stellar.css"},{"kind":"input","selector":"/* Forms */ .input,.textarea,.select","css":"width:100%;background:#100c15;border:1px solid var(--line);color:var(--text);border-radius:12px;padding:11px 13px;outline:none;font-size:14px;transition:border-color .15s,box-shadow .15s","from":"42b55b1c-Kimi_Agent_Polish_App_Monetization_1/polish/stellar.css"},{"kind":"input","selector":".input::placeholder,.textarea::placeholder","css":"color:var(--dim)","from":"42b55b1c-Kimi_Agent_Polish_App_Monetization_1/polish/stellar.css"},{"kind":"input","selector":".textarea","css":"min-height:96px;resize:vertical;line-height:1.55","from":"42b55b1c-Kimi_Agent_Polish_App_Monetization_1/polish/stellar.css"},{"kind":"input","selector":".input:hover,.textarea:hover,.select:hover","css":"border-color:rgba(255,255,255,.14)","from":"42b55b1c-Kimi_Agent_Polish_App_Monetization_1/polish/stellar.css"},{"kind":"input","selector":".input:focus,.textarea:focus,.select:focus","css":"border-color:rgba(209,127,176,.55);box-shadow:0 0 0 3px rgba(209,127,176,.12)","from":"42b55b1c-Kimi_Agent_Polish_App_Monetization_1/polish/stellar.css"},{"kind":"button","selector":"/* Buttons */ .btn","css":"border:1px solid var(--line);background:var(--panel2);color:var(--text);padding:10px 16px;border-radius:12px;font-size:13.5px;font-weight:550;transition:background .15s,border-color .15s,transform .1s,box-shadow .15s","from":"42b55b1c-Kimi_Agent_Polish_App_Monetization_1/polish/stellar.css"},{"kind":"button","selector":".btn:hover","css":"border-color:rgba(255,255,255,.2);background:var(--panel3)","from":"42b55b1c-Kimi_Agent_Polish_App_Monetization_1/polish/stellar.css"},{"kind":"button","selector":".btn:active","css":"transform:translateY(1px)","from":"42b55b1c-Kimi_Agent_Polish_App_Monetization_1/polish/stellar.css"},{"kind":"button","selector":".btn.primary","css":"background:linear-gradient(135deg,#a8568c,#7d5cb8);border-color:transparent;box-shadow:0 4px 16px rgba(168,86,140,.25)","from":"42b55b1c-Kimi_Agent_Polish_App_Monetization_1/polish/stellar.css"},{"kind":"button","selector":".btn.primary:hover","css":"filter:brightness(1.08);background:linear-gradient(135deg,#a8568c,#7d5cb8)","from":"42b55b1c-Kimi_Agent_Polish_App_Monetization_1/polish/stellar.css"},{"kind":"button","selector":".btn.good","css":"border-color:rgba(116,189,156,.35);color:#93d4b8","from":"42b55b1c-Kimi_Agent_Polish_App_Monetization_1/polish/stellar.css"},{"kind":"button","selector":".btn.amber","css":"border-color:rgba(217,176,108,.35);color:#e3c48c","from":"42b55b1c-Kimi_Agent_Polish_App_Monetization_1/polish/stellar.css"},{"kind":"button","selector":".btn.danger","css":"border-color:rgba(224,138,144,.35);color:#e8a6ab","from":"42b55b1c-Kimi_Agent_Polish_App_Monetization_1/polish/stellar.css"},{"kind":"button","selector":".btn.small","css":"padding:6px 12px;font-size:12px;border-radius:10px","from":"42b55b1c-Kimi_Agent_Polish_App_Monetization_1/polish/stellar.css"},{"kind":"button","selector":".btn:disabled","css":"opacity:.45;cursor:not-allowed;transform:none","from":"42b55b1c-Kimi_Agent_Polish_App_Monetization_1/polish/stellar.css"},{"kind":"chip","selector":".pill","css":"display:inline-flex;align-items:center;gap:5px;padding:5px 10px;border-radius:999px;background:#120d18;border:1px solid var(--line);font-size:10.5px;color:var(--muted)","from":"42b55b1c-Kimi_Agent_Polish_App_Monetization_1/polish/stellar.css"},{"kind":"list","selector":"/* Lists & events */ .list","css":"display:grid;gap:10px","from":"42b55b1c-Kimi_Agent_Polish_App_Monetization_1/polish/stellar.css"},{"kind":"grid","selector":".metric-grid","css":"display:grid;grid-template-columns:repeat(4,1fr);gap:10px","from":"42b55b1c-Kimi_Agent_Polish_App_Monetization_1/polish/stellar.css"},{"kind":"list","selector":"/* Chat */ .chat-log","css":"height:380px;overflow-y:auto;display:flex;flex-direction:column;gap:10px;padding:6px 2px","from":"42b55b1c-Kimi_Agent_Polish_App_Monetization_1/polish/stellar.css"},{"kind":"input","selector":".chat-input","css":"display:flex;gap:10px;margin-top:12px","from":"42b55b1c-Kimi_Agent_Polish_App_Monetization_1/polish/stellar.css"},{"kind":"input","selector":".chat-input .input","css":"flex:1","from":"42b55b1c-Kimi_Agent_Polish_App_Monetization_1/polish/stellar.css"},{"kind":"text","selector":".world-label","css":"position:absolute;left:18px;bottom:16px;right:18px;display:flex;justify-content:space-between;gap:8px;color:var(--muted);font-size:10.5px;flex-wrap:wrap","from":"42b55b1c-Kimi_Agent_Polish_App_Monetization_1/polish/stellar.css"},{"kind":"text","selector":".pricing-head h2","css":"font-size:24px;margin:10px 0 8px","from":"42b55b1c-Kimi_Agent_Polish_App_Monetization_1/polish/stellar.css"},{"kind":"card","selector":".tier-card","css":"position:relative;display:flex;flex-direction:column;gap:0","from":"42b55b1c-Kimi_Agent_Polish_App_Monetization_1/polish/stellar.css"},{"kind":"card","selector":".tier-card h3","css":"font-size:17px;margin:0","from":"42b55b1c-Kimi_Agent_Polish_App_Monetization_1/polish/stellar.css"},{"kind":"card","selector":".tier-card.popular","css":"border-color:rgba(209,127,176,.45);box-shadow:0 8px 32px rgba(209,127,176,.1)","from":"42b55b1c-Kimi_Agent_Polish_App_Monetization_1/polish/stellar.css"},{"kind":"card","selector":".tier-card.current","css":"border-color:rgba(116,189,156,.4)","from":"42b55b1c-Kimi_Agent_Polish_App_Monetization_1/polish/stellar.css"},{"kind":"modal","selector":"/* Lock overlay */ .locked-wrap","css":"position:relative","from":"42b55b1c-Kimi_Agent_Polish_App_Monetization_1/polish/stellar.css"},{"kind":"modal","selector":".lock-overlay","css":"display:flex;flex-direction:column;align-items:center;gap:6px;text-align:center;padding:28px 20px;border:1px dashed rgba(217,176,108,.3);border-radius:14px;background:rgba(217,176,108,.04)","from":"42b55b1c-Kimi_Agent_Polish_App_Monetization_1/polish/stellar.css"},{"kind":"modal","selector":".lock-overlay .lock-icon","css":"font-size:22px;color:var(--amber)","from":"42b55b1c-Kimi_Agent_Polish_App_Monetization_1/polish/stellar.css"},{"kind":"modal","selector":".lock-overlay strong","css":"font-size:14px","from":"42b55b1c-Kimi_Agent_Polish_App_Monetization_1/polish/stellar.css"},{"kind":"modal","selector":".lock-overlay p","css":"margin:0 0 8px;color:var(--muted);font-size:12.5px","from":"42b55b1c-Kimi_Agent_Polish_App_Monetization_1/polish/stellar.css"},{"kind":"text","selector":".onboard h2","css":"margin:4px 0 10px;font-size:22px","from":"42b55b1c-Kimi_Agent_Polish_App_Monetization_1/polish/stellar.css"},{"kind":"header","selector":"/* Bottom nav */ .bottom-nav","css":"position:fixed;z-index:50;left:12px;right:12px;bottom:max(10px,env(safe-area-inset-bottom));height:62px;border:1px solid var(--line);border-radius:20px;background:rgba(18,15,23,.92);backdrop-filter:blur(16px);-webkit-backdrop-filter:blur(16px);box-shadow:var(--shadow);display:grid;grid-template-columns:repeat(5,1fr);padding:6px","from":"42b55b1c-Kimi_Agent_Polish_App_Monetization_1/polish/stellar.css"},{"kind":"header","selector":".nav-btn","css":"border:0;background:transparent;color:var(--muted);font-size:10px;border-radius:14px;display:grid;place-items:center;gap:1px;transition:color .15s,background .15s","from":"42b55b1c-Kimi_Agent_Polish_App_Monetization_1/polish/stellar.css"},{"kind":"header","selector":".nav-btn b","css":"font-size:18px;font-weight:400","from":"42b55b1c-Kimi_Agent_Polish_App_Monetization_1/polish/stellar.css"},{"kind":"header","selector":".nav-btn.active","css":"color:var(--text);background:rgba(209,127,176,.13)","from":"42b55b1c-Kimi_Agent_Polish_App_Monetization_1/polish/stellar.css"},{"kind":"header","selector":".bottom-nav","css":"display:none","from":"42b55b1c-Kimi_Agent_Polish_App_Monetization_1/polish/stellar.css"},{"kind":"modal","selector":"/* Modals & toast */ .modal-backdrop","css":"position:fixed;inset:0;background:rgba(6,4,9,.72);backdrop-filter:blur(4px);z-index:100;display:none;align-items:flex-end;justify-content:center","from":"42b55b1c-Kimi_Agent_Polish_App_Monetization_1/polish/stellar.css"},{"kind":"modal","selector":".modal-backdrop.open","css":"display:flex","from":"42b55b1c-Kimi_Agent_Polish_App_Monetization_1/polish/stellar.css"},{"kind":"modal","selector":".modal","css":"width:min(680px,100%);max-height:88vh;overflow-y:auto;background:var(--deep);border:1px solid var(--line);border-radius:24px 24px 0 0;padding:24px 20px max(24px,env(safe-area-inset-bottom));box-shadow:0 -20px 70px rgba(0,0,0,.5);animation:sheetUp .25s ease","from":"42b55b1c-Kimi_Agent_Polish_App_Monetization_1/polish/stellar.css"},{"kind":"modal","selector":".modal-backdrop","css":"align-items:center","from":"42b55b1c-Kimi_Agent_Polish_App_Monetization_1/polish/stellar.css"},{"kind":"modal","selector":".modal","css":"border-radius:24px","from":"42b55b1c-Kimi_Agent_Polish_App_Monetization_1/polish/stellar.css"},{"kind":"grid","selector":".metric-grid","css":"grid-template-columns:repeat(2,1fr)","from":"42b55b1c-Kimi_Agent_Polish_App_Monetization_1/polish/stellar.css"},{"kind":"list","selector":".chat-log","css":"height:320px","from":"42b55b1c-Kimi_Agent_Polish_App_Monetization_1/polish/stellar.css"},{"kind":"input","selector":"/* Book Reading Room */ .file-input","css":"padding:9px 11px;line-height:1.4;cursor:pointer","from":"42b55b1c-Kimi_Agent_Polish_App_Monetization_1/polish/stellar.css"},{"kind":"button","selector":".file-input::file-selector-button","css":"margin-right:10px;border:1px solid var(--line);background:var(--panel2);color:var(--text);padding:7px 11px;border-radius:10px;cursor:pointer;font:inherit;font-size:12px;transition:border-color .2s","from":"42b55b1c-Kimi_Agent_Polish_App_Monetization_1/polish/stellar.css"},{"kind":"button","selector":".file-input::file-selector-button:hover","css":"border-color:var(--accent,rgba(227,72,167,.65))","from":"42b55b1c-Kimi_Agent_Polish_App_Monetization_1/polish/stellar.css"},{"kind":"list","selector":"/* Resonance: nodes, experiments, vault, launcher */ .node-list","css":"display:grid;gap:12px","from":"42b55b1c-Kimi_Agent_Polish_App_Monetization_1/polish/stellar.css"},{"kind":"card","selector":".node-card","css":"border:1px solid var(--line);background:var(--panel2);border-radius:var(--radius);padding:16px;display:grid;gap:10px;box-shadow:var(--shadow-soft)","from":"42b55b1c-Kimi_Agent_Polish_App_Monetization_1/polish/stellar.css"},{"kind":"card","selector":".node-card.demo-node","css":"border-style:dashed;border-color:rgba(217,176,108,.4)","from":"42b55b1c-Kimi_Agent_Polish_App_Monetization_1/polish/stellar.css"},{"kind":"input","selector":".node-inline .input","css":"flex:1;min-width:140px","from":"42b55b1c-Kimi_Agent_Polish_App_Monetization_1/polish/stellar.css"},{"kind":"input","selector":".node-inline .select","css":"flex:0 0 auto","from":"42b55b1c-Kimi_Agent_Polish_App_Monetization_1/polish/stellar.css"},{"kind":"chip","selector":".badge","css":"display:inline-flex;align-items:center;gap:4px;padding:4px 9px;border-radius:999px;font-size:10.5px;border:1px solid var(--line);background:#120d18;color:var(--muted)","from":"42b55b1c-Kimi_Agent_Polish_App_Monetization_1/polish/stellar.css"},{"kind":"chip","selector":".badge.demo","css":"color:var(--amber);border-color:rgba(217,176,108,.4)","from":"42b55b1c-Kimi_Agent_Polish_App_Monetization_1/polish/stellar.css"},{"kind":"chip","selector":".badge.count","css":"color:var(--violet);border-color:rgba(165,140,216,.35)","from":"42b55b1c-Kimi_Agent_Polish_App_Monetization_1/polish/stellar.css"},{"kind":"chip","selector":".badge.status","css":"color:var(--emerald);border-color:rgba(116,189,156,.35)","from":"42b55b1c-Kimi_Agent_Polish_App_Monetization_1/polish/stellar.css"},{"kind":"grid","selector":".exp-grid","css":"display:grid;grid-template-columns:repeat(2,1fr);gap:10px","from":"42b55b1c-Kimi_Agent_Polish_App_Monetization_1/polish/stellar.css"},{"kind":"grid","selector":".exp-grid>div","css":"background:#100c15;border:1px solid var(--line-soft);border-radius:12px;padding:10px 12px","from":"42b55b1c-Kimi_Agent_Polish_App_Monetization_1/polish/stellar.css"},{"kind":"grid","selector":".exp-grid p","css":"margin:2px 0 0;font-size:12.5px","from":"42b55b1c-Kimi_Agent_Polish_App_Monetization_1/polish/stellar.css"},{"kind":"text","selector":".exp-label","css":"display:block;font-size:9.5px;letter-spacing:.1em;text-transform:uppercase;color:var(--dim)","from":"42b55b1c-Kimi_Agent_Polish_App_Monetization_1/polish/stellar.css"},{"kind":"card","selector":".profile-card","css":"border:1px solid var(--line);border-radius:var(--radius-lg);background:linear-gradient(160deg,rgba(209,127,176,.06),transparent 55%),var(--panel2);padding:18px;display:grid;gap:10px;box-shadow:var(--shadow-soft)","from":"42b55b1c-Kimi_Agent_Polish_App_Monetization_1/polish/stellar.css"},{"kind":"grid","selector":".exp-grid","css":"grid-template-columns:1fr","from":"42b55b1c-Kimi_Agent_Polish_App_Monetization_1/polish/stellar.css"},{"kind":"button","selector":".node-inline .input,.node-inline .select,.node-inline .btn","css":"width:100%","from":"42b55b1c-Kimi_Agent_Polish_App_Monetization_1/polish/stellar.css"},{"kind":"chip","selector":".status-pill","css":"display:inline-flex;align-items:center;gap:5px;padding:4px 10px;border-radius:999px;font-size:10.5px;border:1px solid var(--line);background:#120d18;color:var(--muted)","from":"42b55b1c-Kimi_Agent_Polish_App_Monetization_1/polish/stellar.css"},{"kind":"chip","selector":".status-pill.st-active,.status-pill.st-running,.status-pill.st-verified,.status-pill.st-emerged","css":"color:var(--emerald);border-color:rgba(116,189,156,.35)","from":"42b55b1c-Kimi_Agent_Polish_App_Monetization_1/polish/stellar.css"},{"kind":"chip","selector":".status-pill.st-pending,.status-pill.st-hypothesis,.status-pill.st-forming","css":"color:var(--amber);border-color:rgba(217,176,108,.35)","from":"42b55b1c-Kimi_Agent_Polish_App_Monetization_1/polish/stellar.css"},{"kind":"chip","selector":".status-pill.st-failed,.status-pill.st-rejected,.status-pill.st-error","css":"color:var(--danger);border-color:rgba(224,138,144,.35)","from":"42b55b1c-Kimi_Agent_Polish_App_Monetization_1/polish/stellar.css"},{"kind":"list","selector":".biz-row .biz-score","css":"font-size:20px;font-weight:650;color:var(--amber);white-space:nowrap","from":"42b55b1c-Kimi_Agent_Polish_App_Monetization_1/polish/stellar.css"},{"kind":"chip","selector":".pill-live","css":"color:var(--emerald);border-color:rgba(116,189,156,.35)","from":"42b55b1c-Kimi_Agent_Polish_App_Monetization_1/polish/stellar.css"},{"kind":"chip","selector":".artifact-pill","css":"color:var(--violet);border-color:rgba(165,140,216,.35);justify-self:start","from":"42b55b1c-Kimi_Agent_Polish_App_Monetization_1/polish/stellar.css"},{"kind":"card","selector":".card","css":"padding: 2em;","from":"44d46520-Kimi_Agent_Browser_Neural_AI_1/app/src/App.css"},{"kind":"card","selector":".panel","css":"background: rgba(10, 10, 18, 0.85); backdrop-filter: blur(12px); -webkit-backdrop-filter: blur(12px); border: 1px solid var(--carbon);","from":"44d46520-Kimi_Agent_Browser_Neural_AI_1/app/src/index.css"},{"kind":"card","selector":".panel-header","css":"font-family: var(--font-primary); font-size: 11px; font-weight: 500; letter-spacing: 0.08em; text-transform: uppercase; color: var(--muted-text); padding: 12px 16px; border-bottom: 1px solid var(--carbon);","from":"44d46520-Kimi_Agent_Browser_Neural_AI_1/app/src/index.css"},{"kind":"text","selector":".label","css":"font-family: var(--font-primary); font-size: 11px; font-weight: 500; letter-spacing: 0.08em; text-transform: uppercase; color: var(--muted-text);","from":"44d46520-Kimi_Agent_Browser_Neural_AI_1/app/src/index.css"},{"kind":"input","selector":".command-input","css":"font-family: var(--font-mono); font-size: 15px; color: var(--hydrogen); background: transparent; border: none; outline: none; width: 100%;","from":"44d46520-Kimi_Agent_Browser_Neural_AI_1/app/src/index.css"},{"kind":"input","selector":".command-input::placeholder","css":"color: var(--muted-text);","from":"44d46520-Kimi_Agent_Browser_Neural_AI_1/app/src/index.css"},{"kind":"button","selector":".mode-switch button","css":"min-height: 34px; padding: 0 14px; border: 0; border-radius: 2px; color: var(--paper-dim); background: transparent; font-family: 'JetBrains Mono', monospace; font-size: 10px; transition: color 150ms, background 150ms;","from":"493db685-Kimi_Agent_Spacetime_LLM_with_I_Ching2/app/src/App.css"},{"kind":"button","selector":".mode-switch button:hover","css":"color: var(--paper-primitive);","from":"493db685-Kimi_Agent_Spacetime_LLM_with_I_Ching2/app/src/App.css"},{"kind":"button","selector":".mode-switch button.active","css":"background: var(--paper-primitive); color: var(--ink-primitive);","from":"493db685-Kimi_Agent_Spacetime_LLM_with_I_Ching2/app/src/App.css"},{"kind":"card","selector":".birth-panel","css":"padding: 20px;","from":"493db685-Kimi_Agent_Spacetime_LLM_with_I_Ching2/app/src/App.css"},{"kind":"card","selector":".panel-heading, .evaluation-heading","css":"display: flex; justify-content: space-between; align-items: flex-start; gap: 16px; margin-bottom: 18px;","from":"493db685-Kimi_Agent_Spacetime_LLM_with_I_Ching2/app/src/App.css"},{"kind":"card","selector":".panel-heading svg","css":"color: var(--paper-dim);","from":"493db685-Kimi_Agent_Spacetime_LLM_with_I_Ching2/app/src/App.css"},{"kind":"card","selector":".panel-heading h2, .evaluation-heading h2, .console-heading h2","css":"margin: 0; font-size: 18px; font-weight: 550; letter-spacing: -0.02em;","from":"493db685-Kimi_Agent_Spacetime_LLM_with_I_Ching2/app/src/App.css"},{"kind":"text","selector":".birth-form label","css":"display: grid; gap: 5px; font-family: 'JetBrains Mono', monospace; font-size: 8px; letter-spacing: 0.06em; color: var(--paper-dim);","from":"493db685-Kimi_Agent_Spacetime_LLM_with_I_Ching2/app/src/App.css"},{"kind":"input","selector":".birth-form input, .birth-form select","css":"width: 100%; min-height: 42px; padding: 8px 10px; border: 1px solid var(--line); border-radius: 2px; background: var(--ink-primitive); color: var(--paper-primitive); color-scheme: dark; font-family: 'Source Sans 3', sans-serif; font-size: 14px; letter-spacing: 0; transition: border-color 150ms;","from":"493db685-Kimi_Agent_Spacetime_LLM_with_I_Ching2/app/src/App.css"},{"kind":"input","selector":".birth-form input:hover, .birth-form select:hover","css":"border-color: var(--paper-dim);","from":"493db685-Kimi_Agent_Spacetime_LLM_with_I_Ching2/app/src/App.css"},{"kind":"list","selector":".form-row","css":"display: grid; grid-template-columns: 1fr 1fr; gap: 9px;","from":"493db685-Kimi_Agent_Spacetime_LLM_with_I_Ching2/app/src/App.css"},{"kind":"button","selector":".text-button","css":"min-height: 34px; display: inline-flex; align-items: center; gap: 5px; justify-self: start; padding: 0; border: 0; background: transparent; color: var(--paper-dim); font-size: 12px;","from":"493db685-Kimi_Agent_Spacetime_LLM_with_I_Ching2/app/src/App.css"},{"kind":"button","selector":".text-button:hover","css":"color: var(--paper-primitive);","from":"493db685-Kimi_Agent_Spacetime_LLM_with_I_Ching2/app/src/App.css"},{"kind":"button","selector":".text-button svg","css":"transition: transform 150ms;","from":"493db685-Kimi_Agent_Spacetime_LLM_with_I_Ching2/app/src/App.css"},{"kind":"button","selector":".text-button svg.rotated","css":"transform: rotate(180deg);","from":"493db685-Kimi_Agent_Spacetime_LLM_with_I_Ching2/app/src/App.css"},{"kind":"button","selector":".derive-button","css":"min-height: 44px; display: flex; justify-content: center; align-items: center; gap: 8px; border: 1px solid var(--signal); border-radius: 2px; background: var(--signal); color: var(--ink-primitive); font-family: 'JetBrains Mono', monospace; font-size: 10px; font-weight: 650; transition: transform 150ms, background 150ms;","from":"493db685-Kimi_Agent_Spacetime_LLM_with_I_Ching2/app/src/App.css"},{"kind":"button","selector":".derive-button:hover:not(:disabled)","css":"transform: translateY(-1px); background: var(--signal-bright);","from":"493db685-Kimi_Agent_Spacetime_LLM_with_I_Ching2/app/src/App.css"},{"kind":"list","selector":".gate-list","css":"display: flex; flex-wrap: wrap; gap: 4px;","from":"493db685-Kimi_Agent_Spacetime_LLM_with_I_Ching2/app/src/App.css"},{"kind":"list","selector":".gate-list span","css":"padding: 3px 5px; background: var(--ink-soft); color: var(--paper-primitive); font-family: 'JetBrains Mono', monospace; font-size: 7px;","from":"493db685-Kimi_Agent_Spacetime_LLM_with_I_Ching2/app/src/App.css"},{"kind":"button","selector":".rail-section button","css":"min-height: 40px; display: flex; align-items: center; gap: 8px; padding: 0; border: 0; border-bottom: 1px solid var(--line-soft); background: transparent; color: var(--paper-dim); text-align: left; font-size: 12px; transition: color 150ms, padding 150ms;","from":"493db685-Kimi_Agent_Spacetime_LLM_with_I_Ching2/app/src/App.css"},{"kind":"button","selector":".rail-section button:hover","css":"color: var(--signal); padding-left: 4px;","from":"493db685-Kimi_Agent_Spacetime_LLM_with_I_Ching2/app/src/App.css"},{"kind":"button","selector":".rail-section button svg:last-child","css":"margin-left: auto;","from":"493db685-Kimi_Agent_Spacetime_LLM_with_I_Ching2/app/src/App.css"},{"kind":"button","selector":".rail-section button.danger:hover","css":"color: var(--critical);","from":"493db685-Kimi_Agent_Spacetime_LLM_with_I_Ching2/app/src/App.css"},{"kind":"text","selector":".stage-heading h1","css":"margin: 0; font-size: clamp(25px, 3.2vw, 38px); line-height: 1.08; font-weight: 500; letter-spacing: -0.045em;","from":"493db685-Kimi_Agent_Spacetime_LLM_with_I_Ching2/app/src/App.css"},{"kind":"button","selector":".view-tabs button","css":"min-height: 40px; display: flex; align-items: center; gap: 6px; padding: 0 10px; border: 0; border-bottom: 1px solid var(--line); background: transparent; color: var(--paper-dim); font-family: 'JetBrains Mono', monospace; font-size: 9px; transition: color 150ms, border-color 150ms;","from":"493db685-Kimi_Agent_Spacetime_LLM_with_I_Ching2/app/src/App.css"},{"kind":"button","selector":".view-tabs button:hover","css":"color: var(--paper-primitive);","from":"493db685-Kimi_Agent_Spacetime_LLM_with_I_Ching2/app/src/App.css"},{"kind":"button","selector":".view-tabs button.active","css":"color: var(--signal); border-color: var(--signal);","from":"493db685-Kimi_Agent_Spacetime_LLM_with_I_Ching2/app/src/App.css"},{"kind":"button","selector":".field-selector button","css":"flex: 0 0 auto; min-height: 34px; padding: 0 10px; border: 1px solid var(--line-soft); border-radius: 2px; background: transparent; color: var(--paper-dim); font-family: 'JetBrains Mono', monospace; font-size: 8px; transition: color 150ms, border-color 150ms, background 150ms;","from":"493db685-Kimi_Agent_Spacetime_LLM_with_I_Ching2/app/src/App.css"},{"kind":"button","selector":".field-selector button:hover","css":"border-color: var(--paper-dim); color: var(--paper-primitive);","from":"493db685-Kimi_Agent_Spacetime_LLM_with_I_Ching2/app/src/App.css"},{"kind":"button","selector":".field-selector button.active","css":"border-color: var(--paper-primitive); background: var(--paper-primitive); color: var(--ink-primitive);","from":"493db685-Kimi_Agent_Spacetime_LLM_with_I_Ching2/app/src/App.css"},{"kind":"text","selector":".controller-labels text","css":"fill: var(--paper-dim); text-anchor: middle; font-family: 'JetBrains Mono', monospace; font-size: 8px; letter-spacing: 1.1px;","from":"493db685-Kimi_Agent_Spacetime_LLM_with_I_Ching2/app/src/App.css"},{"kind":"text","selector":".node-value, .node-label, .node-status","css":"fill: var(--paper-primitive); text-anchor: middle; font-family: 'JetBrains Mono', monospace; pointer-events: none;","from":"493db685-Kimi_Agent_Spacetime_LLM_with_I_Ching2/app/src/App.css"},{"kind":"text","selector":".node-label","css":"font-size: 10px;","from":"493db685-Kimi_Agent_Spacetime_LLM_with_I_Ching2/app/src/App.css"},{"kind":"text","selector":".inspector-title > span","css":"display: block; font-family: 'JetBrains Mono', monospace; font-size: 20px;","from":"493db685-Kimi_Agent_Spacetime_LLM_with_I_Ching2/app/src/App.css"},{"kind":"text","selector":".inspector-title small, .inspector-metric > span","css":"color: var(--paper-dim); font-family: 'JetBrains Mono', monospace; font-size: 7px;","from":"493db685-Kimi_Agent_Spacetime_LLM_with_I_Ching2/app/src/App.css"},{"kind":"text","selector":".view-title","css":"display: flex; justify-content: space-between; align-items: center; gap: 12px; padding-bottom: 10px; border-bottom: 1px solid var(--line); font-family: 'JetBrains Mono', monospace; font-size: 9px; color: var(--paper-primitive);","from":"493db685-Kimi_Agent_Spacetime_LLM_with_I_Ching2/app/src/App.css"},{"kind":"text","selector":".view-title small","css":"color: var(--paper-dim); font-size: 7px;","from":"493db685-Kimi_Agent_Spacetime_LLM_with_I_Ching2/app/src/App.css"},{"kind":"list","selector":".relation-row","css":"display: grid; grid-template-columns: 1fr auto 1fr; gap: 6px 10px; padding: 10px 0; border-bottom: 1px solid var(--line-soft); font-size: 12px;","from":"493db685-Kimi_Agent_Spacetime_LLM_with_I_Ching2/app/src/App.css"},{"kind":"list","selector":".relation-row b","css":"color: var(--signal); font-family: 'JetBrains Mono', monospace; font-size: 8px; font-weight: 400;","from":"493db685-Kimi_Agent_Spacetime_LLM_with_I_Ching2/app/src/App.css"},{"kind":"list","selector":".relation-row small","css":"grid-column: 1 / -1; color: var(--paper-dim); font-family: 'JetBrains Mono', monospace; font-size: 7px;","from":"493db685-Kimi_Agent_Spacetime_LLM_with_I_Ching2/app/src/App.css"},{"kind":"list","selector":".relation-row small.accepted","css":"color: var(--positive);","from":"493db685-Kimi_Agent_Spacetime_LLM_with_I_Ching2/app/src/App.css"},{"kind":"list","selector":".relation-row small.candidate","css":"color: var(--warning);","from":"493db685-Kimi_Agent_Spacetime_LLM_with_I_Ching2/app/src/App.css"},{"kind":"text","selector":".composed-title","css":"margin-top: 20px;","from":"493db685-Kimi_Agent_Spacetime_LLM_with_I_Ching2/app/src/App.css"},{"kind":"list","selector":".composition-row","css":"display: grid; gap: 4px; padding: 10px 0; border-bottom: 1px solid var(--line-soft); font-size: 11px;","from":"493db685-Kimi_Agent_Spacetime_LLM_with_I_Ching2/app/src/App.css"},{"kind":"list","selector":".composition-row code","css":"color: var(--signal); overflow-wrap: anywhere;","from":"493db685-Kimi_Agent_Spacetime_LLM_with_I_Ching2/app/src/App.css"},{"kind":"list","selector":".composition-row small","css":"color: var(--paper-dim); overflow-wrap: anywhere;","from":"493db685-Kimi_Agent_Spacetime_LLM_with_I_Ching2/app/src/App.css"},{"kind":"list","selector":".candidate-head, .candidate-row","css":"min-width: 680px; display: grid; grid-template-columns: minmax(280px, 1fr) repeat(7, 42px); gap: 6px; align-items: center;","from":"493db685-Kimi_Agent_Spacetime_LLM_with_I_Ching2/app/src/App.css"},{"kind":"list","selector":".candidate-row","css":"padding: 9px 6px; border-top: 1px solid var(--line-soft); color: var(--paper-dim); font-family: 'JetBrains Mono', monospace; font-size: 8px;","from":"493db685-Kimi_Agent_Spacetime_LLM_with_I_Ching2/app/src/App.css"},{"kind":"list","selector":".candidate-row.selected","css":"background: oklch(0.8 0.14 215 / 0.06); color: var(--paper-primitive);","from":"493db685-Kimi_Agent_Spacetime_LLM_with_I_Ching2/app/src/App.css"},{"kind":"list","selector":".candidate-row > div b","css":"display: flex; align-items: center; gap: 5px; color: var(--signal); font-size: 8px; text-transform: uppercase;","from":"493db685-Kimi_Agent_Spacetime_LLM_with_I_Ching2/app/src/App.css"},{"kind":"list","selector":".candidate-row > div span","css":"display: block; margin-top: 4px; font-family: 'Source Sans 3', sans-serif; font-size: 11px; line-height: 1.35;","from":"493db685-Kimi_Agent_Spacetime_LLM_with_I_Ching2/app/src/App.css"},{"kind":"list","selector":".candidate-row strong","css":"color: var(--signal); font-weight: 500;","from":"493db685-Kimi_Agent_Spacetime_LLM_with_I_Ching2/app/src/App.css"},{"kind":"text","selector":".expression-meta","css":"display: flex; justify-content: space-between; gap: 10px; color: var(--positive); font-family: 'JetBrains Mono', monospace; font-size: 7px; letter-spacing: 0.1em;","from":"493db685-Kimi_Agent_Spacetime_LLM_with_I_Ching2/app/src/App.css"},{"kind":"text","selector":".expression-meta code","css":"color: var(--paper-dim); letter-spacing: 0.16em;","from":"493db685-Kimi_Agent_Spacetime_LLM_with_I_Ching2/app/src/App.css"},{"kind":"button","selector":".feedback-actions button","css":"min-height: 32px; display: inline-flex; align-items: center; gap: 4px; padding: 0 8px; border: 1px solid var(--line); background: transparent; color: var(--paper-dim); font-size: 8px;","from":"493db685-Kimi_Agent_Spacetime_LLM_with_I_Ching2/app/src/App.css"},{"kind":"button","selector":".feedback-actions button:hover","css":"color: var(--paper-primitive); border-color: var(--paper-dim);","from":"493db685-Kimi_Agent_Spacetime_LLM_with_I_Ching2/app/src/App.css"},{"kind":"text","selector":".prompt-area > label","css":"display: block; margin-bottom: 7px; color: var(--paper-dim); font-family: 'JetBrains Mono', monospace; font-size: 8px;","from":"493db685-Kimi_Agent_Spacetime_LLM_with_I_Ching2/app/src/App.css"},{"kind":"input","selector":".prompt-area textarea","css":"width: 100%; resize: vertical; min-height: 78px; max-height: 180px; padding: 12px; border: 1px solid var(--line); border-radius: 2px; background: var(--ink-primitive); color: var(--paper-primitive); font-size: 15px; line-height: 1.5;","from":"493db685-Kimi_Agent_Spacetime_LLM_with_I_Ching2/app/src/App.css"},{"kind":"input","selector":".prompt-area textarea::placeholder","css":"color: var(--paper-dim);","from":"493db685-Kimi_Agent_Spacetime_LLM_with_I_Ching2/app/src/App.css"},{"kind":"tray","selector":".prompt-footer","css":"display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 8px; margin-top: 8px;","from":"493db685-Kimi_Agent_Spacetime_LLM_with_I_Ching2/app/src/App.css"},{"kind":"tray","selector":".prompt-footer > span","css":"color: var(--paper-dim); font-family: 'JetBrains Mono', monospace; font-size: 7px;","from":"493db685-Kimi_Agent_Spacetime_LLM_with_I_Ching2/app/src/App.css"},{"kind":"button","selector":".prompt-footer button, .run-tests","css":"min-height: 42px; display: inline-flex; align-items: center; justify-content: center; gap: 7px; padding: 0 14px; border: 1px solid var(--signal); border-radius: 2px; background: var(--signal); color: var(--ink-primitive); font-family: 'JetBrains Mono', monospace; font-size: 9px; font-weight: 650; transition: background 150ms, transform 150ms;","from":"493db685-Kimi_Agent_Spacetime_LLM_with_I_Ching2/app/src/App.css"},{"kind":"button","selector":".prompt-footer button:hover:not(:disabled), .run-tests:hover:not(:disabled)","css":"background: var(--signal-bright); transform: translateY(-1px);","from":"493db685-Kimi_Agent_Spacetime_LLM_with_I_Ching2/app/src/App.css"},{"kind":"list","selector":".test-list","css":"margin-top: 16px;","from":"493db685-Kimi_Agent_Spacetime_LLM_with_I_Ching2/app/src/App.css"},{"kind":"button","selector":".view-tabs button","css":"flex: 1; justify-content: center; padding-inline: 4px;","from":"493db685-Kimi_Agent_Spacetime_LLM_with_I_Ching2/app/src/App.css"},{"kind":"text","selector":".controller-labels text","css":"font-size: 7px;","from":"493db685-Kimi_Agent_Spacetime_LLM_with_I_Ching2/app/src/App.css"},{"kind":"text","selector":".inspector-title > span","css":"font-size: 17px;","from":"493db685-Kimi_Agent_Spacetime_LLM_with_I_Ching2/app/src/App.css"},{"kind":"button","selector":".feedback-actions button","css":"min-height: 44px;","from":"493db685-Kimi_Agent_Spacetime_LLM_with_I_Ching2/app/src/App.css"},{"kind":"button","selector":".prompt-footer button","css":"width: 100%; min-height: 44px;","from":"493db685-Kimi_Agent_Spacetime_LLM_with_I_Ching2/app/src/App.css"},{"kind":"input","selector":".prompt-area textarea","css":"font-size: 16px;","from":"493db685-Kimi_Agent_Spacetime_LLM_with_I_Ching2/app/src/App.css"},{"kind":"button","selector":"button, input, select, textarea","css":"font: inherit;","from":"493db685-Kimi_Agent_Spacetime_LLM_with_I_Ching2/app/src/index.css"},{"kind":"button","selector":"button, summary, a","css":"-webkit-tap-highlight-color: transparent;","from":"493db685-Kimi_Agent_Spacetime_LLM_with_I_Ching2/app/src/index.css"},{"kind":"button","selector":"button","css":"cursor: pointer;","from":"493db685-Kimi_Agent_Spacetime_LLM_with_I_Ching2/app/src/index.css"},{"kind":"button","selector":"button:disabled","css":"cursor: not-allowed; opacity: 0.42;","from":"493db685-Kimi_Agent_Spacetime_LLM_with_I_Ching2/app/src/index.css"},{"kind":"header","selector":"header","css":"padding: 28px 32px 12px; border-bottom: 1px solid var(--edge);","from":"7d402402-Kimi_Agent_Automata_State_Space_Merge4/Kimi_Agent_Automata State Space Merge(4)/pure-synthia-automata/index.html"},{"kind":"header","selector":"header h1","css":"margin: 0; font-size: 22px; letter-spacing: 0.14em; font-weight: normal; color: var(--accent);","from":"7d402402-Kimi_Agent_Automata_State_Space_Merge4/Kimi_Agent_Automata State Space Merge(4)/pure-synthia-automata/index.html"},{"kind":"header","selector":"header p","css":"margin: 6px 0 0; color: var(--ink-dim); font-size: 13px;","from":"7d402402-Kimi_Agent_Automata_State_Space_Merge4/Kimi_Agent_Automata State Space Merge(4)/pure-synthia-automata/index.html"},{"kind":"input","selector":"input[type=text]","css":"flex: 1; background: var(--panel); border: 1px solid var(--edge); color: var(--ink); font-family: var(--mono); font-size: 13px; padding: 10px 12px; border-radius: 3px;","from":"7d402402-Kimi_Agent_Automata_State_Space_Merge4/Kimi_Agent_Automata State Space Merge(4)/pure-synthia-automata/index.html"},{"kind":"input","selector":"input[type=text]:focus","css":"outline: 1px solid var(--accent);","from":"7d402402-Kimi_Agent_Automata_State_Space_Merge4/Kimi_Agent_Automata State Space Merge(4)/pure-synthia-automata/index.html"},{"kind":"button","selector":"button","css":"background: var(--panel-2); color: var(--accent); border: 1px solid var(--edge); font-family: var(--mono); font-size: 12px; padding: 9px 14px; border-radius: 3px; cursor: pointer;","from":"7d402402-Kimi_Agent_Automata_State_Space_Merge4/Kimi_Agent_Automata State Space Merge(4)/pure-synthia-automata/index.html"},{"kind":"button","selector":"button:hover","css":"border-color: var(--accent); color: var(--ink);","from":"7d402402-Kimi_Agent_Automata_State_Space_Merge4/Kimi_Agent_Automata State Space Merge(4)/pure-synthia-automata/index.html"},{"kind":"button","selector":".samples button","css":"color: var(--ink-dim); padding: 5px 10px; font-size: 11px;","from":"7d402402-Kimi_Agent_Automata_State_Space_Merge4/Kimi_Agent_Automata State Space Merge(4)/pure-synthia-automata/index.html"},{"kind":"button","selector":".samples button:hover","css":"color: var(--accent);","from":"7d402402-Kimi_Agent_Automata_State_Space_Merge4/Kimi_Agent_Automata State Space Merge(4)/pure-synthia-automata/index.html"},{"kind":"grid","selector":".grid","css":"display: grid; grid-template-columns: 1fr 1fr; gap: 14px;","from":"7d402402-Kimi_Agent_Automata_State_Space_Merge4/Kimi_Agent_Automata State Space Merge(4)/pure-synthia-automata/index.html"},{"kind":"card","selector":".panel","css":"background: var(--panel); border: 1px solid var(--edge); border-radius: 3px; padding: 12px 14px; min-height: 80px;","from":"7d402402-Kimi_Agent_Automata_State_Space_Merge4/Kimi_Agent_Automata State Space Merge(4)/pure-synthia-automata/index.html"},{"kind":"card","selector":".panel.wide","css":"grid-column: 1 / -1;","from":"7d402402-Kimi_Agent_Automata_State_Space_Merge4/Kimi_Agent_Automata State Space Merge(4)/pure-synthia-automata/index.html"},{"kind":"card","selector":".panel h2","css":"margin: 0 0 8px; font-size: 11px; letter-spacing: 0.2em; text-transform: uppercase; color: var(--ink-faint); font-family: var(--mono); font-weight: normal;","from":"7d402402-Kimi_Agent_Automata_State_Space_Merge4/Kimi_Agent_Automata State Space Merge(4)/pure-synthia-automata/index.html"},{"kind":"list","selector":".toolrow","css":"display: grid; grid-template-columns: 230px 46px 100px 1fr; gap: 8px; font-family: var(--mono); font-size: 11.5px; padding: 3px 0; border-bottom: 1px solid #2E2318;","from":"7d402402-Kimi_Agent_Automata_State_Space_Merge4/Kimi_Agent_Automata State Space Merge(4)/pure-synthia-automata/index.html"},{"kind":"list","selector":".toolrow span:nth-child(2), .toolrow span:nth-child(3)","css":"color: var(--ink-dim);","from":"7d402402-Kimi_Agent_Automata_State_Space_Merge4/Kimi_Agent_Automata State Space Merge(4)/pure-synthia-automata/index.html"},{"kind":"text","selector":".muted","css":"color: var(--ink-faint);","from":"7d402402-Kimi_Agent_Automata_State_Space_Merge4/Kimi_Agent_Automata State Space Merge(4)/pure-synthia-automata/index.html"},{"kind":"button","selector":"/* Focus States for Accessibility */ input:focus, textarea:focus, select:focus, button:focus","css":"outline: none; box-shadow: 0 0 0 2px #8A2BE2;","from":"d5f103bd-Kimi_Agent_React_Astrology_App_Build_1/app/src/App.css"},{"kind":"card","selector":"/* Post Card */ .post-card","css":"background: rgba(10, 10, 10, 0.8); backdrop-filter: blur(20px); border: 1px solid rgba(255, 255, 255, 0.08); border-radius: 16px; transition: all 0.3s ease;","from":"d5f103bd-Kimi_Agent_React_Astrology_App_Build_1/app/src/App.css"},{"kind":"card","selector":".post-card:hover","css":"border-color: rgba(138, 43, 226, 0.3); box-shadow: 0 4px 24px rgba(0, 0, 0, 0.4);","from":"d5f103bd-Kimi_Agent_React_Astrology_App_Build_1/app/src/App.css"},{"kind":"card","selector":"/* Friend Card */ .friend-card","css":"background: rgba(10, 10, 10, 0.6); backdrop-filter: blur(12px); border: 1px solid rgba(255, 255, 255, 0.06); border-radius: 12px; transition: all 0.3s ease;","from":"d5f103bd-Kimi_Agent_React_Astrology_App_Build_1/app/src/App.css"},{"kind":"card","selector":".friend-card:hover","css":"border-color: rgba(212, 175, 55, 0.3); transform: translateY(-2px); box-shadow: 0 4px 16px rgba(0, 0, 0, 0.3);","from":"d5f103bd-Kimi_Agent_React_Astrology_App_Build_1/app/src/App.css"},{"kind":"chip","selector":"/* Ontological Address Badge */ .onto-badge","css":"background: rgba(138, 43, 226, 0.15); border: 1px solid rgba(138, 43, 226, 0.3); color: #8A2BE2; padding: 2px 8px; border-radius: 9999px; font-size: 11px; font-family: 'Courier New', monospace; letter-spacing: 0.05em;","from":"d5f103bd-Kimi_Agent_React_Astrology_App_Build_1/app/src/App.css"},{"kind":"text","selector":"h1, h2, h3, h4, h5, h6","css":"font-family: 'Playfair Display', Georgia, serif; font-weight: 400; letter-spacing: -0.02em;","from":"d5f103bd-Kimi_Agent_React_Astrology_App_Build_1/app/src/index.css"},{"kind":"card","selector":".glass-panel","css":"background: rgba(10, 10, 10, 0.6); backdrop-filter: blur(20px); -webkit-backdrop-filter: blur(20px); border: 1px solid rgba(255, 255, 255, 0.08);","from":"d5f103bd-Kimi_Agent_React_Astrology_App_Build_1/app/src/index.css"},{"kind":"header","selector":"header","css":"padding:18px 22px; border-bottom:1px solid var(--line); display:flex; align-items:baseline; gap:14px; flex-wrap:wrap;","from":"browser-hand/index.html"},{"kind":"header","selector":"header .mark","css":"font-size:20px; letter-spacing:0.14em; color:var(--accent);","from":"browser-hand/index.html"},{"kind":"header","selector":"header .mark b","css":"color:var(--gate);","from":"browser-hand/index.html"},{"kind":"header","selector":"header .sub","css":"color:var(--dim); font-size:12px; letter-spacing:0.04em;","from":"browser-hand/index.html"},{"kind":"text","selector":".meta","css":"margin-top:8px; font-size:12px; color:var(--dim); border-left:2px solid var(--line); padding-left:10px; display:flex; flex-direction:column; gap:3px;","from":"browser-hand/index.html"},{"kind":"text","selector":".meta b","css":"color:var(--gate); font-weight:600;","from":"browser-hand/index.html"},{"kind":"chip","selector":".tag","css":"display:inline-block; padding:1px 6px; margin-right:6px; border:1px solid var(--line); border-radius:3px; font-size:11px;","from":"browser-hand/index.html"},{"kind":"input","selector":"input","css":"flex:1; background:#0b0d0c; border:1px solid var(--line); color:var(--ink); padding:10px 12px; font: inherit; border-radius:4px; outline:none;","from":"browser-hand/index.html"},{"kind":"input","selector":"input:focus","css":"border-color:var(--accent);","from":"browser-hand/index.html"},{"kind":"button","selector":"button","css":"background:var(--gate); color:#171308; border:none; padding:10px 18px; font:inherit; font-weight:600; letter-spacing:0.03em; border-radius:4px; cursor:pointer;","from":"browser-hand/index.html"},{"kind":"button","selector":"button:hover","css":"filter:brightness(1.08);","from":"browser-hand/index.html"},{"kind":"button","selector":"button:disabled","css":"opacity:0.5; cursor:default;","from":"browser-hand/index.html"},{"kind":"text","selector":"#ui h1","css":"font-size: 14px; color: #00ff88; margin-bottom: 12px; letter-spacing: 2px;","from":"browser-hand/resolver/variants/index.html/31ff9ca5efe0.html"},{"kind":"text","selector":"#ui h2","css":"font-size: 11px; color: #666; margin-top: 16px; margin-bottom: 8px; text-transform: uppercase;","from":"browser-hand/resolver/variants/index.html/31ff9ca5efe0.html"},{"kind":"text","selector":"#ui .stat .label","css":"color: #888;","from":"browser-hand/resolver/variants/index.html/31ff9ca5efe0.html"},{"kind":"chip","selector":"#ui .center-tag","css":"display: inline-block; padding: 2px 8px; margin: 2px; border-radius: 4px; font-size: 10px; background: #1a1a2e; border: 1px solid #333;","from":"browser-hand/resolver/variants/index.html/31ff9ca5efe0.html"},{"kind":"chip","selector":"#ui .center-tag.active","css":"background: #00ff88; color: #0a0a0f;","from":"browser-hand/resolver/variants/index.html/31ff9ca5efe0.html"},{"kind":"button","selector":"#controls button","css":"background: #1a1a2e; border: 1px solid #333; color: #e0e0ff; padding: 8px 16px; border-radius: 4px; cursor: pointer; font-family: inherit; font-size: 11px; transition: all 0.2s;","from":"browser-hand/resolver/variants/index.html/31ff9ca5efe0.html"},{"kind":"button","selector":"#controls button:hover","css":"background: #2a2a3e; border-color: #00ff88;","from":"browser-hand/resolver/variants/index.html/31ff9ca5efe0.html"},{"kind":"button","selector":"#controls button.active","css":"background: #00ff88; color: #0a0a0f;","from":"browser-hand/resolver/variants/index.html/31ff9ca5efe0.html"},{"kind":"input","selector":"#input-panel","css":"position: fixed; bottom: 20px; right: 20px; z-index: 10; background: rgba(10, 10, 15, 0.9); border: 1px solid #333; border-radius: 8px; padding: 12px; width: 300px;","from":"browser-hand/resolver/variants/index.html/31ff9ca5efe0.html"},{"kind":"input","selector":"#input-panel input","css":"width: 100%; background: #1a1a2e; border: 1px solid #333; color: #e0e0ff; padding: 8px; border-radius: 4px; font-family: inherit; font-size: 12px;","from":"browser-hand/resolver/variants/index.html/31ff9ca5efe0.html"},{"kind":"input","selector":"#input-panel input:focus","css":"outline: none; border-color: #00ff88;","from":"browser-hand/resolver/variants/index.html/31ff9ca5efe0.html"},{"kind":"list","selector":"#output-log","css":"position: fixed; top: 20px; right: 20px; z-index: 10; background: rgba(10, 10, 15, 0.9); border: 1px solid #333; border-radius: 8px; padding: 12px; width: 350px; max-height: 40vh; overflow-y: auto; font-size: 11px;","from":"browser-hand/resolver/variants/index.html/31ff9ca5efe0.html"},{"kind":"list","selector":"#output-log .log-entry","css":"margin: 4px 0; padding: 4px; border-left: 2px solid #333;","from":"browser-hand/resolver/variants/index.html/31ff9ca5efe0.html"},{"kind":"list","selector":"#output-log .log-entry.system","css":"border-color: #00ff88;","from":"browser-hand/resolver/variants/index.html/31ff9ca5efe0.html"},{"kind":"list","selector":"#output-log .log-entry.error","css":"border-color: #ff4444;","from":"browser-hand/resolver/variants/index.html/31ff9ca5efe0.html"},{"kind":"list","selector":"#output-log .log-entry.create","css":"border-color: #ff8800;","from":"browser-hand/resolver/variants/index.html/31ff9ca5efe0.html"},{"kind":"button","selector":"nav button","css":"margin-right:4px","from":"0cb5e4d6-klein_tools_contact_model_v15/klein_tools_fixed/correlative_engine/ui.html"},{"kind":"text","selector":"h3","css":"margin:14px 0 4px","from":"0cb5e4d6-klein_tools_contact_model_v15/klein_tools_fixed/correlative_engine/ui.html"},{"kind":"chip","selector":".tag","css":"display:inline-block;border:1px solid #8886;border-radius:3px;padding:0 5px;margin:1px","from":"0cb5e4d6-klein_tools_contact_model_v15/klein_tools_fixed/correlative_engine/ui.html"},{"kind":"header","selector":"header","css":"padding:7px 0 15px;border-bottom:1px solid #4d385a","from":"4484c780-Synthia-MESSY-Kernel-Experiment-v0.1/Synthia-MESSY-Kernel-Lab.html"},{"kind":"text","selector":"h1","css":"font-size:1.35rem;margin:0","from":"4484c780-Synthia-MESSY-Kernel-Experiment-v0.1/Synthia-MESSY-Kernel-Lab.html"},{"kind":"text","selector":"h2","css":"font-size:1.04rem;margin:0 0 10px","from":"4484c780-Synthia-MESSY-Kernel-Experiment-v0.1/Synthia-MESSY-Kernel-Lab.html"},{"kind":"button","selector":"button,.file-label","css":"border:1px solid #806292;background:#50305f;color:#fff;border-radius:9px;min-height:42px;padding:9px 14px;font:inherit;cursor:pointer","from":"4484c780-Synthia-MESSY-Kernel-Experiment-v0.1/Synthia-MESSY-Kernel-Lab.html"},{"kind":"button","selector":"button:focus-visible,input:focus-visible","css":"outline:3px solid #c2a8ea;outline-offset:2px","from":"4484c780-Synthia-MESSY-Kernel-Experiment-v0.1/Synthia-MESSY-Kernel-Lab.html"},{"kind":"button","selector":"button:disabled","css":"opacity:.55","from":"4484c780-Synthia-MESSY-Kernel-Experiment-v0.1/Synthia-MESSY-Kernel-Lab.html"},{"kind":"button","selector":"button.secondary","css":"background:#241b37","from":"4484c780-Synthia-MESSY-Kernel-Experiment-v0.1/Synthia-MESSY-Kernel-Lab.html"},{"kind":"input","selector":"input","css":"width:100%;background:#100d1d;color:white;border:1px solid #796b92;border-radius:8px;padding:9px;min-height:40px;font:inherit","from":"4484c780-Synthia-MESSY-Kernel-Experiment-v0.1/Synthia-MESSY-Kernel-Lab.html"},{"kind":"text","selector":"label","css":"display:block;margin:7px 0 5px;font-size:.87rem","from":"4484c780-Synthia-MESSY-Kernel-Experiment-v0.1/Synthia-MESSY-Kernel-Lab.html"},{"kind":"chip","selector":".pill","css":"border-radius:999px;border:1px solid #58476a;padding:3px 9px;font-size:.8rem;color:#d4bfdc","from":"4484c780-Synthia-MESSY-Kernel-Experiment-v0.1/Synthia-MESSY-Kernel-Lab.html"},{"kind":"card","selector":"#right-panel","css":"border-right: none; border-left: 1px solid var(--border);","from":"92de7776-she-klein-integration/she-klein-integration/klein-mesh/mesh/public/css/style.css"},{"kind":"header","selector":"/* ── Sidebar ─────────────────────────────────────────────────────────────── */ .sidebar-header","css":"padding: 20px 16px 14px; border-bottom: 1px solid var(--border); text-align: center;","from":"92de7776-she-klein-integration/she-klein-integration/klein-mesh/mesh/public/css/style.css"},{"kind":"header","selector":".sidebar-header h1","css":"font-size: 16px; font-weight: 700; letter-spacing: 1px;","from":"92de7776-she-klein-integration/she-klein-integration/klein-mesh/mesh/public/css/style.css"},{"kind":"header","selector":".sidebar-header .subtitle","css":"font-size: 10px; color: var(--muted); margin-top: 2px;","from":"92de7776-she-klein-integration/she-klein-integration/klein-mesh/mesh/public/css/style.css"},{"kind":"card","selector":".panel","css":"padding: 14px 16px; border-bottom: 1px solid var(--border);","from":"92de7776-she-klein-integration/she-klein-integration/klein-mesh/mesh/public/css/style.css"},{"kind":"card","selector":".panel h2","css":"font-size: 10px; font-weight: 600; color: var(--muted); letter-spacing: 1px; text-transform: uppercase; margin-bottom: 10px;","from":"92de7776-she-klein-integration/she-klein-integration/klein-mesh/mesh/public/css/style.css"},{"kind":"list","selector":"/* ── Layer list ──────────────────────────────────────────────────────────── */ .layer-btn","css":"display: flex; align-items: center; gap: 10px; width: 100%; padding: 8px 10px; border-radius: 6px; border: 1px solid transparent; background: transparent; color: var(--text); cursor: pointer; text-align: left; transition: all 0.15s; margin-bottom: 4px;","from":"92de7776-she-klein-integration/she-klein-integration/klein-mesh/mesh/public/css/style.css"},{"kind":"chip","selector":".layer-badge","css":"width: 20px; height: 20px; border-radius: 50%; display: flex; align-items: center; justify-content: center; font-size: 10px; font-weight: 700; flex-shrink: 0;","from":"92de7776-she-klein-integration/she-klein-integration/klein-mesh/mesh/public/css/style.css"},{"kind":"chip","selector":".layer-0 .layer-badge","css":"background: #1e3a5f; color: var(--yin);","from":"92de7776-she-klein-integration/she-klein-integration/klein-mesh/mesh/public/css/style.css"},{"kind":"chip","selector":".layer-1 .layer-badge","css":"background: #3b1f6e; color: #a78bfa;","from":"92de7776-she-klein-integration/she-klein-integration/klein-mesh/mesh/public/css/style.css"},{"kind":"chip","selector":".layer-2 .layer-badge","css":"background: #1e4a2e; color: var(--success);","from":"92de7776-she-klein-integration/she-klein-integration/klein-mesh/mesh/public/css/style.css"},{"kind":"chip","selector":".layer-3 .layer-badge","css":"background: #4a2010; color: var(--yang);","from":"92de7776-she-klein-integration/she-klein-integration/klein-mesh/mesh/public/css/style.css"},{"kind":"chip","selector":".layer-4 .layer-badge","css":"background: #4a1010; color: var(--changing);","from":"92de7776-she-klein-integration/she-klein-integration/klein-mesh/mesh/public/css/style.css"},{"kind":"card","selector":"/* ── Node panel ──────────────────────────────────────────────────────────── */ .node-char","css":"font-size: 28px; text-align: center; margin-bottom: 4px;","from":"92de7776-she-klein-integration/she-klein-integration/klein-mesh/mesh/public/css/style.css"},{"kind":"text","selector":".node-meta","css":"display: grid; grid-template-columns: 1fr 1fr; gap: 4px; margin-bottom: 10px;","from":"92de7776-she-klein-integration/she-klein-integration/klein-mesh/mesh/public/css/style.css"},{"kind":"text","selector":".node-meta-item","css":"background: var(--surface2); border-radius: 4px; padding: 4px 6px; font-size: 10px;","from":"92de7776-she-klein-integration/she-klein-integration/klein-mesh/mesh/public/css/style.css"},{"kind":"text","selector":".node-meta-label","css":"color: var(--muted);","from":"92de7776-she-klein-integration/she-klein-integration/klein-mesh/mesh/public/css/style.css"},{"kind":"text","selector":".node-meta-value","css":"font-weight: 600; font-size: 11px;","from":"92de7776-she-klein-integration/she-klein-integration/klein-mesh/mesh/public/css/style.css"},{"kind":"text","selector":".phase-label","css":"width: 40px; font-size: 10px; color: var(--muted); flex-shrink: 0;","from":"92de7776-she-klein-integration/she-klein-integration/klein-mesh/mesh/public/css/style.css"},{"kind":"text","selector":".trigger-controls label","css":"font-size: 10px; color: var(--muted); margin-bottom: 6px; display: block;","from":"92de7776-she-klein-integration/she-klein-integration/klein-mesh/mesh/public/css/style.css"},{"kind":"input","selector":"/* ── Learn input ─────────────────────────────────────────────────────────── */ #learn-input","css":"width: 100%; height: 80px; background: var(--surface2); border: 1px solid var(--border); border-radius: 6px; color: var(--text); font-family: var(--font-mono); font-size: 11px; padding: 8px; resize: none; outline: none;","from":"92de7776-she-klein-integration/she-klein-integration/klein-mesh/mesh/public/css/style.css"},{"kind":"input","selector":"#learn-input:focus","css":"border-color: var(--accent);","from":"92de7776-she-klein-integration/she-klein-integration/klein-mesh/mesh/public/css/style.css"},{"kind":"list","selector":".lang-row","css":"display: flex; gap: 6px; margin-top: 6px;","from":"92de7776-she-klein-integration/she-klein-integration/klein-mesh/mesh/public/css/style.css"},{"kind":"list","selector":"/* ── AutoLing stats ──────────────────────────────────────────────────────── */ .stat-row","css":"display: flex; justify-content: space-between; margin-bottom: 4px;","from":"92de7776-she-klein-integration/she-klein-integration/klein-mesh/mesh/public/css/style.css"},{"kind":"text","selector":".stat-label","css":"color: var(--muted); font-size: 10px;","from":"92de7776-she-klein-integration/she-klein-integration/klein-mesh/mesh/public/css/style.css"},{"kind":"text","selector":".grammar-meta","css":"font-size: 9px; color: var(--muted);","from":"92de7776-she-klein-integration/she-klein-integration/klein-mesh/mesh/public/css/style.css"},{"kind":"header","selector":"/* ── Canvas header ───────────────────────────────────────────────────────── */ #canvas-header","css":"display: flex; align-items: center; gap: 12px; padding: 10px 16px; border-bottom: 1px solid var(--border); background: var(--surface); flex-shrink: 0;","from":"92de7776-she-klein-integration/she-klein-integration/klein-mesh/mesh/public/css/style.css"},{"kind":"text","selector":".node-label","css":"pointer-events: none; font-size: 9px; fill: rgba(255,255,255,0.5); text-anchor: middle;","from":"92de7776-she-klein-integration/she-klein-integration/klein-mesh/mesh/public/css/style.css"},{"kind":"text","selector":".node-char-label","css":"pointer-events: none; font-size: 11px; fill: rgba(255,255,255,0.8); text-anchor: middle; dominant-baseline: middle;","from":"92de7776-she-klein-integration/she-klein-integration/klein-mesh/mesh/public/css/style.css"},{"kind":"grid","selector":"/* ── Grid view ───────────────────────────────────────────────────────────── */ #grid-container","css":"flex: 1; overflow-y: auto; padding: 16px;","from":"92de7776-she-klein-integration/she-klein-integration/klein-mesh/mesh/public/css/style.css"},{"kind":"grid","selector":"#hexagram-grid","css":"display: grid; grid-template-columns: repeat(8, 1fr); gap: 8px;","from":"92de7776-she-klein-integration/she-klein-integration/klein-mesh/mesh/public/css/style.css"},{"kind":"card","selector":".hex-card","css":"background: var(--surface); border: 1px solid var(--border); border-radius: 8px; padding: 8px; cursor: pointer; transition: all 0.15s; text-align: center;","from":"92de7776-she-klein-integration/she-klein-integration/klein-mesh/mesh/public/css/style.css"},{"kind":"card","selector":".hex-card:hover","css":"background: var(--surface2); border-color: var(--accent);","from":"92de7776-she-klein-integration/she-klein-integration/klein-mesh/mesh/public/css/style.css"},{"kind":"card","selector":".hex-card.selected","css":"border-color: var(--accent); background: var(--surface2);","from":"92de7776-she-klein-integration/she-klein-integration/klein-mesh/mesh/public/css/style.css"},{"kind":"card","selector":".hex-card.changing","css":"border-color: var(--changing); animation: pulse 1s ease-in-out infinite alternate;","from":"92de7776-she-klein-integration/she-klein-integration/klein-mesh/mesh/public/css/style.css"},{"kind":"card","selector":".hex-card-char","css":"font-size: 18px; margin-bottom: 2px;","from":"92de7776-she-klein-integration/she-klein-integration/klein-mesh/mesh/public/css/style.css"},{"kind":"card","selector":".hex-card-kw","css":"font-size: 9px; color: var(--muted);","from":"92de7776-she-klein-integration/she-klein-integration/klein-mesh/mesh/public/css/style.css"},{"kind":"card","selector":".hex-card-energy","css":"height: 2px; border-radius: 1px; background: var(--border); margin-top: 4px; overflow: hidden;","from":"92de7776-she-klein-integration/she-klein-integration/klein-mesh/mesh/public/css/style.css"},{"kind":"card","selector":".hex-card-energy-fill","css":"height: 100%; background: var(--success); border-radius: 1px; transition: width 0.3s;","from":"92de7776-she-klein-integration/she-klein-integration/klein-mesh/mesh/public/css/style.css"},{"kind":"card","selector":"/* ── Right panel ─────────────────────────────────────────────────────────── */ .event-item","css":"padding: 6px 0; border-bottom: 1px solid var(--border); font-size: 10px; animation: slideIn 0.3s ease;","from":"92de7776-she-klein-integration/she-klein-integration/klein-mesh/mesh/public/css/style.css"},{"kind":"modal","selector":"/* ── Modal ───────────────────────────────────────────────────────────────── */ #modal-overlay","css":"position: fixed; inset: 0; background: rgba(0,0,0,0.8); display: flex; align-items: center; justify-content: center; z-index: 1000;","from":"92de7776-she-klein-integration/she-klein-integration/klein-mesh/mesh/public/css/style.css"},{"kind":"modal","selector":"#modal","css":"background: var(--surface); border: 1px solid var(--border); border-radius: 12px; padding: 24px; max-width: 700px; width: 90%; max-height: 80vh; overflow-y: auto; position: relative;","from":"92de7776-she-klein-integration/she-klein-integration/klein-mesh/mesh/public/css/style.css"},{"kind":"modal","selector":"#modal-close","css":"position: absolute; top: 12px; right: 12px; background: none; border: none; color: var(--muted); font-size: 18px; cursor: pointer; padding: 4px 8px;","from":"92de7776-she-klein-integration/she-klein-integration/klein-mesh/mesh/public/css/style.css"},{"kind":"modal","selector":"#modal h3","css":"font-size: 15px; margin-bottom: 4px; color: var(--accent);","from":"92de7776-she-klein-integration/she-klein-integration/klein-mesh/mesh/public/css/style.css"},{"kind":"modal","selector":"#modal p","css":"font-size: 11px; color: var(--muted); margin-bottom: 16px;","from":"92de7776-she-klein-integration/she-klein-integration/klein-mesh/mesh/public/css/style.css"},{"kind":"modal","selector":"#modal-code","css":"background: var(--surface2); border: 1px solid var(--border); border-radius: 8px; padding: 16px; font-family: var(--font-mono); font-size: 11px; line-height: 1.6; overflow-x: auto; white-space: pre; color: #93c5fd;","from":"92de7776-she-klein-integration/she-klein-integration/klein-mesh/mesh/public/css/style.css"},{"kind":"card","selector":".panel","css":"background: white; border-radius: 12px; box-shadow: 0 10px 40px rgba(0,0,0,0.2); display: flex; flex-direction: column; overflow: hidden;","from":"92de7776-she-klein-integration/she-klein-integration/she/She_Complete.html"},{"kind":"header","selector":".header","css":"background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); color: white; padding: 15px; font-size: 16px; font-weight: bold; display: flex; align-items: center; justify-content: space-between; gap: 10px;","from":"92de7776-she-klein-integration/she-klein-integration/she/She_Complete.html"},{"kind":"header","selector":".header-title","css":"display: flex; align-items: center; gap: 8px;","from":"92de7776-she-klein-integration/she-klein-integration/she/She_Complete.html"},{"kind":"header","selector":".header::before","css":"content: \"🧠\"; font-size: 20px;","from":"92de7776-she-klein-integration/she-klein-integration/she/She_Complete.html"},{"kind":"modal","selector":"/* Settings Modal */ .modal","css":"display: none; position: fixed; top: 0; left: 0; width: 100%; height: 100%; background: rgba(0,0,0,0.5); z-index: 1000; align-items: center; justify-content: center;","from":"92de7776-she-klein-integration/she-klein-integration/she/She_Complete.html"},{"kind":"modal","selector":".modal.active","css":"display: flex;","from":"92de7776-she-klein-integration/she-klein-integration/she/She_Complete.html"},{"kind":"modal","selector":".modal-content","css":"background: white; border-radius: 12px; width: 90%; max-width: 600px; max-height: 80vh; overflow-y: auto; box-shadow: 0 20px 60px rgba(0,0,0,0.3);","from":"92de7776-she-klein-integration/she-klein-integration/she/She_Complete.html"},{"kind":"header","selector":".modal-header","css":"background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); color: white; padding: 20px; display: flex; justify-content: space-between; align-items: center;","from":"92de7776-she-klein-integration/she-klein-integration/she/She_Complete.html"},{"kind":"modal","selector":".modal-body","css":"padding: 20px;","from":"92de7776-she-klein-integration/she-klein-integration/she/She_Complete.html"},{"kind":"modal","selector":".modal-body h3","css":"color: #667eea; margin-bottom: 15px; font-size: 14px;","from":"92de7776-she-klein-integration/she-klein-integration/she/She_Complete.html"},{"kind":"text","selector":".setting-group label","css":"display: block; margin-bottom: 8px; font-weight: 600; font-size: 13px; color: #333;","from":"92de7776-she-klein-integration/she-klein-integration/she/She_Complete.html"},{"kind":"input","selector":".setting-group input[type=\"text\"], .setting-group textarea, .setting-group select","css":"width: 100%; padding: 10px; border: 1px solid #ddd; border-radius: 6px; font-family: inherit; font-size: 13px; margin-bottom: 8px;","from":"92de7776-she-klein-integration/she-klein-integration/she/She_Complete.html"},{"kind":"input","selector":".file-upload input[type=\"file\"]","css":"display: none;","from":"92de7776-she-klein-integration/she-klein-integration/she/She_Complete.html"},{"kind":"list","selector":".documents-list","css":"margin-top: 15px;","from":"92de7776-she-klein-integration/she-klein-integration/she/She_Complete.html"},{"kind":"button","selector":".doc-item button","css":"background: #ff6b6b; color: white; border: none; padding: 4px 8px; border-radius: 4px; cursor: pointer; font-size: 11px;","from":"92de7776-she-klein-integration/she-klein-integration/she/She_Complete.html"},{"kind":"modal","selector":".close-modal","css":"background: none; border: none; font-size: 24px; cursor: pointer; color: white;","from":"92de7776-she-klein-integration/she-klein-integration/she/She_Complete.html"},{"kind":"input","selector":".input-area","css":"padding: 12px; border-top: 1px solid #eee; display: flex; gap: 8px;","from":"92de7776-she-klein-integration/she-klein-integration/she/She_Complete.html"},{"kind":"input","selector":"input[type=\"text\"]","css":"flex: 1; padding: 10px; border: 1px solid #ddd; border-radius: 6px; font-family: inherit; font-size: 13px;","from":"92de7776-she-klein-integration/she-klein-integration/she/She_Complete.html"},{"kind":"input","selector":"input[type=\"text\"]:focus","css":"outline: none; border-color: #667eea; box-shadow: 0 0 0 3px rgba(102, 126, 234, 0.1);","from":"92de7776-she-klein-integration/she-klein-integration/she/She_Complete.html"},{"kind":"button","selector":"button","css":"padding: 10px 16px; background: #667eea; color: white; border: none; border-radius: 6px; cursor: pointer; font-weight: 600; transition: background 0.2s; font-size: 13px;","from":"92de7776-she-klein-integration/she-klein-integration/she/She_Complete.html"},{"kind":"button","selector":"button:hover","css":"background: #764ba2;","from":"92de7776-she-klein-integration/she-klein-integration/she/She_Complete.html"},{"kind":"chip","selector":".status-badge","css":"display: inline-block; background: #4caf50; color: white; padding: 3px 8px; border-radius: 12px; font-size: 11px; margin-left: 8px;","from":"92de7776-she-klein-integration/she-klein-integration/she/She_Complete.html"},{"kind":"text","selector":".title","css":"text-align: center; color: white; margin-bottom: 10px; font-size: 20px;","from":"92de7776-she-klein-integration/she-klein-integration/she/She_Complete.html"},{"kind":"header","selector":".header","css":"background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); color: white; padding: 20px; font-size: 20px; font-weight: bold; display: flex; align-items: center; gap: 10px;","from":"92de7776-she-klein-integration/she-klein-integration/she/She_Interface.html"},{"kind":"header","selector":".header::before","css":"content: \"🧠\"; font-size: 24px;","from":"92de7776-she-klein-integration/she-klein-integration/she/She_Interface.html"},{"kind":"input","selector":".input-area","css":"padding: 20px; border-top: 1px solid #eee; display: flex; gap: 10px;","from":"92de7776-she-klein-integration/she-klein-integration/she/She_Interface.html"},{"kind":"input","selector":"input, textarea","css":"flex: 1; padding: 12px; border: 1px solid #ddd; border-radius: 6px; font-family: inherit; font-size: 14px;","from":"92de7776-she-klein-integration/she-klein-integration/she/She_Interface.html"},{"kind":"input","selector":"input:focus, textarea:focus","css":"outline: none; border-color: #667eea; box-shadow: 0 0 0 3px rgba(102, 126, 234, 0.1);","from":"92de7776-she-klein-integration/she-klein-integration/she/She_Interface.html"},{"kind":"button","selector":"button","css":"padding: 12px 20px; background: #667eea; color: white; border: none; border-radius: 6px; cursor: pointer; font-weight: 600; transition: background 0.2s;","from":"92de7776-she-klein-integration/she-klein-integration/she/She_Interface.html"},{"kind":"button","selector":"button:active","css":"transform: scale(0.98);","from":"92de7776-she-klein-integration/she-klein-integration/she/She_Interface.html"},{"kind":"text","selector":".teaching-section h3","css":"color: #667eea; font-size: 14px; margin-top: 10px;","from":"92de7776-she-klein-integration/she-klein-integration/she/She_Interface.html"},{"kind":"input","selector":".teaching-section textarea","css":"flex: 1; min-height: 80px; font-family: 'Courier New', monospace; font-size: 12px;","from":"92de7776-she-klein-integration/she-klein-integration/she/She_Interface.html"},{"kind":"grid","selector":".status-grid","css":"display: grid; grid-template-columns: 1fr 1fr; gap: 15px;","from":"92de7776-she-klein-integration/she-klein-integration/she/She_Interface.html"},{"kind":"text","selector":".status-item .label","css":"font-size: 12px; color: #999; margin-top: 5px;","from":"92de7776-she-klein-integration/she-klein-integration/she/She_Interface.html"},{"kind":"text","selector":".title","css":"text-align: center; color: white; margin-bottom: 20px; font-size: 28px;","from":"92de7776-she-klein-integration/she-klein-integration/she/She_Interface.html"},{"kind":"header","selector":".top-bar","css":"display: flex; align-items: center; justify-content: space-between; padding: 0.6rem 1rem; background: var(--bg-panel); border-bottom: 1px solid var(--border); flex-shrink: 0; z-index: 100;","from":"d10dc97f-kleintoolslcm-progress-FIXED/kleintoolslcm/kleintoolslcm/_nested/youniverse-diseminer-3/youniverse-diseminer-reassembled.html"},{"kind":"header","selector":".top-bar .logo","css":"font-size: 0.9rem; color: var(--accent); font-weight: 600; letter-spacing: 0.05em;","from":"d10dc97f-kleintoolslcm-progress-FIXED/kleintoolslcm/kleintoolslcm/_nested/youniverse-diseminer-3/youniverse-diseminer-reassembled.html"},{"kind":"header","selector":".top-bar .logo span","css":"color: var(--text-dim); font-weight: 400;","from":"d10dc97f-kleintoolslcm-progress-FIXED/kleintoolslcm/kleintoolslcm/_nested/youniverse-diseminer-3/youniverse-diseminer-reassembled.html"},{"kind":"chip","selector":".top-bar .profile-badge","css":"font-size: 0.7rem; color: var(--text-dim); background: var(--bg-card); padding: 0.3rem 0.6rem; border-radius: 20px; border: 1px solid var(--border); cursor: pointer;","from":"d10dc97f-kleintoolslcm-progress-FIXED/kleintoolslcm/kleintoolslcm/_nested/youniverse-diseminer-3/youniverse-diseminer-reassembled.html"},{"kind":"modal","selector":".three-overlay","css":"position: absolute; bottom: 0; left: 0; right: 0; padding: 1rem; background: linear-gradient(transparent, rgba(0,0,0,0.85)); pointer-events: none; z-index: 10;","from":"d10dc97f-kleintoolslcm-progress-FIXED/kleintoolslcm/kleintoolslcm/_nested/youniverse-diseminer-3/youniverse-diseminer-reassembled.html"},{"kind":"modal","selector":".three-overlay .field-name","css":"color: var(--gold); font-size: 1.1rem; font-weight: 600;","from":"d10dc97f-kleintoolslcm-progress-FIXED/kleintoolslcm/kleintoolslcm/_nested/youniverse-diseminer-3/youniverse-diseminer-reassembled.html"},{"kind":"modal","selector":".three-overlay .field-desc","css":"color: var(--text-dim); font-size: 0.8rem; margin-top: 0.3rem;","from":"d10dc97f-kleintoolslcm-progress-FIXED/kleintoolslcm/kleintoolslcm/_nested/youniverse-diseminer-3/youniverse-diseminer-reassembled.html"},{"kind":"card","selector":".auryn-panel","css":"position: absolute; bottom: 5rem; right: 1rem; width: 280px; background: rgba(10,10,10,0.9); border: 1px solid var(--border); border-radius: 14px; padding: 1rem; z-index: 20; backdrop-filter: blur(10px); display: none;","from":"d10dc97f-kleintoolslcm-progress-FIXED/kleintoolslcm/kleintoolslcm/_nested/youniverse-diseminer-3/youniverse-diseminer-reassembled.html"},{"kind":"card","selector":".auryn-panel.active","css":"display: block;","from":"d10dc97f-kleintoolslcm-progress-FIXED/kleintoolslcm/kleintoolslcm/_nested/youniverse-diseminer-3/youniverse-diseminer-reassembled.html"},{"kind":"header","selector":".auryn-header","css":"display: flex; align-items: center; gap: 0.5rem; margin-bottom: 0.8rem;","from":"d10dc97f-kleintoolslcm-progress-FIXED/kleintoolslcm/kleintoolslcm/_nested/youniverse-diseminer-3/youniverse-diseminer-reassembled.html"},{"kind":"input","selector":".auryn-input-row","css":"display: flex; gap: 0.4rem;","from":"d10dc97f-kleintoolslcm-progress-FIXED/kleintoolslcm/kleintoolslcm/_nested/youniverse-diseminer-3/youniverse-diseminer-reassembled.html"},{"kind":"input","selector":".auryn-input","css":"flex: 1; background: var(--bg-input); border: 1px solid var(--border); border-radius: 8px; padding: 0.4rem 0.6rem; color: var(--text); font-size: 0.8rem; outline: none;","from":"d10dc97f-kleintoolslcm-progress-FIXED/kleintoolslcm/kleintoolslcm/_nested/youniverse-diseminer-3/youniverse-diseminer-reassembled.html"},{"kind":"text","selector":".msg-meta","css":"font-size: 0.65rem; color: var(--text-dim); margin-top: 0.3rem; opacity: 0.7;","from":"d10dc97f-kleintoolslcm-progress-FIXED/kleintoolslcm/kleintoolslcm/_nested/youniverse-diseminer-3/youniverse-diseminer-reassembled.html"},{"kind":"input","selector":".chat-input-wrap","css":"position: fixed; bottom: 0; left: 0; right: 0; padding: 0.5rem 0.8rem calc(0.5rem + var(--safe-bottom)); background: var(--bg-panel); border-top: 1px solid var(--border); display: flex; gap: 0.5rem; z-index: 90;","from":"d10dc97f-kleintoolslcm-progress-FIXED/kleintoolslcm/kleintoolslcm/_nested/youniverse-diseminer-3/youniverse-diseminer-reassembled.html"},{"kind":"input","selector":".chat-input","css":"flex: 1; background: var(--bg-input); border: 1px solid var(--border); border-radius: 20px; color: var(--text); font-size: 0.9rem; padding: 0.6rem 1rem; outline: none; -webkit-appearance: none;","from":"d10dc97f-kleintoolslcm-progress-FIXED/kleintoolslcm/kleintoolslcm/_nested/youniverse-diseminer-3/youniverse-diseminer-reassembled.html"},{"kind":"input","selector":".chat-input:focus","css":"border-color: var(--accent);","from":"d10dc97f-kleintoolslcm-progress-FIXED/kleintoolslcm/kleintoolslcm/_nested/youniverse-diseminer-3/youniverse-diseminer-reassembled.html"},{"kind":"button","selector":".write-toolbar button","css":"padding: 0.4rem 0.8rem; background: var(--bg-card); border: 1px solid var(--border); color: var(--text-dim); border-radius: 6px; cursor: pointer; font-size: 0.75rem; -webkit-appearance: none;","from":"d10dc97f-kleintoolslcm-progress-FIXED/kleintoolslcm/kleintoolslcm/_nested/youniverse-diseminer-3/youniverse-diseminer-reassembled.html"},{"kind":"button","selector":".sketch-tools button","css":"padding: 0.4rem 0.8rem; background: var(--bg-card); border: 1px solid var(--border); color: var(--text); border-radius: 6px; cursor: pointer; font-size: 0.75rem; flex-shrink: 0; -webkit-appearance: none;","from":"d10dc97f-kleintoolslcm-progress-FIXED/kleintoolslcm/kleintoolslcm/_nested/youniverse-diseminer-3/youniverse-diseminer-reassembled.html"},{"kind":"grid","selector":"/* ===== PORTS ===== */ .ports-grid","css":"display: grid; grid-template-columns: repeat(2, 1fr); gap: 0.6rem; padding: 0.8rem;","from":"d10dc97f-kleintoolslcm-progress-FIXED/kleintoolslcm/kleintoolslcm/_nested/youniverse-diseminer-3/youniverse-diseminer-reassembled.html"},{"kind":"grid","selector":".ports-grid","css":"grid-template-columns: repeat(3, 1fr);","from":"d10dc97f-kleintoolslcm-progress-FIXED/kleintoolslcm/kleintoolslcm/_nested/youniverse-diseminer-3/youniverse-diseminer-reassembled.html"},{"kind":"card","selector":".port-card","css":"background: var(--bg-card); border: 1px solid var(--border); border-radius: 10px; padding: 0.8rem; cursor: pointer; transition: all 0.2s;","from":"d10dc97f-kleintoolslcm-progress-FIXED/kleintoolslcm/kleintoolslcm/_nested/youniverse-diseminer-3/youniverse-diseminer-reassembled.html"},{"kind":"card","selector":".port-card:active","css":"transform: scale(0.97);","from":"d10dc97f-kleintoolslcm-progress-FIXED/kleintoolslcm/kleintoolslcm/_nested/youniverse-diseminer-3/youniverse-diseminer-reassembled.html"},{"kind":"card","selector":"/* ===== DISEMINER ===== */ .diseminer-panel","css":"display: flex; flex-direction: column; height: 100%; padding: 0.8rem; gap: 0.8rem; overflow-y: auto;","from":"d10dc97f-kleintoolslcm-progress-FIXED/kleintoolslcm/kleintoolslcm/_nested/youniverse-diseminer-3/youniverse-diseminer-reassembled.html"},{"kind":"header","selector":".diseminer-header","css":"text-align: center; padding: 0.8rem 0; border-bottom: 1px solid var(--border);","from":"d10dc97f-kleintoolslcm-progress-FIXED/kleintoolslcm/kleintoolslcm/_nested/youniverse-diseminer-3/youniverse-diseminer-reassembled.html"},{"kind":"text","selector":".diseminer-title","css":"font-size: 1.1rem; color: var(--accent); font-weight: 600;","from":"d10dc97f-kleintoolslcm-progress-FIXED/kleintoolslcm/kleintoolslcm/_nested/youniverse-diseminer-3/youniverse-diseminer-reassembled.html"},{"kind":"text","selector":".diseminer-subtitle","css":"font-size: 0.7rem; color: var(--text-dim); margin-top: 0.2rem;","from":"d10dc97f-kleintoolslcm-progress-FIXED/kleintoolslcm/kleintoolslcm/_nested/youniverse-diseminer-3/youniverse-diseminer-reassembled.html"},{"kind":"input","selector":".diseminer-input","css":"flex: 1; background: var(--bg-input); border: 1px solid var(--border); border-radius: 10px; padding: 0.6rem 0.8rem; color: var(--text); font-size: 0.85rem; outline: none;","from":"d10dc97f-kleintoolslcm-progress-FIXED/kleintoolslcm/kleintoolslcm/_nested/youniverse-diseminer-3/youniverse-diseminer-reassembled.html"},{"kind":"text","selector":".diseminer-results .meta","css":"color: var(--text-dim); font-size: 0.7rem;","from":"d10dc97f-kleintoolslcm-progress-FIXED/kleintoolslcm/kleintoolslcm/_nested/youniverse-diseminer-3/youniverse-diseminer-reassembled.html"},{"kind":"text","selector":".diseminer-stat-label","css":"font-size: 0.6rem; color: var(--text-dim); text-transform: uppercase;","from":"d10dc97f-kleintoolslcm-progress-FIXED/kleintoolslcm/kleintoolslcm/_nested/youniverse-diseminer-3/youniverse-diseminer-reassembled.html"},{"kind":"modal","selector":".modal-overlay","css":"position: fixed; inset: 0; background: rgba(0,0,0,0.8); backdrop-filter: blur(4px); display: none; align-items: center; justify-content: center; z-index: 200; padding: 1rem;","from":"d10dc97f-kleintoolslcm-progress-FIXED/kleintoolslcm/kleintoolslcm/_nested/youniverse-diseminer-3/youniverse-diseminer-reassembled.html"},{"kind":"modal","selector":".modal-overlay.active","css":"display: flex;","from":"d10dc97f-kleintoolslcm-progress-FIXED/kleintoolslcm/kleintoolslcm/_nested/youniverse-diseminer-3/youniverse-diseminer-reassembled.html"},{"kind":"modal","selector":".modal","css":"background: var(--bg-card); border: 1px solid var(--border); border-radius: 14px; padding: 1.5rem; max-width: 400px; width: 100%; max-height: 80vh; overflow-y: auto; -webkit-overflow-scrolling: touch;","from":"d10dc97f-kleintoolslcm-progress-FIXED/kleintoolslcm/kleintoolslcm/_nested/youniverse-diseminer-3/youniverse-diseminer-reassembled.html"},{"kind":"modal","selector":".modal h3","css":"color: var(--accent); font-size: 1.1rem; margin-bottom: 0.5rem;","from":"d10dc97f-kleintoolslcm-progress-FIXED/kleintoolslcm/kleintoolslcm/_nested/youniverse-diseminer-3/youniverse-diseminer-reassembled.html"},{"kind":"modal","selector":".modal p","css":"color: var(--text-dim); font-size: 0.85rem; line-height: 1.5;","from":"d10dc97f-kleintoolslcm-progress-FIXED/kleintoolslcm/kleintoolslcm/_nested/youniverse-diseminer-3/youniverse-diseminer-reassembled.html"},{"kind":"modal","selector":".modal .modal-close","css":"width: 100%; padding: 0.7rem; background: var(--accent); color: #000; border: none; border-radius: 8px; font-size: 0.9rem; font-weight: 600; cursor: pointer; margin-top: 1rem;","from":"d10dc97f-kleintoolslcm-progress-FIXED/kleintoolslcm/kleintoolslcm/_nested/youniverse-diseminer-3/youniverse-diseminer-reassembled.html"},{"kind":"text","selector":".profile-form label","css":"display: block; font-size: 0.7rem; color: var(--text-dim); text-transform: uppercase; margin: 0.8rem 0 0.3rem;","from":"d10dc97f-kleintoolslcm-progress-FIXED/kleintoolslcm/kleintoolslcm/_nested/youniverse-diseminer-3/youniverse-diseminer-reassembled.html"},{"kind":"input","selector":".profile-form input, .profile-form select","css":"width: 100%; padding: 0.6rem; background: var(--bg-input); border: 1px solid var(--border); border-radius: 8px; color: var(--text); font-size: 0.9rem; -webkit-appearance: none;","from":"d10dc97f-kleintoolslcm-progress-FIXED/kleintoolslcm/kleintoolslcm/_nested/youniverse-diseminer-3/youniverse-diseminer-reassembled.html"},{"kind":"button","selector":".install-banner button","css":"padding: 0.3rem 0.8rem; background: var(--accent); color: #000; border: none; border-radius: 6px; font-size: 0.75rem; font-weight: 600; cursor: pointer;","from":"d10dc97f-kleintoolslcm-progress-FIXED/kleintoolslcm/kleintoolslcm/_nested/youniverse-diseminer-3/youniverse-diseminer-reassembled.html"},{"kind":"header","selector":".top-actions","css":"display:flex;gap:7px","from":"d1df89a0-Klein-Replit-IDE-v0.1.0/Klein-Replit-IDE/public/style.css"},{"kind":"button","selector":".btn","css":"border:1px solid transparent;border-radius:7px;padding:7px 12px;background:var(--panel2);color:var(--text);font-weight:700;font-size:12px;cursor:pointer","from":"d1df89a0-Klein-Replit-IDE-v0.1.0/Klein-Replit-IDE/public/style.css"},{"kind":"button","selector":".btn:hover","css":"filter:brightness(1.12)","from":"d1df89a0-Klein-Replit-IDE-v0.1.0/Klein-Replit-IDE/public/style.css"},{"kind":"button","selector":".btn.ghost","css":"border-color:var(--border)","from":"d1df89a0-Klein-Replit-IDE-v0.1.0/Klein-Replit-IDE/public/style.css"},{"kind":"button","selector":".btn.run","css":"background:var(--green);color:#0a1007","from":"d1df89a0-Klein-Replit-IDE-v0.1.0/Klein-Replit-IDE/public/style.css"},{"kind":"grid","selector":".workspace-grid","css":"height:calc(100% - 50px);display:grid;grid-template-columns:210px minmax(360px,1fr) 300px;grid-template-rows:minmax(260px,1fr) 220px;grid-template-areas:\"files editor agent\" \"files terminal agent\";gap:1px;background:var(--border)","from":"d1df89a0-Klein-Replit-IDE-v0.1.0/Klein-Replit-IDE/public/style.css"},{"kind":"card","selector":".panel","css":"background:var(--panel);min-width:0;min-height:0","from":"d1df89a0-Klein-Replit-IDE-v0.1.0/Klein-Replit-IDE/public/style.css"},{"kind":"card","selector":".panel-title","css":"height:38px;display:flex;align-items:center;justify-content:space-between;padding:0 10px;border-bottom:1px solid var(--border);font-size:11px;font-weight:800;letter-spacing:.7px;text-transform:uppercase;color:#c7cbd0","from":"d1df89a0-Klein-Replit-IDE-v0.1.0/Klein-Replit-IDE/public/style.css"},{"kind":"button","selector":".panel-title button","css":"border:0;background:transparent;color:var(--muted);font-size:16px;cursor:pointer;padding:2px 5px","from":"d1df89a0-Klein-Replit-IDE-v0.1.0/Klein-Replit-IDE/public/style.css"},{"kind":"list","selector":".tree-row","css":"height:27px;display:flex;align-items:center;gap:5px;border-radius:5px;padding:0 7px;cursor:pointer;white-space:nowrap;overflow:hidden;text-overflow:ellipsis","from":"d1df89a0-Klein-Replit-IDE-v0.1.0/Klein-Replit-IDE/public/style.css"},{"kind":"list","selector":".tree-row:hover","css":"background:#1d2024","from":"d1df89a0-Klein-Replit-IDE-v0.1.0/Klein-Replit-IDE/public/style.css"},{"kind":"list","selector":".tree-row.active","css":"background:#222b1e;color:var(--green2)","from":"d1df89a0-Klein-Replit-IDE-v0.1.0/Klein-Replit-IDE/public/style.css"},{"kind":"input","selector":".editor-wrap textarea","css":"resize:none;border:0;outline:0;margin:0;padding:12px 14px;background:#101215;color:#e8e9eb;tab-size:2;font:13px/1.55 ui-monospace,SFMono-Regular,Menlo,Consolas,monospace;white-space:pre;overflow:auto","from":"d1df89a0-Klein-Replit-IDE-v0.1.0/Klein-Replit-IDE/public/style.css"},{"kind":"chip","selector":".badge","css":"font-size:9px;padding:2px 7px;border:1px solid #3a4634;border-radius:10px;color:var(--green2);background:#182016","from":"d1df89a0-Klein-Replit-IDE-v0.1.0/Klein-Replit-IDE/public/style.css"},{"kind":"card","selector":".system-cards","css":"display:grid;grid-template-columns:1fr 1fr;gap:6px;padding:8px;border-bottom:1px solid var(--border)","from":"d1df89a0-Klein-Replit-IDE-v0.1.0/Klein-Replit-IDE/public/style.css"},{"kind":"card","selector":".sys-card","css":"padding:7px;border-radius:6px;background:#101215;border:1px solid #25292f","from":"d1df89a0-Klein-Replit-IDE-v0.1.0/Klein-Replit-IDE/public/style.css"},{"kind":"card","selector":".sys-card b","css":"display:block;font-size:10px;color:#cfd3d8","from":"d1df89a0-Klein-Replit-IDE-v0.1.0/Klein-Replit-IDE/public/style.css"},{"kind":"card","selector":".sys-card span","css":"font:9px ui-monospace,monospace;color:var(--muted)","from":"d1df89a0-Klein-Replit-IDE-v0.1.0/Klein-Replit-IDE/public/style.css"},{"kind":"list","selector":".agent-log","css":"flex:1;overflow:auto;padding:9px;display:flex;flex-direction:column;gap:8px","from":"d1df89a0-Klein-Replit-IDE-v0.1.0/Klein-Replit-IDE/public/style.css"},{"kind":"input","selector":".agent-input","css":"border-top:1px solid var(--border);padding:8px;display:flex;gap:6px","from":"d1df89a0-Klein-Replit-IDE-v0.1.0/Klein-Replit-IDE/public/style.css"},{"kind":"input","selector":".agent-input textarea","css":"flex:1;resize:none;border:1px solid var(--border);border-radius:7px;background:#0f1113;color:var(--text);padding:8px;outline:0;font:11px system-ui","from":"d1df89a0-Klein-Replit-IDE-v0.1.0/Klein-Replit-IDE/public/style.css"},{"kind":"text","selector":".muted","css":"color:#636a73","from":"d1df89a0-Klein-Replit-IDE-v0.1.0/Klein-Replit-IDE/public/style.css"},{"kind":"input","selector":".terminal-input","css":"height:35px;display:flex;align-items:center;gap:7px;padding:0 10px;border-top:1px solid #1d2024;background:#0c0e0f;color:var(--green2);font:11px ui-monospace,monospace","from":"d1df89a0-Klein-Replit-IDE-v0.1.0/Klein-Replit-IDE/public/style.css"},{"kind":"input","selector":".terminal-input input","css":"flex:1;border:0;outline:0;background:transparent;color:var(--text);font:11px ui-monospace,monospace","from":"d1df89a0-Klein-Replit-IDE-v0.1.0/Klein-Replit-IDE/public/style.css"},{"kind":"grid","selector":".workspace-grid","css":"grid-template-columns:155px 1fr;grid-template-rows:minmax(300px,1fr) 210px;grid-template-areas:\"files editor\" \"terminal terminal\"","from":"d1df89a0-Klein-Replit-IDE-v0.1.0/Klein-Replit-IDE/public/style.css"},{"kind":"header","selector":".top-actions .ghost:first-child","css":"display:none","from":"d1df89a0-Klein-Replit-IDE-v0.1.0/Klein-Replit-IDE/public/style.css"},{"kind":"grid","selector":".workspace-grid","css":"grid-template-columns:1fr;grid-template-rows:42px minmax(330px,1fr) 190px;grid-template-areas:\"files\" \"editor\" \"terminal\"","from":"d1df89a0-Klein-Replit-IDE-v0.1.0/Klein-Replit-IDE/public/style.css"},{"kind":"card","selector":".files .panel-title","css":"display:none","from":"d1df89a0-Klein-Replit-IDE-v0.1.0/Klein-Replit-IDE/public/style.css"},{"kind":"list","selector":".tree-row","css":"min-width:max-content;background:#171a1e","from":"d1df89a0-Klein-Replit-IDE-v0.1.0/Klein-Replit-IDE/public/style.css"},{"kind":"list","selector":".tree-row[data-type=\"dir\"]","css":"display:none","from":"d1df89a0-Klein-Replit-IDE-v0.1.0/Klein-Replit-IDE/public/style.css"},{"kind":"header","selector":".top-actions","css":"gap:4px","from":"d1df89a0-Klein-Replit-IDE-v0.1.0/Klein-Replit-IDE/public/style.css"},{"kind":"button","selector":".btn","css":"padding:7px 9px","from":"d1df89a0-Klein-Replit-IDE-v0.1.0/Klein-Replit-IDE/public/style.css"},{"kind":"input","selector":".editor-wrap textarea","css":"padding-left:8px","from":"d1df89a0-Klein-Replit-IDE-v0.1.0/Klein-Replit-IDE/public/style.css"},{"kind":"header","selector":".header","css":"display:flex;align-items:center;justify-content:space-between;padding:1rem 2rem;border-bottom:1px solid var(--border);position:sticky;top:0;background:rgba(10,10,15,.95);z-index:100","from":"0f637937-Synthia-Kimi-Focal-StateSpace-v1.3.10-preserve-and-repair/synthia137/paper-prime-v5.html"},{"kind":"text","selector":".logo-sub,.section-title","css":"font-size:.7rem;color:var(--muted);letter-spacing:.12em;text-transform:uppercase","from":"0f637937-Synthia-Kimi-Focal-StateSpace-v1.3.10-preserve-and-repair/synthia137/paper-prime-v5.html"},{"kind":"chip","selector":".mode-badge","css":"padding:.4rem .75rem;border-radius:20px;font-size:.8rem;background:rgba(0,212,170,.1);border:1px solid var(--success);color:var(--success)","from":"0f637937-Synthia-Kimi-Focal-StateSpace-v1.3.10-preserve-and-repair/synthia137/paper-prime-v5.html"},{"kind":"input","selector":".upload-zone input","css":"display:none","from":"0f637937-Synthia-Kimi-Focal-StateSpace-v1.3.10-preserve-and-repair/synthia137/paper-prime-v5.html"},{"kind":"text","selector":".upload-hint,.paper-meta","css":"font-size:.75rem;color:var(--muted)","from":"0f637937-Synthia-Kimi-Focal-StateSpace-v1.3.10-preserve-and-repair/synthia137/paper-prime-v5.html"},{"kind":"card","selector":".file-tree,.analysis-panel,.gate-viz","css":"background:var(--paper);border:1px solid var(--border);border-radius:10px;padding:.8rem","from":"0f637937-Synthia-Kimi-Focal-StateSpace-v1.3.10-preserve-and-repair/synthia137/paper-prime-v5.html"},{"kind":"card","selector":".file-tree.active,.analysis-panel.active","css":"display:block","from":"0f637937-Synthia-Kimi-Focal-StateSpace-v1.3.10-preserve-and-repair/synthia137/paper-prime-v5.html"},{"kind":"card","selector":".analysis-panel","css":"display:none","from":"0f637937-Synthia-Kimi-Focal-StateSpace-v1.3.10-preserve-and-repair/synthia137/paper-prime-v5.html"},{"kind":"text","selector":".file-tree-item .size,.analysis-label","css":"color:var(--muted)","from":"0f637937-Synthia-Kimi-Focal-StateSpace-v1.3.10-preserve-and-repair/synthia137/paper-prime-v5.html"},{"kind":"list","selector":".action-row","css":"display:flex;gap:.5rem;flex-wrap:wrap","from":"0f637937-Synthia-Kimi-Focal-StateSpace-v1.3.10-preserve-and-repair/synthia137/paper-prime-v5.html"},{"kind":"header","selector":".paper-header","css":"padding:1.25rem 1.5rem;border-bottom:1px solid var(--border);display:flex;justify-content:space-between","from":"0f637937-Synthia-Kimi-Focal-StateSpace-v1.3.10-preserve-and-repair/synthia137/paper-prime-v5.html"},{"kind":"text","selector":".paper-content h2","css":"color:var(--accent)","from":"0f637937-Synthia-Kimi-Focal-StateSpace-v1.3.10-preserve-and-repair/synthia137/paper-prime-v5.html"},{"kind":"text","selector":".paper-content h3","css":"color:var(--accent2)","from":"0f637937-Synthia-Kimi-Focal-StateSpace-v1.3.10-preserve-and-repair/synthia137/paper-prime-v5.html"},{"kind":"grid","selector":".stats-grid","css":"display:grid;grid-template-columns:repeat(auto-fit,minmax(120px,1fr));gap:.75rem","from":"0f637937-Synthia-Kimi-Focal-StateSpace-v1.3.10-preserve-and-repair/synthia137/paper-prime-v5.html"},{"kind":"card","selector":".stat-card","css":"border:1px solid var(--border);padding:1rem;text-align:center;border-radius:10px","from":"0f637937-Synthia-Kimi-Focal-StateSpace-v1.3.10-preserve-and-repair/synthia137/paper-prime-v5.html"},{"kind":"text","selector":".stat-label","css":"font-size:.7rem;color:var(--muted)","from":"0f637937-Synthia-Kimi-Focal-StateSpace-v1.3.10-preserve-and-repair/synthia137/paper-prime-v5.html"},{"kind":"header","selector":"header","css":"position:sticky;top:0;z-index:20;background:rgba(13,11,18,.96);backdrop-filter:blur(14px);border-bottom:1px solid var(--line);padding:14px 16px","from":"891fa752-Synthia-Emergent-StateSpace-v0.3.0/Synthia-Emergent-StateSpace-v0.3.0/app/index.html"},{"kind":"header","selector":"nav","css":"display:flex;gap:8px;overflow:auto;padding:10px 0 0","from":"891fa752-Synthia-Emergent-StateSpace-v0.3.0/Synthia-Emergent-StateSpace-v0.3.0/app/index.html"},{"kind":"card","selector":".card","css":"background:var(--panel);border:1px solid var(--line);border-radius:16px;padding:14px;margin-bottom:12px","from":"891fa752-Synthia-Emergent-StateSpace-v0.3.0/Synthia-Emergent-StateSpace-v0.3.0/app/index.html"},{"kind":"list","selector":".row","css":"display:flex;gap:8px;align-items:center","from":"891fa752-Synthia-Emergent-StateSpace-v0.3.0/Synthia-Emergent-StateSpace-v0.3.0/app/index.html"},{"kind":"list","selector":".row.wrap","css":"flex-wrap:wrap","from":"891fa752-Synthia-Emergent-StateSpace-v0.3.0/Synthia-Emergent-StateSpace-v0.3.0/app/index.html"},{"kind":"list","selector":".grow","css":"flex:1","from":"891fa752-Synthia-Emergent-StateSpace-v0.3.0/Synthia-Emergent-StateSpace-v0.3.0/app/index.html"},{"kind":"button","selector":".btn,input,select","css":"font:inherit;border:1px solid var(--line);border-radius:12px;background:var(--panel2);color:var(--text);padding:10px 12px","from":"891fa752-Synthia-Emergent-StateSpace-v0.3.0/Synthia-Emergent-StateSpace-v0.3.0/app/index.html"},{"kind":"button","selector":".btn","css":"cursor:pointer","from":"891fa752-Synthia-Emergent-StateSpace-v0.3.0/Synthia-Emergent-StateSpace-v0.3.0/app/index.html"},{"kind":"button","selector":".btn.primary","css":"background:linear-gradient(135deg,#7a2ea2,#386d7a);border-color:#795096","from":"891fa752-Synthia-Emergent-StateSpace-v0.3.0/Synthia-Emergent-StateSpace-v0.3.0/app/index.html"},{"kind":"button","selector":".btn.good","css":"border-color:#317a49","from":"891fa752-Synthia-Emergent-StateSpace-v0.3.0/Synthia-Emergent-StateSpace-v0.3.0/app/index.html"},{"kind":"button","selector":".btn.warn","css":"border-color:#7f5a27","from":"891fa752-Synthia-Emergent-StateSpace-v0.3.0/Synthia-Emergent-StateSpace-v0.3.0/app/index.html"},{"kind":"button","selector":".btn:disabled","css":"opacity:.45;cursor:not-allowed","from":"891fa752-Synthia-Emergent-StateSpace-v0.3.0/Synthia-Emergent-StateSpace-v0.3.0/app/index.html"},{"kind":"input","selector":"input[type=number]","css":"width:94px","from":"891fa752-Synthia-Emergent-StateSpace-v0.3.0/Synthia-Emergent-StateSpace-v0.3.0/app/index.html"},{"kind":"input","selector":"input[type=search]","css":"width:100%","from":"891fa752-Synthia-Emergent-StateSpace-v0.3.0/Synthia-Emergent-StateSpace-v0.3.0/app/index.html"},{"kind":"text","selector":".meta","css":"color:var(--muted);font-size:12px","from":"891fa752-Synthia-Emergent-StateSpace-v0.3.0/Synthia-Emergent-StateSpace-v0.3.0/app/index.html"},{"kind":"chip","selector":".badge","css":"display:inline-block;border:1px solid var(--line);border-radius:999px;padding:3px 8px;font-size:11px;color:var(--muted);margin:2px","from":"891fa752-Synthia-Emergent-StateSpace-v0.3.0/Synthia-Emergent-StateSpace-v0.3.0/app/index.html"},{"kind":"chip","selector":".badge.gate","css":"border-color:#62427c;color:#e6b6ff","from":"891fa752-Synthia-Emergent-StateSpace-v0.3.0/Synthia-Emergent-StateSpace-v0.3.0/app/index.html"},{"kind":"text","selector":".book-title","css":"font-size:20px;font-weight:800","from":"891fa752-Synthia-Emergent-StateSpace-v0.3.0/Synthia-Emergent-StateSpace-v0.3.0/app/index.html"},{"kind":"grid","selector":".library-grid","css":"display:grid;grid-template-columns:1fr;gap:10px","from":"891fa752-Synthia-Emergent-StateSpace-v0.3.0/Synthia-Emergent-StateSpace-v0.3.0/app/index.html"},{"kind":"grid","selector":".library-grid","css":"grid-template-columns:1fr 1fr","from":"891fa752-Synthia-Emergent-StateSpace-v0.3.0/Synthia-Emergent-StateSpace-v0.3.0/app/index.html"},{"kind":"button","selector":"button,select,label.file","css":"border:1px solid var(--edge);background:#1a1a2e;color:var(--text);border-radius:9px;padding:8px 10px;font:inherit;font-size:12px","from":"891fa752-Synthia-Emergent-StateSpace-v0.3.0/Synthia-Emergent-StateSpace-v0.3.0/visual/state_editor.html"},{"kind":"button","selector":"button.primary,label.file","css":"background:var(--accent);border-color:var(--accent)","from":"891fa752-Synthia-Emergent-StateSpace-v0.3.0/Synthia-Emergent-StateSpace-v0.3.0/visual/state_editor.html"},{"kind":"input","selector":"input[type=file]","css":"display:none","from":"891fa752-Synthia-Emergent-StateSpace-v0.3.0/Synthia-Emergent-StateSpace-v0.3.0/visual/state_editor.html"},{"kind":"text","selector":"h1","css":"font-size: 1.15rem; font-weight: 600;","from":"e41d9c33-cynthia-state-space_1/sentence-space.html"},{"kind":"grid","selector":".grid","css":"display: grid; grid-template-columns: repeat(8, 1fr); gap: 3px;","from":"e41d9c33-cynthia-state-space_1/sentence-space.html"},{"kind":"list","selector":".row","css":"display: flex; flex-wrap: wrap; gap: 8px; margin: 12px 0;","from":"e41d9c33-cynthia-state-space_1/sentence-space.html"},{"kind":"text","selector":"label","css":"font-size: .75rem; color: var(--mute); display: flex; flex-direction: column; gap: 4px;","from":"e41d9c33-cynthia-state-space_1/sentence-space.html"},{"kind":"button","selector":"select, input, button","css":"background: #100e0c; color: var(--ink); border: 1px solid var(--line); border-radius: 8px; padding: 8px 10px; font: inherit;","from":"e41d9c33-cynthia-state-space_1/sentence-space.html"},{"kind":"button","selector":"button","css":"background: var(--gold); color: #1a120c; font: 600 13px ui-sans-serif, system-ui; cursor: pointer;","from":"e41d9c33-cynthia-state-space_1/sentence-space.html"},{"kind":"text","selector":"h1","css":"font-size: 1.12rem;","from":"e41d9c33-cynthia-state-space_1/state-space.html"},{"kind":"button","selector":".dims button","css":"background: transparent; color: var(--mute); border: 1px solid var(--line); border-radius: 999px; padding: 5px 10px; font: 600 11px/1 ui-sans-serif, system-ui; cursor: pointer;","from":"e41d9c33-cynthia-state-space_1/state-space.html"},{"kind":"button","selector":".dims button.on","css":"color: var(--gold); border-color: #5a4630;","from":"e41d9c33-cynthia-state-space_1/state-space.html"},{"kind":"list","selector":".row","css":"display: flex; flex-wrap: wrap; gap: 8px; margin: 10px 0; align-items: end;","from":"e41d9c33-cynthia-state-space_1/state-space.html"},{"kind":"text","selector":"label","css":"font-size: .72rem; color: var(--mute); display: flex; flex-direction: column; gap: 4px;","from":"e41d9c33-cynthia-state-space_1/state-space.html"},{"kind":"button","selector":"select, input, button.act","css":"background: #100e0c; color: var(--ink); border: 1px solid var(--line); border-radius: 8px; padding: 8px 10px; font: inherit;","from":"e41d9c33-cynthia-state-space_1/state-space.html"},{"kind":"button","selector":"button.act","css":"background: var(--gold); color: #1a120c; font: 600 13px ui-sans-serif, system-ui; cursor: pointer;","from":"e41d9c33-cynthia-state-space_1/state-space.html"},{"kind":"header","selector":".header","css":"background:rgba(14,14,20,0.97);border-bottom:1px solid rgba(100,100,150,0.2);padding:.75rem 1rem;position:sticky;top:0;z-index:100;","from":"ea86abad-nested-state-deploy/index.html"},{"kind":"list","selector":".hrow","css":"display:flex;justify-content:space-between;align-items:center;max-width:1800px;margin:0 auto;","from":"ea86abad-nested-state-deploy/index.html"},{"kind":"text","selector":".htitle h1","css":"font-size:1.1rem;font-weight:600;background:linear-gradient(135deg,#f5c518,#e8921a,#c084fc);-webkit-background-clip:text;-webkit-text-fill-color:transparent;","from":"ea86abad-nested-state-deploy/index.html"},{"kind":"text","selector":".htitle p","css":"font-size:.7rem;color:#555;","from":"ea86abad-nested-state-deploy/index.html"},{"kind":"card","selector":".panel","css":"background:rgba(14,14,22,0.85);border:1px solid rgba(100,100,150,0.2);border-radius:10px;padding:.75rem;","from":"ea86abad-nested-state-deploy/index.html"},{"kind":"card","selector":".panel h2","css":"font-size:.7rem;color:#888;text-transform:uppercase;letter-spacing:.05em;margin-bottom:.6rem;","from":"ea86abad-nested-state-deploy/index.html"},{"kind":"list","selector":".pos-list","css":"display:flex;flex-direction:column;gap:.2rem;","from":"ea86abad-nested-state-deploy/index.html"},{"kind":"text","selector":".pmeta","css":"color:#555;font-size:.6rem;","from":"ea86abad-nested-state-deploy/index.html"},{"kind":"grid","selector":".bsgrid","css":"display:grid;grid-template-columns:repeat(5,1fr);gap:.2rem;margin-top:.3rem;","from":"ea86abad-nested-state-deploy/index.html"},{"kind":"list","selector":".owrow","css":"display:flex;justify-content:space-between;margin-bottom:.15rem;","from":"ea86abad-nested-state-deploy/index.html"},{"kind":"text","selector":".cg h3","css":"font-size:.65rem;color:#888;text-transform:uppercase;margin-bottom:.5rem;","from":"ea86abad-nested-state-deploy/index.html"},{"kind":"button","selector":".btn","css":"padding:.4rem .8rem;border-radius:5px;border:none;cursor:pointer;font-weight:600;width:100%;margin-bottom:.3rem;font-size:.7rem;transition:all .2s;","from":"ea86abad-nested-state-deploy/index.html"},{"kind":"list","selector":".log","css":"background:#0a0a10;border:1px solid rgba(100,100,150,0.15);border-radius:5px;padding:.6rem;font-family:monospace;font-size:.6rem;max-height:110px;overflow-y:auto;","from":"ea86abad-nested-state-deploy/index.html"},{"kind":"card","selector":".panel","css":"padding: 0.6rem;","from":"ea86abad-nested-state-deploy/index.html"},{"kind":"button","selector":".btn","css":"padding: 0.5rem; font-size: 0.75rem;","from":"ea86abad-nested-state-deploy/index.html"},{"kind":"text","selector":".htitle h1","css":"font-size: 0.9rem;","from":"ea86abad-nested-state-deploy/index.html"},{"kind":"text","selector":".htitle p","css":"font-size: 0.6rem;","from":"ea86abad-nested-state-deploy/index.html"},{"kind":"list","selector":".hrow","css":"flex-direction: column; align-items: flex-start; gap: 0.5rem;","from":"ea86abad-nested-state-deploy/index.html"},{"kind":"list","selector":".pos-list","css":"max-height: 200px; overflow-y: auto;","from":"ea86abad-nested-state-deploy/index.html"},{"kind":"list","selector":".log","css":"max-height: 80px;","from":"ea86abad-nested-state-deploy/index.html"},{"kind":"header","selector":"header","css":"grid-column:1/4;border-bottom:1px solid var(--line);display:flex;align-items:center;gap:9px;padding:0 14px;background:rgba(4,4,14,.78);backdrop-filter:blur(18px)","from":"loose/c36ac315-visible_state_morph_full_zip_cascade_runtime.html"},{"kind":"chip","selector":".pill","css":"border:1px solid var(--line);border-radius:999px;padding:6px 9px;color:var(--muted);font-size:12px","from":"loose/c36ac315-visible_state_morph_full_zip_cascade_runtime.html"},{"kind":"chip","selector":".pill.good","css":"color:var(--green)","from":"loose/c36ac315-visible_state_morph_full_zip_cascade_runtime.html"},{"kind":"button","selector":"button","css":"background:linear-gradient(135deg,rgba(182,108,255,.95),rgba(68,230,255,.55));border:0;color:white;border-radius:12px;padding:10px 12px;font-weight:850;cursor:pointer","from":"loose/c36ac315-visible_state_morph_full_zip_cascade_runtime.html"},{"kind":"button","selector":"button.secondary","css":"background:rgba(255,255,255,.08);border:1px solid var(--line)","from":"loose/c36ac315-visible_state_morph_full_zip_cascade_runtime.html"},{"kind":"input","selector":"input,textarea","css":"width:100%;border-radius:12px;border:1px solid var(--line);background:#080817;color:var(--text);padding:10px","from":"loose/c36ac315-visible_state_morph_full_zip_cascade_runtime.html"},{"kind":"input","selector":"textarea","css":"min-height:72px","from":"loose/c36ac315-visible_state_morph_full_zip_cascade_runtime.html"},{"kind":"text","selector":"h2,h3","css":"margin:8px 0 10px","from":"loose/c36ac315-visible_state_morph_full_zip_cascade_runtime.html"},{"kind":"text","selector":"h3","css":"font-size:13px;color:#ddd0ff;text-transform:uppercase;letter-spacing:.08em","from":"loose/c36ac315-visible_state_morph_full_zip_cascade_runtime.html"},{"kind":"card","selector":".card","css":"background:linear-gradient(180deg,rgba(255,255,255,.067),rgba(255,255,255,.025));border:1px solid var(--line);border-radius:18px;padding:14px;margin:12px 0;box-shadow:0 10px 35px rgba(0,0,0,.22)","from":"loose/c36ac315-visible_state_morph_full_zip_cascade_runtime.html"},{"kind":"grid","selector":".grid","css":"display:grid;grid-template-columns:repeat(auto-fill,minmax(300px,1fr));gap:14px","from":"loose/c36ac315-visible_state_morph_full_zip_cascade_runtime.html"},{"kind":"grid","selector":".nodegrid","css":"display:grid;grid-template-columns:repeat(8,1fr);gap:5px;max-height:190px;overflow:auto;padding:3px","from":"loose/c36ac315-visible_state_morph_full_zip_cascade_runtime.html"},{"kind":"header","selector":".top","css":"display:flex;justify-content:space-between;gap:10px","from":"loose/c36ac315-visible_state_morph_full_zip_cascade_runtime.html"},{"kind":"text","selector":".meta","css":"color:var(--muted);font-size:12px;margin-top:6px","from":"loose/c36ac315-visible_state_morph_full_zip_cascade_runtime.html"},{"kind":"chip","selector":".chip","css":"font-size:11px;padding:4px 7px;border-radius:999px;background:rgba(255,255,255,.08);border:1px solid var(--line);color:var(--muted)","from":"loose/c36ac315-visible_state_morph_full_zip_cascade_runtime.html"},{"kind":"chip","selector":".chip.on","css":"color:white;border-color:rgba(121,255,187,.45);background:rgba(121,255,187,.12)","from":"loose/c36ac315-visible_state_morph_full_zip_cascade_runtime.html"},{"kind":"list","selector":".log","css":"font-family:ui-monospace,SFMono-Regular,Consolas,monospace;font-size:12px;color:#c9c0ee","from":"loose/c36ac315-visible_state_morph_full_zip_cascade_runtime.html"},{"kind":"list","selector":".logrow","css":"border-bottom:1px solid rgba(255,255,255,.06);padding:7px 0","from":"loose/c36ac315-visible_state_morph_full_zip_cascade_runtime.html"},{"kind":"list","selector":".logrow b","css":"color:var(--gold)","from":"loose/c36ac315-visible_state_morph_full_zip_cascade_runtime.html"},{"kind":"tray","selector":".tray","css":"grid-column:1/4;border-top:1px solid var(--line);display:flex;align-items:center;gap:10px;padding:8px 14px;color:var(--muted);font-size:12px;background:rgba(4,4,14,.82);overflow:auto","from":"loose/c36ac315-visible_state_morph_full_zip_cascade_runtime.html"},{"kind":"tray","selector":".trayIcon","css":"min-width:62px;height:56px;border:1px solid var(--line);border-radius:14px;background:rgba(255,255,255,.07);display:grid;place-items:center;cursor:pointer;color:white;text-align:center;font-size:10px;padding:4px","from":"loose/c36ac315-visible_state_morph_full_zip_cascade_runtime.html"},{"kind":"tray","selector":".trayIcon b","css":"font-size:18px;display:block","from":"loose/c36ac315-visible_state_morph_full_zip_cascade_runtime.html"},{"kind":"tray","selector":".trayIcon:hover","css":"border-color:var(--cyan);box-shadow:0 0 16px rgba(68,230,255,.2)","from":"loose/c36ac315-visible_state_morph_full_zip_cascade_runtime.html"},{"kind":"modal","selector":".window","css":"position:absolute;top:24px;left:24px;right:24px;min-height:440px;border:1px solid var(--line);border-radius:20px;background:rgba(7,7,22,.96);box-shadow:0 25px 90px rgba(0,0,0,.55);overflow:hidden;z-index:5","from":"loose/c36ac315-visible_state_morph_full_zip_cascade_runtime.html"},{"kind":"button","selector":".organApp button","css":"color:white","from":"loose/c36ac315-visible_state_morph_full_zip_cascade_runtime.html"},{"kind":"button","selector":"button","css":"font:inherit;background:#6b3e8d;color:white;border:0;padding:10px 14px;border-radius:6px;margin:0 8px 8px 0","from":"1defabde-virtual_consciousness_engine_js/qhd/index.html"},{"kind":"grid","selector":".grid","css":"position: fixed; inset: 0; pointer-events: none; z-index: 1; background-image: linear-gradient(rgba(0,212,255,0.025) 1px, transparent 1px), linear-gradient(90deg, rgba(0,212,255,0.025) 1px, transparent 1px); background-size: 32px 32px;","from":"70947370-Content_Aware_Orchestrator_Development/Content Aware Orchestrator Development/kiosk/public/index.html"},{"kind":"header","selector":"/* Header */ .header","css":"flex-shrink: 0; padding: 12px 16px; border-bottom: 1px solid var(--border); background: rgba(7,7,12,0.92); backdrop-filter: blur(20px); display: flex; align-items: center; justify-content: space-between; gap: 12px;","from":"70947370-Content_Aware_Orchestrator_Development/Content Aware Orchestrator Development/kiosk/public/index.html"},{"kind":"header","selector":".header-brand","css":"display: flex; align-items: center; gap: 10px;","from":"70947370-Content_Aware_Orchestrator_Development/Content Aware Orchestrator Development/kiosk/public/index.html"},{"kind":"text","selector":".brand-text h1","css":"font-size: 15px; font-weight: 700; letter-spacing: 0.5px; line-height: 1.2;","from":"70947370-Content_Aware_Orchestrator_Development/Content Aware Orchestrator Development/kiosk/public/index.html"},{"kind":"header","selector":".header-actions","css":"display: flex; gap: 6px; align-items: center;","from":"70947370-Content_Aware_Orchestrator_Development/Content Aware Orchestrator Development/kiosk/public/index.html"},{"kind":"button","selector":".btn-icon","css":"width: 36px; height: 36px; border-radius: 8px; border: 1px solid var(--border); background: var(--panel); color: var(--text); display: flex; align-items: center; justify-content: center; font-size: 16px; cursor: pointer; transition: all 0.2s; flex-shrink: 0;","from":"70947370-Content_Aware_Orchestrator_Development/Content Aware Orchestrator Development/kiosk/public/index.html"},{"kind":"button","selector":".btn-icon:active","css":"background: var(--tap); transform: scale(0.95);","from":"70947370-Content_Aware_Orchestrator_Development/Content Aware Orchestrator Development/kiosk/public/index.html"},{"kind":"button","selector":".btn-icon.active","css":"border-color: var(--accent); background: rgba(0,212,255,0.1);","from":"70947370-Content_Aware_Orchestrator_Development/Content Aware Orchestrator Development/kiosk/public/index.html"},{"kind":"button","selector":".btn-icon .badge-dot","css":"position: absolute; top: 4px; right: 4px; width: 8px; height: 8px; border-radius: 50%; background: var(--accent); border: 2px solid var(--panel);","from":"70947370-Content_Aware_Orchestrator_Development/Content Aware Orchestrator Development/kiosk/public/index.html"},{"kind":"chip","selector":".tab-badge","css":"display: inline-block; margin-left: 4px; padding: 1px 5px; border-radius: 8px; background: var(--accent); color: var(--bg); font-size: 9px; font-weight: 700; min-width: 16px; text-align: center;","from":"70947370-Content_Aware_Orchestrator_Development/Content Aware Orchestrator Development/kiosk/public/index.html"},{"kind":"grid","selector":"/* Presets */ .preset-grid","css":"display: grid; grid-template-columns: repeat(2, 1fr); gap: 10px; margin-bottom: 16px;","from":"70947370-Content_Aware_Orchestrator_Development/Content Aware Orchestrator Development/kiosk/public/index.html"},{"kind":"card","selector":".preset-card","css":"padding: 16px 12px; border-radius: 12px; border: 1px solid var(--border); background: var(--panel); cursor: pointer; transition: all 0.2s; text-align: center;","from":"70947370-Content_Aware_Orchestrator_Development/Content Aware Orchestrator Development/kiosk/public/index.html"},{"kind":"card","selector":".preset-card:active","css":"transform: scale(0.97); border-color: var(--accent); background: var(--tap);","from":"70947370-Content_Aware_Orchestrator_Development/Content Aware Orchestrator Development/kiosk/public/index.html"},{"kind":"card","selector":".preset-card .preset-icon","css":"font-size: 28px; margin-bottom: 6px;","from":"70947370-Content_Aware_Orchestrator_Development/Content Aware Orchestrator Development/kiosk/public/index.html"},{"kind":"card","selector":".preset-card .preset-name","css":"font-size: 13px; font-weight: 600; margin-bottom: 2px;","from":"70947370-Content_Aware_Orchestrator_Development/Content Aware Orchestrator Development/kiosk/public/index.html"},{"kind":"card","selector":".preset-card .preset-desc","css":"font-size: 10px; color: var(--dim); line-height: 1.3;","from":"70947370-Content_Aware_Orchestrator_Development/Content Aware Orchestrator Development/kiosk/public/index.html"},{"kind":"text","selector":".section-title","css":"font-size: 11px; text-transform: uppercase; letter-spacing: 1.5px; color: var(--dim); margin: 16px 0 10px 4px; display: flex; align-items: center; gap: 8px;","from":"70947370-Content_Aware_Orchestrator_Development/Content Aware Orchestrator Development/kiosk/public/index.html"},{"kind":"text","selector":".section-title::before","css":"content: ''; width: 3px; height: 14px; background: var(--accent); border-radius: 2px;","from":"70947370-Content_Aware_Orchestrator_Development/Content Aware Orchestrator Development/kiosk/public/index.html"},{"kind":"card","selector":"/* Component cards */ .comp-list","css":"display: flex; flex-direction: column; gap: 8px;","from":"70947370-Content_Aware_Orchestrator_Development/Content Aware Orchestrator Development/kiosk/public/index.html"},{"kind":"card","selector":".comp-card","css":"padding: 14px; border-radius: 12px; border: 1px solid var(--border); background: var(--panel); cursor: pointer; transition: all 0.2s; position: relative; overflow: hidden;","from":"70947370-Content_Aware_Orchestrator_Development/Content Aware Orchestrator Development/kiosk/public/index.html"},{"kind":"card","selector":".comp-card:active","css":"transform: scale(0.98);","from":"70947370-Content_Aware_Orchestrator_Development/Content Aware Orchestrator Development/kiosk/public/index.html"},{"kind":"card","selector":".comp-card.selected","css":"border-color: var(--accent); background: rgba(0,212,255,0.06); box-shadow: 0 0 20px rgba(0,212,255,0.08);","from":"70947370-Content_Aware_Orchestrator_Development/Content Aware Orchestrator Development/kiosk/public/index.html"},{"kind":"card","selector":".comp-card.installed::after","css":"content: '✓'; position: absolute; top: 10px; right: 10px; width: 20px; height: 20px; border-radius: 50%; background: var(--success); color: var(--bg); font-size: 11px; font-weight: 700; display: flex; align-items: center; justify-content: center;","from":"70947370-Content_Aware_Orchestrator_Development/Content Aware Orchestrator Development/kiosk/public/index.html"},{"kind":"header","selector":".comp-header","css":"display: flex; align-items: center; justify-content: space-between; margin-bottom: 6px;","from":"70947370-Content_Aware_Orchestrator_Development/Content Aware Orchestrator Development/kiosk/public/index.html"},{"kind":"chip","selector":".comp-badge","css":"font-size: 9px; padding: 2px 7px; border-radius: 4px; text-transform: uppercase; letter-spacing: 0.5px; font-weight: 700;","from":"70947370-Content_Aware_Orchestrator_Development/Content Aware Orchestrator Development/kiosk/public/index.html"},{"kind":"chip","selector":".badge-core","css":"background: rgba(0,212,255,0.12); color: var(--accent);","from":"70947370-Content_Aware_Orchestrator_Development/Content Aware Orchestrator Development/kiosk/public/index.html"},{"kind":"chip","selector":".badge-rag","css":"background: rgba(124,58,237,0.12); color: var(--accent3);","from":"70947370-Content_Aware_Orchestrator_Development/Content Aware Orchestrator Development/kiosk/public/index.html"},{"kind":"chip","selector":".badge-mcp","css":"background: rgba(255,107,53,0.12); color: var(--accent2);","from":"70947370-Content_Aware_Orchestrator_Development/Content Aware Orchestrator Development/kiosk/public/index.html"},{"kind":"chip","selector":".badge-signal","css":"background: rgba(0,255,136,0.12); color: var(--success);","from":"70947370-Content_Aware_Orchestrator_Development/Content Aware Orchestrator Development/kiosk/public/index.html"},{"kind":"chip","selector":".badge-client","css":"background: rgba(255,204,0,0.12); color: var(--warn);","from":"70947370-Content_Aware_Orchestrator_Development/Content Aware Orchestrator Development/kiosk/public/index.html"},{"kind":"chip","selector":".badge-train","css":"background: rgba(255,51,102,0.12); color: var(--error);","from":"70947370-Content_Aware_Orchestrator_Development/Content Aware Orchestrator Development/kiosk/public/index.html"},{"kind":"text","selector":".comp-meta","css":"display: flex; gap: 12px; font-size: 10px; color: var(--dim);","from":"70947370-Content_Aware_Orchestrator_Development/Content Aware Orchestrator Development/kiosk/public/index.html"},{"kind":"text","selector":".comp-meta span","css":"display: flex; align-items: center; gap: 4px;","from":"70947370-Content_Aware_Orchestrator_Development/Content Aware Orchestrator Development/kiosk/public/index.html"},{"kind":"grid","selector":"/* Assembly slots */ .slot-grid","css":"display: flex; flex-direction: column; gap: 10px;","from":"70947370-Content_Aware_Orchestrator_Development/Content Aware Orchestrator Development/kiosk/public/index.html"},{"kind":"card","selector":".slot-card","css":"border-radius: 12px; border: 1.5px dashed var(--border); background: rgba(14,14,24,0.6); min-height: 120px; padding: 14px; transition: all 0.3s; position: relative;","from":"70947370-Content_Aware_Orchestrator_Development/Content Aware Orchestrator Development/kiosk/public/index.html"},{"kind":"card","selector":".slot-card.occupied","css":"border-style: solid; border-color: var(--accent); background: var(--panel);","from":"70947370-Content_Aware_Orchestrator_Development/Content Aware Orchestrator Development/kiosk/public/index.html"},{"kind":"card","selector":".slot-card.highlight","css":"border-color: var(--accent); background: rgba(0,212,255,0.04); animation: slotPulse 1.5s ease-in-out infinite;","from":"70947370-Content_Aware_Orchestrator_Development/Content Aware Orchestrator Development/kiosk/public/index.html"},{"kind":"text","selector":".slot-label","css":"font-size: 10px; text-transform: uppercase; letter-spacing: 1.5px; color: var(--dim); margin-bottom: 8px; display: flex; align-items: center; gap: 6px;","from":"70947370-Content_Aware_Orchestrator_Development/Content Aware Orchestrator Development/kiosk/public/index.html"},{"kind":"header","selector":".slot-occupied-header","css":"display: flex; justify-content: space-between; align-items: center; margin-bottom: 10px;","from":"70947370-Content_Aware_Orchestrator_Development/Content Aware Orchestrator Development/kiosk/public/index.html"},{"kind":"list","selector":".config-row","css":"display: flex; align-items: center; gap: 8px;","from":"70947370-Content_Aware_Orchestrator_Development/Content Aware Orchestrator Development/kiosk/public/index.html"},{"kind":"list","selector":".config-row label","css":"font-size: 11px; color: var(--dim); width: 90px; flex-shrink: 0;","from":"70947370-Content_Aware_Orchestrator_Development/Content Aware Orchestrator Development/kiosk/public/index.html"},{"kind":"input","selector":".config-row input, .config-row select","css":"flex: 1; background: var(--bg); border: 1px solid var(--border); color: var(--text); padding: 8px 10px; border-radius: 6px; font-family: inherit; font-size: 12px; min-width: 0;","from":"70947370-Content_Aware_Orchestrator_Development/Content Aware Orchestrator Development/kiosk/public/index.html"},{"kind":"input","selector":".config-row input:focus, .config-row select:focus","css":"outline: none; border-color: var(--accent);","from":"70947370-Content_Aware_Orchestrator_Development/Content Aware Orchestrator Development/kiosk/public/index.html"},{"kind":"input","selector":".config-row input[type=\"checkbox\"]","css":"width: 20px; height: 20px; flex: 0 0 20px; accent-color: var(--accent);","from":"70947370-Content_Aware_Orchestrator_Development/Content Aware Orchestrator Development/kiosk/public/index.html"},{"kind":"header","selector":".pipeline-header","css":"display: flex; justify-content: space-between; align-items: center; margin-bottom: 10px;","from":"70947370-Content_Aware_Orchestrator_Development/Content Aware Orchestrator Development/kiosk/public/index.html"},{"kind":"text","selector":".pipeline-title","css":"font-size: 10px; text-transform: uppercase; letter-spacing: 1.5px; color: var(--dim);","from":"70947370-Content_Aware_Orchestrator_Development/Content Aware Orchestrator Development/kiosk/public/index.html"},{"kind":"list","selector":".p-arrow","css":"color: var(--dim); font-size: 10px; flex-shrink: 0;","from":"70947370-Content_Aware_Orchestrator_Development/Content Aware Orchestrator Development/kiosk/public/index.html"},{"kind":"button","selector":".btn","css":"flex: 1; padding: 14px; border-radius: 10px; border: 1px solid var(--border); background: var(--panel); color: var(--text); font-family: inherit; font-size: 13px; font-weight: 600; cursor: pointer; transition: all 0.2s; display: flex; align-items: center; justify-content: center; gap: 6px;","from":"70947370-Content_Aware_Orchestrator_Development/Content Aware Orchestrator Development/kiosk/public/index.html"},{"kind":"button","selector":".btn:active","css":"transform: scale(0.97);","from":"70947370-Content_Aware_Orchestrator_Development/Content Aware Orchestrator Development/kiosk/public/index.html"},{"kind":"button","selector":".btn:disabled","css":"opacity: 0.4; cursor: not-allowed; transform: none;","from":"70947370-Content_Aware_Orchestrator_Development/Content Aware Orchestrator Development/kiosk/public/index.html"},{"kind":"button","selector":".btn-primary","css":"background: linear-gradient(135deg, var(--accent), var(--accent3)); border-color: transparent; color: #fff; box-shadow: 0 4px 16px rgba(0,212,255,0.2);","from":"70947370-Content_Aware_Orchestrator_Development/Content Aware Orchestrator Development/kiosk/public/index.html"},{"kind":"button","selector":".btn-primary:active","css":"box-shadow: 0 2px 8px rgba(0,212,255,0.15);","from":"70947370-Content_Aware_Orchestrator_Development/Content Aware Orchestrator Development/kiosk/public/index.html"},{"kind":"button","selector":".btn-danger","css":"background: var(--error); border-color: transparent; color: #fff;","from":"70947370-Content_Aware_Orchestrator_Development/Content Aware Orchestrator Development/kiosk/public/index.html"},{"kind":"chip","selector":".chat-bubble .status-badge","css":"display: inline-block; padding: 2px 8px; border-radius: 4px; font-size: 10px; font-weight: 600; margin-top: 6px;","from":"70947370-Content_Aware_Orchestrator_Development/Content Aware Orchestrator Development/kiosk/public/index.html"},{"kind":"chip","selector":".chat-bubble .status-badge.success","css":"background: rgba(0,255,136,0.12); color: var(--success);","from":"70947370-Content_Aware_Orchestrator_Development/Content Aware Orchestrator Development/kiosk/public/index.html"},{"kind":"chip","selector":".chat-bubble .status-badge.error","css":"background: rgba(255,51,102,0.12); color: var(--error);","from":"70947370-Content_Aware_Orchestrator_Development/Content Aware Orchestrator Development/kiosk/public/index.html"},{"kind":"input","selector":".chat-input-area","css":"flex-shrink: 0; padding: 12px 16px; border-top: 1px solid var(--border); background: rgba(7,7,12,0.95); display: flex; gap: 10px;","from":"70947370-Content_Aware_Orchestrator_Development/Content Aware Orchestrator Development/kiosk/public/index.html"},{"kind":"input","selector":".chat-input","css":"flex: 1; background: var(--bg); border: 1px solid var(--border); color: var(--text); padding: 12px 14px; border-radius: 10px; font-family: inherit; font-size: 14px; outline: none;","from":"70947370-Content_Aware_Orchestrator_Development/Content Aware Orchestrator Development/kiosk/public/index.html"},{"kind":"modal","selector":"/* Console overlay */ .console-overlay","css":"position: fixed; inset: 0; z-index: 50; background: rgba(0,0,0,0.6); backdrop-filter: blur(4px); opacity: 0; pointer-events: none; transition: opacity 0.25s;","from":"70947370-Content_Aware_Orchestrator_Development/Content Aware Orchestrator Development/kiosk/public/index.html"},{"kind":"modal","selector":".console-overlay.open","css":"opacity: 1; pointer-events: auto;","from":"70947370-Content_Aware_Orchestrator_Development/Content Aware Orchestrator Development/kiosk/public/index.html"},{"kind":"card","selector":".console-panel","css":"position: fixed; bottom: 0; left: 0; right: 0; z-index: 51; background: var(--panel); border-top: 1px solid var(--border); border-radius: 16px 16px 0 0; max-height: 70vh; display: flex; flex-direction: column; transform: translateY(100%); transition: transform 0.3s cubic-bezier(0.4,0,0.2,1);","from":"70947370-Content_Aware_Orchestrator_Development/Content Aware Orchestrator Development/kiosk/public/index.html"},{"kind":"card","selector":".console-overlay.open + .console-panel, .console-panel.open","css":"transform: translateY(0);","from":"70947370-Content_Aware_Orchestrator_Development/Content Aware Orchestrator Development/kiosk/public/index.html"},{"kind":"header","selector":".console-header","css":"padding: 14px 16px; border-bottom: 1px solid var(--border); display: flex; justify-content: space-between; align-items: center; flex-shrink: 0;","from":"70947370-Content_Aware_Orchestrator_Development/Content Aware Orchestrator Development/kiosk/public/index.html"},{"kind":"header","selector":".console-header h3","css":"font-size: 13px; text-transform: uppercase; letter-spacing: 1px;","from":"70947370-Content_Aware_Orchestrator_Development/Content Aware Orchestrator Development/kiosk/public/index.html"},{"kind":"list","selector":".log-entry","css":"margin: 3px 0; padding: 5px 8px; border-radius: 4px; word-break: break-word;","from":"70947370-Content_Aware_Orchestrator_Development/Content Aware Orchestrator Development/kiosk/public/index.html"},{"kind":"list","selector":".log-info","css":"color: var(--accent); background: rgba(0,212,255,0.04);","from":"70947370-Content_Aware_Orchestrator_Development/Content Aware Orchestrator Development/kiosk/public/index.html"},{"kind":"list","selector":".log-success","css":"color: var(--success); background: rgba(0,255,136,0.04);","from":"70947370-Content_Aware_Orchestrator_Development/Content Aware Orchestrator Development/kiosk/public/index.html"},{"kind":"list","selector":".log-warn","css":"color: var(--warn); background: rgba(255,204,0,0.04);","from":"70947370-Content_Aware_Orchestrator_Development/Content Aware Orchestrator Development/kiosk/public/index.html"},{"kind":"list","selector":".log-error","css":"color: var(--error); background: rgba(255,51,102,0.04);","from":"70947370-Content_Aware_Orchestrator_Development/Content Aware Orchestrator Development/kiosk/public/index.html"},{"kind":"list","selector":".log-time","css":"color: var(--dim); margin-right: 6px; font-size: 10px;","from":"70947370-Content_Aware_Orchestrator_Development/Content Aware Orchestrator Development/kiosk/public/index.html"},{"kind":"modal","selector":"/* Deploy overlay */ .deploy-overlay","css":"position: fixed; inset: 0; z-index: 100; background: var(--bg); display: none; flex-direction: column; align-items: center; justify-content: center; gap: 20px;","from":"70947370-Content_Aware_Orchestrator_Development/Content Aware Orchestrator Development/kiosk/public/index.html"},{"kind":"modal","selector":".deploy-overlay.active","css":"display: flex;","from":"70947370-Content_Aware_Orchestrator_Development/Content Aware Orchestrator Development/kiosk/public/index.html"},{"kind":"modal","selector":"/* Modal */ .modal-overlay","css":"position: fixed; inset: 0; z-index: 90; background: rgba(0,0,0,0.7); backdrop-filter: blur(5px); display: none; align-items: flex-end; justify-content: center; padding: 0 16px 24px;","from":"70947370-Content_Aware_Orchestrator_Development/Content Aware Orchestrator Development/kiosk/public/index.html"},{"kind":"modal","selector":".modal","css":"background: var(--panel); border: 1px solid var(--border); border-radius: 16px; width: 100%; max-width: 480px; max-height: 70vh; overflow: hidden; display: flex; flex-direction: column; box-shadow: 0 20px 60px var(--shadow);","from":"70947370-Content_Aware_Orchestrator_Development/Content Aware Orchestrator Development/kiosk/public/index.html"},{"kind":"header","selector":".modal-header","css":"padding: 18px 20px; border-bottom: 1px solid var(--border); flex-shrink: 0;","from":"70947370-Content_Aware_Orchestrator_Development/Content Aware Orchestrator Development/kiosk/public/index.html"},{"kind":"header","selector":".modal-header h2","css":"font-size: 17px; font-weight: 700;","from":"70947370-Content_Aware_Orchestrator_Development/Content Aware Orchestrator Development/kiosk/public/index.html"},{"kind":"modal","selector":".modal-body","css":"padding: 16px 20px; overflow-y: auto; font-size: 13px; line-height: 1.6;","from":"70947370-Content_Aware_Orchestrator_Development/Content Aware Orchestrator Development/kiosk/public/index.html"},{"kind":"modal","selector":".modal-body pre","css":"background: var(--bg); padding: 12px; border-radius: 8px; overflow-x: auto; font-size: 11px; line-height: 1.5; border: 1px solid var(--border); margin: 10px 0;","from":"70947370-Content_Aware_Orchestrator_Development/Content Aware Orchestrator Development/kiosk/public/index.html"},{"kind":"modal","selector":".modal-body code","css":"font-family: 'SF Mono', 'Fira Code', monospace; color: var(--accent);","from":"70947370-Content_Aware_Orchestrator_Development/Content Aware Orchestrator Development/kiosk/public/index.html"},{"kind":"tray","selector":".modal-footer","css":"padding: 14px 20px; border-top: 1px solid var(--border); display: flex; gap: 10px; flex-shrink: 0;","from":"70947370-Content_Aware_Orchestrator_Development/Content Aware Orchestrator Development/kiosk/public/index.html"},{"kind":"button","selector":".modal-footer .btn","css":"padding: 12px;","from":"70947370-Content_Aware_Orchestrator_Development/Content Aware Orchestrator Development/kiosk/public/index.html"},{"kind":"text","selector":".empty-assembly h3","css":"font-size: 15px; margin-bottom: 6px; color: var(--text);","from":"70947370-Content_Aware_Orchestrator_Development/Content Aware Orchestrator Development/kiosk/public/index.html"},{"kind":"grid","selector":".preset-grid","css":"grid-template-columns: repeat(4, 1fr);","from":"70947370-Content_Aware_Orchestrator_Development/Content Aware Orchestrator Development/kiosk/public/index.html"},{"kind":"grid","selector":".slot-grid","css":"display: grid; grid-template-columns: repeat(2, 1fr);","from":"70947370-Content_Aware_Orchestrator_Development/Content Aware Orchestrator Development/kiosk/public/index.html"},{"kind":"modal","selector":".modal-overlay","css":"align-items: center; padding-bottom: 0;","from":"70947370-Content_Aware_Orchestrator_Development/Content Aware Orchestrator Development/kiosk/public/index.html"},{"kind":"button","selector":".dimension-button.active","css":"background: var(--ink); color: var(--paper);","from":"14c9c2ae-Swarm-Components-Codex3/swarm-components/semantic-swarm/components/canvas.css"},{"kind":"button","selector":".dimension-button.active small","css":"color: #d8d8cb;","from":"14c9c2ae-Swarm-Components-Codex3/swarm-components/semantic-swarm/components/canvas.css"},{"kind":"text","selector":".node-label","css":"font-family: var(--font-mono); font-size: 13px; text-anchor: middle; fill: var(--ink); paint-order: stroke; stroke: var(--paper); stroke-width: 4px;","from":"14c9c2ae-Swarm-Components-Codex3/swarm-components/semantic-swarm/components/canvas.css"},{"kind":"text","selector":".formation-label","css":"font-family: var(--font-mono); font-size: 16px; fill: var(--ink);","from":"14c9c2ae-Swarm-Components-Codex3/swarm-components/semantic-swarm/components/canvas.css"},{"kind":"button","selector":".scale-switch button.active","css":"background: var(--ink); color: var(--paper);","from":"14c9c2ae-Swarm-Components-Codex3/swarm-components/semantic-swarm/components/canvas.css"},{"kind":"button","selector":".inspector-tabs > button.active","css":"border-bottom-color: var(--ink);","from":"14c9c2ae-Swarm-Components-Codex3/swarm-components/semantic-swarm/components/canvas.css"},{"kind":"button","selector":".formation-records button.active","css":"background: var(--ink); color: var(--paper);","from":"14c9c2ae-Swarm-Components-Codex3/swarm-components/semantic-swarm/components/canvas.css"},{"kind":"button","selector":".formation-records button.active small","css":"color: #d8d8cb;","from":"14c9c2ae-Swarm-Components-Codex3/swarm-components/semantic-swarm/components/canvas.css"},{"kind":"button","selector":".view-mode-switch button.active","css":"background: var(--ink); color: var(--paper);","from":"14c9c2ae-Swarm-Components-Codex3/swarm-components/semantic-swarm/components/canvas.css"},{"kind":"button","selector":".control-rail .sound-button.active","css":"background: var(--being); color: var(--paper); border-color: var(--being);","from":"14c9c2ae-Swarm-Components-Codex3/swarm-components/semantic-swarm/components/canvas.css"},{"kind":"text","selector":".relation-label","css":"fill: var(--ink); font-family: var(--font-mono); font-size: 20px; font-weight: 600;","from":"14c9c2ae-Swarm-Components-Codex3/swarm-components/semantic-swarm/components/canvas.css"},{"kind":"button","selector":".face-records button.active","css":"background: var(--ink); color: var(--paper);","from":"14c9c2ae-Swarm-Components-Codex3/swarm-components/semantic-swarm/components/canvas.css"},{"kind":"header","selector":"header","css":"display:flex;flex-wrap:wrap;gap:8px;align-items:end;padding:10px;border-bottom:1px solid var(--line)","from":"bb856a80-Codex3-2c0aaf89106cebd0acc0ccffaa7d0edd991a8504/Codex3-2c0aaf89106cebd0acc0ccffaa7d0edd991a8504/synthia-dual-swarm/ui/dual-swarm.html"},{"kind":"text","selector":"label","css":"display:flex;flex-direction:column;font-size:11px;color:var(--mut)","from":"bb856a80-Codex3-2c0aaf89106cebd0acc0ccffaa7d0edd991a8504/Codex3-2c0aaf89106cebd0acc0ccffaa7d0edd991a8504/synthia-dual-swarm/ui/dual-swarm.html"},{"kind":"button","selector":"input,button,select","css":"background:#15141f;color:var(--fg);border:1px solid var(--line);border-radius:6px;padding:6px;font:inherit","from":"bb856a80-Codex3-2c0aaf89106cebd0acc0ccffaa7d0edd991a8504/Codex3-2c0aaf89106cebd0acc0ccffaa7d0edd991a8504/synthia-dual-swarm/ui/dual-swarm.html"},{"kind":"button","selector":"button.on","css":"border-color:#b9a6ff;color:#fff","from":"bb856a80-Codex3-2c0aaf89106cebd0acc0ccffaa7d0edd991a8504/Codex3-2c0aaf89106cebd0acc0ccffaa7d0edd991a8504/synthia-dual-swarm/ui/dual-swarm.html"},{"kind":"text","selector":"h3","css":"margin:4px 0 6px;font-size:14px","from":"bb856a80-Codex3-2c0aaf89106cebd0acc0ccffaa7d0edd991a8504/Codex3-2c0aaf89106cebd0acc0ccffaa7d0edd991a8504/synthia-dual-swarm/ui/dual-swarm.html"},{"kind":"header","selector":"header","css":"display:flex;gap:8px;align-items:center;padding:8px 10px;border-bottom:1px solid var(--line);flex-wrap:wrap","from":"bb856a80-Codex3-2c0aaf89106cebd0acc0ccffaa7d0edd991a8504/Codex3-2c0aaf89106cebd0acc0ccffaa7d0edd991a8504/synthia-dual-swarm/ui/file-swarm.html"},{"kind":"button","selector":"button,label.btn","css":"background:#15141f;color:var(--fg);border:1px solid var(--line);border-radius:6px;padding:6px 10px;font:inherit;cursor:pointer","from":"bb856a80-Codex3-2c0aaf89106cebd0acc0ccffaa7d0edd991a8504/Codex3-2c0aaf89106cebd0acc0ccffaa7d0edd991a8504/synthia-dual-swarm/ui/file-swarm.html"},{"kind":"button","selector":"button.on","css":"border-color:#b9a6ff","from":"bb856a80-Codex3-2c0aaf89106cebd0acc0ccffaa7d0edd991a8504/Codex3-2c0aaf89106cebd0acc0ccffaa7d0edd991a8504/synthia-dual-swarm/ui/file-swarm.html"},{"kind":"text","selector":"h3","css":"margin:8px 0 4px;font-size:14px","from":"bb856a80-Codex3-2c0aaf89106cebd0acc0ccffaa7d0edd991a8504/Codex3-2c0aaf89106cebd0acc0ccffaa7d0edd991a8504/synthia-dual-swarm/ui/file-swarm.html"},{"kind":"button","selector":"button,input,textarea,select","css":"font:inherit","from":"bb856a80-Codex3-2c0aaf89106cebd0acc0ccffaa7d0edd991a8504/Codex3-2c0aaf89106cebd0acc0ccffaa7d0edd991a8504/synthia-dual-swarm/ui/style.css"},{"kind":"button","selector":"button,.file-button","css":"cursor:pointer;border:1px solid var(--line);background:transparent;color:var(--text);border-radius:6px;padding:8px 12px;font-size:12px;font-weight:500;transition:background .15s,border-color .15s","from":"bb856a80-Codex3-2c0aaf89106cebd0acc0ccffaa7d0edd991a8504/Codex3-2c0aaf89106cebd0acc0ccffaa7d0edd991a8504/synthia-dual-swarm/ui/style.css"},{"kind":"button","selector":"button:hover,.file-button:hover","css":"background:#243841;border-color:#607b7b","from":"bb856a80-Codex3-2c0aaf89106cebd0acc0ccffaa7d0edd991a8504/Codex3-2c0aaf89106cebd0acc0ccffaa7d0edd991a8504/synthia-dual-swarm/ui/style.css"},{"kind":"button","selector":"button:disabled","css":"opacity:.4;cursor:wait","from":"bb856a80-Codex3-2c0aaf89106cebd0acc0ccffaa7d0edd991a8504/Codex3-2c0aaf89106cebd0acc0ccffaa7d0edd991a8504/synthia-dual-swarm/ui/style.css"},{"kind":"button","selector":"button:focus-visible,input:focus-visible,select:focus-visible,textarea:focus-visible,summary:focus-visible","css":"outline:2px solid var(--mint);outline-offset:3px","from":"bb856a80-Codex3-2c0aaf89106cebd0acc0ccffaa7d0edd991a8504/Codex3-2c0aaf89106cebd0acc0ccffaa7d0edd991a8504/synthia-dual-swarm/ui/style.css"},{"kind":"button","selector":"button[aria-selected=true],button[aria-pressed=true]","css":"background:#2c4548;color:#c9e5d7","from":"bb856a80-Codex3-2c0aaf89106cebd0acc0ccffaa7d0edd991a8504/Codex3-2c0aaf89106cebd0acc0ccffaa7d0edd991a8504/synthia-dual-swarm/ui/style.css"},{"kind":"header","selector":"header","css":"height:76px;padding:0 30px;display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid var(--line)","from":"bb856a80-Codex3-2c0aaf89106cebd0acc0ccffaa7d0edd991a8504/Codex3-2c0aaf89106cebd0acc0ccffaa7d0edd991a8504/synthia-dual-swarm/ui/style.css"},{"kind":"header","selector":".header-actions","css":"display:flex;gap:8px","from":"bb856a80-Codex3-2c0aaf89106cebd0acc0ccffaa7d0edd991a8504/Codex3-2c0aaf89106cebd0acc0ccffaa7d0edd991a8504/synthia-dual-swarm/ui/style.css"},{"kind":"button","selector":".file-button","css":"display:inline-flex;align-items:center","from":"bb856a80-Codex3-2c0aaf89106cebd0acc0ccffaa7d0edd991a8504/Codex3-2c0aaf89106cebd0acc0ccffaa7d0edd991a8504/synthia-dual-swarm/ui/style.css"},{"kind":"button","selector":".file-button input","css":"position:absolute;width:1px;height:1px;opacity:0","from":"bb856a80-Codex3-2c0aaf89106cebd0acc0ccffaa7d0edd991a8504/Codex3-2c0aaf89106cebd0acc0ccffaa7d0edd991a8504/synthia-dual-swarm/ui/style.css"},{"kind":"button","selector":".file-button:focus-within","css":"outline:2px solid var(--mint)","from":"bb856a80-Codex3-2c0aaf89106cebd0acc0ccffaa7d0edd991a8504/Codex3-2c0aaf89106cebd0acc0ccffaa7d0edd991a8504/synthia-dual-swarm/ui/style.css"},{"kind":"text","selector":".section-label","css":"font-size:10px;letter-spacing:1.3px;text-transform:uppercase;color:var(--muted);font-weight:600","from":"bb856a80-Codex3-2c0aaf89106cebd0acc0ccffaa7d0edd991a8504/Codex3-2c0aaf89106cebd0acc0ccffaa7d0edd991a8504/synthia-dual-swarm/ui/style.css"},{"kind":"text","selector":"h1","css":"font:400 34px/1.13 Georgia,\"Times New Roman\",serif;letter-spacing:-.6px;margin:14px 0 18px","from":"bb856a80-Codex3-2c0aaf89106cebd0acc0ccffaa7d0edd991a8504/Codex3-2c0aaf89106cebd0acc0ccffaa7d0edd991a8504/synthia-dual-swarm/ui/style.css"},{"kind":"text","selector":"label","css":"display:block;font-size:11px;color:#bac6c3;margin:10px 0 7px","from":"bb856a80-Codex3-2c0aaf89106cebd0acc0ccffaa7d0edd991a8504/Codex3-2c0aaf89106cebd0acc0ccffaa7d0edd991a8504/synthia-dual-swarm/ui/style.css"},{"kind":"input","selector":"textarea,select","css":"display:block;width:100%;background:#172831;border:1px solid #344951;color:var(--text);border-radius:5px;padding:10px;font-size:12px;resize:vertical","from":"bb856a80-Codex3-2c0aaf89106cebd0acc0ccffaa7d0edd991a8504/Codex3-2c0aaf89106cebd0acc0ccffaa7d0edd991a8504/synthia-dual-swarm/ui/style.css"},{"kind":"input","selector":"select","css":"padding:9px","from":"bb856a80-Codex3-2c0aaf89106cebd0acc0ccffaa7d0edd991a8504/Codex3-2c0aaf89106cebd0acc0ccffaa7d0edd991a8504/synthia-dual-swarm/ui/style.css"},{"kind":"text","selector":".paths .section-label","css":"margin-bottom:12px","from":"bb856a80-Codex3-2c0aaf89106cebd0acc0ccffaa7d0edd991a8504/Codex3-2c0aaf89106cebd0acc0ccffaa7d0edd991a8504/synthia-dual-swarm/ui/style.css"},{"kind":"button","selector":".text-button","css":"border:0;padding:15px 0;color:var(--mint)","from":"bb856a80-Codex3-2c0aaf89106cebd0acc0ccffaa7d0edd991a8504/Codex3-2c0aaf89106cebd0acc0ccffaa7d0edd991a8504/synthia-dual-swarm/ui/style.css"},{"kind":"button","selector":".tabs button","css":"border:0;font-size:12px;padding:8px 14px","from":"bb856a80-Codex3-2c0aaf89106cebd0acc0ccffaa7d0edd991a8504/Codex3-2c0aaf89106cebd0acc0ccffaa7d0edd991a8504/synthia-dual-swarm/ui/style.css"},{"kind":"button","selector":".view-controls button","css":"font-size:10px;border:0;color:var(--muted)","from":"bb856a80-Codex3-2c0aaf89106cebd0acc0ccffaa7d0edd991a8504/Codex3-2c0aaf89106cebd0acc0ccffaa7d0edd991a8504/synthia-dual-swarm/ui/style.css"},{"kind":"text","selector":".scene-caption h2","css":"font:400 23px/1.25 Georgia,serif;margin:8px 0;color:#e8e5d9","from":"bb856a80-Codex3-2c0aaf89106cebd0acc0ccffaa7d0edd991a8504/Codex3-2c0aaf89106cebd0acc0ccffaa7d0edd991a8504/synthia-dual-swarm/ui/style.css"},{"kind":"text","selector":".activity h3","css":"margin:0 0 5px;font-size:14px;font-weight:500","from":"bb856a80-Codex3-2c0aaf89106cebd0acc0ccffaa7d0edd991a8504/Codex3-2c0aaf89106cebd0acc0ccffaa7d0edd991a8504/synthia-dual-swarm/ui/style.css"},{"kind":"button","selector":"#activity-controls button","css":"font-size:11px","from":"bb856a80-Codex3-2c0aaf89106cebd0acc0ccffaa7d0edd991a8504/Codex3-2c0aaf89106cebd0acc0ccffaa7d0edd991a8504/synthia-dual-swarm/ui/style.css"},{"kind":"tray","selector":".world-footer","css":"display:flex;justify-content:space-between;gap:10px;padding:11px 20px;border-top:1px solid var(--line);color:#778d90;font-size:9px;background:var(--bg)","from":"bb856a80-Codex3-2c0aaf89106cebd0acc0ccffaa7d0edd991a8504/Codex3-2c0aaf89106cebd0acc0ccffaa7d0edd991a8504/synthia-dual-swarm/ui/style.css"},{"kind":"text","selector":".inspector>.section-label","css":"font-size:9px;letter-spacing:1px","from":"bb856a80-Codex3-2c0aaf89106cebd0acc0ccffaa7d0edd991a8504/Codex3-2c0aaf89106cebd0acc0ccffaa7d0edd991a8504/synthia-dual-swarm/ui/style.css"},{"kind":"input","selector":".inspector select","css":"margin-top:12px","from":"bb856a80-Codex3-2c0aaf89106cebd0acc0ccffaa7d0edd991a8504/Codex3-2c0aaf89106cebd0acc0ccffaa7d0edd991a8504/synthia-dual-swarm/ui/style.css"},{"kind":"button","selector":".inspector-tabs button","css":"padding:7px 0;border:0;border-radius:0;font-size:11px;color:var(--muted)","from":"bb856a80-Codex3-2c0aaf89106cebd0acc0ccffaa7d0edd991a8504/Codex3-2c0aaf89106cebd0acc0ccffaa7d0edd991a8504/synthia-dual-swarm/ui/style.css"},{"kind":"button","selector":".inspector-tabs button[aria-pressed=true]","css":"background:transparent;color:var(--text);border-bottom:2px solid var(--mint)","from":"bb856a80-Codex3-2c0aaf89106cebd0acc0ccffaa7d0edd991a8504/Codex3-2c0aaf89106cebd0acc0ccffaa7d0edd991a8504/synthia-dual-swarm/ui/style.css"},{"kind":"input","selector":".dimension input","css":"width:100%;height:3px;margin:9px 0;accent-color:var(--mint);display:block","from":"bb856a80-Codex3-2c0aaf89106cebd0acc0ccffaa7d0edd991a8504/Codex3-2c0aaf89106cebd0acc0ccffaa7d0edd991a8504/synthia-dual-swarm/ui/style.css"},{"kind":"text","selector":".dimension label","css":"margin:0","from":"bb856a80-Codex3-2c0aaf89106cebd0acc0ccffaa7d0edd991a8504/Codex3-2c0aaf89106cebd0acc0ccffaa7d0edd991a8504/synthia-dual-swarm/ui/style.css"},{"kind":"text","selector":".line-controls label","css":"font-size:10px;margin:0;flex:1","from":"bb856a80-Codex3-2c0aaf89106cebd0acc0ccffaa7d0edd991a8504/Codex3-2c0aaf89106cebd0acc0ccffaa7d0edd991a8504/synthia-dual-swarm/ui/style.css"},{"kind":"input","selector":".line-controls select","css":"width:40px;padding:6px;margin:0","from":"bb856a80-Codex3-2c0aaf89106cebd0acc0ccffaa7d0edd991a8504/Codex3-2c0aaf89106cebd0acc0ccffaa7d0edd991a8504/synthia-dual-swarm/ui/style.css"},{"kind":"button","selector":".line-controls button","css":"font-size:10px;padding:6px","from":"bb856a80-Codex3-2c0aaf89106cebd0acc0ccffaa7d0edd991a8504/Codex3-2c0aaf89106cebd0acc0ccffaa7d0edd991a8504/synthia-dual-swarm/ui/style.css"},{"kind":"card","selector":"#history-panel","css":"max-height:380px;overflow:auto","from":"bb856a80-Codex3-2c0aaf89106cebd0acc0ccffaa7d0edd991a8504/Codex3-2c0aaf89106cebd0acc0ccffaa7d0edd991a8504/synthia-dual-swarm/ui/style.css"},{"kind":"card","selector":"#history-panel .history-entry","css":"padding:10px 0;border-bottom:1px solid var(--line);font-size:10px;color:#b3c6c1","from":"bb856a80-Codex3-2c0aaf89106cebd0acc0ccffaa7d0edd991a8504/Codex3-2c0aaf89106cebd0acc0ccffaa7d0edd991a8504/synthia-dual-swarm/ui/style.css"},{"kind":"card","selector":"#history-panel strong","css":"font-size:11px;display:block;color:var(--text);font-weight:500","from":"bb856a80-Codex3-2c0aaf89106cebd0acc0ccffaa7d0edd991a8504/Codex3-2c0aaf89106cebd0acc0ccffaa7d0edd991a8504/synthia-dual-swarm/ui/style.css"},{"kind":"text","selector":".replay-bar label","css":"margin:0","from":"bb856a80-Codex3-2c0aaf89106cebd0acc0ccffaa7d0edd991a8504/Codex3-2c0aaf89106cebd0acc0ccffaa7d0edd991a8504/synthia-dual-swarm/ui/style.css"},{"kind":"input","selector":".replay-bar input","css":"flex:1;min-width:120px;accent-color:var(--mint)","from":"bb856a80-Codex3-2c0aaf89106cebd0acc0ccffaa7d0edd991a8504/Codex3-2c0aaf89106cebd0acc0ccffaa7d0edd991a8504/synthia-dual-swarm/ui/style.css"},{"kind":"card","selector":".inspector #quality-panel","css":"max-width:900px","from":"bb856a80-Codex3-2c0aaf89106cebd0acc0ccffaa7d0edd991a8504/Codex3-2c0aaf89106cebd0acc0ccffaa7d0edd991a8504/synthia-dual-swarm/ui/style.css"},{"kind":"header","selector":"header","css":"height:65px;padding:0 16px","from":"bb856a80-Codex3-2c0aaf89106cebd0acc0ccffaa7d0edd991a8504/Codex3-2c0aaf89106cebd0acc0ccffaa7d0edd991a8504/synthia-dual-swarm/ui/style.css"},{"kind":"header","selector":".header-actions","css":"gap:5px","from":"bb856a80-Codex3-2c0aaf89106cebd0acc0ccffaa7d0edd991a8504/Codex3-2c0aaf89106cebd0acc0ccffaa7d0edd991a8504/synthia-dual-swarm/ui/style.css"},{"kind":"button","selector":".header-actions button,.file-button","css":"font-size:10px;padding:6px 8px","from":"bb856a80-Codex3-2c0aaf89106cebd0acc0ccffaa7d0edd991a8504/Codex3-2c0aaf89106cebd0acc0ccffaa7d0edd991a8504/synthia-dual-swarm/ui/style.css"},{"kind":"text","selector":".journey h1","css":"font-size:28px","from":"bb856a80-Codex3-2c0aaf89106cebd0acc0ccffaa7d0edd991a8504/Codex3-2c0aaf89106cebd0acc0ccffaa7d0edd991a8504/synthia-dual-swarm/ui/style.css"},{"kind":"text","selector":".journey h1 br","css":"display:none","from":"bb856a80-Codex3-2c0aaf89106cebd0acc0ccffaa7d0edd991a8504/Codex3-2c0aaf89106cebd0acc0ccffaa7d0edd991a8504/synthia-dual-swarm/ui/style.css"},{"kind":"text","selector":".scene-caption h2","css":"font-size:21px","from":"bb856a80-Codex3-2c0aaf89106cebd0acc0ccffaa7d0edd991a8504/Codex3-2c0aaf89106cebd0acc0ccffaa7d0edd991a8504/synthia-dual-swarm/ui/style.css"},{"kind":"tray","selector":".world-footer","css":"font-size:8px;padding:10px 13px","from":"bb856a80-Codex3-2c0aaf89106cebd0acc0ccffaa7d0edd991a8504/Codex3-2c0aaf89106cebd0acc0ccffaa7d0edd991a8504/synthia-dual-swarm/ui/style.css"},{"kind":"input","selector":"#composer textarea","css":"max-width:750px;font:12px/1.7 ui-monospace,monospace;margin-bottom:12px","from":"bb856a80-Codex3-2c0aaf89106cebd0acc0ccffaa7d0edd991a8504/Codex3-2c0aaf89106cebd0acc0ccffaa7d0edd991a8504/synthia-dual-swarm/ui/style.css"},{"kind":"button","selector":".learning button","css":"font-size:10px;padding:8px;width:100%;margin-bottom:6px","from":"bb856a80-Codex3-2c0aaf89106cebd0acc0ccffaa7d0edd991a8504/Codex3-2c0aaf89106cebd0acc0ccffaa7d0edd991a8504/synthia-dual-swarm/ui/style.css"},{"kind":"button","selector":".frame-lenses button","css":"font-size:9px;padding:5px","from":"bb856a80-Codex3-2c0aaf89106cebd0acc0ccffaa7d0edd991a8504/Codex3-2c0aaf89106cebd0acc0ccffaa7d0edd991a8504/synthia-dual-swarm/ui/style.css"},{"kind":"button","selector":".facet-button","css":"display:block;width:100%;font-size:10px;text-align:left;margin:5px 0;border:0;border-bottom:1px solid var(--line);border-radius:0;padding:8px 0","from":"bb856a80-Codex3-2c0aaf89106cebd0acc0ccffaa7d0edd991a8504/Codex3-2c0aaf89106cebd0acc0ccffaa7d0edd991a8504/synthia-dual-swarm/ui/style.css"},{"kind":"header","selector":"/* The world owns the viewport. Tools, source qualities and history open on demand. */ header","css":"height:62px;padding:0 22px;background:#101b23","from":"bb856a80-Codex3-2c0aaf89106cebd0acc0ccffaa7d0edd991a8504/Codex3-2c0aaf89106cebd0acc0ccffaa7d0edd991a8504/synthia-dual-swarm/ui/style.css"},{"kind":"text","selector":".scene-caption h2","css":"font-size:25px","from":"bb856a80-Codex3-2c0aaf89106cebd0acc0ccffaa7d0edd991a8504/Codex3-2c0aaf89106cebd0acc0ccffaa7d0edd991a8504/synthia-dual-swarm/ui/style.css"},{"kind":"button","selector":".field-dimensions button","css":"color:var(--dimension-color);border-color:transparent;padding:7px 14px","from":"bb856a80-Codex3-2c0aaf89106cebd0acc0ccffaa7d0edd991a8504/Codex3-2c0aaf89106cebd0acc0ccffaa7d0edd991a8504/synthia-dual-swarm/ui/style.css"},{"kind":"button","selector":".field-dimensions button[aria-pressed=true]","css":"border-color:var(--dimension-color);background:#233941","from":"bb856a80-Codex3-2c0aaf89106cebd0acc0ccffaa7d0edd991a8504/Codex3-2c0aaf89106cebd0acc0ccffaa7d0edd991a8504/synthia-dual-swarm/ui/style.css"},{"kind":"button","selector":".field-actions button","css":"font-size:11px;padding:6px 11px","from":"bb856a80-Codex3-2c0aaf89106cebd0acc0ccffaa7d0edd991a8504/Codex3-2c0aaf89106cebd0acc0ccffaa7d0edd991a8504/synthia-dual-swarm/ui/style.css"},{"kind":"input","selector":".learning input:not([type=checkbox])","css":"display:block;width:100%;padding:7px;background:#172831;color:var(--text);border:1px solid var(--line);border-radius:4px","from":"bb856a80-Codex3-2c0aaf89106cebd0acc0ccffaa7d0edd991a8504/Codex3-2c0aaf89106cebd0acc0ccffaa7d0edd991a8504/synthia-dual-swarm/ui/style.css"},{"kind":"text","selector":"#experience-request label","css":"font-size:10px;max-width:120px;margin:0","from":"bb856a80-Codex3-2c0aaf89106cebd0acc0ccffaa7d0edd991a8504/Codex3-2c0aaf89106cebd0acc0ccffaa7d0edd991a8504/synthia-dual-swarm/ui/style.css"},{"kind":"text","selector":"#field-edges label","css":"font-size:10px;display:flex;gap:5px;align-items:center","from":"bb856a80-Codex3-2c0aaf89106cebd0acc0ccffaa7d0edd991a8504/Codex3-2c0aaf89106cebd0acc0ccffaa7d0edd991a8504/synthia-dual-swarm/ui/style.css"},{"kind":"tray","selector":".world-footer","css":"flex:none;padding:6px 22px","from":"bb856a80-Codex3-2c0aaf89106cebd0acc0ccffaa7d0edd991a8504/Codex3-2c0aaf89106cebd0acc0ccffaa7d0edd991a8504/synthia-dual-swarm/ui/style.css"},{"kind":"header","selector":"header","css":"height:56px;padding:0 12px","from":"bb856a80-Codex3-2c0aaf89106cebd0acc0ccffaa7d0edd991a8504/Codex3-2c0aaf89106cebd0acc0ccffaa7d0edd991a8504/synthia-dual-swarm/ui/style.css"},{"kind":"header","selector":".header-actions","css":"gap:4px","from":"bb856a80-Codex3-2c0aaf89106cebd0acc0ccffaa7d0edd991a8504/Codex3-2c0aaf89106cebd0acc0ccffaa7d0edd991a8504/synthia-dual-swarm/ui/style.css"},{"kind":"button","selector":".header-actions button,.header-actions .file-button","css":"font-size:10px;padding:7px","from":"bb856a80-Codex3-2c0aaf89106cebd0acc0ccffaa7d0edd991a8504/Codex3-2c0aaf89106cebd0acc0ccffaa7d0edd991a8504/synthia-dual-swarm/ui/style.css"},{"kind":"button","selector":".header-actions #export,.header-actions .file-button","css":"display:none","from":"bb856a80-Codex3-2c0aaf89106cebd0acc0ccffaa7d0edd991a8504/Codex3-2c0aaf89106cebd0acc0ccffaa7d0edd991a8504/synthia-dual-swarm/ui/style.css"},{"kind":"button","selector":".tabs button","css":"padding:8px 9px","from":"bb856a80-Codex3-2c0aaf89106cebd0acc0ccffaa7d0edd991a8504/Codex3-2c0aaf89106cebd0acc0ccffaa7d0edd991a8504/synthia-dual-swarm/ui/style.css"},{"kind":"text","selector":".scene-caption h2","css":"font-size:20px","from":"bb856a80-Codex3-2c0aaf89106cebd0acc0ccffaa7d0edd991a8504/Codex3-2c0aaf89106cebd0acc0ccffaa7d0edd991a8504/synthia-dual-swarm/ui/style.css"},{"kind":"button","selector":".field-dimensions button","css":"font-size:11px;padding:7px 8px","from":"bb856a80-Codex3-2c0aaf89106cebd0acc0ccffaa7d0edd991a8504/Codex3-2c0aaf89106cebd0acc0ccffaa7d0edd991a8504/synthia-dual-swarm/ui/style.css"},{"kind":"text","selector":"#experience-request label","css":"max-width:none;width:100%","from":"bb856a80-Codex3-2c0aaf89106cebd0acc0ccffaa7d0edd991a8504/Codex3-2c0aaf89106cebd0acc0ccffaa7d0edd991a8504/synthia-dual-swarm/ui/style.css"},{"kind":"button","selector":".field-actions button","css":"font-size:10px;padding:7px 8px","from":"bb856a80-Codex3-2c0aaf89106cebd0acc0ccffaa7d0edd991a8504/Codex3-2c0aaf89106cebd0acc0ccffaa7d0edd991a8504/synthia-dual-swarm/ui/style.css"},{"kind":"tray","selector":".world-footer span:last-child","css":"display:none","from":"bb856a80-Codex3-2c0aaf89106cebd0acc0ccffaa7d0edd991a8504/Codex3-2c0aaf89106cebd0acc0ccffaa7d0edd991a8504/synthia-dual-swarm/ui/style.css"},{"kind":"tray","selector":".world-footer","css":"padding:6px 12px","from":"bb856a80-Codex3-2c0aaf89106cebd0acc0ccffaa7d0edd991a8504/Codex3-2c0aaf89106cebd0acc0ccffaa7d0edd991a8504/synthia-dual-swarm/ui/style.css"},{"kind":"input","selector":"textarea","css":"position:fixed;bottom:0;left:0;width:100%;height:0;transition:height .2s;background:#111;color:#ccc;border:0;font:12px monospace;z-index:2","from":"bb856a80-Codex3-2c0aaf89106cebd0acc0ccffaa7d0edd991a8504/Codex3-2c0aaf89106cebd0acc0ccffaa7d0edd991a8504/synthia-dual-swarm/ui/word-swarm.html"},{"kind":"input","selector":"textarea.open","css":"height:40vh","from":"bb856a80-Codex3-2c0aaf89106cebd0acc0ccffaa7d0edd991a8504/Codex3-2c0aaf89106cebd0acc0ccffaa7d0edd991a8504/synthia-dual-swarm/ui/word-swarm.html"},{"kind":"button","selector":"button,select,input","css":"background:#222;color:#ddd;border:1px solid #444;border-radius:4px;padding:3px 6px","from":"bb856a80-Codex3-2c0aaf89106cebd0acc0ccffaa7d0edd991a8504/Codex3-2c0aaf89106cebd0acc0ccffaa7d0edd991a8504/synthia-dual-swarm/ui/word-swarm.html"}],"layouts":[{"selector":".display","css":"display:grid;grid-template-columns:1fr 1fr;gap:16px;align-items:center","from":"15d83af7-SWARM-OS-Zhouyi-source-pass-2026-10-17-1/SWARM-OS-recursive-primitive-kernel/zhouyi-explorer.html"},{"selector":".lines","css":"display:flex;flex-direction:column;gap:8px","from":"15d83af7-SWARM-OS-Zhouyi-source-pass-2026-10-17-1/SWARM-OS-recursive-primitive-kernel/zhouyi-explorer.html"},{"selector":".line","css":"background:none;border:0;padding:4px;cursor:pointer;height:30px;display:flex;gap:10px;align-items:center","from":"15d83af7-SWARM-OS-Zhouyi-source-pass-2026-10-17-1/SWARM-OS-recursive-primitive-kernel/zhouyi-explorer.html"},{"selector":".actions","css":"display:flex;gap:8px;flex-wrap:wrap","from":"15d83af7-SWARM-OS-Zhouyi-source-pass-2026-10-17-1/SWARM-OS-recursive-primitive-kernel/zhouyi-explorer.html"},{"selector":"header","css":"padding:18px 22px;border-bottom:1px solid #303a4c;display:flex;justify-content:space-between;align-items:center","from":"3f9743e4-Morph3D-Standalone_1/morph3d/index.html"},{"selector":"main","css":"display:grid;grid-template-columns:300px 1fr;min-height:calc(100vh - 75px)","from":"3f9743e4-Morph3D-Standalone_1/morph3d/index.html"},{"selector":"aside","css":"padding:20px;background:#131b29;border-right:1px solid #303a4c;display:flex;flex-direction:column;gap:16px","from":"3f9743e4-Morph3D-Standalone_1/morph3d/index.html"},{"selector":".row","css":"display:flex;gap:8px","from":"3f9743e4-Morph3D-Standalone_1/morph3d/index.html"},{"selector":"main","css":"display:flex;flex-direction:column","from":"3f9743e4-Morph3D-Standalone_1/morph3d/index.html"},{"selector":"header","css":"display:flex;align-items:center;justify-content:space-between;padding:14px 18px;border-bottom:1px solid #27364a","from":"5a1dd004-Morph3D-VolumeWorld-v3_1/Morph3D-v3/index.html"},{"selector":"main","css":"display:grid;grid-template-columns:270px 1fr;height:calc(100dvh - 65px)","from":"5a1dd004-Morph3D-VolumeWorld-v3_1/Morph3D-v3/index.html"},{"selector":"main","css":"display:flex;flex-direction:column;height:auto","from":"5a1dd004-Morph3D-VolumeWorld-v3_1/Morph3D-v3/index.html"},{"selector":".header","css":"display:flex;justify-content:space-between;gap:16px;align-items:center;margin-bottom:24px","from":"61439fc4-youniverse_yijing_bundle/youniverse_yijing_bundle/assets/style.css"},{"selector":".toolbar","css":"display:flex;gap:10px;flex-wrap:wrap","from":"61439fc4-youniverse_yijing_bundle/youniverse_yijing_bundle/assets/style.css"},{"selector":".grid","css":"display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:16px","from":"61439fc4-youniverse_yijing_bundle/youniverse_yijing_bundle/assets/style.css"},{"selector":".kv","css":"display:grid;grid-template-columns:140px 1fr;gap:6px 10px;margin-top:6px","from":"61439fc4-youniverse_yijing_bundle/youniverse_yijing_bundle/assets/style.css"},{"selector":".nexus-orb","css":"position: absolute; top: 50%; left: 50%; transform: translate(-50%, -50%); width: 100px; height: 100px; border-radius: 50%; background: radial-gradient(circle at 30% 30%, var(--purple), #1e1b4b); box-shadow: 0 0 40px var(--purple-glow), inset 0 0 20px rgba(255,255,255,0.1); display: flex; align-items: center; justify-content: center; cursor: pointer; z-index: 10; animation: orbPulse 4s ease-in-out infinite; border: 2px solid rgba(255,255,255,0.1);","from":"29e93b25-Kimi_Agent_Automated_Server_Setup/stellar-nexus-v3.html"},{"selector":".satellite","css":"position: absolute; width: 56px; height: 56px; border-radius: 50%; display: flex; align-items: center; justify-content: center; font-size: 24px; cursor: pointer; transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1); border: 2px solid rgba(255,255,255,0.1); z-index: 20; box-shadow: 0 4px 20px rgba(0,0,0,0.3);","from":"29e93b25-Kimi_Agent_Automated_Server_Setup/stellar-nexus-v3.html"},{"selector":".bottom-nav","css":"position: fixed; bottom: 0; left: 0; right: 0; height: 80px; padding-bottom: env(safe-area-inset-bottom); background: rgba(5, 5, 8, 0.95); backdrop-filter: blur(20px); border-top: 1px solid rgba(255, 255, 255, 0.08); display: flex; justify-content: space-around; align-items: center; z-index: 1000;","from":"29e93b25-Kimi_Agent_Automated_Server_Setup/stellar-nexus-v3.html"},{"selector":".nav-item","css":"display: flex; flex-direction: column; align-items: center; gap: 4px; color: #64748b; font-size: 11px; font-weight: 500; transition: all 0.2s; cursor: pointer; padding: 8px 16px; border-radius: 12px; min-width: 64px; border: none; background: transparent;","from":"29e93b25-Kimi_Agent_Automated_Server_Setup/stellar-nexus-v3.html"},{"selector":".boot-card","css":"height:100vh;display:flex;align-items:center;justify-content:center;gap:16px","from":"42b55b1c-Kimi_Agent_Polish_App_Monetization_1/polish/stellar.css"},{"selector":"/* Topbar */ .topbar","css":"position:sticky;top:0;z-index:30;background:rgba(12,10,16,.82);backdrop-filter:blur(16px);-webkit-backdrop-filter:blur(16px);border-bottom:1px solid var(--line-soft);padding:max(12px,env(safe-area-inset-top)) 20px 12px;display:flex;align-items:center;gap:12px","from":"42b55b1c-Kimi_Agent_Polish_App_Monetization_1/polish/stellar.css"},{"selector":".brand-mark","css":"width:38px;height:38px;border-radius:12px;display:grid;place-items:center;background:radial-gradient(circle at 35% 28%,#fff 0 3%,#eab0d0 12%,#a4528a 48%,#2e1527 78%);box-shadow:0 4px 18px rgba(209,127,176,.22);font-size:17px;flex:0 0 auto","from":"42b55b1c-Kimi_Agent_Polish_App_Monetization_1/polish/stellar.css"},{"selector":"/* Hero */ .hero","css":"display:grid;grid-template-columns:1.4fr .6fr;gap:16px;margin-bottom:20px","from":"42b55b1c-Kimi_Agent_Polish_App_Monetization_1/polish/stellar.css"},{"selector":".hero-side","css":"padding:20px;display:flex;flex-direction:column;justify-content:space-between;gap:16px","from":"42b55b1c-Kimi_Agent_Polish_App_Monetization_1/polish/stellar.css"},{"selector":".mini-stat","css":"display:flex;justify-content:space-between;gap:12px;font-size:12.5px;color:var(--muted);padding:9px 0;border-bottom:1px solid var(--line-soft)","from":"42b55b1c-Kimi_Agent_Polish_App_Monetization_1/polish/stellar.css"},{"selector":"/* View tabs */ .view-tabs","css":"display:flex;gap:8px;overflow-x:auto;padding:2px 0 16px;scrollbar-width:none","from":"42b55b1c-Kimi_Agent_Polish_App_Monetization_1/polish/stellar.css"},{"selector":"/* Layout primitives */ .grid","css":"display:grid;grid-template-columns:repeat(12,1fr);gap:16px","from":"42b55b1c-Kimi_Agent_Polish_App_Monetization_1/polish/stellar.css"},{"selector":".row","css":"display:flex;gap:8px;align-items:center;flex-wrap:wrap","from":"42b55b1c-Kimi_Agent_Polish_App_Monetization_1/polish/stellar.css"},{"selector":".stack","css":"display:grid;gap:9px","from":"42b55b1c-Kimi_Agent_Polish_App_Monetization_1/polish/stellar.css"},{"selector":".two","css":"display:grid;grid-template-columns:1fr 1fr;gap:12px","from":"42b55b1c-Kimi_Agent_Polish_App_Monetization_1/polish/stellar.css"},{"selector":".three","css":"display:grid;grid-template-columns:repeat(3,1fr);gap:12px","from":"42b55b1c-Kimi_Agent_Polish_App_Monetization_1/polish/stellar.css"},{"selector":".field","css":"display:grid;gap:6px","from":"42b55b1c-Kimi_Agent_Polish_App_Monetization_1/polish/stellar.css"},{"selector":"/* Lists & events */ .list","css":"display:grid;gap:10px","from":"42b55b1c-Kimi_Agent_Polish_App_Monetization_1/polish/stellar.css"},{"selector":".item-head","css":"display:flex;justify-content:space-between;gap:12px;align-items:flex-start","from":"42b55b1c-Kimi_Agent_Polish_App_Monetization_1/polish/stellar.css"},{"selector":".metric-grid","css":"display:grid;grid-template-columns:repeat(4,1fr);gap:10px","from":"42b55b1c-Kimi_Agent_Polish_App_Monetization_1/polish/stellar.css"},{"selector":"/* Chat */ .chat-log","css":"height:380px;overflow-y:auto;display:flex;flex-direction:column;gap:10px;padding:6px 2px","from":"42b55b1c-Kimi_Agent_Polish_App_Monetization_1/polish/stellar.css"},{"selector":".chat-input","css":"display:flex;gap:10px;margin-top:12px","from":"42b55b1c-Kimi_Agent_Polish_App_Monetization_1/polish/stellar.css"},{"selector":".world-label","css":"position:absolute;left:18px;bottom:16px;right:18px;display:flex;justify-content:space-between;gap:8px;color:var(--muted);font-size:10.5px;flex-wrap:wrap","from":"42b55b1c-Kimi_Agent_Polish_App_Monetization_1/polish/stellar.css"},{"selector":".billing-toggle","css":"display:flex;align-items:center;justify-content:center;gap:12px;margin-top:20px;font-size:13px;color:var(--dim)","from":"42b55b1c-Kimi_Agent_Polish_App_Monetization_1/polish/stellar.css"},{"selector":".tier-card","css":"position:relative;display:flex;flex-direction:column;gap:0","from":"42b55b1c-Kimi_Agent_Polish_App_Monetization_1/polish/stellar.css"},{"selector":".tier-price","css":"margin:14px 0 4px;display:flex;align-items:baseline;gap:6px","from":"42b55b1c-Kimi_Agent_Polish_App_Monetization_1/polish/stellar.css"},{"selector":".tier-features","css":"list-style:none;margin:14px 0 20px;padding:0;display:grid;gap:9px;flex:1","from":"42b55b1c-Kimi_Agent_Polish_App_Monetization_1/polish/stellar.css"},{"selector":".lock-overlay","css":"display:flex;flex-direction:column;align-items:center;gap:6px;text-align:center;padding:28px 20px;border:1px dashed rgba(217,176,108,.3);border-radius:14px;background:rgba(217,176,108,.04)","from":"42b55b1c-Kimi_Agent_Polish_App_Monetization_1/polish/stellar.css"},{"selector":".ob-views","css":"display:grid;grid-template-columns:repeat(4,1fr);gap:10px;margin-top:14px","from":"42b55b1c-Kimi_Agent_Polish_App_Monetization_1/polish/stellar.css"},{"selector":".ob-view","css":"border:1px solid var(--line);background:var(--panel2);border-radius:14px;padding:14px 8px;display:grid;place-items:center;gap:5px;transition:border-color .15s,background .15s","from":"42b55b1c-Kimi_Agent_Polish_App_Monetization_1/polish/stellar.css"},{"selector":"/* Bottom nav */ .bottom-nav","css":"position:fixed;z-index:50;left:12px;right:12px;bottom:max(10px,env(safe-area-inset-bottom));height:62px;border:1px solid var(--line);border-radius:20px;background:rgba(18,15,23,.92);backdrop-filter:blur(16px);-webkit-backdrop-filter:blur(16px);box-shadow:var(--shadow);display:grid;grid-template-columns:repeat(5,1fr);padding:6px","from":"42b55b1c-Kimi_Agent_Polish_App_Monetization_1/polish/stellar.css"},{"selector":".nav-btn","css":"border:0;background:transparent;color:var(--muted);font-size:10px;border-radius:14px;display:grid;place-items:center;gap:1px;transition:color .15s,background .15s","from":"42b55b1c-Kimi_Agent_Polish_App_Monetization_1/polish/stellar.css"},{"selector":".modal-backdrop.open","css":"display:flex","from":"42b55b1c-Kimi_Agent_Polish_App_Monetization_1/polish/stellar.css"},{"selector":"/* Resonance: nodes, experiments, vault, launcher */ .node-list","css":"display:grid;gap:12px","from":"42b55b1c-Kimi_Agent_Polish_App_Monetization_1/polish/stellar.css"},{"selector":".node-card","css":"border:1px solid var(--line);background:var(--panel2);border-radius:var(--radius);padding:16px;display:grid;gap:10px;box-shadow:var(--shadow-soft)","from":"42b55b1c-Kimi_Agent_Polish_App_Monetization_1/polish/stellar.css"},{"selector":".node-head","css":"display:flex;justify-content:space-between;align-items:flex-start;gap:10px;flex-wrap:wrap","from":"42b55b1c-Kimi_Agent_Polish_App_Monetization_1/polish/stellar.css"},{"selector":".node-actions","css":"display:flex;flex-wrap:wrap;gap:8px;align-items:center","from":"42b55b1c-Kimi_Agent_Polish_App_Monetization_1/polish/stellar.css"},{"selector":".node-inline","css":"display:flex;gap:8px;flex-wrap:wrap;align-items:center","from":"42b55b1c-Kimi_Agent_Polish_App_Monetization_1/polish/stellar.css"},{"selector":".node-comments","css":"display:grid;gap:8px;border-top:1px solid var(--line-soft);padding-top:10px","from":"42b55b1c-Kimi_Agent_Polish_App_Monetization_1/polish/stellar.css"},{"selector":".exp-grid","css":"display:grid;grid-template-columns:repeat(2,1fr);gap:10px","from":"42b55b1c-Kimi_Agent_Polish_App_Monetization_1/polish/stellar.css"},{"selector":".profile-card","css":"border:1px solid var(--line);border-radius:var(--radius-lg);background:linear-gradient(160deg,rgba(209,127,176,.06),transparent 55%),var(--panel2);padding:18px;display:grid;gap:10px;box-shadow:var(--shadow-soft)","from":"42b55b1c-Kimi_Agent_Polish_App_Monetization_1/polish/stellar.css"},{"selector":".artifact-wrap","css":"margin-top:10px;display:grid;gap:6px","from":"42b55b1c-Kimi_Agent_Polish_App_Monetization_1/polish/stellar.css"},{"selector":".topbar","css":"min-height: 58px; display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: 12px; padding: 8px 18px; border-bottom: 1px solid var(--line); background: var(--ink-raised);","from":"493db685-Kimi_Agent_Spacetime_LLM_with_I_Ching2/app/src/App.css"},{"selector":".mode-switch","css":"display: flex; padding: 3px; border: 1px solid var(--line); border-radius: 3px;","from":"493db685-Kimi_Agent_Spacetime_LLM_with_I_Ching2/app/src/App.css"},{"selector":".memory-ribbon","css":"min-height: 35px; display: flex; align-items: center; flex-wrap: wrap; gap: 8px 22px; padding: 7px 20px; border-bottom: 1px solid var(--line-soft); color: var(--paper-dim); font-family: 'JetBrains Mono', monospace; font-size: 8px; letter-spacing: 0.08em; text-transform: uppercase;","from":"493db685-Kimi_Agent_Spacetime_LLM_with_I_Ching2/app/src/App.css"},{"selector":".workspace","css":"display: grid; grid-template-columns: minmax(0, 1fr);","from":"493db685-Kimi_Agent_Spacetime_LLM_with_I_Ching2/app/src/App.css"},{"selector":".panel-heading, .evaluation-heading","css":"display: flex; justify-content: space-between; align-items: flex-start; gap: 16px; margin-bottom: 18px;","from":"493db685-Kimi_Agent_Spacetime_LLM_with_I_Ching2/app/src/App.css"},{"selector":".birth-form","css":"display: grid; gap: 11px;","from":"493db685-Kimi_Agent_Spacetime_LLM_with_I_Ching2/app/src/App.css"},{"selector":".birth-form label","css":"display: grid; gap: 5px; font-family: 'JetBrains Mono', monospace; font-size: 8px; letter-spacing: 0.06em; color: var(--paper-dim);","from":"493db685-Kimi_Agent_Spacetime_LLM_with_I_Ching2/app/src/App.css"},{"selector":".form-row","css":"display: grid; grid-template-columns: 1fr 1fr; gap: 9px;","from":"493db685-Kimi_Agent_Spacetime_LLM_with_I_Ching2/app/src/App.css"},{"selector":".derive-button","css":"min-height: 44px; display: flex; justify-content: center; align-items: center; gap: 8px; border: 1px solid var(--signal); border-radius: 2px; background: var(--signal); color: var(--ink-primitive); font-family: 'JetBrains Mono', monospace; font-size: 10px; font-weight: 650; transition: transform 150ms, background 150ms;","from":"493db685-Kimi_Agent_Spacetime_LLM_with_I_Ching2/app/src/App.css"},{"selector":".chart-detail summary","css":"min-height: 48px; display: flex; align-items: center; justify-content: space-between; gap: 8px; cursor: pointer; list-style: none;","from":"493db685-Kimi_Agent_Spacetime_LLM_with_I_Ching2/app/src/App.css"},{"selector":".chart-detail-body dl","css":"display: grid; grid-template-columns: repeat(3, 1fr); gap: 6px; margin: 12px 0;","from":"493db685-Kimi_Agent_Spacetime_LLM_with_I_Ching2/app/src/App.css"},{"selector":".gate-list","css":"display: flex; flex-wrap: wrap; gap: 4px;","from":"493db685-Kimi_Agent_Spacetime_LLM_with_I_Ching2/app/src/App.css"},{"selector":".rail-section","css":"display: grid; padding: 17px 20px 12px; border-top: 1px solid var(--line);","from":"493db685-Kimi_Agent_Spacetime_LLM_with_I_Ching2/app/src/App.css"},{"selector":".rail-section button","css":"min-height: 40px; display: flex; align-items: center; gap: 8px; padding: 0; border: 0; border-bottom: 1px solid var(--line-soft); background: transparent; color: var(--paper-dim); text-align: left; font-size: 12px; transition: color 150ms, padding 150ms;","from":"493db685-Kimi_Agent_Spacetime_LLM_with_I_Ching2/app/src/App.css"},{"selector":".primitive-inventory","css":"display: flex; flex-wrap: wrap; gap: 6px; padding: 17px 20px 22px;","from":"493db685-Kimi_Agent_Spacetime_LLM_with_I_Ching2/app/src/App.css"},{"selector":".stage-heading","css":"display: flex; flex-wrap: wrap; justify-content: space-between; align-items: flex-end; gap: 16px; margin-bottom: 18px;","from":"493db685-Kimi_Agent_Spacetime_LLM_with_I_Ching2/app/src/App.css"},{"selector":".view-tabs","css":"display: flex; gap: 3px;","from":"493db685-Kimi_Agent_Spacetime_LLM_with_I_Ching2/app/src/App.css"},{"selector":".view-tabs button","css":"min-height: 40px; display: flex; align-items: center; gap: 6px; padding: 0 10px; border: 0; border-bottom: 1px solid var(--line); background: transparent; color: var(--paper-dim); font-family: 'JetBrains Mono', monospace; font-size: 9px; transition: color 150ms, border-color 150ms;","from":"493db685-Kimi_Agent_Spacetime_LLM_with_I_Ching2/app/src/App.css"},{"selector":".field-selector","css":"display: flex; gap: 5px; overflow-x: auto; padding-bottom: 8px;","from":"493db685-Kimi_Agent_Spacetime_LLM_with_I_Ching2/app/src/App.css"},{"selector":".network-legend","css":"display: flex; flex-wrap: wrap; gap: 14px; padding: 0 8px 10px; font-family: 'JetBrains Mono', monospace; font-size: 7px; color: var(--paper-dim);","from":"493db685-Kimi_Agent_Spacetime_LLM_with_I_Ching2/app/src/App.css"},{"selector":".network-legend span","css":"display: flex; align-items: center; gap: 5px;","from":"493db685-Kimi_Agent_Spacetime_LLM_with_I_Ching2/app/src/App.css"},{"selector":".center-inspector","css":"display: grid; grid-template-columns: 1.2fr 0.8fr 0.9fr; gap: 14px; padding: 12px 4px; align-items: center;","from":"493db685-Kimi_Agent_Spacetime_LLM_with_I_Ching2/app/src/App.css"},{"selector":".inspector-fields","css":"grid-column: 1 / -1; display: grid; grid-template-columns: 1fr 1fr; gap: 7px 16px;","from":"493db685-Kimi_Agent_Spacetime_LLM_with_I_Ching2/app/src/App.css"},{"selector":".inspector-fields > div","css":"display: grid; grid-template-columns: 68px 1fr 20px; gap: 7px; align-items: center; font-family: 'JetBrains Mono', monospace; font-size: 7px; color: var(--paper-dim);","from":"493db685-Kimi_Agent_Spacetime_LLM_with_I_Ching2/app/src/App.css"},{"selector":".view-title","css":"display: flex; justify-content: space-between; align-items: center; gap: 12px; padding-bottom: 10px; border-bottom: 1px solid var(--line); font-family: 'JetBrains Mono', monospace; font-size: 9px; color: var(--paper-primitive);","from":"493db685-Kimi_Agent_Spacetime_LLM_with_I_Ching2/app/src/App.css"},{"selector":".promotion-rule","css":"display: flex; flex-wrap: wrap; gap: 7px; margin: 12px 0; padding: 10px; border: 1px dashed var(--line); color: var(--paper-dim); font-family: 'JetBrains Mono', monospace; font-size: 8px;","from":"493db685-Kimi_Agent_Spacetime_LLM_with_I_Ching2/app/src/App.css"},{"selector":".relation-row","css":"display: grid; grid-template-columns: 1fr auto 1fr; gap: 6px 10px; padding: 10px 0; border-bottom: 1px solid var(--line-soft); font-size: 12px;","from":"493db685-Kimi_Agent_Spacetime_LLM_with_I_Ching2/app/src/App.css"},{"selector":".composition-row","css":"display: grid; gap: 4px; padding: 10px 0; border-bottom: 1px solid var(--line-soft); font-size: 11px;","from":"493db685-Kimi_Agent_Spacetime_LLM_with_I_Ching2/app/src/App.css"},{"selector":".candidate-head, .candidate-row","css":"min-width: 680px; display: grid; grid-template-columns: minmax(280px, 1fr) repeat(7, 42px); gap: 6px; align-items: center;","from":"493db685-Kimi_Agent_Spacetime_LLM_with_I_Ching2/app/src/App.css"},{"selector":".candidate-row > div b","css":"display: flex; align-items: center; gap: 5px; color: var(--signal); font-size: 8px; text-transform: uppercase;","from":"493db685-Kimi_Agent_Spacetime_LLM_with_I_Ching2/app/src/App.css"},{"selector":".console-heading","css":"min-height: 72px; display: flex; justify-content: space-between; align-items: center; gap: 12px;","from":"493db685-Kimi_Agent_Spacetime_LLM_with_I_Ching2/app/src/App.css"},{"selector":".expression-meta","css":"display: flex; justify-content: space-between; gap: 10px; color: var(--positive); font-family: 'JetBrains Mono', monospace; font-size: 7px; letter-spacing: 0.1em;","from":"493db685-Kimi_Agent_Spacetime_LLM_with_I_Ching2/app/src/App.css"},{"selector":".interpretation-line","css":"display: flex; align-items: center; flex-wrap: wrap; gap: 7px 13px; color: var(--paper-dim); font-family: 'JetBrains Mono', monospace; font-size: 8px;","from":"493db685-Kimi_Agent_Spacetime_LLM_with_I_Ching2/app/src/App.css"},{"selector":".feedback-actions","css":"display: flex; gap: 5px; margin-left: auto;","from":"493db685-Kimi_Agent_Spacetime_LLM_with_I_Ching2/app/src/App.css"},{"selector":".prompt-footer","css":"display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 8px; margin-top: 8px;","from":"493db685-Kimi_Agent_Spacetime_LLM_with_I_Ching2/app/src/App.css"},{"selector":".test-placeholder","css":"min-height: 210px; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 9px; border: 1px dashed var(--line); color: var(--paper-dim); text-align: center;","from":"493db685-Kimi_Agent_Spacetime_LLM_with_I_Ching2/app/src/App.css"},{"selector":".test-result summary","css":"min-height: 49px; display: flex; align-items: center; justify-content: space-between; gap: 8px; cursor: pointer; list-style: none;","from":"493db685-Kimi_Agent_Spacetime_LLM_with_I_Ching2/app/src/App.css"},{"selector":".test-result summary > span","css":"display: flex; align-items: center; gap: 7px; font-family: 'JetBrains Mono', monospace; font-size: 8px; line-height: 1.4;","from":"493db685-Kimi_Agent_Spacetime_LLM_with_I_Ching2/app/src/App.css"},{"selector":".test-result dl div","css":"display: grid; grid-template-columns: minmax(80px, 0.7fr) 1.3fr; gap: 8px; padding: 4px 0; border-top: 1px solid var(--line-soft); font-family: 'JetBrains Mono', monospace; font-size: 7px;","from":"493db685-Kimi_Agent_Spacetime_LLM_with_I_Ching2/app/src/App.css"},{"selector":".test-running","css":"display: flex; align-items: center; gap: 8px; padding: 16px 0; color: var(--paper-dim); font-family: 'JetBrains Mono', monospace; font-size: 8px;","from":"493db685-Kimi_Agent_Spacetime_LLM_with_I_Ching2/app/src/App.css"},{"selector":".evaluation-foot","css":"display: grid; gap: 7px; margin-top: 22px; padding-top: 15px; border-top: 1px solid var(--line); color: var(--paper-dim); font-family: 'JetBrains Mono', monospace; font-size: 7px;","from":"493db685-Kimi_Agent_Spacetime_LLM_with_I_Ching2/app/src/App.css"},{"selector":".topbar-center","css":"display: flex;","from":"493db685-Kimi_Agent_Spacetime_LLM_with_I_Ching2/app/src/App.css"},{"selector":".callbar","css":"display: flex; gap: 10px; margin: 14px 0 10px;","from":"7d402402-Kimi_Agent_Automata_State_Space_Merge4/Kimi_Agent_Automata State Space Merge(4)/pure-synthia-automata/index.html"},{"selector":".samples","css":"display: flex; flex-wrap: wrap; gap: 6px; margin-bottom: 18px;","from":"7d402402-Kimi_Agent_Automata_State_Space_Merge4/Kimi_Agent_Automata State Space Merge(4)/pure-synthia-automata/index.html"},{"selector":".grid","css":"display: grid; grid-template-columns: 1fr 1fr; gap: 14px;","from":"7d402402-Kimi_Agent_Automata_State_Space_Merge4/Kimi_Agent_Automata State Space Merge(4)/pure-synthia-automata/index.html"},{"selector":".toolrow","css":"display: grid; grid-template-columns: 230px 46px 100px 1fr; gap: 8px; font-family: var(--mono); font-size: 11.5px; padding: 3px 0; border-bottom: 1px solid #2E2318;","from":"7d402402-Kimi_Agent_Automata_State_Space_Merge4/Kimi_Agent_Automata State Space Merge(4)/pure-synthia-automata/index.html"},{"selector":"body","css":"margin:0; background:var(--bg); color:var(--ink); font: 15px/1.5 ui-mono, 'JetBrains Mono', Menlo, Consolas, monospace; display:flex; flex-direction:column;","from":"browser-hand/index.html"},{"selector":"header","css":"padding:18px 22px; border-bottom:1px solid var(--line); display:flex; align-items:baseline; gap:14px; flex-wrap:wrap;","from":"browser-hand/index.html"},{"selector":"#diag","css":"margin-left:auto; font-size:12px; color:var(--dim); display:flex; gap:10px;","from":"browser-hand/index.html"},{"selector":"main","css":"flex:1; overflow-y:auto; padding:22px; display:flex; flex-direction:column; gap:16px;","from":"browser-hand/index.html"},{"selector":".meta","css":"margin-top:8px; font-size:12px; color:var(--dim); border-left:2px solid var(--line); padding-left:10px; display:flex; flex-direction:column; gap:3px;","from":"browser-hand/index.html"},{"selector":"form","css":"display:flex; gap:10px; padding:16px 22px; border-top:1px solid var(--line); background:var(--panel);","from":"browser-hand/index.html"},{"selector":"#ui .stat","css":"font-size: 12px; margin: 4px 0; display: flex; justify-content: space-between;","from":"browser-hand/resolver/variants/index.html/31ff9ca5efe0.html"},{"selector":"#controls","css":"position: fixed; bottom: 20px; left: 20px; z-index: 10; display: flex; gap: 8px;","from":"browser-hand/resolver/variants/index.html/31ff9ca5efe0.html"},{"selector":"body","css":"font:13px/1.4 system-ui,sans-serif;margin:0;display:grid;grid-template-columns:230px 1fr;height:100vh","from":"0cb5e4d6-klein_tools_contact_model_v15/klein_tools_fixed/correlative_engine/ui.html"},{"selector":".controls","css":"display:flex;flex-wrap:wrap;gap:8px","from":"4484c780-Synthia-MESSY-Kernel-Experiment-v0.1/Synthia-MESSY-Kernel-Lab.html"},{"selector":".three","css":"display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px","from":"4484c780-Synthia-MESSY-Kernel-Experiment-v0.1/Synthia-MESSY-Kernel-Lab.html"},{"selector":".two","css":"display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px","from":"4484c780-Synthia-MESSY-Kernel-Experiment-v0.1/Synthia-MESSY-Kernel-Lab.html"},{"selector":".visual","css":"height:80px;border-radius:12px;background:#0d0917;padding:8px;display:flex;align-items:center","from":"4484c780-Synthia-MESSY-Kernel-Experiment-v0.1/Synthia-MESSY-Kernel-Lab.html"},{"selector":"/* ── Layout ──────────────────────────────────────────────────────────────── */ #app","css":"display: grid; grid-template-columns: var(--sidebar-w) 1fr var(--right-w); grid-template-rows: 100vh; height: 100vh;","from":"92de7776-she-klein-integration/she-klein-integration/klein-mesh/mesh/public/css/style.css"},{"selector":"main","css":"display: flex; flex-direction: column; overflow: hidden; background: var(--bg);","from":"92de7776-she-klein-integration/she-klein-integration/klein-mesh/mesh/public/css/style.css"},{"selector":"/* ── Layer list ──────────────────────────────────────────────────────────── */ .layer-btn","css":"display: flex; align-items: center; gap: 10px; width: 100%; padding: 8px 10px; border-radius: 6px; border: 1px solid transparent; background: transparent; color: var(--text); cursor: pointer; text-align: left; transition: all 0.15s; margin-bottom: 4px;","from":"92de7776-she-klein-integration/she-klein-integration/klein-mesh/mesh/public/css/style.css"},{"selector":".layer-badge","css":"width: 20px; height: 20px; border-radius: 50%; display: flex; align-items: center; justify-content: center; font-size: 10px; font-weight: 700; flex-shrink: 0;","from":"92de7776-she-klein-integration/she-klein-integration/klein-mesh/mesh/public/css/style.css"},{"selector":".node-meta","css":"display: grid; grid-template-columns: 1fr 1fr; gap: 4px; margin-bottom: 10px;","from":"92de7776-she-klein-integration/she-klein-integration/klein-mesh/mesh/public/css/style.css"},{"selector":".phase-bar","css":"display: flex; align-items: center; gap: 6px; margin-bottom: 3px;","from":"92de7776-she-klein-integration/she-klein-integration/klein-mesh/mesh/public/css/style.css"},{"selector":"#line-buttons","css":"display: flex; gap: 4px; flex-wrap: wrap;","from":"92de7776-she-klein-integration/she-klein-integration/klein-mesh/mesh/public/css/style.css"},{"selector":".lang-row","css":"display: flex; gap: 6px; margin-top: 6px;","from":"92de7776-she-klein-integration/she-klein-integration/klein-mesh/mesh/public/css/style.css"},{"selector":"/* ── AutoLing stats ──────────────────────────────────────────────────────── */ .stat-row","css":"display: flex; justify-content: space-between; margin-bottom: 4px;","from":"92de7776-she-klein-integration/she-klein-integration/klein-mesh/mesh/public/css/style.css"},{"selector":"/* ── Canvas header ───────────────────────────────────────────────────────── */ #canvas-header","css":"display: flex; align-items: center; gap: 12px; padding: 10px 16px; border-bottom: 1px solid var(--border); background: var(--surface); flex-shrink: 0;","from":"92de7776-she-klein-integration/she-klein-integration/klein-mesh/mesh/public/css/style.css"},{"selector":"#view-controls","css":"display: flex; gap: 4px;","from":"92de7776-she-klein-integration/she-klein-integration/klein-mesh/mesh/public/css/style.css"},{"selector":"#hexagram-grid","css":"display: grid; grid-template-columns: repeat(8, 1fr); gap: 8px;","from":"92de7776-she-klein-integration/she-klein-integration/klein-mesh/mesh/public/css/style.css"},{"selector":"/* ── Modal ───────────────────────────────────────────────────────────────── */ #modal-overlay","css":"position: fixed; inset: 0; background: rgba(0,0,0,0.8); display: flex; align-items: center; justify-content: center; z-index: 1000;","from":"92de7776-she-klein-integration/she-klein-integration/klein-mesh/mesh/public/css/style.css"},{"selector":".main-container","css":"max-width: 1600px; margin: 0 auto; display: grid; grid-template-columns: 1fr 2fr 1fr; gap: 10px; height: calc(100vh - 20px);","from":"92de7776-she-klein-integration/she-klein-integration/she/She_Complete.html"},{"selector":".panel","css":"background: white; border-radius: 12px; box-shadow: 0 10px 40px rgba(0,0,0,0.2); display: flex; flex-direction: column; overflow: hidden;","from":"92de7776-she-klein-integration/she-klein-integration/she/She_Complete.html"},{"selector":".header","css":"background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); color: white; padding: 15px; font-size: 16px; font-weight: bold; display: flex; align-items: center; justify-content: space-between; gap: 10px;","from":"92de7776-she-klein-integration/she-klein-integration/she/She_Complete.html"},{"selector":".header-title","css":"display: flex; align-items: center; gap: 8px;","from":"92de7776-she-klein-integration/she-klein-integration/she/She_Complete.html"},{"selector":".modal.active","css":"display: flex;","from":"92de7776-she-klein-integration/she-klein-integration/she/She_Complete.html"},{"selector":".modal-header","css":"background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); color: white; padding: 20px; display: flex; justify-content: space-between; align-items: center;","from":"92de7776-she-klein-integration/she-klein-integration/she/She_Complete.html"},{"selector":".doc-item","css":"background: #f9f9f9; padding: 10px; border-radius: 6px; margin-bottom: 8px; display: flex; justify-content: space-between; align-items: center; font-size: 12px;","from":"92de7776-she-klein-integration/she-klein-integration/she/She_Complete.html"},{"selector":".conversation","css":"flex: 1; overflow-y: auto; padding: 15px; display: flex; flex-direction: column; gap: 12px;","from":"92de7776-she-klein-integration/she-klein-integration/she/She_Complete.html"},{"selector":".message","css":"display: flex; gap: 8px; animation: slideIn 0.3s ease-out;","from":"92de7776-she-klein-integration/she-klein-integration/she/She_Complete.html"},{"selector":".input-area","css":"padding: 12px; border-top: 1px solid #eee; display: flex; gap: 8px;","from":"92de7776-she-klein-integration/she-klein-integration/she/She_Complete.html"},{"selector":".tabs","css":"display: flex; gap: 10px; border-bottom: 1px solid #eee; padding: 10px;","from":"92de7776-she-klein-integration/she-klein-integration/she/She_Complete.html"},{"selector":".tab-content.active","css":"display: flex; flex-direction: column;","from":"92de7776-she-klein-integration/she-klein-integration/she/She_Complete.html"},{"selector":".mesh-visualization","css":"width: 100%; height: 200px; background: #f9f9f9; border-radius: 8px; border: 1px solid #ddd; display: flex; align-items: center; justify-content: center; font-size: 12px; color: #999; margin-bottom: 10px;","from":"92de7776-she-klein-integration/she-klein-integration/she/She_Complete.html"},{"selector":".container","css":"max-width: 1400px; margin: 0 auto; display: grid; grid-template-columns: 1fr 1fr; gap: 20px; height: calc(100vh - 40px);","from":"92de7776-she-klein-integration/she-klein-integration/she/She_Interface.html"},{"selector":".header","css":"background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); color: white; padding: 20px; font-size: 20px; font-weight: bold; display: flex; align-items: center; gap: 10px;","from":"92de7776-she-klein-integration/she-klein-integration/she/She_Interface.html"},{"selector":".conversation","css":"flex: 1; overflow-y: auto; padding: 20px; display: flex; flex-direction: column; gap: 15px;","from":"92de7776-she-klein-integration/she-klein-integration/she/She_Interface.html"},{"selector":".message","css":"display: flex; gap: 10px; animation: slideIn 0.3s ease-out;","from":"92de7776-she-klein-integration/she-klein-integration/she/She_Interface.html"},{"selector":".input-area","css":"padding: 20px; border-top: 1px solid #eee; display: flex; gap: 10px;","from":"92de7776-she-klein-integration/she-klein-integration/she/She_Interface.html"},{"selector":".controls","css":"display: flex; gap: 10px; margin-bottom: 15px; flex-wrap: wrap;","from":"92de7776-she-klein-integration/she-klein-integration/she/She_Interface.html"},{"selector":".tab-buttons","css":"display: flex; gap: 10px; border-bottom: 2px solid #eee; padding: 10px 20px;","from":"92de7776-she-klein-integration/she-klein-integration/she/She_Interface.html"},{"selector":".teaching-section","css":"flex: 1; display: flex; flex-direction: column; gap: 15px;","from":"92de7776-she-klein-integration/she-klein-integration/she/She_Interface.html"},{"selector":".status-grid","css":"display: grid; grid-template-columns: 1fr 1fr; gap: 15px;","from":"92de7776-she-klein-integration/she-klein-integration/she/She_Interface.html"},{"selector":".app","css":"display: flex; flex-direction: column; height: 100vh; height: 100dvh; padding-top: var(--safe-top); padding-bottom: var(--safe-bottom);","from":"d10dc97f-kleintoolslcm-progress-FIXED/kleintoolslcm/kleintoolslcm/_nested/youniverse-diseminer-3/youniverse-diseminer-reassembled.html"},{"selector":".top-bar","css":"display: flex; align-items: center; justify-content: space-between; padding: 0.6rem 1rem; background: var(--bg-panel); border-bottom: 1px solid var(--border); flex-shrink: 0; z-index: 100;","from":"d10dc97f-kleintoolslcm-progress-FIXED/kleintoolslcm/kleintoolslcm/_nested/youniverse-diseminer-3/youniverse-diseminer-reassembled.html"},{"selector":".tab-strip","css":"display: flex; gap: 0; overflow-x: auto; overflow-y: hidden; -webkit-overflow-scrolling: touch; scrollbar-width: none; background: var(--bg-panel); border-bottom: 1px solid var(--border); flex-shrink: 0;","from":"d10dc97f-kleintoolslcm-progress-FIXED/kleintoolslcm/kleintoolslcm/_nested/youniverse-diseminer-3/youniverse-diseminer-reassembled.html"},{"selector":".body-toggle","css":"position: absolute; top: 1rem; left: 50%; transform: translateX(-50%); display: flex; gap: 0.5rem; z-index: 20; pointer-events: auto;","from":"d10dc97f-kleintoolslcm-progress-FIXED/kleintoolslcm/kleintoolslcm/_nested/youniverse-diseminer-3/youniverse-diseminer-reassembled.html"},{"selector":".three-controls","css":"position: absolute; top: 1rem; right: 1rem; display: flex; flex-direction: column; gap: 0.5rem; z-index: 20; pointer-events: auto;","from":"d10dc97f-kleintoolslcm-progress-FIXED/kleintoolslcm/kleintoolslcm/_nested/youniverse-diseminer-3/youniverse-diseminer-reassembled.html"},{"selector":".three-btn","css":"width: 40px; height: 40px; border-radius: 50%; background: rgba(10,10,10,0.8); border: 1px solid var(--border); color: var(--text); font-size: 1.1rem; display: flex; align-items: center; justify-content: center; cursor: pointer; backdrop-filter: blur(4px); transition: all 0.2s;","from":"d10dc97f-kleintoolslcm-progress-FIXED/kleintoolslcm/kleintoolslcm/_nested/youniverse-diseminer-3/youniverse-diseminer-reassembled.html"},{"selector":".auryn-header","css":"display: flex; align-items: center; gap: 0.5rem; margin-bottom: 0.8rem;","from":"d10dc97f-kleintoolslcm-progress-FIXED/kleintoolslcm/kleintoolslcm/_nested/youniverse-diseminer-3/youniverse-diseminer-reassembled.html"},{"selector":".auryn-avatar","css":"width: 32px; height: 32px; border-radius: 50%; background: linear-gradient(135deg, #14b8a6, #8b5cf6); display: flex; align-items: center; justify-content: center; font-size: 1rem;","from":"d10dc97f-kleintoolslcm-progress-FIXED/kleintoolslcm/kleintoolslcm/_nested/youniverse-diseminer-3/youniverse-diseminer-reassembled.html"},{"selector":".auryn-input-row","css":"display: flex; gap: 0.4rem;","from":"d10dc97f-kleintoolslcm-progress-FIXED/kleintoolslcm/kleintoolslcm/_nested/youniverse-diseminer-3/youniverse-diseminer-reassembled.html"},{"selector":"/* ===== CHAT ===== */ .chat-messages","css":"display: flex; flex-direction: column; gap: 0.6rem; padding: 0.8rem; padding-bottom: 5rem; min-height: 100%;","from":"d10dc97f-kleintoolslcm-progress-FIXED/kleintoolslcm/kleintoolslcm/_nested/youniverse-diseminer-3/youniverse-diseminer-reassembled.html"},{"selector":".chat-input-wrap","css":"position: fixed; bottom: 0; left: 0; right: 0; padding: 0.5rem 0.8rem calc(0.5rem + var(--safe-bottom)); background: var(--bg-panel); border-top: 1px solid var(--border); display: flex; gap: 0.5rem; z-index: 90;","from":"d10dc97f-kleintoolslcm-progress-FIXED/kleintoolslcm/kleintoolslcm/_nested/youniverse-diseminer-3/youniverse-diseminer-reassembled.html"},{"selector":".chat-send","css":"width: 40px; height: 40px; border-radius: 50%; background: var(--accent); color: #000; border: none; font-size: 1.1rem; cursor: pointer; display: flex; align-items: center; justify-content: center; flex-shrink: 0; transition: transform 0.1s;","from":"d10dc97f-kleintoolslcm-progress-FIXED/kleintoolslcm/kleintoolslcm/_nested/youniverse-diseminer-3/youniverse-diseminer-reassembled.html"},{"selector":".write-toolbar","css":"display: flex; gap: 0.5rem; padding: 0.8rem; padding-bottom: 0.5rem;","from":"d10dc97f-kleintoolslcm-progress-FIXED/kleintoolslcm/kleintoolslcm/_nested/youniverse-diseminer-3/youniverse-diseminer-reassembled.html"},{"selector":"/* ===== SKETCH ===== */ .sketch-container","css":"display: flex; flex-direction: column; height: 100%; gap: 0.5rem; padding: 0.8rem;","from":"d10dc97f-kleintoolslcm-progress-FIXED/kleintoolslcm/kleintoolslcm/_nested/youniverse-diseminer-3/youniverse-diseminer-reassembled.html"},{"selector":".sketch-tools","css":"display: flex; gap: 0.5rem; align-items: center; padding: 0.3rem 0; overflow-x: auto; scrollbar-width: none;","from":"d10dc97f-kleintoolslcm-progress-FIXED/kleintoolslcm/kleintoolslcm/_nested/youniverse-diseminer-3/youniverse-diseminer-reassembled.html"},{"selector":"/* ===== PORTS ===== */ .ports-grid","css":"display: grid; grid-template-columns: repeat(2, 1fr); gap: 0.6rem; padding: 0.8rem;","from":"d10dc97f-kleintoolslcm-progress-FIXED/kleintoolslcm/kleintoolslcm/_nested/youniverse-diseminer-3/youniverse-diseminer-reassembled.html"},{"selector":"/* ===== DISEMINER ===== */ .diseminer-panel","css":"display: flex; flex-direction: column; height: 100%; padding: 0.8rem; gap: 0.8rem; overflow-y: auto;","from":"d10dc97f-kleintoolslcm-progress-FIXED/kleintoolslcm/kleintoolslcm/_nested/youniverse-diseminer-3/youniverse-diseminer-reassembled.html"},{"selector":".diseminer-query","css":"display: flex; gap: 0.5rem;","from":"d10dc97f-kleintoolslcm-progress-FIXED/kleintoolslcm/kleintoolslcm/_nested/youniverse-diseminer-3/youniverse-diseminer-reassembled.html"},{"selector":".diseminer-stats","css":"display: grid; grid-template-columns: repeat(3, 1fr); gap: 0.5rem;","from":"d10dc97f-kleintoolslcm-progress-FIXED/kleintoolslcm/kleintoolslcm/_nested/youniverse-diseminer-3/youniverse-diseminer-reassembled.html"},{"selector":".diseminer-traj","css":"display: flex; align-items: flex-end; gap: 3px; height: 40px; padding: 0.5rem 0;","from":"d10dc97f-kleintoolslcm-progress-FIXED/kleintoolslcm/kleintoolslcm/_nested/youniverse-diseminer-3/youniverse-diseminer-reassembled.html"},{"selector":".modal-overlay.active","css":"display: flex;","from":"d10dc97f-kleintoolslcm-progress-FIXED/kleintoolslcm/kleintoolslcm/_nested/youniverse-diseminer-3/youniverse-diseminer-reassembled.html"},{"selector":".install-banner.active","css":"display: flex;","from":"d10dc97f-kleintoolslcm-progress-FIXED/kleintoolslcm/kleintoolslcm/_nested/youniverse-diseminer-3/youniverse-diseminer-reassembled.html"},{"selector":".topbar","css":"height:50px;display:flex;align-items:center;justify-content:space-between;padding:0 12px;border-bottom:1px solid var(--border);background:#101215","from":"d1df89a0-Klein-Replit-IDE-v0.1.0/Klein-Replit-IDE/public/style.css"},{"selector":".brand","css":"display:flex;align-items:center;gap:8px;font-weight:760;font-size:14px","from":"d1df89a0-Klein-Replit-IDE-v0.1.0/Klein-Replit-IDE/public/style.css"},{"selector":".brand .mark","css":"display:grid;place-items:center;width:27px;height:27px;border:1px solid #3d4a35;border-radius:7px;background:#172014;color:var(--green2);font-family:ui-monospace,monospace","from":"d1df89a0-Klein-Replit-IDE-v0.1.0/Klein-Replit-IDE/public/style.css"},{"selector":".top-actions","css":"display:flex;gap:7px","from":"d1df89a0-Klein-Replit-IDE-v0.1.0/Klein-Replit-IDE/public/style.css"},{"selector":".workspace-grid","css":"height:calc(100% - 50px);display:grid;grid-template-columns:210px minmax(360px,1fr) 300px;grid-template-rows:minmax(260px,1fr) 220px;grid-template-areas:\"files editor agent\" \"files terminal agent\";gap:1px;background:var(--border)","from":"d1df89a0-Klein-Replit-IDE-v0.1.0/Klein-Replit-IDE/public/style.css"},{"selector":".files","css":"grid-area:files;display:flex;flex-direction:column","from":"d1df89a0-Klein-Replit-IDE-v0.1.0/Klein-Replit-IDE/public/style.css"},{"selector":".editor-shell","css":"grid-area:editor;display:flex;flex-direction:column","from":"d1df89a0-Klein-Replit-IDE-v0.1.0/Klein-Replit-IDE/public/style.css"},{"selector":".agent","css":"grid-area:agent;display:flex;flex-direction:column","from":"d1df89a0-Klein-Replit-IDE-v0.1.0/Klein-Replit-IDE/public/style.css"},{"selector":".terminal","css":"grid-area:terminal;display:flex;flex-direction:column","from":"d1df89a0-Klein-Replit-IDE-v0.1.0/Klein-Replit-IDE/public/style.css"},{"selector":".panel-title","css":"height:38px;display:flex;align-items:center;justify-content:space-between;padding:0 10px;border-bottom:1px solid var(--border);font-size:11px;font-weight:800;letter-spacing:.7px;text-transform:uppercase;color:#c7cbd0","from":"d1df89a0-Klein-Replit-IDE-v0.1.0/Klein-Replit-IDE/public/style.css"},{"selector":".tree-row","css":"height:27px;display:flex;align-items:center;gap:5px;border-radius:5px;padding:0 7px;cursor:pointer;white-space:nowrap;overflow:hidden;text-overflow:ellipsis","from":"d1df89a0-Klein-Replit-IDE-v0.1.0/Klein-Replit-IDE/public/style.css"},{"selector":".tabs","css":"height:36px;border-bottom:1px solid var(--border);display:flex;align-items:end;background:#101215","from":"d1df89a0-Klein-Replit-IDE-v0.1.0/Klein-Replit-IDE/public/style.css"},{"selector":".tab","css":"height:35px;display:flex;align-items:center;padding:0 13px;border-right:1px solid var(--border);border-top:2px solid var(--green);font:11px ui-monospace,monospace;background:var(--panel)","from":"d1df89a0-Klein-Replit-IDE-v0.1.0/Klein-Replit-IDE/public/style.css"},{"selector":".editor-wrap","css":"position:relative;flex:1;display:grid;grid-template-columns:52px 1fr;overflow:hidden;background:#101215","from":"d1df89a0-Klein-Replit-IDE-v0.1.0/Klein-Replit-IDE/public/style.css"},{"selector":".statusbar","css":"height:24px;display:flex;align-items:center;justify-content:space-between;padding:0 9px;border-top:1px solid var(--border);font:10px ui-monospace,monospace;color:var(--muted);background:#0f1113","from":"d1df89a0-Klein-Replit-IDE-v0.1.0/Klein-Replit-IDE/public/style.css"},{"selector":".system-cards","css":"display:grid;grid-template-columns:1fr 1fr;gap:6px;padding:8px;border-bottom:1px solid var(--border)","from":"d1df89a0-Klein-Replit-IDE-v0.1.0/Klein-Replit-IDE/public/style.css"},{"selector":".agent-log","css":"flex:1;overflow:auto;padding:9px;display:flex;flex-direction:column;gap:8px","from":"d1df89a0-Klein-Replit-IDE-v0.1.0/Klein-Replit-IDE/public/style.css"},{"selector":".trace","css":"display:grid;grid-template-columns:1fr 1fr;gap:5px;margin-top:7px","from":"d1df89a0-Klein-Replit-IDE-v0.1.0/Klein-Replit-IDE/public/style.css"},{"selector":".agent-input","css":"border-top:1px solid var(--border);padding:8px;display:flex;gap:6px","from":"d1df89a0-Klein-Replit-IDE-v0.1.0/Klein-Replit-IDE/public/style.css"},{"selector":".terminal-tabs","css":"height:32px;border-bottom:1px solid var(--border);display:flex;align-items:center;background:#101215","from":"d1df89a0-Klein-Replit-IDE-v0.1.0/Klein-Replit-IDE/public/style.css"},{"selector":".term-view.active","css":"display:flex;flex-direction:column","from":"d1df89a0-Klein-Replit-IDE-v0.1.0/Klein-Replit-IDE/public/style.css"},{"selector":".terminal-input","css":"height:35px;display:flex;align-items:center;gap:7px;padding:0 10px;border-top:1px solid #1d2024;background:#0c0e0f;color:var(--green2);font:11px ui-monospace,monospace","from":"d1df89a0-Klein-Replit-IDE-v0.1.0/Klein-Replit-IDE/public/style.css"},{"selector":".file-tree","css":"display:flex;gap:5px;overflow-x:auto;padding:6px","from":"d1df89a0-Klein-Replit-IDE-v0.1.0/Klein-Replit-IDE/public/style.css"},{"selector":".header","css":"display:flex;align-items:center;justify-content:space-between;padding:1rem 2rem;border-bottom:1px solid var(--border);position:sticky;top:0;background:rgba(10,10,15,.95);z-index:100","from":"0f637937-Synthia-Kimi-Focal-StateSpace-v1.3.10-preserve-and-repair/synthia137/paper-prime-v5.html"},{"selector":".logo","css":"display:flex;gap:.75rem;align-items:center","from":"0f637937-Synthia-Kimi-Focal-StateSpace-v1.3.10-preserve-and-repair/synthia137/paper-prime-v5.html"},{"selector":".logo-icon","css":"width:36px;height:36px;border-radius:8px;background:linear-gradient(135deg,var(--accent),var(--accent2));display:grid;place-items:center","from":"0f637937-Synthia-Kimi-Focal-StateSpace-v1.3.10-preserve-and-repair/synthia137/paper-prime-v5.html"},{"selector":".main","css":"display:grid;grid-template-columns:340px 1fr 300px;min-height:calc(100vh - 65px)","from":"0f637937-Synthia-Kimi-Focal-StateSpace-v1.3.10-preserve-and-repair/synthia137/paper-prime-v5.html"},{"selector":"aside","css":"padding:1.5rem;display:flex;flex-direction:column;gap:1.5rem;overflow:auto","from":"0f637937-Synthia-Kimi-Focal-StateSpace-v1.3.10-preserve-and-repair/synthia137/paper-prime-v5.html"},{"selector":".file-tree-item,.analysis-item","css":"display:flex;gap:.5rem;padding:.35rem 0","from":"0f637937-Synthia-Kimi-Focal-StateSpace-v1.3.10-preserve-and-repair/synthia137/paper-prime-v5.html"},{"selector":".action-row","css":"display:flex;gap:.5rem;flex-wrap:wrap","from":"0f637937-Synthia-Kimi-Focal-StateSpace-v1.3.10-preserve-and-repair/synthia137/paper-prime-v5.html"},{"selector":".paper-header","css":"padding:1.25rem 1.5rem;border-bottom:1px solid var(--border);display:flex;justify-content:space-between","from":"0f637937-Synthia-Kimi-Focal-StateSpace-v1.3.10-preserve-and-repair/synthia137/paper-prime-v5.html"},{"selector":".stats-grid","css":"display:grid;grid-template-columns:repeat(auto-fit,minmax(120px,1fr));gap:.75rem","from":"0f637937-Synthia-Kimi-Focal-StateSpace-v1.3.10-preserve-and-repair/synthia137/paper-prime-v5.html"},{"selector":".empty-state","css":"min-height:400px;display:grid;place-items:center;text-align:center;padding:2rem","from":"0f637937-Synthia-Kimi-Focal-StateSpace-v1.3.10-preserve-and-repair/synthia137/paper-prime-v5.html"},{"selector":"nav","css":"display:flex;gap:8px;overflow:auto;padding:10px 0 0","from":"891fa752-Synthia-Emergent-StateSpace-v0.3.0/Synthia-Emergent-StateSpace-v0.3.0/app/index.html"},{"selector":".row","css":"display:flex;gap:8px;align-items:center","from":"891fa752-Synthia-Emergent-StateSpace-v0.3.0/Synthia-Emergent-StateSpace-v0.3.0/app/index.html"},{"selector":".library-grid","css":"display:grid;grid-template-columns:1fr;gap:10px","from":"891fa752-Synthia-Emergent-StateSpace-v0.3.0/Synthia-Emergent-StateSpace-v0.3.0/app/index.html"},{"selector":"#toolbar","css":"position:sticky;top:0;z-index:5;display:flex;gap:6px;flex-wrap:wrap;padding:8px;background:var(--panel);border-bottom:1px solid var(--edge)","from":"891fa752-Synthia-Emergent-StateSpace-v0.3.0/Synthia-Emergent-StateSpace-v0.3.0/visual/state_editor.html"},{"selector":".grid","css":"display: grid; grid-template-columns: repeat(8, 1fr); gap: 3px;","from":"e41d9c33-cynthia-state-space_1/sentence-space.html"},{"selector":".cell","css":"aspect-ratio: 1; background: var(--panel); border: 1px solid var(--line); font: 600 10px/1 ui-sans-serif, system-ui; color: var(--mute); display: flex; align-items: center; justify-content: center; cursor: pointer;","from":"e41d9c33-cynthia-state-space_1/sentence-space.html"},{"selector":".row","css":"display: flex; flex-wrap: wrap; gap: 8px; margin: 12px 0;","from":"e41d9c33-cynthia-state-space_1/sentence-space.html"},{"selector":"label","css":"font-size: .75rem; color: var(--mute); display: flex; flex-direction: column; gap: 4px;","from":"e41d9c33-cynthia-state-space_1/sentence-space.html"},{"selector":".dims","css":"display: flex; flex-wrap: wrap; gap: 6px; margin-bottom: 10px;","from":"e41d9c33-cynthia-state-space_1/state-space.html"},{"selector":".cell","css":"aspect-ratio: 1; background: var(--panel); border: 1px solid var(--line); color: var(--mute); font: 600 10px/1 ui-sans-serif, system-ui; display: flex; align-items: center; justify-content: center; cursor: pointer;","from":"e41d9c33-cynthia-state-space_1/state-space.html"},{"selector":".row","css":"display: flex; flex-wrap: wrap; gap: 8px; margin: 10px 0; align-items: end;","from":"e41d9c33-cynthia-state-space_1/state-space.html"},{"selector":"label","css":"font-size: .72rem; color: var(--mute); display: flex; flex-direction: column; gap: 4px;","from":"e41d9c33-cynthia-state-space_1/state-space.html"},{"selector":".hrow","css":"display:flex;justify-content:space-between;align-items:center;max-width:1800px;margin:0 auto;","from":"ea86abad-nested-state-deploy/index.html"},{"selector":".stats","css":"display:flex;gap:1.5rem;font-family:monospace;font-size:.6rem;","from":"ea86abad-nested-state-deploy/index.html"},{"selector":".wrap","css":"max-width:1800px;margin:0 auto;padding:.75rem;display:grid;grid-template-columns:260px 1fr 300px;gap:.75rem;","from":"ea86abad-nested-state-deploy/index.html"},{"selector":".pos-list","css":"display:flex;flex-direction:column;gap:.2rem;","from":"ea86abad-nested-state-deploy/index.html"},{"selector":".pos-item","css":"padding:.4rem .6rem;background:rgba(30,30,45,0.5);border:1px solid rgba(100,100,150,0.15);border-radius:5px;cursor:pointer;display:flex;justify-content:space-between;align-items:center;font-size:.7rem;transition:all .2s;","from":"ea86abad-nested-state-deploy/index.html"},{"selector":".nlh","css":"display:flex;justify-content:space-between;font-weight:600;margin-bottom:.2rem;","from":"ea86abad-nested-state-deploy/index.html"},{"selector":".bsgrid","css":"display:grid;grid-template-columns:repeat(5,1fr);gap:.2rem;margin-top:.3rem;","from":"ea86abad-nested-state-deploy/index.html"},{"selector":".om","css":"display:flex;justify-content:space-between;margin-bottom:.2rem;","from":"ea86abad-nested-state-deploy/index.html"},{"selector":".owrow","css":"display:flex;justify-content:space-between;margin-bottom:.15rem;","from":"ea86abad-nested-state-deploy/index.html"},{"selector":".ctrls","css":"margin-top:.75rem;display:grid;grid-template-columns:repeat(auto-fit,minmax(160px,1fr));gap:.6rem;","from":"ea86abad-nested-state-deploy/index.html"},{"selector":".stats","css":"display: grid; grid-template-columns: repeat(2, 1fr); gap: 0.4rem;","from":"ea86abad-nested-state-deploy/index.html"},{"selector":".app","css":"display:grid;grid-template-columns:340px 1fr 410px;grid-template-rows:64px 1fr 76px;height:100vh","from":"loose/c36ac315-visible_state_morph_full_zip_cascade_runtime.html"},{"selector":"header","css":"grid-column:1/4;border-bottom:1px solid var(--line);display:flex;align-items:center;gap:9px;padding:0 14px;background:rgba(4,4,14,.78);backdrop-filter:blur(18px)","from":"loose/c36ac315-visible_state_morph_full_zip_cascade_runtime.html"},{"selector":".drop","css":"border:1.5px dashed rgba(182,108,255,.58);border-radius:22px;padding:18px;background:rgba(255,255,255,.035);min-height:132px;display:grid;place-items:center;text-align:center;color:var(--muted)","from":"loose/c36ac315-visible_state_morph_full_zip_cascade_runtime.html"},{"selector":".grid","css":"display:grid;grid-template-columns:repeat(auto-fill,minmax(300px,1fr));gap:14px","from":"loose/c36ac315-visible_state_morph_full_zip_cascade_runtime.html"},{"selector":".nodegrid","css":"display:grid;grid-template-columns:repeat(8,1fr);gap:5px;max-height:190px;overflow:auto;padding:3px","from":"loose/c36ac315-visible_state_morph_full_zip_cascade_runtime.html"},{"selector":".faceNode","css":"aspect-ratio:1;border-radius:8px;border:1px solid rgba(255,255,255,.08);background:rgba(255,255,255,.035);display:grid;place-items:center;font-size:9px;color:var(--muted)","from":"loose/c36ac315-visible_state_morph_full_zip_cascade_runtime.html"},{"selector":".top","css":"display:flex;justify-content:space-between;gap:10px","from":"loose/c36ac315-visible_state_morph_full_zip_cascade_runtime.html"},{"selector":".phase","css":"display:flex;gap:6px;flex-wrap:wrap;margin-top:10px","from":"loose/c36ac315-visible_state_morph_full_zip_cascade_runtime.html"},{"selector":".tray","css":"grid-column:1/4;border-top:1px solid var(--line);display:flex;align-items:center;gap:10px;padding:8px 14px;color:var(--muted);font-size:12px;background:rgba(4,4,14,.82);overflow:auto","from":"loose/c36ac315-visible_state_morph_full_zip_cascade_runtime.html"},{"selector":".trayIcon","css":"min-width:62px;height:56px;border:1px solid var(--line);border-radius:14px;background:rgba(255,255,255,.07);display:grid;place-items:center;cursor:pointer;color:white;text-align:center;font-size:10px;padding:4px","from":"loose/c36ac315-visible_state_morph_full_zip_cascade_runtime.html"},{"selector":".winbar","css":"display:flex;align-items:center;justify-content:space-between;gap:10px;padding:10px 12px;border-bottom:1px solid var(--line);background:rgba(255,255,255,.06)","from":"loose/c36ac315-visible_state_morph_full_zip_cascade_runtime.html"},{"selector":"#app","css":"position: relative; z-index: 10; width: 100%; height: 100%; display: flex; flex-direction: column;","from":"70947370-Content_Aware_Orchestrator_Development/Content Aware Orchestrator Development/kiosk/public/index.html"},{"selector":"/* Header */ .header","css":"flex-shrink: 0; padding: 12px 16px; border-bottom: 1px solid var(--border); background: rgba(7,7,12,0.92); backdrop-filter: blur(20px); display: flex; align-items: center; justify-content: space-between; gap: 12px;","from":"70947370-Content_Aware_Orchestrator_Development/Content Aware Orchestrator Development/kiosk/public/index.html"},{"selector":".header-brand","css":"display: flex; align-items: center; gap: 10px;","from":"70947370-Content_Aware_Orchestrator_Development/Content Aware Orchestrator Development/kiosk/public/index.html"},{"selector":".logo","css":"width: 36px; height: 36px; border-radius: 8px; background: linear-gradient(135deg, var(--accent), var(--accent3)); display: flex; align-items: center; justify-content: center; font-weight: 900; font-size: 14px; color: #fff; box-shadow: 0 0 16px rgba(0,212,255,0.25); flex-shrink: 0;","from":"70947370-Content_Aware_Orchestrator_Development/Content Aware Orchestrator Development/kiosk/public/index.html"},{"selector":".header-actions","css":"display: flex; gap: 6px; align-items: center;","from":"70947370-Content_Aware_Orchestrator_Development/Content Aware Orchestrator Development/kiosk/public/index.html"},{"selector":".btn-icon","css":"width: 36px; height: 36px; border-radius: 8px; border: 1px solid var(--border); background: var(--panel); color: var(--text); display: flex; align-items: center; justify-content: center; font-size: 16px; cursor: pointer; transition: all 0.2s; flex-shrink: 0;","from":"70947370-Content_Aware_Orchestrator_Development/Content Aware Orchestrator Development/kiosk/public/index.html"},{"selector":"/* Tab bar */ .tab-bar","css":"flex-shrink: 0; display: flex; border-bottom: 1px solid var(--border); background: rgba(7,7,12,0.95); overflow-x: auto; scrollbar-width: none; -webkit-overflow-scrolling: touch;","from":"70947370-Content_Aware_Orchestrator_Development/Content Aware Orchestrator Development/kiosk/public/index.html"},{"selector":"/* Presets */ .preset-grid","css":"display: grid; grid-template-columns: repeat(2, 1fr); gap: 10px; margin-bottom: 16px;","from":"70947370-Content_Aware_Orchestrator_Development/Content Aware Orchestrator Development/kiosk/public/index.html"},{"selector":".section-title","css":"font-size: 11px; text-transform: uppercase; letter-spacing: 1.5px; color: var(--dim); margin: 16px 0 10px 4px; display: flex; align-items: center; gap: 8px;","from":"70947370-Content_Aware_Orchestrator_Development/Content Aware Orchestrator Development/kiosk/public/index.html"},{"selector":"/* Component cards */ .comp-list","css":"display: flex; flex-direction: column; gap: 8px;","from":"70947370-Content_Aware_Orchestrator_Development/Content Aware Orchestrator Development/kiosk/public/index.html"},{"selector":".comp-card.installed::after","css":"content: '✓'; position: absolute; top: 10px; right: 10px; width: 20px; height: 20px; border-radius: 50%; background: var(--success); color: var(--bg); font-size: 11px; font-weight: 700; display: flex; align-items: center; justify-content: center;","from":"70947370-Content_Aware_Orchestrator_Development/Content Aware Orchestrator Development/kiosk/public/index.html"},{"selector":".comp-header","css":"display: flex; align-items: center; justify-content: space-between; margin-bottom: 6px;","from":"70947370-Content_Aware_Orchestrator_Development/Content Aware Orchestrator Development/kiosk/public/index.html"},{"selector":".comp-meta","css":"display: flex; gap: 12px; font-size: 10px; color: var(--dim);","from":"70947370-Content_Aware_Orchestrator_Development/Content Aware Orchestrator Development/kiosk/public/index.html"},{"selector":".comp-meta span","css":"display: flex; align-items: center; gap: 4px;","from":"70947370-Content_Aware_Orchestrator_Development/Content Aware Orchestrator Development/kiosk/public/index.html"},{"selector":"/* Assembly slots */ .slot-grid","css":"display: flex; flex-direction: column; gap: 10px;","from":"70947370-Content_Aware_Orchestrator_Development/Content Aware Orchestrator Development/kiosk/public/index.html"},{"selector":".slot-label","css":"font-size: 10px; text-transform: uppercase; letter-spacing: 1.5px; color: var(--dim); margin-bottom: 8px; display: flex; align-items: center; gap: 6px;","from":"70947370-Content_Aware_Orchestrator_Development/Content Aware Orchestrator Development/kiosk/public/index.html"},{"selector":".slot-empty","css":"display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 6px; padding: 16px 0; color: var(--dim);","from":"70947370-Content_Aware_Orchestrator_Development/Content Aware Orchestrator Development/kiosk/public/index.html"},{"selector":".slot-occupied-header","css":"display: flex; justify-content: space-between; align-items: center; margin-bottom: 10px;","from":"70947370-Content_Aware_Orchestrator_Development/Content Aware Orchestrator Development/kiosk/public/index.html"},{"selector":".slot-remove","css":"width: 28px; height: 28px; border-radius: 6px; border: 1px solid var(--error); background: transparent; color: var(--error); display: flex; align-items: center; justify-content: center; font-size: 12px; cursor: pointer; transition: all 0.2s;","from":"70947370-Content_Aware_Orchestrator_Development/Content Aware Orchestrator Development/kiosk/public/index.html"},{"selector":".slot-config","css":"display: flex; flex-direction: column; gap: 8px;","from":"70947370-Content_Aware_Orchestrator_Development/Content Aware Orchestrator Development/kiosk/public/index.html"},{"selector":".config-row","css":"display: flex; align-items: center; gap: 8px;","from":"70947370-Content_Aware_Orchestrator_Development/Content Aware Orchestrator Development/kiosk/public/index.html"},{"selector":".pipeline-header","css":"display: flex; justify-content: space-between; align-items: center; margin-bottom: 10px;","from":"70947370-Content_Aware_Orchestrator_Development/Content Aware Orchestrator Development/kiosk/public/index.html"},{"selector":".pipeline-flow","css":"display: flex; align-items: center; gap: 4px; overflow-x: auto; scrollbar-width: none; padding-bottom: 4px;","from":"70947370-Content_Aware_Orchestrator_Development/Content Aware Orchestrator Development/kiosk/public/index.html"},{"selector":".p-node","css":"flex-shrink: 0; padding: 6px 10px; border-radius: 6px; border: 1px solid var(--border); background: var(--panel); font-size: 10px; display: flex; align-items: center; gap: 4px; transition: all 0.3s; white-space: nowrap;","from":"70947370-Content_Aware_Orchestrator_Development/Content Aware Orchestrator Development/kiosk/public/index.html"},{"selector":"/* Action bar */ .action-bar","css":"flex-shrink: 0; padding: 12px 16px 20px; border-top: 1px solid var(--border); background: rgba(7,7,12,0.95); display: flex; gap: 10px;","from":"70947370-Content_Aware_Orchestrator_Development/Content Aware Orchestrator Development/kiosk/public/index.html"},{"selector":".btn","css":"flex: 1; padding: 14px; border-radius: 10px; border: 1px solid var(--border); background: var(--panel); color: var(--text); font-family: inherit; font-size: 13px; font-weight: 600; cursor: pointer; transition: all 0.2s; display: flex; align-items: center; justify-content: center; gap: 6px;","from":"70947370-Content_Aware_Orchestrator_Development/Content Aware Orchestrator Development/kiosk/public/index.html"},{"selector":"/* CHAT VIEW */ .chat-container","css":"display: flex; flex-direction: column; height: 100%;","from":"70947370-Content_Aware_Orchestrator_Development/Content Aware Orchestrator Development/kiosk/public/index.html"},{"selector":".chat-messages","css":"flex: 1; overflow-y: auto; padding: 12px; display: flex; flex-direction: column; gap: 10px;","from":"70947370-Content_Aware_Orchestrator_Development/Content Aware Orchestrator Development/kiosk/public/index.html"},{"selector":".chat-msg","css":"display: flex; gap: 10px; max-width: 85%; animation: msgIn 0.2s ease;","from":"70947370-Content_Aware_Orchestrator_Development/Content Aware Orchestrator Development/kiosk/public/index.html"},{"selector":".chat-avatar","css":"width: 32px; height: 32px; border-radius: 8px; display: flex; align-items: center; justify-content: center; font-size: 14px; flex-shrink: 0;","from":"70947370-Content_Aware_Orchestrator_Development/Content Aware Orchestrator Development/kiosk/public/index.html"},{"selector":".chat-input-area","css":"flex-shrink: 0; padding: 12px 16px; border-top: 1px solid var(--border); background: rgba(7,7,12,0.95); display: flex; gap: 10px;","from":"70947370-Content_Aware_Orchestrator_Development/Content Aware Orchestrator Development/kiosk/public/index.html"},{"selector":".chat-send","css":"width: 44px; height: 44px; border-radius: 10px; border: none; background: linear-gradient(135deg, var(--accent), var(--accent3)); color: #fff; font-size: 18px; display: flex; align-items: center; justify-content: center; cursor: pointer; flex-shrink: 0;","from":"70947370-Content_Aware_Orchestrator_Development/Content Aware Orchestrator Development/kiosk/public/index.html"},{"selector":".chat-typing","css":"align-self: flex-start; padding: 8px 14px; background: var(--panel); border: 1px solid var(--border); border-radius: 12px; font-size: 12px; color: var(--dim); display: flex; align-items: center; gap: 6px; animation: msgIn 0.2s ease;","from":"70947370-Content_Aware_Orchestrator_Development/Content Aware Orchestrator Development/kiosk/public/index.html"},{"selector":".typing-dots","css":"display: flex; gap: 3px;","from":"70947370-Content_Aware_Orchestrator_Development/Content Aware Orchestrator Development/kiosk/public/index.html"},{"selector":"/* Suggestions */ .chat-suggestions","css":"display: flex; gap: 6px; overflow-x: auto; padding: 0 12px 8px; scrollbar-width: none;","from":"70947370-Content_Aware_Orchestrator_Development/Content Aware Orchestrator Development/kiosk/public/index.html"},{"selector":".console-panel","css":"position: fixed; bottom: 0; left: 0; right: 0; z-index: 51; background: var(--panel); border-top: 1px solid var(--border); border-radius: 16px 16px 0 0; max-height: 70vh; display: flex; flex-direction: column; transform: translateY(100%); transition: transform 0.3s cubic-bezier(0.4,0,0.2,1);","from":"70947370-Content_Aware_Orchestrator_Development/Content Aware Orchestrator Development/kiosk/public/index.html"},{"selector":".console-header","css":"padding: 14px 16px; border-bottom: 1px solid var(--border); display: flex; justify-content: space-between; align-items: center; flex-shrink: 0;","from":"70947370-Content_Aware_Orchestrator_Development/Content Aware Orchestrator Development/kiosk/public/index.html"},{"selector":".console-close","css":"width: 32px; height: 32px; border-radius: 8px; border: 1px solid var(--border); background: var(--bg); color: var(--dim); display: flex; align-items: center; justify-content: center; font-size: 16px; cursor: pointer;","from":"70947370-Content_Aware_Orchestrator_Development/Content Aware Orchestrator Development/kiosk/public/index.html"},{"selector":".deploy-overlay.active","css":"display: flex;","from":"70947370-Content_Aware_Orchestrator_Development/Content Aware Orchestrator Development/kiosk/public/index.html"},{"selector":".modal","css":"background: var(--panel); border: 1px solid var(--border); border-radius: 16px; width: 100%; max-width: 480px; max-height: 70vh; overflow: hidden; display: flex; flex-direction: column; box-shadow: 0 20px 60px var(--shadow);","from":"70947370-Content_Aware_Orchestrator_Development/Content Aware Orchestrator Development/kiosk/public/index.html"},{"selector":".modal-footer","css":"padding: 14px 20px; border-top: 1px solid var(--border); display: flex; gap: 10px; flex-shrink: 0;","from":"70947370-Content_Aware_Orchestrator_Development/Content Aware Orchestrator Development/kiosk/public/index.html"},{"selector":"/* Toast */ .toast-container","css":"position: fixed; top: 70px; left: 50%; transform: translateX(-50%); z-index: 200; display: flex; flex-direction: column; gap: 8px; pointer-events: none; width: 90%; max-width: 400px;","from":"70947370-Content_Aware_Orchestrator_Development/Content Aware Orchestrator Development/kiosk/public/index.html"},{"selector":".toast","css":"padding: 12px 16px; border-radius: 10px; background: var(--surface); border: 1px solid var(--border); color: var(--text); font-size: 13px; box-shadow: 0 8px 32px var(--shadow); animation: toastIn 0.3s ease, toastOut 0.3s ease 2.7s forwards; pointer-events: auto; display: flex; align-items: center; gap: 10px;","from":"70947370-Content_Aware_Orchestrator_Development/Content Aware Orchestrator Development/kiosk/public/index.html"},{"selector":".slot-grid","css":"display: grid; grid-template-columns: repeat(2, 1fr);","from":"70947370-Content_Aware_Orchestrator_Development/Content Aware Orchestrator Development/kiosk/public/index.html"},{"selector":"body","css":"margin:0;background:var(--bg);color:var(--fg);font:14px system-ui,sans-serif;display:flex;flex-direction:column;height:100vh","from":"bb856a80-Codex3-2c0aaf89106cebd0acc0ccffaa7d0edd991a8504/Codex3-2c0aaf89106cebd0acc0ccffaa7d0edd991a8504/synthia-dual-swarm/ui/dual-swarm.html"},{"selector":"header","css":"display:flex;flex-wrap:wrap;gap:8px;align-items:end;padding:10px;border-bottom:1px solid var(--line)","from":"bb856a80-Codex3-2c0aaf89106cebd0acc0ccffaa7d0edd991a8504/Codex3-2c0aaf89106cebd0acc0ccffaa7d0edd991a8504/synthia-dual-swarm/ui/dual-swarm.html"},{"selector":"fieldset","css":"border:1px solid var(--line);border-radius:8px;padding:6px 8px;display:flex;gap:6px;align-items:end;margin:0","from":"bb856a80-Codex3-2c0aaf89106cebd0acc0ccffaa7d0edd991a8504/Codex3-2c0aaf89106cebd0acc0ccffaa7d0edd991a8504/synthia-dual-swarm/ui/dual-swarm.html"},{"selector":"label","css":"display:flex;flex-direction:column;font-size:11px;color:var(--mut)","from":"bb856a80-Codex3-2c0aaf89106cebd0acc0ccffaa7d0edd991a8504/Codex3-2c0aaf89106cebd0acc0ccffaa7d0edd991a8504/synthia-dual-swarm/ui/dual-swarm.html"},{"selector":"main","css":"flex:1;display:flex;min-height:0","from":"bb856a80-Codex3-2c0aaf89106cebd0acc0ccffaa7d0edd991a8504/Codex3-2c0aaf89106cebd0acc0ccffaa7d0edd991a8504/synthia-dual-swarm/ui/dual-swarm.html"},{"selector":"body","css":"margin:0;background:var(--bg);color:var(--fg);font:14px system-ui,sans-serif;height:100vh;display:flex;flex-direction:column","from":"bb856a80-Codex3-2c0aaf89106cebd0acc0ccffaa7d0edd991a8504/Codex3-2c0aaf89106cebd0acc0ccffaa7d0edd991a8504/synthia-dual-swarm/ui/file-swarm.html"},{"selector":"header","css":"display:flex;gap:8px;align-items:center;padding:8px 10px;border-bottom:1px solid var(--line);flex-wrap:wrap","from":"bb856a80-Codex3-2c0aaf89106cebd0acc0ccffaa7d0edd991a8504/Codex3-2c0aaf89106cebd0acc0ccffaa7d0edd991a8504/synthia-dual-swarm/ui/file-swarm.html"},{"selector":"main","css":"flex:1;display:flex;min-height:0;position:relative","from":"bb856a80-Codex3-2c0aaf89106cebd0acc0ccffaa7d0edd991a8504/Codex3-2c0aaf89106cebd0acc0ccffaa7d0edd991a8504/synthia-dual-swarm/ui/file-swarm.html"},{"selector":"#drop","css":"position:absolute;inset:0;display:flex;align-items:center;justify-content:center;flex-direction:column;gap:8px;color:var(--mut);pointer-events:none;font-size:16px;text-align:center;padding:20px","from":"bb856a80-Codex3-2c0aaf89106cebd0acc0ccffaa7d0edd991a8504/Codex3-2c0aaf89106cebd0acc0ccffaa7d0edd991a8504/synthia-dual-swarm/ui/file-swarm.html"},{"selector":"header","css":"height:76px;padding:0 30px;display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid var(--line)","from":"bb856a80-Codex3-2c0aaf89106cebd0acc0ccffaa7d0edd991a8504/Codex3-2c0aaf89106cebd0acc0ccffaa7d0edd991a8504/synthia-dual-swarm/ui/style.css"},{"selector":".brand","css":"display:flex;align-items:center;gap:10px;text-decoration:none;color:var(--text);font-size:25px;letter-spacing:-1px;font-weight:500","from":"bb856a80-Codex3-2c0aaf89106cebd0acc0ccffaa7d0edd991a8504/Codex3-2c0aaf89106cebd0acc0ccffaa7d0edd991a8504/synthia-dual-swarm/ui/style.css"},{"selector":".header-actions","css":"display:flex;gap:8px","from":"bb856a80-Codex3-2c0aaf89106cebd0acc0ccffaa7d0edd991a8504/Codex3-2c0aaf89106cebd0acc0ccffaa7d0edd991a8504/synthia-dual-swarm/ui/style.css"},{"selector":"main","css":"display:grid;grid-template-columns:245px minmax(360px,1fr) 270px;min-height:740px","from":"bb856a80-Codex3-2c0aaf89106cebd0acc0ccffaa7d0edd991a8504/Codex3-2c0aaf89106cebd0acc0ccffaa7d0edd991a8504/synthia-dual-swarm/ui/style.css"},{"selector":".primary","css":"width:100%;background:var(--mint);border-color:var(--mint);color:#112c28;font-size:12px;margin-top:15px;padding:11px;display:flex;justify-content:space-between","from":"bb856a80-Codex3-2c0aaf89106cebd0acc0ccffaa7d0edd991a8504/Codex3-2c0aaf89106cebd0acc0ccffaa7d0edd991a8504/synthia-dual-swarm/ui/style.css"},{"selector":".companion-note","css":"display:flex;gap:10px;margin:27px 0;padding:18px 0;border-top:1px solid var(--line);border-bottom:1px solid var(--line)","from":"bb856a80-Codex3-2c0aaf89106cebd0acc0ccffaa7d0edd991a8504/Codex3-2c0aaf89106cebd0acc0ccffaa7d0edd991a8504/synthia-dual-swarm/ui/style.css"},{"selector":".path strong","css":"font-size:12px;font-weight:500;display:flex;align-items:center;justify-content:space-between","from":"bb856a80-Codex3-2c0aaf89106cebd0acc0ccffaa7d0edd991a8504/Codex3-2c0aaf89106cebd0acc0ccffaa7d0edd991a8504/synthia-dual-swarm/ui/style.css"},{"selector":".workspace","css":"min-width:0;display:flex;flex-direction:column;background:#0d1720","from":"bb856a80-Codex3-2c0aaf89106cebd0acc0ccffaa7d0edd991a8504/Codex3-2c0aaf89106cebd0acc0ccffaa7d0edd991a8504/synthia-dual-swarm/ui/style.css"},{"selector":".view-toolbar","css":"display:flex;justify-content:space-between;align-items:center;height:60px;padding:0 18px;border-bottom:1px solid var(--line);background:var(--bg)","from":"bb856a80-Codex3-2c0aaf89106cebd0acc0ccffaa7d0edd991a8504/Codex3-2c0aaf89106cebd0acc0ccffaa7d0edd991a8504/synthia-dual-swarm/ui/style.css"},{"selector":".tabs","css":"display:flex;gap:4px","from":"bb856a80-Codex3-2c0aaf89106cebd0acc0ccffaa7d0edd991a8504/Codex3-2c0aaf89106cebd0acc0ccffaa7d0edd991a8504/synthia-dual-swarm/ui/style.css"},{"selector":".view-controls","css":"display:flex;gap:6px","from":"bb856a80-Codex3-2c0aaf89106cebd0acc0ccffaa7d0edd991a8504/Codex3-2c0aaf89106cebd0acc0ccffaa7d0edd991a8504/synthia-dual-swarm/ui/style.css"},{"selector":"#activity-controls","css":"display:flex;gap:7px;flex-wrap:wrap;margin-top:12px","from":"bb856a80-Codex3-2c0aaf89106cebd0acc0ccffaa7d0edd991a8504/Codex3-2c0aaf89106cebd0acc0ccffaa7d0edd991a8504/synthia-dual-swarm/ui/style.css"},{"selector":".world-footer","css":"display:flex;justify-content:space-between;gap:10px;padding:11px 20px;border-top:1px solid var(--line);color:#778d90;font-size:9px;background:var(--bg)","from":"bb856a80-Codex3-2c0aaf89106cebd0acc0ccffaa7d0edd991a8504/Codex3-2c0aaf89106cebd0acc0ccffaa7d0edd991a8504/synthia-dual-swarm/ui/style.css"},{"selector":".inspector-tabs","css":"display:flex;border-bottom:1px solid var(--line);margin:21px 0 19px;gap:10px","from":"bb856a80-Codex3-2c0aaf89106cebd0acc0ccffaa7d0edd991a8504/Codex3-2c0aaf89106cebd0acc0ccffaa7d0edd991a8504/synthia-dual-swarm/ui/style.css"},{"selector":".dimension-head","css":"display:flex;align-items:center;justify-content:space-between;font-size:11px","from":"bb856a80-Codex3-2c0aaf89106cebd0acc0ccffaa7d0edd991a8504/Codex3-2c0aaf89106cebd0acc0ccffaa7d0edd991a8504/synthia-dual-swarm/ui/style.css"},{"selector":".line-controls","css":"display:flex;gap:7px;align-items:center;margin:12px 0","from":"bb856a80-Codex3-2c0aaf89106cebd0acc0ccffaa7d0edd991a8504/Codex3-2c0aaf89106cebd0acc0ccffaa7d0edd991a8504/synthia-dual-swarm/ui/style.css"},{"selector":"#hexagram","css":"display:flex;flex-direction:column-reverse;gap:4px;width:48px;margin:15px 0","from":"bb856a80-Codex3-2c0aaf89106cebd0acc0ccffaa7d0edd991a8504/Codex3-2c0aaf89106cebd0acc0ccffaa7d0edd991a8504/synthia-dual-swarm/ui/style.css"},{"selector":"#hexagram .yao","css":"display:flex;justify-content:space-between;gap:6px;height:4px","from":"bb856a80-Codex3-2c0aaf89106cebd0acc0ccffaa7d0edd991a8504/Codex3-2c0aaf89106cebd0acc0ccffaa7d0edd991a8504/synthia-dual-swarm/ui/style.css"},{"selector":"summary","css":"display:flex;justify-content:space-between;cursor:pointer;padding:16px 0;font-size:12px;color:#c8d6d0","from":"bb856a80-Codex3-2c0aaf89106cebd0acc0ccffaa7d0edd991a8504/Codex3-2c0aaf89106cebd0acc0ccffaa7d0edd991a8504/synthia-dual-swarm/ui/style.css"},{"selector":".replay-bar","css":"display:flex;align-items:center;gap:14px;flex-wrap:wrap;padding:7px 0","from":"bb856a80-Codex3-2c0aaf89106cebd0acc0ccffaa7d0edd991a8504/Codex3-2c0aaf89106cebd0acc0ccffaa7d0edd991a8504/synthia-dual-swarm/ui/style.css"},{"selector":"#events li","css":"display:grid;grid-template-columns:45px 160px 1fr;gap:12px;padding:7px 0;border-bottom:1px solid #21343d;font-size:11px","from":"bb856a80-Codex3-2c0aaf89106cebd0acc0ccffaa7d0edd991a8504/Codex3-2c0aaf89106cebd0acc0ccffaa7d0edd991a8504/synthia-dual-swarm/ui/style.css"},{"selector":".inspector #dimensions","css":"display:grid;grid-template-columns:repeat(5,1fr);gap:20px","from":"bb856a80-Codex3-2c0aaf89106cebd0acc0ccffaa7d0edd991a8504/Codex3-2c0aaf89106cebd0acc0ccffaa7d0edd991a8504/synthia-dual-swarm/ui/style.css"},{"selector":".frame-lenses","css":"display:flex;gap:4px;flex-wrap:wrap;margin-bottom:10px","from":"bb856a80-Codex3-2c0aaf89106cebd0acc0ccffaa7d0edd991a8504/Codex3-2c0aaf89106cebd0acc0ccffaa7d0edd991a8504/synthia-dual-swarm/ui/style.css"},{"selector":".field-dimensions,.field-actions","css":"display:flex;gap:7px;flex-wrap:wrap","from":"bb856a80-Codex3-2c0aaf89106cebd0acc0ccffaa7d0edd991a8504/Codex3-2c0aaf89106cebd0acc0ccffaa7d0edd991a8504/synthia-dual-swarm/ui/style.css"},{"selector":"#experience-request","css":"display:flex;align-items:center;gap:10px;padding:9px 24px;background:#13232c;border-top:1px solid var(--line);flex:none","from":"bb856a80-Codex3-2c0aaf89106cebd0acc0ccffaa7d0edd991a8504/Codex3-2c0aaf89106cebd0acc0ccffaa7d0edd991a8504/synthia-dual-swarm/ui/style.css"},{"selector":"#field-edges label","css":"font-size:10px;display:flex;gap:5px;align-items:center","from":"bb856a80-Codex3-2c0aaf89106cebd0acc0ccffaa7d0edd991a8504/Codex3-2c0aaf89106cebd0acc0ccffaa7d0edd991a8504/synthia-dual-swarm/ui/style.css"},{"selector":"#bar","css":"position:fixed;top:0;left:0;right:0;display:flex;gap:8px;flex-wrap:wrap;align-items:center;padding:6px;background:#0d0d12cc;z-index:2","from":"bb856a80-Codex3-2c0aaf89106cebd0acc0ccffaa7d0edd991a8504/Codex3-2c0aaf89106cebd0acc0ccffaa7d0edd991a8504/synthia-dual-swarm/ui/word-swarm.html"}],"motion":[{"name":"orbPulse","keyframes":"0%, 100% { transform: translate(-50%, -50%) scale(1); } 50% { transform: translate(-50%, -50%) scale(1.05); }","from":"29e93b25-Kimi_Agent_Automated_Server_Setup/stellar-nexus-v3.html"},{"name":"ripple","keyframes":"0% { transform: scale(1); opacity: 1; } 100% { transform: scale(1.5); opacity: 0; }","from":"29e93b25-Kimi_Agent_Automated_Server_Setup/stellar-nexus-v3.html"},{"name":"shimmer","keyframes":"0% { transform: translateX(-100%); } 100% { transform: translateX(100%); }","from":"29e93b25-Kimi_Agent_Automated_Server_Setup/stellar-nexus-v3.html"},{"name":"pulse","keyframes":"0%, 100% { opacity: 1; } 50% { opacity: 0.5; }","from":"29e93b25-Kimi_Agent_Automated_Server_Setup/stellar-nexus-v3.html"},{"name":"fadeIn","keyframes":"from { opacity: 0; transform: translateY(10px); } to { opacity: 1; transform: translateY(0); }","from":"29e93b25-Kimi_Agent_Automated_Server_Setup/stellar-nexus-v3.html"},{"selector":".glass-card","rule":"transition: all 0.3s ease","from":"29e93b25-Kimi_Agent_Automated_Server_Setup/stellar-nexus-v3.html"},{"selector":".nexus-orb","rule":"animation: orbPulse 4s ease-in-out infinite","from":"29e93b25-Kimi_Agent_Automated_Server_Setup/stellar-nexus-v3.html"},{"selector":".nexus-orb::before","rule":"animation: ripple 3s linear infinite","from":"29e93b25-Kimi_Agent_Automated_Server_Setup/stellar-nexus-v3.html"},{"selector":".satellite","rule":"transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1)","from":"29e93b25-Kimi_Agent_Automated_Server_Setup/stellar-nexus-v3.html"},{"selector":".btn","rule":"transition: all 0.2s","from":"29e93b25-Kimi_Agent_Automated_Server_Setup/stellar-nexus-v3.html"},{"selector":".nav-item","rule":"transition: all 0.2s","from":"29e93b25-Kimi_Agent_Automated_Server_Setup/stellar-nexus-v3.html"},{"selector":".task-item","rule":"transition: all 0.2s ease","from":"29e93b25-Kimi_Agent_Automated_Server_Setup/stellar-nexus-v3.html"},{"selector":".progress-fill","rule":"transition: width 0.3s ease","from":"29e93b25-Kimi_Agent_Automated_Server_Setup/stellar-nexus-v3.html"},{"selector":".progress-fill::after","rule":"animation: shimmer 2s infinite","from":"29e93b25-Kimi_Agent_Automated_Server_Setup/stellar-nexus-v3.html"},{"selector":".modal-overlay","rule":"transition: all 0.3s","from":"29e93b25-Kimi_Agent_Automated_Server_Setup/stellar-nexus-v3.html"},{"selector":".modal-content","rule":"transition: transform 0.3s cubic-bezier(0.16, 1, 0.3, 1)","from":"29e93b25-Kimi_Agent_Automated_Server_Setup/stellar-nexus-v3.html"},{"selector":".connection-dot.connected","rule":"animation: pulse 2s infinite","from":"29e93b25-Kimi_Agent_Automated_Server_Setup/stellar-nexus-v3.html"},{"selector":".connection-dot.connecting","rule":"animation: pulse 1s infinite","from":"29e93b25-Kimi_Agent_Automated_Server_Setup/stellar-nexus-v3.html"},{"selector":".animate-fade-in","rule":"animation: fadeIn 0.4s ease","from":"29e93b25-Kimi_Agent_Automated_Server_Setup/stellar-nexus-v3.html"},{"name":"aurora","keyframes":"0%, 100% { transform: translate(0, 0) scale(1); } 33% { transform: translate(30px, -30px) scale(1.1); } 66% { transform: translate(-20px, 20px) scale(0.9); }","from":"29e93b25-Kimi_Agent_Automated_Server_Setup/taskflow-mcp.html"},{"name":"pulse","keyframes":"0%, 100% { transform: scale(1); opacity: 1; } 50% { transform: scale(1.2); opacity: 0; }","from":"29e93b25-Kimi_Agent_Automated_Server_Setup/taskflow-mcp.html"},{"name":"shimmer","keyframes":"0% { transform: translateX(-100%); } 100% { transform: translateX(100%); }","from":"29e93b25-Kimi_Agent_Automated_Server_Setup/taskflow-mcp.html"},{"name":"slideUp","keyframes":"from { transform: translateY(100%); opacity: 0; } to { transform: translateY(0); opacity: 1; }","from":"29e93b25-Kimi_Agent_Automated_Server_Setup/taskflow-mcp.html"},{"selector":".aurora","rule":"animation: aurora 20s ease-in-out infinite","from":"29e93b25-Kimi_Agent_Automated_Server_Setup/taskflow-mcp.html"},{"selector":".pulse-ring::before","rule":"animation: pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite","from":"29e93b25-Kimi_Agent_Automated_Server_Setup/taskflow-mcp.html"},{"selector":".shimmer","rule":"animation: shimmer 2s infinite","from":"29e93b25-Kimi_Agent_Automated_Server_Setup/taskflow-mcp.html"},{"selector":".slide-up","rule":"animation: slideUp 0.3s cubic-bezier(0.16, 1, 0.3, 1)","from":"29e93b25-Kimi_Agent_Automated_Server_Setup/taskflow-mcp.html"},{"selector":".task-item","rule":"transition: all 0.2s ease","from":"29e93b25-Kimi_Agent_Automated_Server_Setup/taskflow-mcp.html"},{"selector":".badge-connecting","rule":"animation: pulse 2s infinite","from":"29e93b25-Kimi_Agent_Automated_Server_Setup/taskflow-mcp.html"},{"selector":".connection-dot.connecting","rule":"animation: pulse 1s infinite","from":"29e93b25-Kimi_Agent_Automated_Server_Setup/taskflow-mcp.html"},{"name":"aurora","keyframes":"0%, 100% { transform: translate(0, 0) scale(1); } 33% { transform: translate(30px, -30px) scale(1.1); } 66% { transform: translate(-20px, 20px) scale(0.9); }","from":"29e93b25-Kimi_Agent_Automated_Server_Setup/taskflow.html"},{"name":"pulse","keyframes":"0%, 100% { transform: scale(1); opacity: 1; } 50% { transform: scale(1.2); opacity: 0; }","from":"29e93b25-Kimi_Agent_Automated_Server_Setup/taskflow.html"},{"name":"shimmer","keyframes":"0% { transform: translateX(-100%); } 100% { transform: translateX(100%); }","from":"29e93b25-Kimi_Agent_Automated_Server_Setup/taskflow.html"},{"name":"slideUp","keyframes":"from { transform: translateY(100%); opacity: 0; } to { transform: translateY(0); opacity: 1; }","from":"29e93b25-Kimi_Agent_Automated_Server_Setup/taskflow.html"},{"selector":"/* Animated gradient background */ .aurora","rule":"animation: aurora 20s ease-in-out infinite","from":"29e93b25-Kimi_Agent_Automated_Server_Setup/taskflow.html"},{"selector":".pulse-ring::before","rule":"animation: pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite","from":"29e93b25-Kimi_Agent_Automated_Server_Setup/taskflow.html"},{"selector":"/* Progress bar shimmer */ .shimmer","rule":"animation: shimmer 2s infinite","from":"29e93b25-Kimi_Agent_Automated_Server_Setup/taskflow.html"},{"selector":"/* Slide up modal */ .slide-up","rule":"animation: slideUp 0.3s cubic-bezier(0.16, 1, 0.3, 1)","from":"29e93b25-Kimi_Agent_Automated_Server_Setup/taskflow.html"},{"selector":"/* Task item hover */ .task-item","rule":"transition: all 0.2s ease","from":"29e93b25-Kimi_Agent_Automated_Server_Setup/taskflow.html"},{"name":"bootPulse","keyframes":"50%{opacity:.55}","from":"42b55b1c-Kimi_Agent_Polish_App_Monetization_1/polish/stellar.css"},{"name":"fadeUp","keyframes":"from{opacity:0;transform:translateY(6px)}to{opacity:1;transform:none}","from":"42b55b1c-Kimi_Agent_Polish_App_Monetization_1/polish/stellar.css"},{"name":"sheetUp","keyframes":"from{opacity:0;transform:translateY(16px)}to{opacity:1;transform:none}","from":"42b55b1c-Kimi_Agent_Polish_App_Monetization_1/polish/stellar.css"},{"selector":".boot-mark","rule":"animation:bootPulse 1.6s ease-in-out infinite","from":"42b55b1c-Kimi_Agent_Polish_App_Monetization_1/polish/stellar.css"},{"selector":".plan-badge","rule":"transition:border-color .15s,color .15s","from":"42b55b1c-Kimi_Agent_Polish_App_Monetization_1/polish/stellar.css"},{"selector":".status-dot","rule":"transition:border-color .15s","from":"42b55b1c-Kimi_Agent_Polish_App_Monetization_1/polish/stellar.css"},{"selector":".view-tab","rule":"transition:background .18s,color .18s,border-color .18s","from":"42b55b1c-Kimi_Agent_Polish_App_Monetization_1/polish/stellar.css"},{"selector":".panel","rule":"animation:fadeUp .25s ease","from":"42b55b1c-Kimi_Agent_Polish_App_Monetization_1/polish/stellar.css"},{"selector":"/* Forms */ .input,.textarea,.select","rule":"transition:border-color .15s,box-shadow .15s","from":"42b55b1c-Kimi_Agent_Polish_App_Monetization_1/polish/stellar.css"},{"selector":"/* Buttons */ .btn","rule":"transition:background .15s,border-color .15s,transform .1s,box-shadow .15s","from":"42b55b1c-Kimi_Agent_Polish_App_Monetization_1/polish/stellar.css"},{"selector":".item","rule":"transition:border-color .15s","from":"42b55b1c-Kimi_Agent_Polish_App_Monetization_1/polish/stellar.css"},{"selector":".switch","rule":"transition:background .2s","from":"42b55b1c-Kimi_Agent_Polish_App_Monetization_1/polish/stellar.css"},{"selector":".switch i","rule":"transition:transform .2s,background .2s","from":"42b55b1c-Kimi_Agent_Polish_App_Monetization_1/polish/stellar.css"},{"selector":".ob-view","rule":"transition:border-color .15s,background .15s","from":"42b55b1c-Kimi_Agent_Polish_App_Monetization_1/polish/stellar.css"},{"selector":".nav-btn","rule":"transition:color .15s,background .15s","from":"42b55b1c-Kimi_Agent_Polish_App_Monetization_1/polish/stellar.css"},{"selector":".modal","rule":"animation:sheetUp .25s ease","from":"42b55b1c-Kimi_Agent_Polish_App_Monetization_1/polish/stellar.css"},{"selector":".toast","rule":"transition:opacity .2s,transform .2s","from":"42b55b1c-Kimi_Agent_Polish_App_Monetization_1/polish/stellar.css"},{"selector":".file-input::file-selector-button","rule":"transition:border-color .2s","from":"42b55b1c-Kimi_Agent_Polish_App_Monetization_1/polish/stellar.css"},{"name":"logo-spin","keyframes":"from { transform: rotate(0deg); } to { transform: rotate(360deg); }","from":"44d46520-Kimi_Agent_Browser_Neural_AI_1/app/src/App.css"},{"selector":".logo","rule":"transition: filter 300ms","from":"44d46520-Kimi_Agent_Browser_Neural_AI_1/app/src/App.css"},{"selector":"a:nth-of-type(2) .logo","rule":"animation: logo-spin infinite 20s linear","from":"44d46520-Kimi_Agent_Browser_Neural_AI_1/app/src/App.css"},{"name":"spin","keyframes":"to { transform: rotate(360deg); }","from":"493db685-Kimi_Agent_Spacetime_LLM_with_I_Ching2/app/src/App.css"},{"name":"pulse","keyframes":"to { opacity: 0.25; }","from":"493db685-Kimi_Agent_Spacetime_LLM_with_I_Ching2/app/src/App.css"},{"selector":".brand svg","rule":"transition: transform 220ms ease-out","from":"493db685-Kimi_Agent_Spacetime_LLM_with_I_Ching2/app/src/App.css"},{"selector":".mode-switch button","rule":"transition: color 150ms, background 150ms","from":"493db685-Kimi_Agent_Spacetime_LLM_with_I_Ching2/app/src/App.css"},{"selector":".birth-form input, .birth-form select","rule":"transition: border-color 150ms","from":"493db685-Kimi_Agent_Spacetime_LLM_with_I_Ching2/app/src/App.css"},{"selector":".text-button svg","rule":"transition: transform 150ms","from":"493db685-Kimi_Agent_Spacetime_LLM_with_I_Ching2/app/src/App.css"},{"selector":".derive-button","rule":"transition: transform 150ms, background 150ms","from":"493db685-Kimi_Agent_Spacetime_LLM_with_I_Ching2/app/src/App.css"},{"selector":".spinning","rule":"animation: spin 900ms linear infinite","from":"493db685-Kimi_Agent_Spacetime_LLM_with_I_Ching2/app/src/App.css"},{"selector":".rail-section button","rule":"transition: color 150ms, padding 150ms","from":"493db685-Kimi_Agent_Spacetime_LLM_with_I_Ching2/app/src/App.css"},{"selector":".view-tabs button","rule":"transition: color 150ms, border-color 150ms","from":"493db685-Kimi_Agent_Spacetime_LLM_with_I_Ching2/app/src/App.css"},{"selector":".field-selector button","rule":"transition: color 150ms, border-color 150ms, background 150ms","from":"493db685-Kimi_Agent_Spacetime_LLM_with_I_Ching2/app/src/App.css"},{"selector":".network-link","rule":"transition: opacity 200ms, stroke-width 200ms","from":"493db685-Kimi_Agent_Spacetime_LLM_with_I_Ching2/app/src/App.css"},{"selector":".node-aura","rule":"transition: r 200ms, opacity 200ms","from":"493db685-Kimi_Agent_Spacetime_LLM_with_I_Ching2/app/src/App.css"},{"selector":".node-ring","rule":"transition: r 200ms, stroke 150ms","from":"493db685-Kimi_Agent_Spacetime_LLM_with_I_Ching2/app/src/App.css"},{"selector":".node-core","rule":"transition: r 200ms, fill-opacity 200ms","from":"493db685-Kimi_Agent_Spacetime_LLM_with_I_Ching2/app/src/App.css"},{"selector":".inspector-fields i","rule":"transition: width 200ms","from":"493db685-Kimi_Agent_Spacetime_LLM_with_I_Ching2/app/src/App.css"},{"selector":".prompt-footer button, .run-tests","rule":"transition: background 150ms, transform 150ms","from":"493db685-Kimi_Agent_Spacetime_LLM_with_I_Ching2/app/src/App.css"},{"selector":".test-running i","rule":"animation: pulse 700ms ease-in-out infinite alternate","from":"493db685-Kimi_Agent_Spacetime_LLM_with_I_Ching2/app/src/App.css"},{"name":"logo-spin","keyframes":"from { transform: rotate(0deg); } to { transform: rotate(360deg); }","from":"9c31df1a-Kimi_Agent__Web_Linux_-1_1/app/src/App.css"},{"selector":".logo","rule":"transition: filter 300ms","from":"9c31df1a-Kimi_Agent__Web_Linux_-1_1/app/src/App.css"},{"selector":"a:nth-of-type(2) .logo","rule":"animation: logo-spin infinite 20s linear","from":"9c31df1a-Kimi_Agent__Web_Linux_-1_1/app/src/App.css"},{"name":"fadeIn","keyframes":"from { opacity: 0; } to { opacity: 1; }","from":"9c31df1a-Kimi_Agent__Web_Linux_-1_1/app/src/index.css"},{"name":"slideUp","keyframes":"from { opacity: 0; transform: translateY(20px); } to { opacity: 1; transform: translateY(0); }","from":"9c31df1a-Kimi_Agent__Web_Linux_-1_1/app/src/index.css"},{"name":"slideDown","keyframes":"from { opacity: 0; transform: translateY(-20px); } to { opacity: 1; transform: translateY(0); }","from":"9c31df1a-Kimi_Agent__Web_Linux_-1_1/app/src/index.css"},{"name":"scaleIn","keyframes":"from { opacity: 0; transform: scale(0.9); } to { opacity: 1; transform: scale(1); }","from":"9c31df1a-Kimi_Agent__Web_Linux_-1_1/app/src/index.css"},{"name":"shimmer","keyframes":"0% { background-position: -200% 0; } 100% { background-position: 200% 0; }","from":"9c31df1a-Kimi_Agent__Web_Linux_-1_1/app/src/index.css"},{"name":"logo-spin","keyframes":"from { transform: rotate(0deg); } to { transform: rotate(360deg); }","from":"ae5afff9-Kimi_Agent_Modular_Generative_System_Suite_1/app/src/App.css"},{"selector":".logo","rule":"transition: filter 300ms","from":"ae5afff9-Kimi_Agent_Modular_Generative_System_Suite_1/app/src/App.css"},{"selector":"a:nth-of-type(2) .logo","rule":"animation: logo-spin infinite 20s linear","from":"ae5afff9-Kimi_Agent_Modular_Generative_System_Suite_1/app/src/App.css"},{"name":"fadeSlideIn","keyframes":"0% { opacity: 0; transform: translateY(20px); } 100% { opacity: 1; transform: translateY(0); }","from":"d5f103bd-Kimi_Agent_React_Astrology_App_Build_1/app/src/App.css"},{"name":"dashFlow","keyframes":"to { stroke-dashoffset: -8; }","from":"d5f103bd-Kimi_Agent_React_Astrology_App_Build_1/app/src/App.css"},{"selector":"/* ===== GLOBAL STYLES ===== */ /* Liquid Glass Effect */ .liquid-glass","rule":"transition: transform 0.1s ease","from":"d5f103bd-Kimi_Agent_React_Astrology_App_Build_1/app/src/App.css"},{"selector":"/* Golden Orb Button */ .golden-orb","rule":"transition: transform 0.2s cubic-bezier(0.34, 1.56, 0.64, 1), box-shadow 0.2s ease","from":"d5f103bd-Kimi_Agent_React_Astrology_App_Build_1/app/src/App.css"},{"selector":"/* Significator Animation */ .significator-item","rule":"animation: fadeSlideIn 0.5s ease forwards","from":"d5f103bd-Kimi_Agent_React_Astrology_App_Build_1/app/src/App.css"},{"selector":"/* Mesh Network */ .mesh-node","rule":"transition: all 0.3s ease","from":"d5f103bd-Kimi_Agent_React_Astrology_App_Build_1/app/src/App.css"},{"selector":".mesh-connection","rule":"animation: dashFlow 2s linear infinite","from":"d5f103bd-Kimi_Agent_React_Astrology_App_Build_1/app/src/App.css"},{"selector":"/* Post Card */ .post-card","rule":"transition: all 0.3s ease","from":"d5f103bd-Kimi_Agent_React_Astrology_App_Build_1/app/src/App.css"},{"selector":"/* Friend Card */ .friend-card","rule":"transition: all 0.3s ease","from":"d5f103bd-Kimi_Agent_React_Astrology_App_Build_1/app/src/App.css"},{"name":"logo-spin","keyframes":"from { transform: rotate(0deg); } to { transform: rotate(360deg); }","from":"d6d27384-Kimi_Agent_Human_Design_Agent_Builder_6_1/app/src/App.css"},{"selector":".logo","rule":"transition: filter 300ms","from":"d6d27384-Kimi_Agent_Human_Design_Agent_Builder_6_1/app/src/App.css"},{"selector":"a:nth-of-type(2) .logo","rule":"animation: logo-spin infinite 20s linear","from":"d6d27384-Kimi_Agent_Human_Design_Agent_Builder_6_1/app/src/App.css"},{"selector":"#controls button","rule":"transition: all 0.2s","from":"browser-hand/resolver/variants/index.html/31ff9ca5efe0.html"},{"name":"spin","keyframes":"to { transform: rotate(360deg); }","from":"5a9e1b13-Kimi_Agent_Spacetime_LLM_with_I_Ching2/app/src/App.css"},{"name":"pulse","keyframes":"to { opacity: 0.25; }","from":"5a9e1b13-Kimi_Agent_Spacetime_LLM_with_I_Ching2/app/src/App.css"},{"selector":".brand svg","rule":"transition: transform 220ms ease-out","from":"5a9e1b13-Kimi_Agent_Spacetime_LLM_with_I_Ching2/app/src/App.css"},{"selector":".mode-switch button","rule":"transition: color 150ms, background 150ms","from":"5a9e1b13-Kimi_Agent_Spacetime_LLM_with_I_Ching2/app/src/App.css"},{"selector":".birth-form input, .birth-form select","rule":"transition: border-color 150ms","from":"5a9e1b13-Kimi_Agent_Spacetime_LLM_with_I_Ching2/app/src/App.css"},{"selector":".text-button svg","rule":"transition: transform 150ms","from":"5a9e1b13-Kimi_Agent_Spacetime_LLM_with_I_Ching2/app/src/App.css"},{"selector":".derive-button","rule":"transition: transform 150ms, background 150ms","from":"5a9e1b13-Kimi_Agent_Spacetime_LLM_with_I_Ching2/app/src/App.css"},{"selector":".spinning","rule":"animation: spin 900ms linear infinite","from":"5a9e1b13-Kimi_Agent_Spacetime_LLM_with_I_Ching2/app/src/App.css"},{"selector":".rail-section button","rule":"transition: color 150ms, padding 150ms","from":"5a9e1b13-Kimi_Agent_Spacetime_LLM_with_I_Ching2/app/src/App.css"},{"selector":".view-tabs button","rule":"transition: color 150ms, border-color 150ms","from":"5a9e1b13-Kimi_Agent_Spacetime_LLM_with_I_Ching2/app/src/App.css"},{"selector":".field-selector button","rule":"transition: color 150ms, border-color 150ms, background 150ms","from":"5a9e1b13-Kimi_Agent_Spacetime_LLM_with_I_Ching2/app/src/App.css"},{"selector":".network-link","rule":"transition: opacity 200ms, stroke-width 200ms","from":"5a9e1b13-Kimi_Agent_Spacetime_LLM_with_I_Ching2/app/src/App.css"},{"selector":".node-aura","rule":"transition: r 200ms, opacity 200ms","from":"5a9e1b13-Kimi_Agent_Spacetime_LLM_with_I_Ching2/app/src/App.css"},{"selector":".node-ring","rule":"transition: r 200ms, stroke 150ms","from":"5a9e1b13-Kimi_Agent_Spacetime_LLM_with_I_Ching2/app/src/App.css"},{"selector":".node-core","rule":"transition: r 200ms, fill-opacity 200ms","from":"5a9e1b13-Kimi_Agent_Spacetime_LLM_with_I_Ching2/app/src/App.css"},{"selector":".inspector-fields i","rule":"transition: width 200ms","from":"5a9e1b13-Kimi_Agent_Spacetime_LLM_with_I_Ching2/app/src/App.css"},{"selector":".prompt-footer button, .run-tests","rule":"transition: background 150ms, transform 150ms","from":"5a9e1b13-Kimi_Agent_Spacetime_LLM_with_I_Ching2/app/src/App.css"},{"selector":".test-running i","rule":"animation: pulse 700ms ease-in-out infinite alternate","from":"5a9e1b13-Kimi_Agent_Spacetime_LLM_with_I_Ching2/app/src/App.css"},{"name":"logo-spin","keyframes":"from { transform: rotate(0deg); } to { transform: rotate(360deg); }","from":"99f3c3f9-Kimi_Agent__Web_Linux_-1_1/app/src/App.css"},{"selector":".logo","rule":"transition: filter 300ms","from":"99f3c3f9-Kimi_Agent__Web_Linux_-1_1/app/src/App.css"},{"selector":"a:nth-of-type(2) .logo","rule":"animation: logo-spin infinite 20s linear","from":"99f3c3f9-Kimi_Agent__Web_Linux_-1_1/app/src/App.css"},{"name":"fadeIn","keyframes":"from { opacity: 0; } to { opacity: 1; }","from":"99f3c3f9-Kimi_Agent__Web_Linux_-1_1/app/src/index.css"},{"name":"slideUp","keyframes":"from { opacity: 0; transform: translateY(20px); } to { opacity: 1; transform: translateY(0); }","from":"99f3c3f9-Kimi_Agent__Web_Linux_-1_1/app/src/index.css"},{"name":"slideDown","keyframes":"from { opacity: 0; transform: translateY(-20px); } to { opacity: 1; transform: translateY(0); }","from":"99f3c3f9-Kimi_Agent__Web_Linux_-1_1/app/src/index.css"},{"name":"scaleIn","keyframes":"from { opacity: 0; transform: scale(0.9); } to { opacity: 1; transform: scale(1); }","from":"99f3c3f9-Kimi_Agent__Web_Linux_-1_1/app/src/index.css"},{"name":"shimmer","keyframes":"0% { background-position: -200% 0; } 100% { background-position: 200% 0; }","from":"99f3c3f9-Kimi_Agent__Web_Linux_-1_1/app/src/index.css"},{"selector":".bar","rule":"transition:width .2s","from":"4484c780-Synthia-MESSY-Kernel-Experiment-v0.1/Synthia-MESSY-Kernel-Lab.html"},{"name":"pulse","keyframes":"from { opacity: 1; } to { opacity: 0.4; }","from":"92de7776-she-klein-integration/she-klein-integration/klein-mesh/mesh/public/css/style.css"},{"name":"slideIn","keyframes":"from { opacity: 0; transform: translateX(10px); } to { opacity: 1; transform: none; }","from":"92de7776-she-klein-integration/she-klein-integration/klein-mesh/mesh/public/css/style.css"},{"selector":"/* ── Layer list ──────────────────────────────────────────────────────────── */ .layer-btn","rule":"transition: all 0.15s","from":"92de7776-she-klein-integration/she-klein-integration/klein-mesh/mesh/public/css/style.css"},{"selector":".phase-fill","rule":"transition: width 0.2s, background 0.2s","from":"92de7776-she-klein-integration/she-klein-integration/klein-mesh/mesh/public/css/style.css"},{"selector":".phase-fill.changing","rule":"animation: pulse 0.5s ease-in-out infinite alternate","from":"92de7776-she-klein-integration/she-klein-integration/klein-mesh/mesh/public/css/style.css"},{"selector":".line-btn","rule":"transition: all 0.15s","from":"92de7776-she-klein-integration/she-klein-integration/klein-mesh/mesh/public/css/style.css"},{"selector":"#learn-btn","rule":"transition: opacity 0.15s","from":"92de7776-she-klein-integration/she-klein-integration/klein-mesh/mesh/public/css/style.css"},{"selector":".node-circle","rule":"transition: r 0.15s","from":"92de7776-she-klein-integration/she-klein-integration/klein-mesh/mesh/public/css/style.css"},{"selector":".link","rule":"transition: stroke-opacity 0.2s","from":"92de7776-she-klein-integration/she-klein-integration/klein-mesh/mesh/public/css/style.css"},{"selector":".hex-card","rule":"transition: all 0.15s","from":"92de7776-she-klein-integration/she-klein-integration/klein-mesh/mesh/public/css/style.css"},{"selector":".hex-card.changing","rule":"animation: pulse 1s ease-in-out infinite alternate","from":"92de7776-she-klein-integration/she-klein-integration/klein-mesh/mesh/public/css/style.css"},{"selector":".hex-card-energy-fill","rule":"transition: width 0.3s","from":"92de7776-she-klein-integration/she-klein-integration/klein-mesh/mesh/public/css/style.css"},{"selector":"/* ── Right panel ─────────────────────────────────────────────────────────── */ .event-item","rule":"animation: slideIn 0.3s ease","from":"92de7776-she-klein-integration/she-klein-integration/klein-mesh/mesh/public/css/style.css"},{"selector":".tool-item","rule":"transition: opacity 0.15s","from":"92de7776-she-klein-integration/she-klein-integration/klein-mesh/mesh/public/css/style.css"},{"name":"slideIn","keyframes":"from { opacity: 0; transform: translateY(10px); } to { opacity: 1; transform: translateY(0); }","from":"92de7776-she-klein-integration/she-klein-integration/she/She_Complete.html"},{"selector":".settings-btn, .mesh-btn","rule":"transition: background 0.2s","from":"92de7776-she-klein-integration/she-klein-integration/she/She_Complete.html"},{"selector":".file-upload","rule":"transition: background 0.2s","from":"92de7776-she-klein-integration/she-klein-integration/she/She_Complete.html"},{"selector":".message","rule":"animation: slideIn 0.3s ease-out","from":"92de7776-she-klein-integration/she-klein-integration/she/She_Complete.html"},{"selector":"button","rule":"transition: background 0.2s","from":"92de7776-she-klein-integration/she-klein-integration/she/She_Complete.html"},{"selector":".tab-btn","rule":"transition: all 0.2s","from":"92de7776-she-klein-integration/she-klein-integration/she/She_Complete.html"},{"name":"slideIn","keyframes":"from { opacity: 0; transform: translateY(10px); } to { opacity: 1; transform: translateY(0); }","from":"92de7776-she-klein-integration/she-klein-integration/she/She_Interface.html"},{"selector":".message","rule":"animation: slideIn 0.3s ease-out","from":"92de7776-she-klein-integration/she-klein-integration/she/She_Interface.html"},{"selector":"button","rule":"transition: background 0.2s","from":"92de7776-she-klein-integration/she-klein-integration/she/She_Interface.html"},{"selector":".tab-btn","rule":"transition: all 0.2s","from":"92de7776-she-klein-integration/she-klein-integration/she/She_Interface.html"},{"name":"msgIn","keyframes":"from { opacity: 0; transform: translateY(10px) scale(0.95); } to { opacity: 1; transform: translateY(0) scale(1); }","from":"d10dc97f-kleintoolslcm-progress-FIXED/kleintoolslcm/kleintoolslcm/_nested/youniverse-diseminer-3/youniverse-diseminer-reassembled.html"},{"selector":".tab","rule":"transition: all 0.2s","from":"d10dc97f-kleintoolslcm-progress-FIXED/kleintoolslcm/kleintoolslcm/_nested/youniverse-diseminer-3/youniverse-diseminer-reassembled.html"},{"selector":".body-toggle-btn","rule":"transition: all 0.2s","from":"d10dc97f-kleintoolslcm-progress-FIXED/kleintoolslcm/kleintoolslcm/_nested/youniverse-diseminer-3/youniverse-diseminer-reassembled.html"},{"selector":".three-btn","rule":"transition: all 0.2s","from":"d10dc97f-kleintoolslcm-progress-FIXED/kleintoolslcm/kleintoolslcm/_nested/youniverse-diseminer-3/youniverse-diseminer-reassembled.html"},{"selector":".msg","rule":"animation: msgIn 0.3s ease","from":"d10dc97f-kleintoolslcm-progress-FIXED/kleintoolslcm/kleintoolslcm/_nested/youniverse-diseminer-3/youniverse-diseminer-reassembled.html"},{"selector":".chat-send","rule":"transition: transform 0.1s","from":"d10dc97f-kleintoolslcm-progress-FIXED/kleintoolslcm/kleintoolslcm/_nested/youniverse-diseminer-3/youniverse-diseminer-reassembled.html"},{"selector":".port-card","rule":"transition: all 0.2s","from":"d10dc97f-kleintoolslcm-progress-FIXED/kleintoolslcm/kleintoolslcm/_nested/youniverse-diseminer-3/youniverse-diseminer-reassembled.html"},{"selector":".diseminer-traj-bar","rule":"transition: height 0.3s ease","from":"d10dc97f-kleintoolslcm-progress-FIXED/kleintoolslcm/kleintoolslcm/_nested/youniverse-diseminer-3/youniverse-diseminer-reassembled.html"},{"selector":"#controls button","rule":"transition: all 0.2s","from":"d10dc97f-kleintoolslcm-progress-FIXED/kleintoolslcm/kleintoolslcm/index.html"},{"selector":"#toast","rule":"transition:.18s","from":"d1df89a0-Klein-Replit-IDE-v0.1.0/Klein-Replit-IDE/public/style.css"},{"selector":".agent","rule":"transition:.2s","from":"d1df89a0-Klein-Replit-IDE-v0.1.0/Klein-Replit-IDE/public/style.css"},{"selector":".pos-item","rule":"transition:all .2s","from":"ea86abad-nested-state-deploy/index.html"},{"selector":".owfill","rule":"transition:width .4s","from":"ea86abad-nested-state-deploy/index.html"},{"selector":".btn","rule":"transition:all .2s","from":"ea86abad-nested-state-deploy/index.html"},{"name":"orbDrift","keyframes":"0%,100% { transform: translate(0,0) scale(1); } 33% { transform: translate(30px,-20px) scale(1.08); } 66% { transform: translate(-20px,15px) scale(0.95); }","from":"70947370-Content_Aware_Orchestrator_Development/Content Aware Orchestrator Development/kiosk/public/index.html"},{"name":"slotPulse","keyframes":"0%,100% { box-shadow: 0 0 0 0 rgba(0,212,255,0.1); } 50% { box-shadow: 0 0 0 8px rgba(0,212,255,0); }","from":"70947370-Content_Aware_Orchestrator_Development/Content Aware Orchestrator Development/kiosk/public/index.html"},{"name":"msgIn","keyframes":"from { opacity: 0; transform: translateY(8px); } to { opacity: 1; transform: translateY(0); }","from":"70947370-Content_Aware_Orchestrator_Development/Content Aware Orchestrator Development/kiosk/public/index.html"},{"name":"typingDot","keyframes":"0%,60%,100% { transform: translateY(0); } 30% { transform: translateY(-4px); }","from":"70947370-Content_Aware_Orchestrator_Development/Content Aware Orchestrator Development/kiosk/public/index.html"},{"name":"deploySpin","keyframes":"to { transform: rotate(360deg); }","from":"70947370-Content_Aware_Orchestrator_Development/Content Aware Orchestrator Development/kiosk/public/index.html"},{"name":"toastIn","keyframes":"from { opacity: 0; transform: translateY(-10px); } to { opacity: 1; transform: translateY(0); }","from":"70947370-Content_Aware_Orchestrator_Development/Content Aware Orchestrator Development/kiosk/public/index.html"},{"name":"toastOut","keyframes":"from { opacity: 1; transform: translateY(0); } to { opacity: 0; transform: translateY(-10px); }","from":"70947370-Content_Aware_Orchestrator_Development/Content Aware Orchestrator Development/kiosk/public/index.html"},{"name":"pulseConn","keyframes":"0%,100% { opacity: 1; } 50% { opacity: 0.3; }","from":"70947370-Content_Aware_Orchestrator_Development/Content Aware Orchestrator Development/kiosk/public/index.html"},{"selector":".field-orb","rule":"animation: orbDrift 18s ease-in-out infinite","from":"70947370-Content_Aware_Orchestrator_Development/Content Aware Orchestrator Development/kiosk/public/index.html"},{"selector":".btn-icon","rule":"transition: all 0.2s","from":"70947370-Content_Aware_Orchestrator_Development/Content Aware Orchestrator Development/kiosk/public/index.html"},{"selector":".tab","rule":"transition: all 0.2s","from":"70947370-Content_Aware_Orchestrator_Development/Content Aware Orchestrator Development/kiosk/public/index.html"},{"selector":".view","rule":"transition: opacity 0.25s ease","from":"70947370-Content_Aware_Orchestrator_Development/Content Aware Orchestrator Development/kiosk/public/index.html"},{"selector":".preset-card","rule":"transition: all 0.2s","from":"70947370-Content_Aware_Orchestrator_Development/Content Aware Orchestrator Development/kiosk/public/index.html"},{"selector":".comp-card","rule":"transition: all 0.2s","from":"70947370-Content_Aware_Orchestrator_Development/Content Aware Orchestrator Development/kiosk/public/index.html"},{"selector":".slot-card","rule":"transition: all 0.3s","from":"70947370-Content_Aware_Orchestrator_Development/Content Aware Orchestrator Development/kiosk/public/index.html"},{"selector":".slot-card.highlight","rule":"animation: slotPulse 1.5s ease-in-out infinite","from":"70947370-Content_Aware_Orchestrator_Development/Content Aware Orchestrator Development/kiosk/public/index.html"},{"selector":".slot-remove","rule":"transition: all 0.2s","from":"70947370-Content_Aware_Orchestrator_Development/Content Aware Orchestrator Development/kiosk/public/index.html"},{"selector":".p-node","rule":"transition: all 0.3s","from":"70947370-Content_Aware_Orchestrator_Development/Content Aware Orchestrator Development/kiosk/public/index.html"},{"selector":".progress-bar","rule":"transition: width 0.5s cubic-bezier(0.4,0,0.2,1)","from":"70947370-Content_Aware_Orchestrator_Development/Content Aware Orchestrator Development/kiosk/public/index.html"},{"selector":".btn","rule":"transition: all 0.2s","from":"70947370-Content_Aware_Orchestrator_Development/Content Aware Orchestrator Development/kiosk/public/index.html"},{"selector":".chat-msg","rule":"animation: msgIn 0.2s ease","from":"70947370-Content_Aware_Orchestrator_Development/Content Aware Orchestrator Development/kiosk/public/index.html"},{"selector":".chat-typing","rule":"animation: msgIn 0.2s ease","from":"70947370-Content_Aware_Orchestrator_Development/Content Aware Orchestrator Development/kiosk/public/index.html"},{"selector":".typing-dots span","rule":"animation: typingDot 1.4s infinite","from":"70947370-Content_Aware_Orchestrator_Development/Content Aware Orchestrator Development/kiosk/public/index.html"},{"selector":".chat-suggestion","rule":"transition: all 0.2s","from":"70947370-Content_Aware_Orchestrator_Development/Content Aware Orchestrator Development/kiosk/public/index.html"},{"selector":"/* Console overlay */ .console-overlay","rule":"transition: opacity 0.25s","from":"70947370-Content_Aware_Orchestrator_Development/Content Aware Orchestrator Development/kiosk/public/index.html"},{"selector":".console-panel","rule":"transition: transform 0.3s cubic-bezier(0.4,0,0.2,1)","from":"70947370-Content_Aware_Orchestrator_Development/Content Aware Orchestrator Development/kiosk/public/index.html"},{"selector":".deploy-ring","rule":"animation: deploySpin 1.5s linear infinite","from":"70947370-Content_Aware_Orchestrator_Development/Content Aware Orchestrator Development/kiosk/public/index.html"},{"selector":".deploy-progress-bar","rule":"transition: width 0.3s ease","from":"70947370-Content_Aware_Orchestrator_Development/Content Aware Orchestrator Development/kiosk/public/index.html"},{"selector":".toast","rule":"animation: toastIn 0.3s ease, toastOut 0.3s ease 2.7s forwards","from":"70947370-Content_Aware_Orchestrator_Development/Content Aware Orchestrator Development/kiosk/public/index.html"},{"selector":"/* Connection status */ .conn-status","rule":"transition: background 0.3s","from":"70947370-Content_Aware_Orchestrator_Development/Content Aware Orchestrator Development/kiosk/public/index.html"},{"selector":".conn-status.connecting","rule":"animation: pulseConn 1s infinite","from":"70947370-Content_Aware_Orchestrator_Development/Content Aware Orchestrator Development/kiosk/public/index.html"},{"selector":".node","rule":"transition: opacity 160ms ease-out","from":"14c9c2ae-Swarm-Components-Codex3/swarm-components/semantic-swarm/components/canvas.css"},{"selector":"button,.file-button","rule":"transition:background .15s,border-color .15s","from":"bb856a80-Codex3-2c0aaf89106cebd0acc0ccffaa7d0edd991a8504/Codex3-2c0aaf89106cebd0acc0ccffaa7d0edd991a8504/synthia-dual-swarm/ui/style.css"},{"selector":"*","rule":"transition:none!important","from":"bb856a80-Codex3-2c0aaf89106cebd0acc0ccffaa7d0edd991a8504/Codex3-2c0aaf89106cebd0acc0ccffaa7d0edd991a8504/synthia-dual-swarm/ui/style.css"},{"selector":"textarea","rule":"transition:height .2s","from":"bb856a80-Codex3-2c0aaf89106cebd0acc0ccffaa7d0edd991a8504/Codex3-2c0aaf89106cebd0acc0ccffaa7d0edd991a8504/synthia-dual-swarm/ui/word-swarm.html"}]}};
// MODULE dynamic_swarm.mjs
__mods["dynamic_swarm.mjs"]=(()=>{
const LiveSwarm=__mods["swarm_live.mjs"]["LiveSwarm"];
const P=__mods["primitives.mjs"]["P"];
const call=__mods["primitives.mjs"]["call"];
const walkChain=__mods["dimensions.mjs"]["walkChain"];
const CHAINS=__mods["dimensions.mjs"]["CHAINS"];
const nounClass=__mods["bantu.mjs"]["nounClass"];
const FORMS=__mods["vendor_v64/form_particles.json"].default;
// dynamic_swarm.mjs — the whole swarm: function underneath, interface on the surface, voice in, feelings back.
// Built on LiveSwarm (unchanged) + dimensions.mjs + bantu.mjs + your harvested UI forms (v64 form_particles.json).
//
// Rules added on top of LiveSwarm, each one tick:
//   MEET BY DIMENSION   how two fired units meet depends on the first one's dimension shape:
//       Movement  stacked   b runs on a's output (series).                       new -> +, same -> 0, fails -> -
//       Evolution sideways  a and b run on the SAME material side by side, then compared across:
//                           both run and differ -> +, both give the same -> 0, either fails -> -
//       Being     sequence  series, except on its hold step ("Matter is") nothing passes: 0
//       Design    ternary   b runs on a's output; the sign is the ternary comparison of their sizes (-, 0, +)
//       Space     unresolved -> series (marked)
//   VOICE               say(words, mode) — the words become the material fired units act on (Tokenizer first).
//       build    the voice leads: its words are the material
//       respond  reality leads: the material is whatever you hand in (numbers, notes, text)
//       fix      the voice names a tool that is wrong: it gets pain, and its last growth is undone (back button)
//   SCENE               scene(tone) sets the starting feeling before anyone speaks
//   FEEL -> ACT         feelings are felt against what the swarm is used to (running average); dissonance (more push than usual) raises the bond threshold, so the swarm
//                       stops growing while it hurts; pull > push lowers it; sustained pain undoes the last growth.
//       named feelings from valence x arousal (Russell circumplex): happy, excited, sad, angry, annoyed, calm, pain
//   SURFACE             every bonded group IS an interface piece. Its kind is MEASURED from what its tool gives:
//       a grown tool that runs -> button   string -> text   numbers -> grid (particles placed by value = picture)
//       list of words -> list   music notes -> chip   object -> card   nothing yet -> tray
//       kinds are your own (harvested from your 77 pages); colors / radii / spacing are your own tokens,
//       picked by the unit's gate. When a group's output changes shape, its piece MORPHS (logged, undoable).
//   PARTICLES           every unit is a particle; it moves toward its group's piece, laid out by its dimension's shape.






const sig = v => { try { return JSON.stringify(v); } catch { return "?"; } };
const size = v => v == null ? 0 : typeof v === "number" ? Math.abs(v) : typeof v === "string" || Array.isArray(v) ? v.length : typeof v === "object" ? Object.keys(v).length : 1;
const BEING_HOLD = walkChain(CHAINS.Being).steps.findIndex(s => s.hold);  // read off Being's own chain
const SLOT = { Movement: 0, Evolution: 1, Being: 2, Design: 3, Space: 4 };

function feelingName({ valence, arousal }) {          // circumplex: which quarter + how strong
  if (valence < -0.25 && arousal >= 0.5) return "angry";
  if (valence < -0.25) return "pain";                          // it starts with dissonance
  if (valence < 0 && arousal >= 0.3) return "annoyed";
  if (valence < 0) return "sad";
  if (valence > 0.25 && arousal >= 0.5) return "excited";
  if (valence > 0) return "happy";
  return "calm";
}

class DynamicSwarm extends LiveSwarm {
  constructor(opts = {}) {
    super(opts);
    this.bondAt = 3; this.material = null; this.mode = "build"; this.tone = 0; this.pieces = new Map(); this.painRun = 0;
    this.practicePairs = new Map();
    this.transferPairs = new Map();
    this.units.forEach(u => this._place(u));
  }
  joinSkillMesh(mesh, id, chartAddresses) {
    mesh.join(id, chartAddresses);
    this.skillMesh = mesh;
    this.memberId = id;
  }
  chooseMorphologyAction(skill, actions, random) {
    return this.skillMesh.chooseMorphology(this.memberId, skill, actions, random);
  }
  chooseSkillAction(skill, actions, random) {
    return this.skillMesh.choose(this.memberId, skill, actions, random);
  }
  recordSkillGain(result) {
    this.skillMesh.record({ ...result, actor: this.memberId });
  }
  _place(u) { u.x ??= 50 + (u.id * 37) % 300; u.y ??= 50 + (u.id * 53) % 300; u.vx = 0; u.vy = 0; }
  _addUnit(prim, logged) { const u = super._addUnit(prim, logged); if (this.pieces) this._place(u); return u; }

  // ---------- voice and scene
  say(words, mode = "build") {
    this.mode = mode;
    if (mode === "fix") {                                        // the named tool is wrong: pain, then undo its growth
      const name = String(words).trim(), i = this.log.map(l => l.label).lastIndexOf("grow " + name);
      this.tone = -1;
      if (i >= 0) { const k = this.log.length - i; this.undo(k); return { fixed: name, undone: k }; }
      return { fixed: null, why: "no tool named " + name };
    }
    for (const u of this.units) { u.out = undefined; u.practiceOut = undefined; }
    for (const p of this.pieces.values()) p.value = undefined;
    this.material = mode === "build" ? this.callPrimitive("Tokenizer", String(words)) : words;
    return { material: this.material };
  }
  scene(tone) { this.tone = Math.max(-1, Math.min(1, tone)); }

  // ---------- one tick
  step() {
    const day = this.today(), fired = this.units.filter(u => u.tone === day.tone || u.sign === day.sign);
    let tried = 0, ok = 0, pull = 0, push = 0, contact = 0;
    const execution = { requestAttempted: 0, requestSucceeded: 0, practiceAttempted: 0, practiceSucceeded: 0 };
    for (const u of fired) {                                     // ACT: on the voice's material if it fits, else its own
      const probes = this.primitive(u.kind)?.probes ?? []; tried++;
      const own = probes.length ? probes[u.k++ % probes.length][0] : undefined;
      const requested = this.material != null;
      u.out = undefined; u.practiceOut = undefined;
      if (requested) {
        execution.requestAttempted++;
        try { u.out = this.callPrimitive(u.kind, this.material); } catch {}
        if (u.out !== undefined) { execution.requestSucceeded++; ok++; }
      }
      if (!requested || u.out === undefined) {
        execution.practiceAttempted++;
        try { u.practiceOut = this.callPrimitive(u.kind, own); } catch {}
        if (u.practiceOut !== undefined) execution.practiceSucceeded++;
        // Autonomous rehearsal remains available, but cannot masquerade as request output.
        if (!requested && u.practiceOut !== undefined) ok++;
      }
    }
    for (let i = 0; i + 1 < fired.length; i++) {                 // MEET by the first unit's dimension
      const a = fired[i], b = fired[i + 1]; if (a.out === undefined || a.kind === b.kind) continue;
      const m = this.meet(a, b); m > 0 ? pull++ : m < 0 ? push++ : contact++;
      if (m > 0) {
        const key = a.kind + ">" + b.kind;
        if (this.material != null && this.practicePairs.has(key)) {
          const old = this.transferPairs.get(key) ?? 0;
          this._do("transfer observation " + key, () => this.transferPairs.set(key, old + 1), () => old ? this.transferPairs.set(key, old) : this.transferPairs.delete(key));
        }
        this._pull(a, b);
      }
    }
    // Rehearsal encounters are independent evidence, never request bonds or outputs.
    for (let i = 0; i + 1 < fired.length; i++) {
      const a = fired[i], b = fired[i + 1];
      if (a.practiceOut === undefined || a.kind === b.kind) continue;
      let result; try { result = this.callPrimitive(b.kind, a.practiceOut); } catch { continue; }
      if (result === undefined || sig(result) === sig(a.practiceOut)) continue;
      const key = a.kind + ">" + b.kind, old = this.practicePairs.get(key) ?? 0;
      this._do("practice " + key, () => this.practicePairs.set(key, old + 1),
        () => old ? this.practicePairs.set(key, old) : this.practicePairs.delete(key));
    }
    const meets = pull + push + contact;
    const raw = meets ? (pull - push) / meets : 0;             // felt against what the swarm is used to, not against zero
    this.usual = this.usual === undefined ? raw : this.usual * 0.9 + raw * 0.1;
    let valence = raw - this.usual; valence = Math.max(-1, Math.min(1, valence + this.tone * 0.5));
    const f = { t: this.t, valence, arousal: fired.length / this.units.length, control: tried ? ok / tried : 1, execution };
    f.name = feelingName(f); this.feel.push(f); this.tone *= 0.8;            // the scene's tone fades as the swarm takes over
    this._feelBack(f);
    this._split(); this._surface(); this._move();
    this.world.tick({ units: this.units.map(u => ({ ...u, bonds: u.bonds.map(e => ({ ...e, visible: true })) })) });
    this.t++;
    return { day, fired: fired.length, pull, push, contact, feeling: f.name, execution, practiceRelationships: this.practicePairs.size, transferObservations: this.transferPairs.size };
  }
  meet(a, b) {
    const dim = a.address.dimension;
    try {
      if (dim === "Evolution") {                                 // sideways: same material, read across
        const x = this.material ?? (this.primitive(a.kind).probes[0] ?? [])[0], ra = this.callPrimitive(a.kind, x), rb = this.callPrimitive(b.kind, x);
        if (ra === undefined || rb === undefined) return -1;
        return sig(ra) === sig(rb) ? 0 : 1;
      }
      if (dim === "Being" && this.t % walkChain(CHAINS.Being).steps.length === BEING_HOLD) return 0;   // Matter is
      const r = this.callPrimitive(b.kind, a.out);
      if (r === undefined) return -1;
      if (dim === "Design") return Math.sign(size(r) - size(a.out)) || 0;                             // ternary
      return r === undefined ? -1 : sig(r) === sig(a.out) ? 0 : 1;                      // Movement, Being, Space (marked)
    } catch { return -1; }
  }
  _pull(a, b) {                                                  // same as LiveSwarm, but the threshold is felt
    const key = a.kind + ">" + b.kind, n = (this.pairCount.get(key) ?? 0) + 1;
    this._do("count " + key, () => this.pairCount.set(key, n), () => this.pairCount.set(key, n - 1));
    if (n >= this.bondAt && !this.bondsByKind.has(key)) {
      const e = { a: a.id, b: b.id };
      this._do("bond " + key, () => { this.bondsByKind.add(key); a.bonds.push(e); b.bonds.push(e); },
        () => { this.bondsByKind.delete(key); a.bonds.splice(a.bonds.indexOf(e), 1); b.bonds.splice(b.bonds.indexOf(e), 1); });
      this._grow(a.kind, b.kind);
    }
  }
  _feelBack(f) {
    const was = this.bondAt;
    this.bondAt = f.valence < 0 ? Math.min(6, was + 1) : f.valence > 0 ? Math.max(2, was - 1) : was;
    this.painRun = f.name === "pain" || f.name === "angry" ? this.painRun + 1 : 0;
    if (this.painRun >= 3) {                                     // sustained pain: undo the last growth
      const i = this.log.map(l => l.label).findLastIndex(l => l.startsWith("grow "));
      if (i >= 0) this.undo(this.log.length - i); this.painRun = 0;
    }
  }

  // ---------- surface: each bonded group is a piece of the interface, its kind measured from what it gives
  static kindOf(out, grown) {
    if (out === undefined) return "tray";
    if (nounClass(out) === "music") return "chip";
    if (grown && typeof out !== "object") return "button";
    if (typeof out === "string") return "text";
    if (Array.isArray(out) && out.every(v => typeof v === "number")) return "grid";
    if (Array.isArray(out)) return grown ? "button" : "list";
    if (typeof out === "object" && out) return "card";
    return grown ? "button" : "text";
  }
  _surface() {
    const tok = FORMS.tokens, groups = this.groups(), live = new Set();
    groups.forEach(g => {
      const key = g.map(u => u.id).sort((a, b) => a - b).join(","); live.add(key);
      const lead = g.find(u => u.out !== undefined) ?? g[0], grown = g.find(u => this.primitive(u.kind)?.source?.startsWith("grown"));
      const kind = DynamicSwarm.kindOf(lead.out, !!grown), gate = lead.address.gate;
      const style = { color: tok.colors[gate % tok.colors.length].value, radius: tok.radii[gate % tok.radii.length].value,
        gap: tok.spacing[gate % tok.spacing.length].value };
      const piece = { key, kind, tool: grown?.kind ?? null, value: lead.out, dimension: lead.address.dimension, style,
        address: lead.address, members: g.map(u => u.id) };
      const old = this.pieces.get(key);
      if (!old) this._do("piece " + key + " " + kind, () => this.pieces.set(key, piece), () => this.pieces.delete(key));
      else if (old.kind !== kind) this._do("morph " + key + " " + old.kind + "->" + kind, () => this.pieces.set(key, piece), () => this.pieces.set(key, old));
      else old.value = piece.value;
    });
    for (const k of [...this.pieces.keys()]) if (!live.has(k)) { const old = this.pieces.get(k); this._do("gone " + k, () => this.pieces.delete(k), () => this.pieces.set(k, old)); }
  }
  /** Press a button piece: runs its tool on the voice's material (or the tool's own first input). */
  press(key) {
    const p = this.pieces.get(key); if (!p?.tool) return { ran: false };
    const x = this.material ?? this.primitive(p.tool).probes[0]?.[0];
    try { const out = this.callPrimitive(p.tool, x); const provenance = this.material == null ? "practice" : "request"; if (out === undefined) return { ran: false, provenance, why: "undefined result" }; if (provenance === "request") p.value = out; return { ran: true, out, provenance }; } catch (e) { return { ran: false, why: String(e.message ?? e) }; }
  }
  // particles: each moves toward its piece; the piece's spot follows its dimension's shape
  _move(W = 400, H = 400) {
    const pieces = [...this.pieces.values()];
    const home = new Map(); pieces.forEach((p, i) => {
      const s = SLOT[p.dimension] ?? 4, cx = 40 + (s % 3) * 140, cy = 60 + Math.floor(s / 3) * 180 + (i % 3) * 40;
      p.members.forEach((id, j) => {
        let dx = 0, dy = 0;                                      // the dimension's own shape of the members
        if (p.dimension === "Movement") dy = j * 14;             // stacked
        else if (p.dimension === "Evolution") { dx = (j % 2) * 28; dy = Math.floor(j / 2) * 14; }   // side by side
        else if (p.dimension === "Being") dx = (j % 5) * 16;     // one line of five
        else if (p.dimension === "Design") { dx = (j % 3 - 1) * 18; dy = Math.floor(j / 3) * 16; } // threes
        else { dx = Math.cos(j) * 20; dy = Math.sin(j) * 20; }   // Space: unresolved
        home.set(id, [cx + dx, cy + dy]);
      });
    });
    for (const u of this.units) {
      const [hx, hy] = home.get(u.id) ?? [u.x + (u.id % 3 - 1), u.y + (u.id % 2 ? 1 : -1)];
      u.vx = (u.vx + (hx - u.x) * 0.08) * 0.8; u.vy = (u.vy + (hy - u.y) * 0.08) * 0.8;
      u.x = Math.max(0, Math.min(W, u.x + u.vx)); u.y = Math.max(0, Math.min(H, u.y + u.vy));
    }
  }
  surface() { return [...this.pieces.values()]; }
}

return {get ["feelingName"](){return feelingName},get ["DynamicSwarm"](){return DynamicSwarm}};
})();
// MODULE sensory-splice.mjs
__mods["sensory-splice.mjs"]=(()=>{

// User-supplied numerical state transforms, scoped to individual cells.
// These are 8-number state buffers, not transformer KV caches.
const SENSORY_SCHEMA='synthia.live-chemical-touch/v1';
const PRIMITIVES={
 PlanExecute(cache,sensory){for(let i=0;i<8;i++)cache[i]=Math.tanh(sensory[i%sensory.length]*1.35+cache[i]*.4);return cache;},
 Review(cache,sensory){const mean=cache.reduce((a,b)=>a+b,0)/cache.length;for(let i=0;i<8;i++)cache[i]=cache[i]*.7+(sensory[i%sensory.length]-mean)*.5;return cache;},
 VoteSelect(cache){const max=Math.max(...cache.map(Math.abs),.001);for(let i=0;i<8;i++)cache[i]=Math.sign(cache[i])*Math.pow(Math.abs(cache[i]/max),.75);return cache;}
};
function spliceCache(target,source,offset){return Float32Array.from(target,(v,i)=>v*Math.cos(((i+offset)/target.length)*Math.PI*.25)+source[(i+offset)%source.length]*.65);}
function cosineSim(a,b){if(a.length!==b.length)throw Error('Schema mismatch');let dot=0,na=0,nb=0,n=0;for(let i=0;i<a.length;i++){if(a[i]==null||b[i]==null)continue;dot+=a[i]*b[i];na+=a[i]**2;nb+=b[i]**2;n++;}return n&&na&&nb?dot/Math.sqrt(na*nb):null;}
function sensoryPacket(food,senses){return {schema:SENSORY_SCHEMA,values:[...(food?.profile??Array(6).fill(null)),...['light','motion','sound','touch','acceleration','chemical'].map(k=>senses[k]?.value??null)],sources:[...Array(6).fill(food?'virtual food':'unavailable'),...['light','motion','sound','touch','acceleration','chemical'].map(k=>senses[k]?.source??'unavailable')]};}

return {get ["SENSORY_SCHEMA"](){return SENSORY_SCHEMA},get ["PRIMITIVES"](){return PRIMITIVES},get ["spliceCache"](){return spliceCache},get ["cosineSim"](){return cosineSim},get ["sensoryPacket"](){return sensoryPacket}};
})();
// MODULE organism.mjs
__mods["organism.mjs"]=(()=>{
const DynamicSwarm=__mods["dynamic_swarm.mjs"]["DynamicSwarm"];
const PRIMITIVES=__mods["sensory-splice.mjs"]["PRIMITIVES"];
const spliceCache=__mods["sensory-splice.mjs"]["spliceCache"];
const sensoryPacket=__mods["sensory-splice.mjs"]["sensoryPacket"];
const cosineSim=__mods["sensory-splice.mjs"]["cosineSim"];



// Virtual nutrients are digital resources, never measured chemistry. The existing
// DynamicSwarm remains responsible for executing primitives, bonding and growth.
const FOODS=Object.freeze({
  fruit:{label:'Citrus',energy:12,profile:[.85,.12,.08,.25,.15,.8]},
  protein:{label:'Umami',energy:18,profile:[.18,.9,.48,.55,.65,.42]},
  mineral:{label:'Minerals',energy:7,profile:[.12,.22,.9,.52,.35,.18]},
  water:{label:'Water',energy:3,profile:[.04,.03,.09,.5,.02,.06]}
});
const clamp=(x,a=0,b=1)=>Math.max(a,Math.min(b,x));
const DIMS=['Movement','Being','Evolution','Design'];
const CHANNELS=['light','motion','sound','touch','acceleration','chemical'];
class Organism {
  constructor(){this.body=new DynamicSwarm();this.events=[];this.cells=new Map();this.intake=0;this.spent=0;this.waste=0;this.pressure=0;this.memory=new Map();this.activeFood=null;this.senses={};this.last=null;this.voice=null;this.syncCells();}
  syncCells(){const live=new Set(this.body.units.map(u=>u.id));for(const [id,c] of this.cells)if(!live.has(id)){this.waste+=c.reserve+c.tissue;this.cells.delete(id);}for(const u of this.body.units)if(!this.cells.has(u.id))this.cells.set(u.id,{reserve:0,tissue:0,cache:new Float32Array(8),affinity:{},signature:null,chain:null});}
  dispatch(event,record=true){
    if(!event||typeof event.type!=='string')throw Error('Invalid event');
    if(record&&this.events.length>=12000)throw Error('Session journal full. Export before continuing.');
    let result;
    if(event.type==='feed'){
      const f=FOODS[event.food];if(!f)throw Error('Unknown virtual food');
      this.syncCells();this.intake+=f.energy;this.activeFood=event.food;this.voice=null;
      // Each unit owns its own reserve; capacity limits excess intake. No central agent controls computation.
      const total=[...this.cells.values()].reduce((s,c)=>s+(c.affinity[event.food]??1),0);let accepted=0;
      for(const c of this.cells.values()){const share=f.energy*(c.affinity[event.food]??1)/total;let n=Math.min(share,2-c.reserve);c.reserve+=n;accepted+=n;}
      this.waste+=Math.max(0,f.energy-accepted);this.body.say([...f.profile],'respond');this.pressure=clamp(this.pressure+.22);
      result={source:'virtual food',food:event.food,accepted,waste:f.energy-accepted};
    }else if(event.type==='sense'){
      if(!CHANNELS.includes(event.channel)||!Number.isFinite(event.value)||event.value<0||event.value>1||!['device','virtual','touch'].includes(event.source))throw Error('Invalid sensor packet');
      this.senses[event.channel]={value:event.value,source:event.source,tick:this.body.t};this.pressure=clamp(this.pressure+event.value*.04);result={source:event.source,channel:event.channel};
    }else if(event.type==='clear-sense'){
      if(!CHANNELS.includes(event.channel))throw Error('Unknown channel');delete this.senses[event.channel];result={cleared:event.channel};
    }else if(event.type==='utter'){
      if(typeof event.text!=='string'||!event.text.trim()||event.text.length>240||!['human','tinyllama','qwen','deterministic'].includes(event.source))throw Error('Invalid utterance');
      this.activeFood=null;this.voice={text:event.text,source:event.source,tick:this.body.t};this.body.say(event.text,'build');this.pressure=0;result={source:event.source,directive:event.text};
    }else if(event.type==='step'){
      const fired=this.body.units.filter(u=>{const day=this.body.today();return u.tone===day.tone||u.sign===day.sign;});
      // Deliver the available sensory channels as actual material when not currently digesting food or a directive.
      if(!this.activeFood&&!this.voice&&Object.keys(this.senses).length){this.body.say(CHANNELS.map(k=>this.senses[k]?.value??0),'respond');}
      const before=this.body.units.length;const receipt=this.body.step();this.syncCells();
      const executions=[];const sensory=sensoryPacket(this.activeFood?FOODS[this.activeFood]:null,this.senses);const values=sensory.values.map(v=>v??0);const previous=new Map([...this.cells].map(([id,c])=>[id,Float32Array.from(c.cache)]));let spliceCount=0;
      for(const u of fired){const c=this.cells.get(u.id);if(!c)continue;
        const requested=u.out!==undefined,practiced=u.practiceOut!==undefined;
        // Local function buffer adapts on the measured result; no organizer or global cache.
        const similarity=c.signature?cosineSim(sensory.values,c.signature):null;
        const chain=requested?['PlanExecute','VoteSelect']:['Review'];
        let next=Float32Array.from(c.cache);for(const name of chain)next=PRIMITIVES[name](next,values);
        for(const edge of u.bonds){const other=edge.a===u.id?edge.b:edge.a;const prior=previous.get(other);if(prior){next=spliceCache(next,prior,2);spliceCount++;}}
        c.cache=Float32Array.from(next,v=>clamp(v,-3,3));c.chain=chain;c.signature=[...sensory.values];
        if(this.activeFood){const k=this.activeFood; c.affinity[k]=clamp((c.affinity[k]??1)+(requested?.06:-.04),.25,2);}
        executions.push({id:u.id,kind:u.kind,requested,practiced,chain,similarity});
        // Compute cost is simulated and does not disable the original swarm's rehearsal or gate.
        const cost=Math.min(c.reserve,.08);c.reserve-=cost;this.spent+=cost;
        if(requested&&c.reserve>0){const growth=Math.min(c.reserve,.045,1-c.tissue);c.reserve-=growth;c.tissue+=growth;}
        if(c.reserve<.00001&&c.tissue>0){const loss=Math.min(.018,c.tissue);c.tissue-=loss;this.spent+=loss;}
      }
      if(this.activeFood){const key=this.activeFood;const m=this.memory.get(key)??{attempts:0,successes:0,weight:1};m.attempts+=receipt.execution.requestAttempted;m.successes+=receipt.execution.requestSucceeded;
        // Outcome-based evidence, not a guessed reward from pre-action variance.
        const ratio=receipt.execution.requestAttempted?receipt.execution.requestSucceeded/receipt.execution.requestAttempted:0;m.weight=clamp(m.weight+(ratio-.5)*.12,.15,3);this.memory.set(key,m);}
      this.pressure=clamp(this.pressure+.025+receipt.fired/Math.max(1,before)*.12);
      this.last={tick:this.body.t,food:this.activeFood,receipt,executions,spliceCount,sensory,growth:this.body.units.length-before};result=this.last;
    }else if(event.type==='rest'){
      this.activeFood=null;this.voice=null;this.body.say(null,'respond');result={rest:true};
    }else if(event.type==='feedback'){
      if(!this.activeFood||!this.last||this.last.food!==this.activeFood||this.last.tick!==this.body.t||![-.35,.25].includes(event.delta)||!this.memory.has(this.activeFood))throw Error('Feedback requires an evaluated meal');
      const m=this.memory.get(this.activeFood);m.weight=clamp(m.weight+event.delta,.15,3);m.humanFeedback=(m.humanFeedback??0)+1;for(const e of this.last.executions){if(!e.requested)continue;const c=this.cells.get(e.id);if(c)c.affinity[this.activeFood]=clamp((c.affinity[this.activeFood]??1)+event.delta,.25,2);}result={food:this.activeFood,weight:m.weight};
    }else throw Error('Unknown event');
    if(record)this.events.push(structuredClone(event));return result;
  }
  snapshot(){
    const reserve=[...this.cells.values()].reduce((s,c)=>s+c.reserve,0),tissue=[...this.cells.values()].reduce((s,c)=>s+c.tissue,0);
    const bits=Array.from({length:6},(_,i)=>Number((this.last?.executions??[]).some(e=>e.requested&&this.body.units.find(u=>u.id===e.id)?.address.line===i+1)));
    const active=new Set(this.last?.executions.filter(e=>e.requested||e.practiced).map(e=>e.id)??[]);
    const dim=Object.fromEntries(DIMS.map(d=>{const group=this.body.units.filter(u=>u.address.dimension===d);return [d,group.length?group.filter(u=>active.has(u.id)).length/group.length:0];}));
    const bonds=[...new Map(this.body.units.flatMap(u=>u.bonds).map(b=>[`${b.a}:${b.b}`,b])).values()];
    const cross=bonds.filter(b=>{const a=this.body.units.find(u=>u.id===b.a)?.address.dimension,c=this.body.units.find(u=>u.id===b.b)?.address.dimension;return DIMS.includes(a)&&DIMS.includes(c)&&a!==c;}).length;
    const bins=Array.from({length:6},(_,i)=>clamp([...this.cells.values()].reduce((a,c)=>a+Math.abs(c.cache[i]),0)/Math.max(1,this.cells.size)));
    return {bits,bins,tick:this.body.t,units:this.body.units.length,bonds:bonds.length,crossDimensionBonds:cross,dim,spaceMapping:'unresolved; cross-dimensional bonds are an observed relation, not a chart mapping',reserve,tissue,intake:this.intake,spent:this.spent,waste:this.waste,pressure:this.pressure,last:this.last,food:this.activeFood,voice:this.voice,senses:structuredClone(this.senses),memory:Object.fromEntries(this.memory)};
  }
  export(){return {version:1,events:structuredClone(this.events),snapshot:this.snapshot()};}
  static restore(saved){if(saved?.version!==1||!Array.isArray(saved.events)||saved.events.length>12000)throw Error('Unsupported journal');const o=new Organism();for(const e of saved.events)o.dispatch(e);return o;}
}

return {get ["FOODS"](){return FOODS},get ["Organism"](){return Organism}};
})();
// MODULE organism-ui.mjs
__mods["organism-ui.mjs"]=await (async ()=>{
const Organism=__mods["organism.mjs"]["Organism"];
const FOODS=__mods["organism.mjs"]["FOODS"];

const $=id=>document.getElementById(id);let o=new Organism(),running=true,auto=false,busy=false,voiceOn=false,humOn=false,variant=0,localAudio=null,humOsc=[],humGain=[],speaking=false,lastAuto=0,db=null,storageMode='memory only',saveTimer,saveChain=Promise.resolve();
const palettes=[['#ff7caa','#91e8ff','#ffd6ae','#9d92ff'],['#8adfff','#b6a6ff','#54f6dc','#e5befc'],['#ffb45e','#a6efff','#94fdaa','#f9ecc0']];const variantNames=['coral','nebula','forest'];
function error(e){$('error').textContent=String(e?.message??e);}
function persist(){clearTimeout(saveTimer);saveTimer=setTimeout(()=>{let data=o.export();saveChain=saveChain.catch(()=>{}).then(async()=>{try{if(db){await new Promise((resolve,reject)=>{const tx=db.transaction('journal','readwrite');tx.objectStore('journal').put(data,'current');tx.oncomplete=resolve;tx.onerror=()=>reject(tx.error);tx.onabort=()=>reject(tx.error);});}else{localStorage.setItem('synthia.organism.v1',JSON.stringify(data));storageMode='localStorage';}$('storage').textContent=`${storageMode} · ${data.events.length} events saved`;}catch(e){$('storage').textContent='Persistence unavailable — export your journal';error(e);}});},250);}
async function restore(){try{db=await new Promise((resolve,reject)=>{const req=indexedDB.open('SynthiaOrganismV1',1);req.onupgradeneeded=()=>req.result.createObjectStore('journal');req.onsuccess=()=>resolve(req.result);req.onerror=()=>reject(req.error);req.onblocked=()=>reject(Error('Database blocked'));});storageMode='IndexedDB';const data=await new Promise((resolve,reject)=>{const r=db.transaction('journal').objectStore('journal').get('current');r.onsuccess=()=>resolve(r.result);r.onerror=()=>reject(r.error);});if(data)o=Organism.restore(data);}catch(e){try{const data=JSON.parse(localStorage.getItem('synthia.organism.v1')??'null');if(data)o=Organism.restore(data);storageMode='localStorage';}catch{error('Could not restore journal. Export is still available.');}}$('storage').textContent=storageMode;}
function act(e){try{const result=o.dispatch(e);renderStats();persist();return result;}catch(err){error(err);running=false;$('pause').textContent='Resume';return null;}}
function renderStats(){const s=o.snapshot();$('live').textContent=`${running?'LIVE':'PAUSED'} · TICK ${s.tick}`;$('identity').textContent=`◇ ${s.bits.join('')}`;$('reserve').textContent=s.reserve.toFixed(1);$('tissue').textContent=s.tissue.toFixed(1);$('units').textContent=s.units;$('pressurePct').textContent=Math.round(s.pressure*100)+'%';$('pressure').style.width=s.pressure*100+'%';$('space').textContent=`Space: ${s.crossDimensionBonds} cross-dim bonds`;$('sceneStatus').textContent=`${s.bonds} earned bonds · ${s.last?.receipt.feeling??'idle'}`;$('dimensions').replaceChildren(...Object.entries(s.dim).map(([k,v])=>{const d=document.createElement('div');d.className='dim';d.textContent=k;const b=document.createElement('b');b.textContent=Math.round(v*100)+'%';d.append(b);return d;}));const x=s.last?.receipt.execution;$('trace').textContent=x?`${x.requestSucceeded}/${x.requestAttempted} material executions · ${x.practiceSucceeded}/${x.practiceAttempted} practice · ${s.last.spliceCount} bond splices`:'No execution yet';$('meal').textContent=s.food?`${FOODS[s.food].label} · ${s.intake.toFixed(1)} total received · ${s.spent.toFixed(1)} used · ${s.waste.toFixed(1)} excess`:'No active meal.';$('resonate').disabled=$('dissonance').disabled=!s.food||!s.memory[s.food];$('utterance').textContent=s.voice?`${s.voice.source}: ${s.voice.text}`:'No active utterance.';$('memory').textContent=Object.entries(s.memory).map(([k,m])=>`${FOODS[k].label}  ${m.successes}/${m.attempts} successful primitive executions  ·  preference ${m.weight.toFixed(2)}`).join('\n')||'No meal outcome recorded yet.';$('senses').textContent=Object.entries(s.senses).map(([k,v])=>`${k}: ${v.value.toFixed(2)} [${v.source}]`).join(' · ')||'No live readings. Tap or drag across the body.';$('log').textContent=`Resources: ${s.intake.toFixed(3)} = reserve ${s.reserve.toFixed(3)} + tissue ${s.tissue.toFixed(3)} + used ${s.spent.toFixed(3)} + excess ${s.waste.toFixed(3)}\n`+(s.last?.executions.map(e=>`${e.kind}: ${e.requested?'material processed':e.practiced?'rehearsal only':'no result'}`).join('\n')??'');}
function speech(text){if(!voiceOn||!('speechSynthesis' in window))return;const local=speechSynthesis.getVoices().find(v=>v.localService&&v.lang.startsWith('en'));if(!local){$('llm').textContent='No local English speech voice available';return;}const u=new SpeechSynthesisUtterance(text);u.voice=local;u.rate=.95+o.snapshot().dim.Movement*.4;u.pitch=.8+o.snapshot().dim.Evolution*.5;u.onstart=()=>speaking=true;u.onend=u.onerror=()=>speaking=false;speechSynthesis.cancel();speechSynthesis.speak(u);}
function utter(text,source){if(act({type:'utter',text,source})){speech(text);act({type:'step'});}}
async function manifest(){if(busy)return;const model=$('model').value;if(model==='none'){$('llm').textContent='Select a voice or enter your own directive.';return;}busy=true;$('fire').disabled=true;const before=o.snapshot();try{if(model==='deterministic'){utter(`Observed ${before.units} units, ${before.bonds} bonds, reserve ${before.reserve.toFixed(1)}.`, 'deterministic');$('llm').textContent='Deterministic state report, not neural inference.';}else{$('llm').textContent=`Waiting for ${model} on local Ollama…`;const ctrl=new AbortController(),timer=setTimeout(()=>ctrl.abort(),120000);try{const prompt=JSON.stringify({tick:before.tick,food:before.food,reserve:before.reserve,tissue:before.tissue,senses:before.senses,last:before.last?.receipt,instruction:'Speak one short directive grounded in these measured observations. No invented sensations or actions. Under 20 words.'});const response=await fetch('http://127.0.0.1:11434/api/generate',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({model,prompt,stream:false,options:{num_predict:48,temperature:.5}}),signal:ctrl.signal});if(!response.ok)throw Error(`HTTP ${response.status}`);const data=await response.json();if(!data.response?.trim())throw Error('Model returned no text');utter(data.response.trim().slice(0,240),model==='tinyllama'?'tinyllama':'qwen');$('llm').textContent=`Local ${data.model??model} responded; body executed its directive. Next generation sees receipt.`;}finally{clearTimeout(timer);}}}catch(e){$('llm').textContent=`Local inference unavailable: ${e.message}. Body still running; no synthetic model reply.`;}finally{busy=false;$('fire').disabled=false;lastAuto=performance.now();}}
$('pause').onclick=()=>{running=!running;$('pause').textContent=running?'Pause':'Resume';$('pause').classList.toggle('on',running);renderStats();};document.querySelectorAll('[data-food]').forEach(b=>b.onclick=()=>{act({type:'feed',food:b.dataset.food});act({type:'step'});});$('rest').onclick=()=>act({type:'rest'});$('resonate').onclick=()=>act({type:'feedback',delta:.25});$('dissonance').onclick=()=>act({type:'feedback',delta:-.35});$('send').onclick=()=>{const t=$('words').value.trim();if(t){utter(t,'human');$('words').value='';}};$('words').addEventListener('keydown',e=>{if(e.key==='Enter')$('send').click();});$('fire').onclick=manifest;$('voice').onclick=()=>{voiceOn=!voiceOn;$('voice').textContent=`Speech ${voiceOn?'on':'off'}`;$('voice').classList.toggle('on',voiceOn);if(!voiceOn&&'speechSynthesis'in window){speechSynthesis.cancel();speaking=false;}};$('auto').onclick=()=>{auto=!auto;$('auto').textContent=`Pressure auto ${auto?'on':'off'}`;$('auto').classList.toggle('on',auto);};$('variant').onclick=()=>{variant=(variant+1)%palettes.length;$('variant').textContent=`Palette: ${variantNames[variant]}`;};$('atlasBtn').onclick=()=>{$('atlas').hidden=!$('atlas').hidden;};$('export').onclick=()=>{const url=URL.createObjectURL(new Blob([JSON.stringify(o.export(),null,2)],{type:'application/json'}));const a=document.createElement('a');a.href=url;a.download='synthia-organism-journal.json';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);};
$('hum').onclick=async()=>{if(!localAudio){const AC=window.AudioContext||window.webkitAudioContext;if(!AC){error('WebAudio unavailable');return;}localAudio=new AC();const master=localAudio.createGain();master.gain.value=.10;master.connect(localAudio.destination);for(let i=0;i<6;i++){const osc=localAudio.createOscillator(),g=localAudio.createGain();osc.type='sine';g.gain.value=0;osc.connect(g);g.connect(master);osc.start();humOsc.push(osc);humGain.push(g);}}await localAudio.resume();humOn=!humOn;$('hum').textContent=`Hum ${humOn?'on':'off'}`;$('hum').classList.toggle('on',humOn);if(!humOn)humGain.forEach(g=>g.gain.setTargetAtTime(0,localAudio.currentTime,.1));};
let mic=null,mc=null,an=null,camera=null,vid=null,prev=null,imu=false,accel=null;const sample=document.createElement('canvas');sample.width=sample.height=16;const sampleCtx=sample.getContext('2d',{willReadFrequently:true});
function sense(channel,value,source='device'){if(Number.isFinite(value))act({type:'sense',channel,value:Math.max(0,Math.min(1,value)),source});}
$('mic').onclick=async()=>{try{if(mic){mic.getTracks().forEach(t=>t.stop());mic=null;an=null;await mc.close();act({type:'clear-sense',channel:'sound'});$('mic').textContent='Mic off';$('mic').classList.remove('on');return;}mic=await navigator.mediaDevices.getUserMedia({audio:true});mc=new AudioContext();await mc.resume();an=mc.createAnalyser();an.fftSize=256;mc.createMediaStreamSource(mic).connect(an);$('mic').textContent='Mic live';$('mic').classList.add('on');}catch(e){error(e);}};
$('camera').onclick=async()=>{try{if(camera){camera.getTracks().forEach(t=>t.stop());camera=null;vid.srcObject=null;prev=null;for(const channel of ['light','motion'])act({type:'clear-sense',channel});$('camera').textContent='Camera off';$('camera').classList.remove('on');return;}camera=await navigator.mediaDevices.getUserMedia({video:{facingMode:'environment',width:64,height:64}});vid=document.createElement('video');vid.muted=true;vid.playsInline=true;vid.srcObject=camera;await vid.play();$('camera').textContent='Camera live';$('camera').classList.add('on');}catch(e){error(e);}};
const motion=e=>{if(imu&&e.accelerationIncludingGravity){const a=e.accelerationIncludingGravity;accel=Math.min(1,Math.hypot(a.x??0,a.y??0,a.z??0)/25);}};window.addEventListener('devicemotion',motion);$('imu').onclick=async()=>{try{if(!imu){if(!('DeviceMotionEvent'in window))throw Error('Motion sensor API unavailable');if(typeof DeviceMotionEvent.requestPermission==='function'&&await DeviceMotionEvent.requestPermission()!=='granted')throw Error('Motion permission denied');}imu=!imu;$('imu').textContent=imu?'Motion enabled':'Motion off';$('imu').classList.toggle('on',imu);if(!imu){accel=null;act({type:'clear-sense',channel:'acceleration'});}}catch(e){error(e);}};$('chem').onclick=()=>sense('chemical',Math.random(),'virtual');
let lastTouch=0;$('body').onpointerdown=e=>{sense('touch',e.pressure||.5,'touch');lastTouch=performance.now();$('body').setPointerCapture(e.pointerId);};$('body').onpointermove=e=>{if(e.buttons&&performance.now()-lastTouch>200){sense('touch',e.pressure||.6,'touch');lastTouch=performance.now();}};function endTouch(){act({type:'clear-sense',channel:'touch'});}$('body').onpointerup=endTouch;$('body').onpointercancel=endTouch;
function poll(){if(an&&!speaking&&!humOn){const arr=new Float32Array(an.fftSize);an.getFloatTimeDomainData(arr);sense('sound',Math.sqrt(arr.reduce((s,v)=>s+v*v,0)/arr.length));}else if(an&&o.senses.sound)act({type:'clear-sense',channel:'sound'});if(camera&&vid.readyState>=2){sampleCtx.drawImage(vid,0,0,16,16);const f=sampleCtx.getImageData(0,0,16,16).data,l=[];for(let i=0;i<f.length;i+=4)l.push((.299*f[i]+.587*f[i+1]+.114*f[i+2])/255);sense('light',l.reduce((a,b)=>a+b,0)/256);if(prev)sense('motion',Math.min(1,l.reduce((a,b,i)=>a+Math.abs(b-prev[i]),0)/256*5));prev=l;}if(imu&&accel!==null)sense('acceleration',accel);}
const canvas=$('body'),ctx=canvas.getContext('2d');let frame=0,points=new Map(),lastTick=-1;const dimColors={Movement:0,Evolution:1,Being:2,Design:3,Space:1};
function rgb(hex){return [1,3,5].map(i=>parseInt(hex.slice(i,i+2),16));}function alpha(hex,a){return `rgba(${rgb(hex).join(',')},${a})`;}
function draw(){const w=canvas.clientWidth,h=canvas.clientHeight,dpr=Math.min(2,devicePixelRatio||1);if(canvas.width!==Math.round(w*dpr)||canvas.height!==Math.round(h*dpr)){canvas.width=Math.round(w*dpr);canvas.height=Math.round(h*dpr);}ctx.setTransform(dpr,0,0,dpr,0,0);ctx.clearRect(0,0,w,h);const s=o.snapshot(),p=palettes[variant],t=performance.now()/1000,sc=Math.min(w/380,h/470),cx=w*.5,cy=h*.49;ctx.save();ctx.translate(cx,cy);ctx.scale(sc,sc);const growth=1+Math.min(.52,s.tissue/22);const glow=ctx.createRadialGradient(0,-8,0,0,20,190);glow.addColorStop(0,alpha(p[1],.1));glow.addColorStop(.45,alpha(p[0],.035));glow.addColorStop(1,'rgba(0,0,0,0)');ctx.fillStyle=glow;ctx.fillRect(-200,-240,400,480);
// Form envelopes are projections, not extra simulated units. Anatomical growth
// scales with local accumulated tissue. Existing x/y and bond edges move glyphs.
const breathe=Math.sin(t*1.7)*2.2;const active=new Set(s.last?.executions.filter(x=>x.requested||x.practiced).map(x=>x.id)??[]);const layers=8;
for(let k=layers-1;k>=0;k--){const z=k/layers,spread=1+z*.17;ctx.beginPath();ctx.moveTo(-18,-72);ctx.bezierCurveTo(-33,-91,-51,-113,-38,-145);ctx.bezierCurveTo(-25,-181,20,-183,39,-146);ctx.bezierCurveTo(53,-116,35,-90,19,-72);ctx.bezierCurveTo((53+z*14)*growth,-58,82*growth,-39,68*growth,3);ctx.bezierCurveTo(63*growth,48,53*growth,70,77*growth,122);ctx.bezierCurveTo(31*growth,145,-15*growth,158,-79*growth,119);ctx.bezierCurveTo(-48*growth,70,-61*growth,34,-73*growth,-1);ctx.bezierCurveTo(-85*growth,-41,-54*growth,-58,-18,-72);ctx.closePath();ctx.strokeStyle=alpha(p[k%4],.13+.06*(1-z));ctx.lineWidth=.8;ctx.save();ctx.translate(0,breathe*z);ctx.scale(spread,1+z*.03);ctx.stroke();ctx.fillStyle=alpha(p[k%4],.012);ctx.fill();ctx.restore();}
// Fine wire strands radiate from the head and connection glows correspond to real activity.
for(let k=0;k<31;k++){const a=k/30*Math.PI*2;const startX=Math.cos(a)*35,startY=-138+Math.sin(a)*28;const drift=Math.sin(t*1.25+k*.71)*9;const curl=Math.cos(t*.6+k)*10;const endX=Math.cos(a)*115+drift,endY=-137+Math.sin(a)*67+curl;ctx.beginPath();ctx.moveTo(startX,startY);ctx.bezierCurveTo(Math.cos(a)*56,-170+Math.sin(a)*52,Math.cos(a)*93+drift,-154+Math.sin(a)*65,endX,endY);ctx.strokeStyle=alpha(p[k%4],.26);ctx.lineWidth=.55;ctx.stroke();}
for(let i=0;i<14;i++){const a=(i-6.5)*.28,ox=Math.sin(a)*62*growth,drift=Math.sin(t*1.4+i*.5)*12;ctx.beginPath();ctx.moveTo(ox,65);ctx.bezierCurveTo(ox+20*Math.cos(i),105,ox+drift,160,ox*1.2+drift,196+Math.sin(i)*12);ctx.lineWidth=1;ctx.strokeStyle=alpha(p[i%4],.25);ctx.stroke();}
const liveIds=new Set();for(const u of o.body.units){liveIds.add(u.id);const q=u.x/400-.5,r=u.y/400;const head=r<.25;const y=head?-164+r*240:-83+(r-.25)*250;const width=head?49:Math.max(26,Math.sin((r-.25)/.75*Math.PI)*66+20)*growth;const c=o.cells.get(u.id),x=q*2*width+(c?.cache[0]??0)*3;const prev=points.get(u.id)??{x,y};prev.x+=(x-prev.x)*.09;prev.y+=(y-prev.y)*.09;points.set(u.id,prev);}for(const id of points.keys())if(!liveIds.has(id))points.delete(id);
const edges=new Map();for(const u of o.body.units)for(const b of u.bonds)edges.set(`${b.a}:${b.b}`,b);for(const b of edges.values()){const a=points.get(b.a),d=points.get(b.b);if(!a||!d)continue;ctx.beginPath();ctx.moveTo(a.x,a.y);ctx.quadraticCurveTo((a.x+d.x)*.5+Math.sin(t+b.a)*8,(a.y+d.y)*.5,d.x,d.y);ctx.strokeStyle=alpha(p[1],(active.has(b.a)||active.has(b.b)) ? .64 : .22);ctx.lineWidth=active.has(b.a)||active.has(b.b)?1.15:.55;ctx.stroke();}
for(const u of o.body.units){const {x,y}=points.get(u.id),c=p[dimColors[u.address.dimension]??0],on=active.has(u.id),cell=o.cells.get(u.id);ctx.shadowColor=c;ctx.shadowBlur=on?13:4;ctx.fillStyle=alpha(c,on?.98:.58);ctx.beginPath();ctx.arc(x,y,1.5+(cell?.tissue??0)*3+(on?1.1:0),0,2*Math.PI);ctx.fill();ctx.shadowBlur=on?5:0;ctx.font=`${on?9:6.5}px ui-monospace,monospace`;ctx.fillStyle=alpha(c,on?.95:.46);ctx.textAlign='center';ctx.fillText(u.kind.slice(0,17),x,y-4.5);}
ctx.shadowBlur=0;ctx.font='10px ui-monospace,monospace';ctx.fillStyle=alpha(p[1],.7);ctx.textAlign='center';ctx.fillText('◈',0,-77);ctx.fillText('·',0,-45);if(s.voice&&s.tick-s.voice.tick<4){const a=(s.tick-s.voice.tick+((t*2)%1))/4;ctx.strokeStyle=alpha(p[0],Math.max(0,.48*(1-a)));ctx.beginPath();ctx.ellipse(0,-77,10+a*83,6+a*35,0,0,Math.PI*2);ctx.stroke();}ctx.restore();if(humOn&&localAudio){const now=localAudio.currentTime,base=105+85*s.dim.Being,formants=[[730,1090,2440],[270,2290,3010],[300,870,2240],[530,1840,2480],[570,840,2410]],f=formants[(s.bits[0]*4+s.bits[1]*2+s.bits[2])%formants.length],fre=[base,base*2,...f,f[2]*1.15];humOsc.forEach((osc,i)=>{osc.frequency.setTargetAtTime(fre[i],now,.12);humGain[i].gain.setTargetAtTime((.02+.10*s.bins[i])*(s.bits[i]?1:.25)*(speaking?.2:1),now,.12);});}requestAnimationFrame(draw);}
await restore();for(const [channel,v] of Object.entries(o.senses))if(v.source==='device'||v.source==='touch')act({type:'clear-sense',channel});renderStats();requestAnimationFrame(draw);setInterval(()=>{if(running){act({type:'step'});if(auto&&o.pressure>=1&&!busy&&performance.now()-lastAuto>8000)manifest();}},650);setInterval(()=>{if(running)poll();},1800);window.addEventListener('pagehide',()=>{mic?.getTracks().forEach(t=>t.stop());camera?.getTracks().forEach(t=>t.stop());});
// Expose only inspectable public snapshot, not private model or peer data.
window.synthiaObservation=()=>o.snapshot();

return {};
})();
})().catch(e=>{document.getElementById('error').textContent='Startup failed: '+e.message;document.getElementById('live').textContent='STARTUP FAILED';console.error(e);});