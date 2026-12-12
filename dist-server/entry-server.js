import { renderToString } from "react-dom/server";
import "react";
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
// src/components/Navbar.tsx
var NAV = [
	["sec-1", "一、專業留守"],
	["sec-2", "二、行前資訊包"],
	["sec-3", "三、衛星回報"],
	["sec-4", "四、延誤與異常"],
	["sec-5", "五、誰決定報案"],
	["sec-6", "六、啟動專業救援"],
	["sec-7", "七、家屬與資訊"],
	["sec-8", "八、事故後檢討"],
	["checklists", "檢核表"],
	["faq", "FAQ"]
];
var Navbar = () => /* @__PURE__ */ jsxs("header", {
	className: "sticky top-0 z-40 bg-[#0C100E]/95 backdrop-blur-md border-b border-[#1F2B24]",
	children: [/* @__PURE__ */ jsxs("div", {
		className: "max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between",
		children: [/* @__PURE__ */ jsx("a", {
			href: "https://amazon-hike.com/",
			className: "text-lg font-bold tracking-tight text-[#E6E4DE] hover:text-[#34D399] transition-colors whitespace-nowrap font-serif",
			children: "亞馬遜國家山岳協會"
		}), /* @__PURE__ */ jsx("nav", {
			"aria-label": "頁內導覽",
			className: "hidden xl:flex items-center gap-3 text-xs font-medium text-[#9CA3AF]",
			children: NAV.map(([id, t]) => /* @__PURE__ */ jsx("a", {
				href: `#${id}`,
				className: "hover:text-[#F3F1EC] py-1",
				children: t
			}, id))
		})]
	}), /* @__PURE__ */ jsx("nav", {
		"aria-label": "行動版頁內導覽",
		className: "xl:hidden flex items-center gap-4 px-4 py-2 overflow-x-auto text-xs font-medium text-[#9CA3AF] border-t border-[#1F2B24]",
		children: NAV.map(([id, t]) => /* @__PURE__ */ jsx("a", {
			href: `#${id}`,
			className: "whitespace-nowrap hover:text-[#F3F1EC]",
			children: t
		}, id))
	})]
});
// src/components/ui.tsx
var L = ({ href, children }) => /* @__PURE__ */ jsx("a", {
	href,
	className: "text-[#34D399] underline underline-offset-4 hover:text-[#A7F3D0]",
	children
});
var Sec = ({ id, title, alt, children }) => /* @__PURE__ */ jsx("section", {
	id,
	className: `py-12 sm:py-16 border-b border-[#1F2B24] ${alt ? "bg-[#0F1412]" : "bg-[#0C100E]"}`,
	children: /* @__PURE__ */ jsxs("div", {
		className: "max-w-4xl mx-auto px-4 sm:px-6",
		children: [/* @__PURE__ */ jsx("h2", {
			className: "text-2xl sm:text-3xl font-serif font-bold text-[#F3F1EC] tracking-tight mb-8",
			children: title
		}), /* @__PURE__ */ jsx("div", {
			className: "space-y-5 text-base sm:text-lg font-serif text-[#CDC8BD] leading-relaxed",
			children
		})]
	})
});
var Card = ({ title, tone = "g", children }) => /* @__PURE__ */ jsxs("div", {
	className: "p-5 sm:p-6 bg-[#131A17] rounded-lg border border-[#1F2B24]",
	children: [/* @__PURE__ */ jsx("h3", {
		className: `text-lg font-serif font-bold mb-3 ${tone === "o" ? "text-[#E09443]" : "text-[#34D399]"}`,
		children: title
	}), /* @__PURE__ */ jsx("div", {
		className: "text-base text-[#CDC8BD] leading-relaxed space-y-2",
		children
	})]
});
var Rule = ({ children }) => /* @__PURE__ */ jsx("div", {
	className: "border-l-4 border-[#E09443] pl-5 py-3 bg-[#1A1712] rounded-r-md font-serif text-[#F3F1EC] font-bold leading-relaxed",
	children
});
var Tbl = ({ head, rows, caption }) => /* @__PURE__ */ jsxs("div", {
	className: "bg-[#131A17] rounded-lg border border-[#1F2B24] overflow-hidden",
	children: [caption && /* @__PURE__ */ jsx("div", {
		className: "px-5 py-3 bg-[#18221E] border-b border-[#1F2B24] text-sm sm:text-base font-bold text-[#F3F1EC]",
		children: caption
	}), /* @__PURE__ */ jsx("div", {
		className: "overflow-x-auto",
		children: /* @__PURE__ */ jsxs("table", {
			className: "w-full text-left text-sm font-serif min-w-[560px]",
			children: [/* @__PURE__ */ jsx("thead", { children: /* @__PURE__ */ jsx("tr", {
				className: "bg-[#101614] border-b border-[#1F2B24] text-[#8E9B93]",
				children: head.map((h) => /* @__PURE__ */ jsx("th", {
					className: "p-3 font-medium",
					children: h
				}, h))
			}) }), /* @__PURE__ */ jsx("tbody", {
				className: "divide-y divide-[#1F2B24]",
				children: rows.map((r, i) => /* @__PURE__ */ jsx("tr", {
					className: "align-top",
					children: r.map((c, j) => /* @__PURE__ */ jsx("td", {
						className: `p-3 ${j === 0 ? "text-[#34D399] font-medium" : ""}`,
						children: c
					}, j))
				}, i))
			})]
		})
	})]
});
var Ul = ({ items }) => /* @__PURE__ */ jsx("ul", {
	className: "space-y-2 pl-6 list-disc text-[#F3F1EC]",
	children: items.map((t, i) => /* @__PURE__ */ jsx("li", { children: t }, i))
});
var Check = ({ items }) => /* @__PURE__ */ jsx("ul", {
	className: "space-y-2 text-[#F3F1EC]",
	children: items.map((t) => /* @__PURE__ */ jsxs("li", {
		className: "flex gap-3",
		children: [/* @__PURE__ */ jsx("span", {
			"aria-hidden": "true",
			className: "text-[#34D399]",
			children: "☐"
		}), /* @__PURE__ */ jsx("span", { children: t })]
	}, t))
});
// src/components/Hero.tsx
var Hero = () => /* @__PURE__ */ jsx("section", {
	className: "pt-8 pb-12 sm:pt-12 sm:pb-16 border-b border-[#1F2B24] bg-[#0C100E]",
	children: /* @__PURE__ */ jsxs("div", {
		className: "max-w-4xl mx-auto px-4 sm:px-6",
		children: [
			/* @__PURE__ */ jsx("nav", {
				"aria-label": "麵包屑",
				className: "mb-6 text-xs text-[#8E9B93]",
				children: /* @__PURE__ */ jsxs("ol", {
					className: "flex flex-wrap items-center gap-1.5",
					children: [
						/* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsx("a", {
							href: "https://amazon-hike.com/",
							className: "hover:text-[#E6E4DE]",
							children: "首頁"
						}) }),
						/* @__PURE__ */ jsx("li", {
							"aria-hidden": "true",
							className: "text-[#364A3E]",
							children: "›"
						}),
						/* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsx("a", {
							href: "https://amazon-hike.com/intro",
							className: "hover:text-[#E6E4DE]",
							children: "登山入門教學"
						}) }),
						/* @__PURE__ */ jsx("li", {
							"aria-hidden": "true",
							className: "text-[#364A3E]",
							children: "›"
						}),
						/* @__PURE__ */ jsx("li", {
							"aria-current": "page",
							className: "text-[#34D399]",
							children: "留守人不是等消息的人"
						})
					]
				})
			}),
			/* @__PURE__ */ jsx("div", {
				className: "text-xs sm:text-sm font-medium text-[#34D399] mb-4 tracking-wider",
				children: "登山安全宣導｜高山領隊實務"
			}),
			/* @__PURE__ */ jsx("p", {
				className: "text-xs text-[#8E9B93] mb-4",
				children: "作者：亞馬遜國家山岳協會（高山領隊實務）｜最後更新：2026-12-12"
			}),
			/* @__PURE__ */ jsxs("div", {
				className: "space-y-3 mb-8",
				children: [/* @__PURE__ */ jsx("h1", {
					className: "text-3xl sm:text-4xl lg:text-5xl font-serif font-black tracking-tight text-[#F3F1EC] leading-tight",
					children: "留守人不是等消息的人"
				}), /* @__PURE__ */ jsx("p", {
					className: "text-xl sm:text-2xl font-serif text-[#E09443] font-medium",
					children: "固定專業留守、衛星回報與救援啟動判斷"
				})]
			}),
			/* @__PURE__ */ jsxs("div", {
				className: "space-y-5 font-serif text-[#E6E4DE] leading-relaxed text-base sm:text-lg",
				children: [
					/* @__PURE__ */ jsx(Rule, { children: "核心決策規則：隊員走不動、原因不明，不管是真的或是假的走不動，皆以高山症論定，立即啟動專業救援。不猜、不等。" }),
					/* @__PURE__ */ jsx("p", { children: "這是高山領隊的實際帶隊經驗，不是從別處抄來的整理。作者的做法與教訓如下：" }),
					/* @__PURE__ */ jsxs("ul", {
						className: "space-y-2 pl-6 list-disc text-[#F3F1EC]",
						children: [
							/* @__PURE__ */ jsx("li", { children: "留守人是固定的專業留守人。" }),
							/* @__PURE__ */ jsx("li", { children: "領隊攜帶衛星通訊設備，定時回報；有狀況時隨時回報；抵達營地時也回報。" }),
							/* @__PURE__ */ jsx("li", { children: "曾遇過領隊認為要報案、留守人認為不用的情況。" }),
							/* @__PURE__ */ jsx("li", { children: "近期一起山難死亡案例中，領隊、留守人與消防單位三方都曾誤判。" }),
							/* @__PURE__ */ jsx("li", { children: "結論是，不管隊員是真的或是假的走不動，原因不明皆以高山症論定，立即啟動專業救援。" })
						]
					}),
					/* @__PURE__ */ jsx("p", { children: "三方都誤判，表示問題不在某一個人，是判斷標準有漏洞。所以新標準把「猜」拿掉。案例細節不在此公開，本文只保留這個事實與結論。" }),
					/* @__PURE__ */ jsxs("p", { children: [/* @__PURE__ */ jsx("strong", {
						className: "text-[#F3F1EC]",
						children: "報案與救援是兩回事。"
					}), "報案是領隊與留守人的責任：第一時間把座標、人數、症狀等資訊交給專業單位，並留下報案紀錄。要不要出動、用空中或地面方式、出動多少，是救援單位依現場條件做的專業判斷，責任也在他們。常見的擔心是「報了被拒絕」或「網路輿論」，這是把兩件事混在一起。另外，保險理賠依保單條款，常要求報案證明，且報案時間須在保險期間內，延後報案可能影響理賠。"] }),
					/* @__PURE__ */ jsx("p", {
						className: "text-[#E09443] font-bold",
						children: "核心觀點：安全感不等於安全。留守不是留下電話求安心，是山下真的有人能判斷、能啟動救援。"
					})
				]
			})
		]
	})
});
// src/components/Body.tsx
var H = "https://amazon-hike.com/";
var Body = () => /* @__PURE__ */ jsxs(Fragment, { children: [
	/* @__PURE__ */ jsxs(Sec, {
		id: "sec-0",
		title: "留守人是什麼角色",
		alt: true,
		children: [
			/* @__PURE__ */ jsx("p", { children: "留守人不是遠端領隊，也不是山上決策者。他是山下的資訊管理者、異常發現者、外部資源協調者。他不干預山上的路線與行進決策，但山上領隊回報要報案、要求援時，他的工作是立刻執行，不是審核。" }),
			/* @__PURE__ */ jsx(Tbl, {
				head: ["傳統認知", "實際帶隊的留守觀念"],
				rows: [
					["被動等待消息", "看回報節點，缺報就是異常訊號"],
					["留下電話求安心", "固定專業人員，真的能判斷、能啟動救援"],
					["事故發生才開始聯絡", "行前就建立資訊包與觸發條件"],
					["家屬輪流或隨便找人", "懂登山、懂路線、懂領隊方式的固定留守人"]
				]
			}),
			/* @__PURE__ */ jsx("p", { children: "四個階段各有任務：行前拿齊資料並確認、行進中收回報並比對節點、事故時啟動並提供資訊、結束後檢討並修正制度。" })
		]
	}),
	/* @__PURE__ */ jsxs(Sec, {
		id: "sec-1",
		title: "一、固定的專業留守人，不是家屬輪流",
		children: [
			/* @__PURE__ */ jsx("p", { children: "留守人不是家屬輪流，也不是隨便留個電話。是固定的人、專業的，懂登山、懂路線、懂領隊帶隊方式。留守人是制度，不是形式。" }),
			/* @__PURE__ */ jsx(Tbl, {
				caption: "固定專業留守人的條件",
				head: ["條件", "為什麼需要"],
				rows: [
					["懂登山、懂路線", "才看得出回報位置合不合理、哪一段是風險段"],
					["懂領隊帶隊方式", "知道這位領隊怎麼回報、怎麼決策，缺報時才有比對基準"],
					["能看地圖與 GPX", "用座標對照路線、撤退點與可能的降落點"],
					["能對接消防與專業救援單位", "報案時資訊一次給齊，不來回補問"],
					["情緒穩定", "壓力下不勸等、不被家屬帶著走"],
					["守資訊、不散播謠言", "只對外說已確認的事實"]
				]
			}),
			/* @__PURE__ */ jsx(Card, {
				title: "備援與交班",
				children: /* @__PURE__ */ jsx("p", { children: "固定留守人本人也可能睡著、手機沒電或臨時聯絡不上。行前指定備援留守人，長行程要有交班紀錄，備援也要拿到同一份資訊包。" })
			}),
			/* @__PURE__ */ jsx(Card, {
				tone: "o",
				title: "家屬為什麼不適合當唯一留守人",
				children: /* @__PURE__ */ jsx("p", { children: "家屬最在意平安，缺報時容易恐慌，或反過來為了求安心而勸「再等等」。也常看不懂路線與地圖。家屬可以是被通知的對象，不應是判斷與啟動的人。" })
			}),
			/* @__PURE__ */ jsxs("p", { children: [
				"延伸閱讀：",
				/* @__PURE__ */ jsx(L, {
					href: `${H}chapter02/`,
					children: "行前規劃，留守與緊急資訊"
				}),
				"。"
			] })
		]
	}),
	/* @__PURE__ */ jsxs(Sec, {
		id: "sec-2",
		title: "二、行前資訊包：留守人要拿到什麼才算數",
		alt: true,
		children: [
			/* @__PURE__ */ jsx(Ul, { items: [
				"完整行程計畫書",
				"GPX 軌跡檔",
				"每日營地與回報節點",
				"全員名冊與健康資料",
				"保險與申請資料（含保險期間、理賠對報案證明的要求）",
				"衛星通訊設備號碼",
				"撤退路線",
				"接駁車司機聯絡方式、約定接送時間與下山出口",
				"備援留守人與隊內第二回報人名單",
				"觸發條件（什麼狀況直接啟動）"
			] }),
			/* @__PURE__ */ jsx("p", { children: "留守人行前要確認：資料齊全、讀得懂路線、知道每個節點的時間、知道觸發條件，並跟領隊對過一次流程。缺任何一項，退回領隊補齊，補齊前不算留守成立。" }),
			/* @__PURE__ */ jsx(Check, { items: [
				"行程計畫書已收到並讀過",
				"GPX 能開啟並對照地圖",
				"每日營地與回報節點已寫明",
				"名冊與健康資料齊全",
				"保險與入山入園申請資料齊全，並確認保險期間與報案證明要求",
				"衛星設備號碼已測試通訊",
				"撤退路線已標在地圖上",
				"接駁車司機聯絡方式與接送時間已確認",
				"備援留守人已拿到同一份資訊包",
				"觸發條件已與領隊確認"
			] })
		]
	}),
	/* @__PURE__ */ jsxs(Sec, {
		id: "sec-3",
		title: "三、衛星回報制度：定時、狀況、營地三種節點",
		children: [
			/* @__PURE__ */ jsx("p", { children: "領隊用衛星通訊設備，定時、有狀況、或到營地時都回報。三種節點各有用途：" }),
			/* @__PURE__ */ jsx(Tbl, {
				head: [
					"節點",
					"何時回報",
					"用途"
				],
				rows: [
					[
						"定時回報",
						"行前約定固定時段",
						"確認隊伍仍在運作、位置合理"
					],
					[
						"狀況回報",
						"有狀況就報，不等定時",
						"讓留守人提早進入警戒或啟動"
					],
					[
						"營地回報",
						"抵達營地時",
						"確認進度與當日是否安全落地"
					]
				]
			}),
			/* @__PURE__ */ jsx(Card, {
				title: "回報內容固定格式",
				children: /* @__PURE__ */ jsx("p", { children: "位置（座標或地名）、人數、狀況、下一節點時間。格式固定，缺報時才有依據判斷。" })
			}),
			/* @__PURE__ */ jsx(Card, {
				title: "領隊無法回報時由誰回報",
				children: /* @__PURE__ */ jsx("p", { children: "領隊本人也可能是傷者。行前指定隊內第二回報人，知道衛星設備怎麼用、回報格式是什麼，並告知留守人。" })
			}),
			/* @__PURE__ */ jsx(Card, {
				tone: "o",
				title: "沒收到回報的處理流程",
				children: /* @__PURE__ */ jsx(Ul, { items: [
					"查設備訊息是否延遲，再核對下一節點時間",
					"用備用管道聯絡領隊與同行成員",
					"確認不到，視為異常訊號，依觸發條件啟動，不拖到下一個節點"
				] })
			}),
			/* @__PURE__ */ jsx(Card, {
				title: "衛星設備的限制",
				children: /* @__PURE__ */ jsx("p", { children: "谷地、密林、岩壁遮蔽會影響訊號；訊息可能延遲；電力有限；訂閱要在行前確認有效。這些限制要寫進資訊包，不能當作缺報的理由。技術規格與服務條款以設備廠商當期說明為準。" })
			})
		]
	}),
	/* @__PURE__ */ jsxs(Sec, {
		id: "sec-4",
		title: "四、正常延誤 vs 真正異常：缺回報就是訊號",
		alt: true,
		children: [
			/* @__PURE__ */ jsx("p", { children: "失聯判斷不是等幾小時，是回報節點有沒有到。定時、狀況、營地三種節點缺一個就是異常訊號。要看的是回報節點、路線與天氣，不是固定小時數。" }),
			/* @__PURE__ */ jsx(Tbl, {
				head: [
					"情況",
					"判斷",
					"留守人動作"
				],
				rows: [
					[
						"山屋晚到，但節點回報有到",
						"正常延誤",
						"記錄，對照下一節點"
					],
					[
						"天候延後，領隊有回報並說明",
						"正常延誤",
						"確認天氣預報與新時間"
					],
					[
						"任一回報節點缺失",
						"異常訊號",
						"依缺報流程確認，確認不到即啟動"
					],
					[
						"接駁車司機在約定時間未接到人",
						"異常訊號",
						"司機通知留守人，對照下山節點，確認不到即啟動"
					],
					[
						"位置長時間不動，且無說明",
						"異常訊號",
						"聯絡領隊，對照路線與天氣"
					],
					[
						"路線明顯偏離計畫",
						"異常訊號",
						"對照 GPX 與撤退路線，確認不到即啟動"
					]
				]
			}),
			/* @__PURE__ */ jsx(Card, {
				title: "接駁車司機的角色",
				children: /* @__PURE__ */ jsx("p", { children: "接駁車司機是下山端的節點之一：知道接送時間與下山出口，約定時間沒接到人時通知留守人。司機不負責判斷事故，也不取代留守人，判斷與啟動仍由領隊與留守人負責。" })
			}),
			/* @__PURE__ */ jsxs("p", { children: [
				"延伸閱讀：",
				/* @__PURE__ */ jsx(L, {
					href: `${H}chapter25/`,
					children: "時間與光線風險管理"
				}),
				"、",
				/* @__PURE__ */ jsx(L, {
					href: `${H}chapter26/`,
					children: "迷路"
				}),
				"、",
				/* @__PURE__ */ jsx(L, {
					href: `${H}chapter43/`,
					children: "氣象判讀領隊現場版"
				}),
				"、",
				/* @__PURE__ */ jsx(L, {
					href: `${H}chapter42/`,
					children: "失溫"
				}),
				"。"
			] })
		]
	}),
	/* @__PURE__ */ jsxs(Sec, {
		id: "sec-5",
		title: "五、誰決定報案：領隊現場判斷優先",
		children: [
			/* @__PURE__ */ jsx("p", { children: "曾遇過領隊認為要報案、留守人認為不用的情況。報案時機以領隊現場判斷為先，原則因此固定：領隊要報案時，領隊現場判斷優先，留守人不質疑、不勸等，立即啟動。" }),
			/* @__PURE__ */ jsx(Card, {
				tone: "o",
				title: "留守人要求報案、領隊認為不用時",
				children: /* @__PURE__ */ jsx("p", { children: "領隊也可能誤判，三方誤判的案例就是證明。留守人依客觀觸發條件提出的，例如回報節點缺失、位置長時間不動、路線明顯偏離，依流程啟動，不因領隊一句「不用」而取消。解除要靠可驗證的平安回報：位置、人數、狀況、下一節點時間，留守人核對路線與天氣合理後才解除，口頭說「沒事」不算。走不動且原因不明，不適用此討論，直接啟動。" })
			}),
			/* @__PURE__ */ jsx(Card, {
				title: "留守人主動發現異常時",
				children: /* @__PURE__ */ jsx("p", { children: "缺報確認不到、位置或路線異常時，留守人依觸發條件自行啟動，不需要等領隊同意。" })
			}),
			/* @__PURE__ */ jsx(Tbl, {
				caption: "聯繫順序與要提供的資訊",
				head: [
					"順序",
					"對象",
					"提供資訊"
				],
				rows: [
					[
						"1",
						"119（消防，需要空中救援時直接說明）",
						"座標、高度、人數、症狀、天氣、聯絡方式"
					],
					[
						"2",
						"轄區國家公園管理處或山區主管單位",
						"隊伍名單、路線、入園資料、最後回報時間"
					],
					[
						"3",
						"其他協助資源與家屬通知（由留守人統一）",
						"只說已確認事實"
					]
				]
			}),
			/* @__PURE__ */ jsx(Card, {
				title: "留守人時間軸紀錄",
				children: /* @__PURE__ */ jsx("p", { children: "每則回報、每通電話都記下時間與內容。同一份紀錄同時用在報案、保險的報案時間證明與事後檢討。" })
			}),
			/* @__PURE__ */ jsx(Card, {
				title: "報案紀錄與保險",
				children: /* @__PURE__ */ jsx("p", { children: "報案時記下時間、受理單位與受理方式，事後向受理單位申請報案證明。保險理賠依保單條款，常要求報案證明，且報案時間須在保險期間內，所以延後報案可能影響理賠。實際要求以各保單條款為準，行前向保險公司確認。" })
			}),
			/* @__PURE__ */ jsxs("p", { children: [
				"實際窗口與電話以當期公告為準，行前寫進資訊包。報案順序不影響第一時間先叫救援。延伸閱讀：",
				/* @__PURE__ */ jsx(L, {
					href: `${H}chapter10/`,
					children: "求援與應變"
				}),
				"、",
				/* @__PURE__ */ jsx(L, {
					href: `${H}chapter11/`,
					children: "緊急應變與野外求生"
				}),
				"。"
			] })
		]
	}),
	/* @__PURE__ */ jsxs(Sec, {
		id: "sec-6",
		title: "六、走不動、原因不明，以高山症論定，立即啟動專業救援",
		alt: true,
		children: [
			/* @__PURE__ */ jsx(Rule, { children: "不管隊員是真的或是假的走不動，原因不明皆以高山症論定，立即啟動專業救援。" }),
			/* @__PURE__ */ jsx("p", { children: "領隊回報隊員走不動、原因不明，留守人不質疑、不勸等，立即啟動專業救援流程。不猜隊員是不是真的走不動、是不是裝的、是不是休息一下就好。猜的時間就是延誤的時間。新標準是：走不動＋原因不明＝高山症論定＝立即啟動專業救援。" }),
			/* @__PURE__ */ jsx(Card, {
				title: "報案資訊一次給齊",
				children: /* @__PURE__ */ jsx(Ul, { items: [
					"座標、高度、人數",
					"症狀、意識、呼吸、步態",
					"天氣、風速",
					"降落或吊掛條件"
				] })
			}),
			/* @__PURE__ */ jsx(Card, {
				title: "等待救援期間的分工",
				children: /* @__PURE__ */ jsx("p", { children: "領隊在現場：維持隊伍安全、照顧傷病者、保持衛星通訊暢通、依專業救援單位指示準備。留守人在山下：保持與領隊與消防的聯繫、持續更新資訊、通知家屬。優先下撤與求援並行評估，不因下撤評估而延後求援。本文不提供醫療劑量與處置，不是醫療建議。" })
			}),
			/* @__PURE__ */ jsxs("p", { children: [
				"延伸閱讀：",
				/* @__PURE__ */ jsx(L, {
					href: `${H}chapter40/`,
					children: "高山反應，力不從心就是高反"
				}),
				"。"
			] })
		]
	}),
	/* @__PURE__ */ jsxs(Sec, {
		id: "sec-7",
		title: "七、家屬通知與資訊管理",
		children: [
			/* @__PURE__ */ jsx(Ul, { items: [
				"誰通知：由留守人統一通知，不由隊員各自傳",
				"說什麼：已確認的事實與目前處置",
				"不說什麼：猜測、未經核實的消息、推論原因",
				"資訊守門人：每一則對外訊息都先核實，避免恐慌與網路謠言干擾救援"
			] }),
			/* @__PURE__ */ jsx(Card, {
				title: "平安下山才關閉",
				children: /* @__PURE__ */ jsx("p", { children: "最後一個回報節點確認全員平安後，留守人才通知家屬並解除警戒，不在中途提前宣布。" })
			}),
			/* @__PURE__ */ jsx(Card, {
				tone: "o",
				title: "事故期間對外發言",
				children: /* @__PURE__ */ jsx("p", { children: "隊員在社群或群組先發消息，與家屬自行對外同類，容易產生謠言。行前約定事故期間對外訊息由留守人統一。" })
			}),
			/* @__PURE__ */ jsx(Card, {
				tone: "o",
				title: "家屬自行報案的情況",
				children: /* @__PURE__ */ jsx("p", { children: "曾遇過家屬自行報案。家屬有權報案，但多頭報案容易讓資訊分散、重複確認。做法是行前就讓家屬拿到留守人的聯絡方式，有疑慮先聯絡留守人，由留守人對齊資訊後統一對外。" })
			}),
			/* @__PURE__ */ jsx("p", { children: "家屬壓力大時，留守人守住規則：流程已啟動，進展會告知。不因為壓力而延後或取消報案。行前也要先告知隊員：走不動且原因不明會直接報案，這是規則，不是個人決定。曾遇過報案後隊員表達不滿，行前說明清楚，能減少事後爭議。" })
		]
	}),
	/* @__PURE__ */ jsxs(Sec, {
		id: "sec-8",
		title: "八、事故後檢討：把經驗變制度",
		alt: true,
		children: [/* @__PURE__ */ jsx("p", { children: "事故或行程結束後，檢討四件事：通訊流程、回報節點、判斷標準、制度修正。近期一起山難死亡案例中，領隊、留守人與消防單位三方都曾誤判，所以判斷標準要改，不是追究某個人。" }), /* @__PURE__ */ jsxs(Card, {
			tone: "o",
			title: "常見心理陷阱",
			children: [/* @__PURE__ */ jsx(Ul, { items: [
				"留守人求安心，只留下形式",
				"家屬恐慌施壓，要求再等等",
				"怕報錯案浪費資源",
				"怕被拒絕、怕網路輿論，把報案與救援混為一談",
				"報案後被隊員責怪（例如造成家中責難），事後壓力轉向領隊與留守人",
				"猜隊員是不是裝的"
			] }), /* @__PURE__ */ jsxs("p", { children: [
				"這些都是安全感陷阱，延伸閱讀：",
				/* @__PURE__ */ jsx(L, {
					href: `${H}chapter38/`,
					children: "安全感陷阱"
				}),
				"。"
			] })]
		})]
	}),
	/* @__PURE__ */ jsxs(Sec, {
		id: "checklists",
		title: "檢核表與 SOP",
		children: [
			/* @__PURE__ */ jsx(Tbl, {
				caption: "回報節點表",
				head: [
					"節點",
					"時間",
					"內容"
				],
				rows: [
					[
						"定時回報",
						"行前約定",
						"位置、人數、狀況、下一節點時間"
					],
					[
						"狀況回報",
						"隨時",
						"位置、人數、狀況、需要什麼"
					],
					[
						"營地回報",
						"抵達營地",
						"位置、人數、狀況、明日出發時間"
					]
				]
			}),
			/* @__PURE__ */ jsx(Card, {
				title: "異常啟動流程",
				children: /* @__PURE__ */ jsx("p", { children: "缺報或領隊通報 → 確認節點與路線天氣 → 走不動＋原因不明則直接叫專業救援單位 → 119 與轄區單位 → 提供報案資訊 → 通知家屬 → 記錄時間軸。" })
			}),
			/* @__PURE__ */ jsx(Card, {
				title: "報案資訊卡",
				children: /* @__PURE__ */ jsx("p", { children: "座標、高度、人數、症狀、意識、呼吸、步態、天氣、風速、降落或吊掛條件；隊伍名單、路線、最後回報時間、衛星設備號碼、聯絡人；並記錄報案時間與受理單位。" })
			}),
			/* @__PURE__ */ jsx(Card, {
				title: "自我檢核",
				children: /* @__PURE__ */ jsx(Check, { items: [
					"我是固定的專業留守人，不是臨時找人",
					"我知道三種回報節點與下一節點時間",
					"我知道缺報的第一步",
					"領隊說報案，我不質疑、不勸等",
					"走不動且原因不明，我直接叫專業救援單位",
					"我只對外說已核實的事實"
				] })
			})
		]
	}),
	/* @__PURE__ */ jsxs(Sec, {
		id: "appendix",
		title: "附錄速查表",
		alt: true,
		children: [/* @__PURE__ */ jsx(Tbl, {
			head: ["項目", "重點"],
			rows: [
				["回報節點", "定時、狀況、營地；格式：位置、人數、狀況、下一節點"],
				["異常判斷", "節點缺失、位置不動、路線偏離；看節點、路線、天氣"],
				["報案資訊", "座標、高度、人數、症狀、意識、呼吸、步態、天氣、風速、降落條件"],
				["聯繫順序", "119（含專業救援單位）→ 轄區管理處 → 家屬由留守人統一通知"],
				["核心規則", "走不動＋原因不明＝高山症論定＝立即啟動專業救援"]
			]
		}), /* @__PURE__ */ jsxs("p", { children: [
			"回到 ",
			/* @__PURE__ */ jsx(L, {
				href: `${H}intro`,
				children: "入門導讀"
			}),
			"。"
		] })]
	})
] });
// src/faq.json
var faq_default = [
	["登山留守人要找誰？", "找固定的專業留守人，不是臨時湊人。要懂登山、懂路線、懂領隊帶隊方式，能看地圖與 GPX，能對接消防與專業救援單位，情緒穩定且能守住資訊。留守人是制度，不是形式。"],
	["家屬可以當留守人嗎？", "不建議當唯一留守人。家屬最在意的是平安，容易在回報缺漏時恐慌、或為了求安心而勸等，也看不懂路線與地圖。家屬可以是被通知對象，但判斷與啟動要由固定專業留守人負責。"],
	["失聯多久要報案？", "不是等幾小時，是看回報節點有沒有到。定時回報、狀況回報、營地回報三種節點，缺一個就是異常訊號，要立刻依流程確認；確認不到再依路線、天氣與隊伍狀況啟動報案。"],
	["衛星通訊回報怎麼定？", "行前先定三種節點：定時回報、狀況回報、營地回報。每則回報固定格式：位置、人數、狀況、下一節點時間。節點與缺報處理流程都寫進資訊包，留守人行前確認。"],
	["正常延誤跟異常怎麼分？", "山屋晚到、天候延後，且回報節點都有到，屬正常。回報節點缺失、位置長時間不動、路線明顯偏離，是異常。看的是回報節點、路線與天氣，不是固定小時數。"],
	["領隊說要報案、留守人說不用，誰說了算？", "領隊現場判斷優先。領隊認為要報案，留守人不質疑、不勸等，立即啟動。作者實際遇過這種分歧，留守人判斷不用、領隊認為要報案；現場看得到人，山下看不到。"],
	["留守人要求報案、領隊認為不用，誰說了算？", "留守人依客觀觸發條件提出的，依流程啟動。領隊也可能誤判，所以口頭說「沒事」不能解除，要有可驗證的平安回報：位置、人數、狀況、下一節點時間，留守人核對路線與天氣合理後才解除。走不動且原因不明，直接啟動，不適用此討論。"],
	["隊員走不動是真的還是假的，怎麼判斷？", "不判斷。不管隊員是真的或是假的走不動，原因不明皆以高山症論定，立即啟動專業救援。猜隊員是不是裝的、是不是休息一下就好，猜的時間就是延誤的時間。"],
	["怕報案被拒絕或被網路罵怎麼辦？", "報案與救援是兩回事，責任歸屬不同。報案是領隊與留守人的責任：把資訊給齊並留下紀錄；是否出動與出動方式，是救援單位依現場條件的專業判斷。我們能負責的是報案這一端，不猜、不等。"],
	["報案跟保險理賠有什麼關係？", "保險理賠依保單條款，常要求報案證明，且報案時間須在保險期間內，所以延後報案可能影響理賠。報案時記下時間與受理單位，事後申請報案證明，細節以各保單條款為準，行前向保險公司確認。"],
	["什麼時候啟動專業救援？", "隊員走不動且原因不明，就叫，不需要先觀察或休息再評估。領隊現場判斷，留守人收到通報立即啟動，不質疑。能下撤與求援並行評估，但不能因此延後求援。"],
	["報案要提供什麼資訊？", "一次給齊：座標、高度、人數、症狀、意識、呼吸、步態、天氣、風速，以及可降落或吊掛的條件。另備隊伍名單、路線、最後回報時間與衛星設備號碼。"],
	["家屬誰通知？", "由留守人統一通知，不由隊員或網路個別傳。只說已確認的事實與目前處置，不猜測、不轉傳未經證實的消息，避免恐慌與網路謠言。"],
	["家屬自行報案怎麼辦？", "家屬有權報案，但先聯絡留守人。行前就讓家屬拿到留守人的聯絡方式，由留守人對齊資訊後統一對外，避免多頭報案造成資訊分散、重複確認。"],
	["報案後被隊員責怪怎麼辦？", "報案是規則，不是個人決定。行前先告知隊員：走不動且原因不明會直接報案。事後被責怪時，守住規則與事實，不因壓力而改變下次的判斷，並把這次經驗放進事故後檢討。"],
	["留守人要拿到哪些行前資料？", "完整行程計畫書、GPX、每日營地與回報節點、全員名冊與健康資料、保險與申請資料、衛星通訊設備號碼、撤退路線、觸發條件。缺任何一項，退回補齊才算留守成立。"],
	["沒收到回報第一步做什麼？", "第一步不是等，是依資訊包確認：先查衛星設備是否有訊息延遲，再用備用管道聯絡領隊與同行成員。確認不到，就視為異常訊號，依觸發條件啟動，不拖到下一個節點。"],
	["衛星通訊設備有什麼限制？", "遮蔽（谷地、密林、岩壁）會影響訊號，訊息可能延遲，電力與訂閱有效性要行前確認。所以回報要有固定格式與下一節點時間，缺報時才有依據判斷。"],
	["事故後要檢討什麼？", "通訊流程、回報節點、判斷標準與制度修正。近期一起山難死亡案例中，領隊、留守人與消防單位三方都曾誤判，問題在判斷標準有漏洞，所以把猜拿掉，改成明確規則。"],
	["留守人本人聯絡不上怎麼辦？", "行前指定備援留守人，備援拿到同一份資訊包，長行程做交班紀錄。這樣回報不會因為單一留守人失聯而中斷。"],
	["領隊自己無法回報時誰回報？", "行前指定隊內第二回報人，知道衛星設備怎麼用與回報格式，並告知留守人。領隊失能時，第二回報人依同一格式回報。"],
	["接駁車司機要不要納入留守？", "納入下山端的聯繫，但不負責判斷。行前把司機聯絡方式、接送時間與下山出口放進資訊包；約定時間沒接到人，司機通知留守人，列為異常訊號，由留守人依流程確認。"]
];
// src/components/Faq.tsx
var Faq = () => /* @__PURE__ */ jsx("section", {
	id: "faq",
	className: "py-12 sm:py-16 bg-[#0F1412]",
	children: /* @__PURE__ */ jsxs("div", {
		className: "max-w-4xl mx-auto px-4 sm:px-6",
		children: [
			/* @__PURE__ */ jsx("h2", {
				className: "text-2xl sm:text-3xl font-serif font-bold text-[#F3F1EC] mb-8",
				children: "常見問題 FAQ"
			}),
			/* @__PURE__ */ jsx("div", {
				className: "space-y-4",
				children: faq_default.map(([q, a]) => /* @__PURE__ */ jsxs("div", {
					className: "p-5 bg-[#131A17] rounded-lg border border-[#1F2B24]",
					children: [/* @__PURE__ */ jsx("h3", {
						className: "text-lg font-serif font-bold text-[#34D399] mb-2",
						children: q
					}), /* @__PURE__ */ jsx("p", {
						className: "text-base font-serif text-[#CDC8BD] leading-relaxed",
						children: a
					})]
				}, q))
			}),
			/* @__PURE__ */ jsxs("div", {
				className: "mt-12 p-8 rounded-xl bg-[#131A17] border border-[#1F2B24] text-center font-serif",
				children: [
					/* @__PURE__ */ jsxs("p", {
						className: "text-xl sm:text-2xl font-bold text-[#F3F1EC] leading-relaxed",
						children: [
							"山上的人負責前進，",
							/* @__PURE__ */ jsx("br", {}),
							"山下的人負責守護。"
						]
					}),
					/* @__PURE__ */ jsx("div", { className: "w-10 h-0.5 bg-[#E09443] mx-auto my-4" }),
					/* @__PURE__ */ jsx("p", {
						className: "text-[#CDC8BD]",
						children: "留守制度不是留下電話求安心，是山下真的有人能判斷、能啟動救援。"
					}),
					/* @__PURE__ */ jsx("p", {
						className: "pt-6 mt-6 border-t border-[#1F2B24] text-sm text-[#8E9B93]",
						children: "— 亞馬遜國家山岳協會 登山安全宣導"
					})
				]
			})
		]
	})
});
// src/components/Footer.tsx
var Footer = () => {
	return /* @__PURE__ */ jsx("footer", {
		className: "bg-[#090D0B] text-[#8E9B93] py-10 text-center text-sm font-sans border-t border-[#1F2B24]",
		children: /* @__PURE__ */ jsxs("div", {
			className: "max-w-5xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-8",
			children: [
				/* @__PURE__ */ jsx("a", {
					href: "https://amazon-hike.com/",
					className: "text-[#E6E4DE] hover:text-[#34D399] transition-colors font-serif font-medium text-sm sm:text-base",
					children: "亞馬遜國家山岳協會"
				}),
				/* @__PURE__ */ jsx("span", {
					"aria-hidden": "true",
					className: "hidden sm:inline text-[#23352B]",
					children: "·"
				}),
				/* @__PURE__ */ jsx("a", {
					href: "https://amazon-hike.com/intro",
					className: "text-[#9CA3AF] hover:text-[#E6E4DE] transition-colors text-sm",
					children: "回到登山入門教學"
				})
			]
		})
	});
};
// src/App.tsx
function App() {
	return /* @__PURE__ */ jsxs("div", {
		className: "min-h-screen bg-[#0C100E] text-[#E6E4DE] selection:bg-[#1E3B2E] selection:text-[#A7F3D0]",
		children: [
			/* @__PURE__ */ jsx(Navbar, {}),
			/* @__PURE__ */ jsxs("main", { children: [
				/* @__PURE__ */ jsx(Hero, {}),
				/* @__PURE__ */ jsx(Body, {}),
				/* @__PURE__ */ jsx(Faq, {})
			] }),
			/* @__PURE__ */ jsx(Footer, {})
		]
	});
}
// src/entry-server.tsx
function render() {
	return renderToString(/* @__PURE__ */ jsx(App, {}));
}
export { render };
