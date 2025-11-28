(() => {
  "use strict";
  var e = {
      750: (e, t, n) => {
        n.r(t), n.d(t, {
          default: () => E
        });
        var a = n(8152),
          r = n(7757),
          i = n.n(r),
          o = n(9766),
          u = n(6742),
          l = n(7901),
          m = n(5012),
          d = n(3936),
          c = ["Copper Ore", "Iron Ore", "Wood Log", "Stone", "Coal", "Wolframite"],
          s = [{
            name: "Wood Plank",
            itemsPerMin: 15,
            building: "Workshop",
            value: 1,
            ingredientList: [{
              name: "Wood Log",
              amount: 1
            }]
          }, {
            name: "Wood Frame",
            itemsPerMin: 7.5,
            building: "Workshop",
            value: 4,
            ingredientList: [{
              name: "Wood Plank",
              amount: 4
            }]
          }, {
            name: "Copper Wire",
            itemsPerMin: 30,
            building: "Workshop",
            value: 2,
            ingredientList: [{
              name: "Copper Ingot",
              amount: 1.5
            }]
          }, {
            name: "Heat Sink",
            itemsPerMin: 10,
            building: "Workshop",
            value: 5,
            ingredientList: [{
              name: "Copper Ingot",
              amount: 5
            }]
          }, {
            name: "Iron Gear",
            itemsPerMin: 15,
            building: "Workshop",
            value: 2,
            ingredientList: [{
              name: "Iron Ingot",
              amount: 2
            }]
          }, {
            name: "Iron Plating",
            itemsPerMin: 20,
            building: "Workshop",
            value: 2,
            ingredientList: [{
              name: "Iron Ingot",
              amount: 2
            }]
          }, {
            name: "Steel Rod",
            itemsPerMin: 15,
            building: "Workshop",
            value: 35,
            ingredientList: [{
              name: "Steel",
              amount: 3
            }]
          }, {
            name: "Sand",
            itemsPerMin: 40,
            building: "Workshop",
            value: 1,
            ingredientList: [{
              name: "Stone",
              amount: 1
            }]
          }, {
            name: "Condenser Lens",
            itemsPerMin: 20,
            building: "Workshop",
            value: 12,
            ingredientList: [{
              name: "Glass",
              amount: 3
            }]
          }, {
            name: "Carbon Fiber",
            itemsPerMin: 7.5,
            building: "Workshop",
            value: 24,
            ingredientList: [{
              name: "Graphite",
              amount: 4
            }]
          }, {
            name: "Coupler",
            itemsPerMin: 6,
            building: "Workshop",
            value: 24,
            ingredientList: [{
              name: "Tungsten Carbide",
              amount: 1
            }]
          }, {
            name: "Iron Ingot",
            itemsPerMin: 30,
            building: "Furnace",
            value: 1,
            ingredientList: [{
              name: "Iron Ore",
              amount: 1
            }]
          }, {
            name: "Copper Ingot",
            itemsPerMin: 30,
            building: "Furnace",
            value: 1,
            ingredientList: [{
              name: "Copper Ore",
              amount: 1
            }]
          }, {
            name: "Silicon",
            itemsPerMin: 20,
            building: "Furnace",
            value: 2,
            ingredientList: [{
              name: "Sand",
              amount: 2
            }]
          }, {
            name: "Glass",
            itemsPerMin: 10,
            building: "Furnace",
            value: 4,
            ingredientList: [{
              name: "Sand",
              amount: 4
            }]
          }, {
            name: "Tungsten Ore",
            itemsPerMin: 24,
            building: "Furnace",
            value: 5,
            ingredientList: [{
              name: "Wolframite",
              amount: 5
            }]
          }, {
            name: "Electromagnet",
            itemsPerMin: 7.5,
            building: "Machine Shop",
            value: 14,
            ingredientList: [{
              name: "Copper Wire",
              amount: 6
            }, {
              name: "Iron Ingot",
              amount: 2
            }]
          }, {
            name: "Logic Circuit",
            itemsPerMin: 10,
            building: "Machine Shop",
            value: 10,
            ingredientList: [{
              name: "Copper Wire",
              amount: 3
            }, {
              name: "Silicon",
              amount: 2
            }]
          }, {
            name: "Metal Frame",
            itemsPerMin: 5,
            building: "Machine Shop",
            value: 12,
            ingredientList: [{
              name: "Wood Frame",
              amount: 1
            }, {
              name: "Iron Plating",
              amount: 4
            }]
          }, {
            name: "Battery",
            itemsPerMin: 2.5,
            building: "Machine Shop",
            value: 150,
            ingredientList: [{
              name: "Electromagnet",
              amount: 8
            }, {
              name: "Graphite",
              amount: 8
            }]
          }, {
            name: "Rotor",
            itemsPerMin: 10,
            building: "Machine Shop",
            value: 40,
            ingredientList: [{
              name: "Iron Plating",
              amount: 2
            }, {
              name: "Steel Rod",
              amount: 1
            }]
          }, {
            name: "Nano Wire",
            itemsPerMin: 5,
            building: "Machine Shop",
            value: 60,
            ingredientList: [{
              name: "Glass",
              amount: 4
            }, {
              name: "Carbon Fiber",
              amount: 2
            }]
          }, {
            name: "Graphite",
            itemsPerMin: 15,
            building: "Forge",
            value: 6,
            ingredientList: [{
              name: "Wood Log",
              amount: 3
            }, {
              name: "Coal",
              amount: 3
            }]
          }, {
            name: "Steel",
            itemsPerMin: 7.5,
            building: "Forge",
            value: 12,
            ingredientList: [{
              name: "Iron Ore",
              amount: 6
            }, {
              name: "Graphite",
              amount: 1
            }]
          }, {
            name: "Concrete",
            itemsPerMin: 7.5,
            building: "Forge",
            value: 40,
            ingredientList: [{
              name: "Sand",
              amount: 10
            }, {
              name: "Steel Rod",
              amount: 1
            }]
          }, {
            name: "Tungsten Carbide",
            itemsPerMin: 12,
            building: "Forge",
            value: 16,
            ingredientList: [{
              name: "Tungsten Ore",
              amount: 2
            }, {
              name: "Graphite",
              amount: 1
            }]
          }, {
            name: "Computer",
            itemsPerMin: 7.5,
            building: "Industrial Factory",
            value: 60,
            ingredientList: [{
              name: "Heat Sink",
              amount: 3
            }, {
              name: "Metal Frame",
              amount: 1
            }, {
              name: "Logic Circuit",
              amount: 3
            }]
          }, {
            name: "Electric Motor",
            itemsPerMin: 3,
            building: "Industrial Factory",
            value: 250,
            ingredientList: [{
              name: "Iron Gear",
              amount: 4
            }, {
              name: "Rotor",
              amount: 2
            }, {
              name: "Battery",
              amount: 1
            }]
          }, {
            name: "Electron Microscope",
            itemsPerMin: 2.5,
            building: "Manufacturer",
            value: 300,
            ingredientList: [{
              name: "Condenser Lens",
              amount: 4
            }, {
              name: "Electromagnet",
              amount: 8
            }, {
              name: "Metal Frame",
              amount: 2
            }, {
              name: "Nano Wire",
              amount: 2
            }]
          }, {
            name: "Turbocharger",
            itemsPerMin: 4,
            building: "Manufacturer",
            value: 250,
            ingredientList: [{
              name: "Iron Gear",
              amount: 8
            }, {
              name: "Logic Circuit",
              amount: 4
            }, {
              name: "Nano Wire",
              amount: 2
            }, {
              name: "Coupler",
              amount: 4
            }]
          }, {
            name: "Super Computer",
            itemsPerMin: 2,
            building: "Manufacturer",
            value: 250,
            ingredientList: [{
              name: "Computer",
              amount: 2
            }, {
              name: "Heat Sink",
              amount: 8
            }, {
              name: "Turbocharger",
              amount: 1
            }, {
              name: "Coupler",
              amount: 8
            }]
          }, {
            name: "Atomic Locator",
            itemsPerMin: 2,
            building: "Manufacturer",
            value: 250,
            ingredientList: [{
              name: "Concrete",
              amount: 24
            }, {
              name: "Copper Wire",
              amount: 50
            }, {
              name: "Electron Microscope",
              amount: 2
            }, {
              name: "Super Computer",
              amount: 2
            }]
          }, {
            name: "Earth Token",
            itemsPerMin: 1.428571429,
            building: "Earth Transporter",
            value: 250,
            ingredientList: [{
              name: "Matter Duplicator",
              amount: 1
            }]
          }, {
            name: "Energy Cube",
            itemsPerMin: 2,
            building: "Machine Shop",
            value: 250,
            ingredientList: [{
              name: "Battery",
              amount: 2
            }, {
              name: "Industrial Frame",
              amount: 1
            }]
          }, {
            name: "Gyroscope",
            itemsPerMin: 5,
            building: "Machine Shop",
            value: 250,
            ingredientList: [{
              name: "Copper Wire",
              amount: 12
            }, {
              name: "Rotor",
              amount: 2
            }]
          }, {
            name: "Industrial Frame",
            itemsPerMin: 3,
            building: "Industrial Factory",
            value: 250,
            ingredientList: [{
              name: "Concrete",
              amount: 6
            }, {
              name: "Metal Frame",
              amount: 2
            }, {
              name: "Tungsten Carbide",
              amount: 8
            }]
          }, {
            name: "Magnetic Field Generator",
            itemsPerMin: 1.5,
            building: "Manufacturer",
            value: 250,
            ingredientList: [{
              name: "Electromagnet",
              amount: 10
            }, {
              name: "Industrial Frame",
              amount: 1
            }, {
              name: "Nano Wire",
              amount: 10
            }, {
              name: "Stabilizer",
              amount: 1
            }]
          }, {
            name: "Matter Compressor",
            itemsPerMin: 2,
            building: "Manufacturer",
            value: 250,
            ingredientList: [{
              name: "Electric Motor",
              amount: 2
            }, {
              name: "Tank",
              amount: 1
            }, {
              name: "Turbocharger",
              amount: 2
            }, {
              name: "Industrial Frame",
              amount: 1
            }]
          }, {
            name: "Matter Duplicator",
            itemsPerMin: 2 / 3,
            building: "Manufacturer",
            value: 250,
            ingredientList: [{
              name: "Atomic Locator",
              amount: 4
            }, {
              name: "Energy Cube",
              amount: 5
            }, {
              name: "Particle Glue",
              amount: 100
            }, {
              name: "Quantum Entangler",
              amount: 2
            }]
          }, {
            name: "Particle Glue",
            itemsPerMin: 20,
            building: "Workshop",
            value: 250,
            ingredientList: [{
              name: "Matter Compressor",
              amount: .1
            }]
          }, {
            name: "Quantum Entangler",
            itemsPerMin: 1,
            building: "Machine Shop",
            value: 250,
            ingredientList: [{
              name: "Magnetic Field Generator",
              amount: 1
            }, {
              name: "Stabilizer",
              amount: 2
            }]
          }, {
            name: "Stabilizer",
            itemsPerMin: 2.5,
            building: "Industrial Factory",
            value: 250,
            ingredientList: [{
              name: "Computer",
              amount: 1
            }, {
              name: "Electric Motor",
              amount: 1
            }, {
              name: "Gyroscope",
              amount: 2
            }]
          }, {
            name: "Tank",
            itemsPerMin: 6,
            building: "Industrial Factory",
            value: 250,
            ingredientList: [{
              name: "Concrete",
              amount: 4
            }, {
              name: "Glass",
              amount: 2
            }, {
              name: "Tungsten Carbide",
              amount: 4
            }]
          }],
          g = n(9881),
          f = n(3173),
          h = n(4925),
          p = n(4574),
          b = ["height", "width", "incrementButtonStyle", "decrementButtonStyle", "value", "title", "onChange", "max", "min", "showButtons", "stepSize", "updateOnStateChange", "allowDecimal"];

        function v(e) {
          var t = e.height,
            n = void 0 === t ? 100 : t,
            r = e.width,
            i = void 0 === r ? 100 : r,
            u = e.incrementButtonStyle,
            c = void 0 === u ? {
              backgroundColor: "#FFCCCB",
              alignitems: "center",
              textAlign: "center"
            } : u,
            s = e.decrementButtonStyle,
            g = void 0 === s ? {
              backgroundColor: "#90EE90",
              alignitems: "center",
              textAlign: "center"
            } : s,
            f = e.value,
            v = void 0 === f ? "0" : f,
            E = e.title,
            C = void 0 === E ? "" : E,
            S = e.onChange,
            y = void 0 === S ? function(e) {
              console.log(e)
            } : S,
            M = e.max,
            x = void 0 === M ? 1e6 : M,
            w = e.min,
            L = void 0 === w ? 1 : w,
            P = e.showButtons,
            I = void 0 === P || P,
            F = e.stepSize,
            k = void 0 === F ? 1 : F,
            W = e.updateOnStateChange,
            O = void 0 !== W && W,
            A = e.allowDecimal,
            N = void 0 !== A && A,
            j = ((0, h.default)(e, b), o.useState("")),
            D = (0, a.default)(j, 2),
            T = D[0],
            B = D[1],
            R = o.useState(v),
            G = (0, a.default)(R, 2),
            _ = G[0],
            z = G[1];

          function V(e) {
            if (0 == (e = e.replaceAll(",", ".")).length && O) return B(""), void z("0");
            console.log(e);
            var t = "",
              n = !1;
            if (e.split("").forEach((function(e) {
                "1234567890.".includes(e) && ("." == e ? !n && N && (n = !0, t += e) : t += e)
              })), 0 == t.length) return z(""), void B("");
            Number(t) > x && (t = x.toString()), Number(t) < L && (t = L.toString()), console.log(t), t != T && (z(t), B(t))
          }
          return (0, o.useEffect)((function() {
            O && z(v)
          }), [v]), (0, o.useEffect)((function() {
            "." != _.slice(-1) && y(Number(_))
          }), [_]), o.createElement(d.default, {
            style: {
              alignItems: "center",
              paddingHorizontal: 10,
              paddingVertical: 5
            }
          }, o.createElement(l.default, null, C), o.createElement(d.default, {
            style: {
              width: i,
              height: n,
              alignItems: "center",
              flexDirection: "row",
              justifyContent: "center"
            }
          }, I ? o.createElement(m.default, {
            style: [g, {
              borderTopLeftRadius: 10,
              borderBottomLeftRadius: 10,
              width: i / 4,
              height: n,
              justifyContent: "center"
            }],
            onPress: function() {
              return V((Number(v) - k).toString())
            }
          }, o.createElement(l.default, null, "-")) : null, I ? o.createElement(p.default, {
            value: _,
            style: {
              width: i / 2,
              textAlign: "center",
              borderColor: "#D3D3D3",
              borderWidth: 1,
              height: n
            },
            onChangeText: function(e) {
              return V(e)
            },
            keyboardType: "numeric"
          }) : o.createElement(p.default, {
            value: _,
            style: {
              width: i,
              textAlign: "center",
              borderColor: "#D3D3D3",
              borderWidth: 1,
              height: n,
              borderRadius: 10
            },
            onChangeText: function(e) {
              return V(e)
            },
            keyboardType: N ? "decimal-pad" : "numeric"
          }), I ? o.createElement(m.default, {
            style: [c, {
              borderBottomRightRadius: 10,
              borderTopRightRadius: 10,
              width: i / 4,
              height: n,
              justifyContent: "center"
            }],
            onPress: function() {
              return V((Number(v) + k).toString())
            }
          }, o.createElement(l.default, null, "+")) : null))
        }

        function E() {
          var e = (0, o.useState)("tree"),
            t = (0, a.default)(e, 2),
            n = t[0],
            r = t[1],
            u = (0, o.useState)("Wood Plank"),
            h = (0, a.default)(u, 2),
            p = h[0],
            b = h[1],
            E = (0, o.useState)(1),
            C = (0, a.default)(E, 2),
            S = C[0],
            y = C[1],
            M = (0, o.useState)([]),
            x = (0, a.default)(M, 2),
            w = x[0],
            L = x[1],
            P = (0, o.useState)([]),
            I = (0, a.default)(P, 2),
            F = I[0],
            k = I[1],
            W = (0, o.useState)(1),
            O = (0, a.default)(W, 2),
            A = O[0],
            N = O[1],
            j = (0, o.useState)(1),
            D = (0, a.default)(j, 2),
            T = D[0],
            B = D[1],
            R = (0, o.useState)(1),
            G = (0, a.default)(R, 2),
            _ = G[0],
            z = G[1],
            V = (0, o.useState)(1),
            H = (0, a.default)(V, 2),
            J = H[0],
            Q = H[1],
            q = (0, o.useState)(1),
            K = (0, a.default)(q, 2),
            U = K[0],
            X = K[1],
            Y = (0, o.useState)(1),
            Z = (0, a.default)(Y, 2),
            $ = Z[0],
            ee = Z[1],
            te = (0, o.useState)(1),
            ne = (0, a.default)(te, 2),
            ae = ne[0],
            re = ne[1],
            ie = (0, o.useState)(420),
            oe = (0, a.default)(ie, 2),
            ue = oe[0],
            le = oe[1],
            me = (0, o.useState)(0),
            de = (0, a.default)(me, 2),
            ce = de[0],
            se = de[1],
            ge = (0, o.useState)(50),
            fe = (0, a.default)(ge, 2),
            he = fe[0],
            pe = fe[1],
            be = (0, o.useState)(50),
            ve = (0, a.default)(be, 2),
            Ee = ve[0],
            Ce = ve[1],
            Se = (0, o.useState)(50),
            ye = (0, a.default)(Se, 2),
            Me = ye[0],
            xe = ye[1],
            we = (0, o.useState)(50),
            Le = (0, a.default)(we, 2),
            Pe = Le[0],
            Ie = Le[1],
            Fe = (0, o.useState)(50),
            ke = (0, a.default)(Fe, 2),
            We = ke[0],
            Oe = ke[1],
            Ae = (0, o.useState)(50),
            Ne = (0, a.default)(Ae, 2),
            je = Ne[0],
            De = Ne[1],
            Te = [],
            Be = [],
            Re = (0, o.useState)(!0),
            Ge = (0, a.default)(Re, 2),
            _e = Ge[0],
            ze = Ge[1];

          // =============================
          // NEW: extractor items/min helper
          // Level 1..5 -> 15, 30, 60, 120, 150
          // =============================
          function extractorItemsPerMin(level) {
            switch (level) {
              case 1:
              default:
                return 15;
              case 2:
                return 30;
              case 3:
                return 60;
              case 4:
                return 120;
              case 5:
                return 150;
            }
          }

          (0, o.useEffect)((function() {
            ! function() {
              var e, t, n, a, r, o, u, l, m, d, c, s, g, h, p, v, E, C;
              i().async((function(S) {
                for (;;) switch (S.prev = S.next) {
                  case 0:
                    return S.prev = 0, S.next = 3, i().awrap(f.default.getItem("@info"));
                  case 3:
                    null !== (e = S.sent) && (C = JSON.parse(e), pe(null != (t = C.woodExtractorAmount) ? t : 50), Ce(null != (n = C.stoneExtractorAmount) ? n : 50), xe(null != (a = C.ironExtractorAmount) ? a : 50), Ie(null != (r = C.copperExtractorAmount) ? r : 50), Oe(null != (o = C.wolframiteExtractorAmount) ? o : 50), De(null != (u = C.coalExtractorAmount) ? u : 50), N(null != (l = C.workshopLevel) ? l : 1), B(null != (m = C.furnaceLevel) ? m : 1), z(null != (d = C.machineShopLevel) ? d : 1), Q(null != (c = C.industrialFactoryLevel) ? c : 1), X(null != (s = C.forgeLevel) ? s : 1), ee(null != (g = C.manufacturerLevel) ? g : 1), re(null != (h = C.extractorLevel) ? h : 1), y(null != (p = C.amount) ? p : 1), b(null != (v = C.currentItem) ? v : "Wood Plank"), le(null != (E = C.beltIPM) ? E : 420)), S.next = 10;
                    break;
                  case 7:
                    S.prev = 7, S.t0 = S.catch(0), console.error("Error: " + S.t0);
                  case 10:
                    ze(!1);
                  case 11:
                  case "end":
                    return S.stop()
                }
              }), null, null, [
                [0, 7]
              ], Promise)
            }()
          }), []), (0, o.useEffect)((function() {
            if (!_e) {
              var e = {
                woodExtractorAmount: he,
                stoneExtractorAmount: Ee,
                ironExtractorAmount: Me,
                copperExtractorAmount: Pe,
                wolframiteExtractorAmount: We,
                coalExtractorAmount: je,
                extractorLevel: ae,
                workshopLevel: A,
                furnaceLevel: T,
                machineShopLevel: _,
                industrialFactoryLevel: J,
                forgeLevel: U,
                manufacturerLevel: $,
                amount: S,
                currentItem: p,
                beltIPM: ue
              };
              i().async((function(t) {
                for (;;) switch (t.prev = t.next) {
                  case 0:
                    return t.prev = 0, t.next = 3, i().awrap(f.default.setItem("@info", JSON.stringify(e)));
                  case 3:
                    t.next = 8;
                    break;
                  case 5:
                    t.prev = 5, t.t0 = t.catch(0), console.log("Error saving data " + t.t0);
                  case 8:
                  case "end":
                    return t.stop()
                }
              }), null, null, [
                [0, 5]
              ], Promise)
            }
          })), (0, o.useEffect)((function() {
            Te = [], Be = [];
            var e = s.find((function(e) {
                return e.name == p
              })),
              t = Qe(Je(e.building)),
              n = S / e.itemsPerMin / t,
              a = e.building;
            He(p, S, 0, n, a), qe(p, S), L(Te), k(Be)
          }), [A, T, _, J, U, $, ae, S, p]), (0, o.useEffect)((function() {
            var e = 1 / 0;
            c.forEach((function(t) {
              var n = 0;
              if (F.forEach((function(e) {
                  e.Name == t && (n = e.Amount)
                })), n > 0) {
                var a = function(e) {

                  // *** CHANGED: use extractorItemsPerMin instead of hard-coded 7.5-based curve
                  var t = Number(extractorItemsPerMin(Je("extractor")));

                  switch (e.toLowerCase()) {
                    case "wood log":
                      return t * he;
                    case "stone":
                      return t * Ee;
                    case "iron ore":
                      return t * Me;
                    case "copper ore":
                      return t * Pe;
                    case "wolframite":
                      return t * We;
                    case "coal":
                      return t * je;
                    default:
                      return 0
                  }
                }(t) / n;
                a < e && (e = a)
              }
            })), se(Number((e * S).toFixed(4)))
          }), [F, he, Ee, Me, Pe, We, je]);
          var Ve, He = function(e, t, n, a, r) {
            var i = !1;
            Be.forEach((function(n) {
              n.Name == e && (n.Amount += t, i = !0)
            })), i || Be.push({
              Name: e,
              Amount: t,
              Building: r
            }), Te.push({
              name: e,
              amount: t,
              depth: n,
              numberOfBuildings: +a.toFixed(2),
              building: r
            })
          };

          function Je(e) {
            switch (e.toLowerCase()) {
              case "workshop":
                return A;
              case "furnace":
                return T;
              case "machine shop":
                return _;
              case "industrial factory":
                return J;
              case "forge":
                return U;
              case "manufacturer":
                return $;
              case "extractor":
                return ae;
              default:
                return 1
            }
          }

          function Qe(e) {
            switch (e) {
              case 1:
              default:
                return 1;
              case 2:
                return 1.5;
              case 3:
                return 2;
              case 4:
                return 3;
              case 5:
                return 4
            }
          }

          function qe(e) {
            var t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
              n = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1,
              a = s.find((function(t) {
                return t.name == e
              }));
            null == a || a.ingredientList.forEach((function(e) {
              var a = e.amount * t,

                // *** CHANGED: use extractorItemsPerMin here too
                r = +(a / extractorItemsPerMin(Je("extractor"))).toFixed(2);

              if (c.includes(e.name)) He(e.name, a, n, r, "Extractor");
              else {
                var i = s.find((function(t) {
                    return t.name == e.name
                  })),
                  o = Qe(Je(i.building)),
                  u = a / i.itemsPerMin / o;
                He(e.name, a, n, u, i.building), qe(e.name, a, n + 1)
              }
            }))
          }
          if (_e) return null;
          switch (n) {
            case "topological":
              Ve = function() {
                var e = new Map,
                  t = [];
                w.forEach((function(n) {
                  for (e.has(n.name) || e.set(n.name, []); n.depth < t.length;) t.pop();
                  if (t.length > 0) {
                    var a = t[t.length - 1],
                      r = e.get(a),
                      i = r.find((function(e) {
                        return e.Name == n.name
                      }));
                    void 0 === i ? r.push({
                      Name: n.name,
                      Amount: n.amount,
                      Building: ""
                    }) : i.Amount += n.amount
                  }
                  t.push(n.name)
                }));
                var n = [];
                return function t(a) {
                  -1 === n.findIndex((function(e) {
                    return e === a
                  })) && (e.get(a).forEach((function(e) {
                    t(e.Name)
                  })), n.push(a))
                }(w[0].name), n = n.reverse(), o.createElement(d.default, {
                  style: {
                    alignItems: "flex-start"
                  }
                }, n.map((function(t) {
                  var n = F.find((function(e) {
                      return e.Name == t
                    })),
                    a = 0;
                  a = c.includes(n.Name) ? 7.5 : s.find((function(e) {
                    return e.name == n.Name
                  })).itemsPerMin;
                  var r = Qe(Je(n.Building)),
                    i = n.Amount / (a * r),
                    u = e.get(t).map((function(e) {
                      var t = F.find((function(t) {
                          return t.Name == e.Name
                        })),
                        n = e.Amount / t.Amount * 100;
                      return o.createElement(l.default, {
                        style: {
                          paddingLeft: 20
                        }
                      }, e.Name, ": ", e.Amount.toFixed(2), " (", n.toFixed(2), "%, ", (e.Amount / ue).toFixed(2), " belts in)")
                    }));
                  return o.createElement(o.Fragment, null, o.createElement(l.default, null, n.Name, ": ", n.Amount.toFixed(2), " (", i.toFixed(2), " ", n.Building, ", ", (n.Amount / ue).toFixed(2), " belts out)"), u, o.createElement(l.default, null, " "))
                })))
              }();
              break;
            case "summary":
              Ve = o.createElement(d.default, {
                style: {
                  alignItems: "flex-start"
                }
              }, F.sort((function(e, t) {
                return e.Name.localeCompare(t.Name)
              })).map((function(e) {
                var t = 0;
                t = c.includes(e.Name) ? 7.5 : s.find((function(t) {
                  return t.name == e.Name
                })).itemsPerMin;
                var n = Qe(Je(e.Building)),
                  a = e.Amount / (t * n);
                return o.createElement(l.default, null, e.Name, ": ", e.Amount.toFixed(2), " (", a.toFixed(2), " ", e.Building, ")")
              })));
              break;
            default:
              Ve = o.createElement(d.default, {
                style: {
                  alignItems: "flex-start"
                }
              }, w.map((function(e) {
                return 0 == e.amount ? null : o.createElement(l.default, {
                  style: {
                    paddingLeft: 10 * e.depth
                  }
                }, e.amount.toFixed(2), " ", e.name, " (", e.numberOfBuildings, " ", e.building, ", ", (e.amount / ue).toFixed(2), " belts out)")
              })))
          }
          return o.createElement(d.default, {
            style: {
              alignItems: "center"
            }
          }, o.createElement(d.default, {
            style: {
              flexDirection: "row",
              alignItems: "center",
              padding: 5,
              flexWrap: "wrap",
              justifyContent: "center"
            }
          }, o.createElement(v, {
            title: "Extractor",
            width: 100,
            height: 30,
            value: ae.toString(),
            onChange: function(e) {
              re(e)
            },
            max: 5
          }), o.createElement(v, {
            title: "Workshop",
            width: 100,
            height: 30,
            value: A.toString(),
            onChange: function(e) {
              N(e)
            },
            max: 4
          }), o.createElement(v, {
            title: "Furnace",
            width: 100,
            height: 30,
            value: T.toString(),
            onChange: function(e) {
              B(e)
            },
            max: 4
          }), o.createElement(v, {
            title: "Machine Shop",
            width: 100,
            height: 30,
            value: _.toString(),
            onChange: function(e) {
              z(e)
            },
            max: 4
          }), o.createElement(v, {
            title: "Industrial Factory",
            width: 100,
            height: 30,
            value: J.toString(),
            onChange: function(e) {
              Q(e)
            },
            max: 4
          }), o.createElement(v, {
            title: "Forge",
            width: 100,
            height: 30,
            value: U.toString(),
            onChange: function(e) {
              X(e)
            },
            max: 4
          }), o.createElement(v, {
            title: "Manufacturer",
            width: 100,
            height: 30,
            value: $.toString(),
            onChange: function(e) {
              ee(e)
            },
            max: 4
          })), o.createElement(d.default, {
            style: {
              flexDirection: "row",
              alignItems: "center",
              padding: 5,
              flexWrap: "wrap",
              justifyContent: "center"
            }
          }, o.createElement(v, {
            title: "Wood Extractors",
            width: 100,
            height: 30,
            value: he.toString(),
            onChange: function(e) {
              pe(e)
            },
            max: 1e3
          }), o.createElement(v, {
            title: "Stone Extractors",
            width: 100,
            height: 30,
            value: Ee.toString(),
            onChange: function(e) {
              Ce(e)
            },
            max: 1e3
          }), o.createElement(v, {
            title: "Copper Extractors",
            width: 100,
            height: 30,
            value: Pe.toString(),
            onChange: function(e) {
              Ie(e)
            },
            max: 1e3
          }), o.createElement(v, {
            title: "Iron Extractors",
            width: 100,
            height: 30,
            value: Me.toString(),
            onChange: function(e) {
              xe(e)
            },
            max: 1e3
          }), o.createElement(v, {
            title: "Coal Extractors",
            width: 100,
            height: 30,
            value: je.toString(),
            onChange: function(e) {
              De(e)
            },
            max: 1e3
          }), o.createElement(v, {
            title: "Wolframite Extractors",
            width: 100,
            height: 30,
            value: We.toString(),
            onChange: function(e) {
              Oe(e)
            },
            max: 1e3
          }), o.createElement(v, {
            title: "Belt Items/Min",
            width: 100,
            height: 30,
            value: ue.toString(),
            onChange: function(e) {
              le(e)
            },
            max: 1e3
          })), o.createElement(d.default, {
            style: {
              alignItems: "center"
            }
          }, o.createElement(d.default, {
            style: {
              flexDirection: "row",
              alignItems: "center",
              padding: 10,
              justifyContent: "center"
            }
          }, o.createElement(d.default, null, o.createElement(l.default, null, "Max Output"), o.createElement(m.default, {
            style: {
              height: 45,
              width: 100,
              borderColor: "black",
              borderRadius: 5,
              borderWidth: 1,
              alignItems: "center",
              justifyContent: "center"
            },
            onPress: function() {
              return y(ce)
            }
          }, o.createElement(l.default, {
            style: {
              fontSize: 8
            }
          }, "(Press Me)"), o.createElement(l.default, null, ce.toFixed(2)))), o.createElement(v, {
            title: "Items/Min",
            width: 125,
            height: 45,
            value: S.toString(),
            onChange: function(e) {
              y(e)
            },
            max: 1e4,
            min: 0,
            showButtons: !1,
            updateOnStateChange: !0,
            allowDecimal: !0
          }), o.createElement(g.Picker, {
            style: {
              width: 100,
              padding: 5,
              borderWidth: 1,
              borderColor: "#666",
              borderRadius: 5,
              height: 40
            },
            selectedValue: p,
            onValueChange: function(e, t) {
              return b(e)
            },
            itemStyle: {
              borderColor: "red",
              borderWidth: 2,
              borderRadius: 5
            }
          }, s.sort((function(e, t) {
            return e.name.localeCompare(t.name)
          })).map((function(e) {
            return o.createElement(g.Picker.Item, {
              label: e.name,
              value: e.name
            })
          }))))), o.createElement(d.default, {
            style: {
              flexDirection: "row",
              width: 500,
              alignSelf: "center",
              justifyContent: "center"
            }
          }, o.createElement(m.default, {
            style: {
              height: 50,
              width: "25%",
              borderColor: "black",
              borderRadius: 5,
              borderWidth: 1,
              alignItems: "center",
              justifyContent: "center",
              backgroundColor: "tree" === n ? "#D3D3D3" : "white"
            },
            onPress: function() {
              r("tree")
            }
          }, o.createElement(l.default, {
            style: {
              padding: 5
            }
          }, "Tree View")), o.createElement(d.default, {
            style: {
              width: 5
            }
          }), o.createElement(m.default, {
            style: {
              height: 50,
              width: "25%",
              borderColor: "black",
              borderRadius: 5,
              borderWidth: 1,
              alignItems: "center",
              justifyContent: "center",
              backgroundColor: "summary" === n ? "#D3D3D3" : "white"
            },
            onPress: function() {
              r("summary")
            }
          }, o.createElement(l.default, {
            style: {
              padding: 5
            }
          }, "Summary View")), o.createElement(d.default, {
            style: {
              width: 5
            }
          }), o.createElement(m.default, {
            style: {
              height: 50,
              width: "25%",
              borderColor: "black",
              borderRadius: 5,
              borderWidth: 1,
              alignItems: "center",
              justifyContent: "center",
              backgroundColor: "topological" === n ? "#D3D3D3" : "white"
            },
            onPress: function() {
              r("topological")
            }
          }, o.createElement(l.default, {
            style: {
              padding: 5
            }
          }, "Topological View"))), Ve, o.createElement(d.default, {
            style: {
              height: 50
            }
          }))
        }
        u.default.create({
          container: {
            width: "100%",
            height: "50%",
            flex: 1,
            backgroundColor: "#fff",
            alignItems: "center",
            justifyContent: "center",
            paddingBottom: 30
          },
          buildingLevel: {
            paddingLeft: 15,
            paddingRight: 2
          },
          buildingLevelInput: {
            width: 30,
            padding: 5,
            borderColor: "black",
            borderRadius: 5,
            borderWidth: 1,
            height: 30
          },
          inputContainer: {
            lexDirection: "row",
            alignItems: "center",
            padding: 5,
            flexWrap: "wrap",
            justifyContent: "center"
          }
        })
      }
    },
    t = {};

  function n(a) {
    var r = t[a];
    if (void 0 !== r) return r.exports;
    var i = t[a] = {
      exports: {}
    };
    return e[a].call(i.exports, i, i.exports, n), i.exports
  }
  n.m = e, (() => {
    var e = [];
    n.O = (t, a, r, i) => {
      if (!a) {
        var o = 1 / 0;
        for (d = 0; d < e.length; d++) {
          for (var [a, r, i] = e[d], u = !0, l = 0; l < a.length; l++)(!1 & i || o >= i) && Object.keys(n.O).every((e => n.O[e](a[l]))) ? a.splice(l--, 1) : (u = !1, i < o && (o = i));
          if (u) {
            e.splice(d--, 1);
            var m = r();
            void 0 !== m && (t = m)
          }
        }
        return t
      }
      i = i || 0;
      for (var d = e.length; d > 0 && e[d - 1][2] > i; d--) e[d] = e[d - 1];
      e[d] = [a, r, i]
    }
  })(), n.n = e => {
    var t = e && e.__esModule ? () => e.default : () => e;
    return n.d(t, {
      a: t
    }), t
  }, (() => {
    var e, t = Object.getPrototypeOf ? e => Object.getPrototypeOf(e) : e => e.__proto__;
    n.t = function(a, r) {
      if (1 & r && (a = this(a)), 8 & r) return a;
      if ("object" === typeof a && a) {
        if (4 & r && a.__esModule) return a;
        if (16 & r && "function" === typeof a.then) return a
      }
      var i = Object.create(null);
      n.r(i);
      var o = {};
      e = e || [null, t({}), t([]), t(t)];
      for (var u = 2 & r && a;
        "object" == typeof u && !~e.indexOf(u); u = t(u)) Object.getOwnPropertyNames(u).forEach((e => o[e] = () => a[e]));
      return o.default = () => a, n.d(i, o), i
    }
  })(), n.d = (e, t) => {
    for (var a in t) n.o(t, a) && !n.o(e, a) && Object.defineProperty(e, a, {
      enumerable: !0,
      get: t[a]
    })
  }, n.g = function() {
    if ("object" === typeof globalThis) return globalThis;
    try {
      return this || new Function("return this")()
    } catch (e) {
      if ("object" === typeof window) return window
    }
  }(), n.o = (e, t) => Object.prototype.hasOwnProperty.call(e, t), n.r = e => {
    "undefined" !== typeof Symbol && Symbol.toStringTag && Object.defineProperty(e, Symbol.toStringTag, {
      value: "Module"
    }), Object.defineProperty(e, "__esModule", {
      value: !0
    })
  }, (() => {
    var e = {
      179: 0
    };
    n.O.j = t => 0 === e[t];
    var t = (t, a) => {
        var r, i, [o, u, l] = a,
          m = 0;
        if (o.some((t => 0 !== e[t]))) {
          for (r in u) n.o(u, r) && (n.m[r] = u[r]);
          if (l) var d = l(n)
        }
        for (t && t(a); m < o.length; m++) i = o[m], n.o(e, i) && e[i] && e[i][0](), e[i] = 0;
        return n.O(d)
      },
      a = self.webpackChunkweb = self.webpackChunkweb || [];
    a.forEach(t.bind(null, 0)), a.push = t.bind(null, a.push.bind(a))
  })();
  var a = n.O(void 0, [875], (() => n(3389)));
  a = n.O(a)
})();
//# sourceMappingURL=main.63b20d3c.js.map