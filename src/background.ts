// ============================================================================
// DEBUG CONFIGURATION
// ============================================================================
const DEBUG = false; // Bật/tắt console.log để debug

function log(...args: any[]) {
  if (DEBUG) {
    console.log('[ScanFacebook]', ...args);
  }
}

function logError(...args: any[]) {
  console.error('[ScanFacebook ERROR]', ...args);
}

function logWarning(...args: any[]) {
  if (DEBUG) {
    console.warn('[ScanFacebook WARNING]', ...args);
  }
}

// ============================================================================
// HELPER FUNCTIONS
// ============================================================================

function findValueInArray<T>(array: T[], value: T): number {
  return array.indexOf(value);
}

function isEmptyObject(obj: any) {
  return Object.keys(obj).length === 0;
}

function replaceRandom(text: any, name = null) {
  const regex = /{{(.*?)}}/g;
  const matches = text.match(regex);
  if (matches) {
    for (const match of matches) {
      const parts = match.substring(2, match.length - 2).split('|');
      if (name && match.includes("FULL_NAME")) {
        text = text.replace(match, name);
      } else {
        const randomIndex = Math.floor(Math.random() * parts.length);
        const randomPart = parts[randomIndex];
        text = text.replace(match, randomPart);
      }
    }
  }
  return text;
}

function activity() {
  var e = Math.floor(Date.now() / 1e3), t = Math.floor(4294967295 * Math.random());
  return "T" + Number(4294967295 & e).toString(36) + t.toString(36)
}

function parseFormData(params: any) {
  // @ts-ignore
  return Object.keys(params).map(key => encodeURIComponent(key) + '=' + encodeURIComponent(params[key])).join('&');
}

function normalizeUrl(url: string): string {
  if (!url) return url;

  // Nếu đã có protocol, return nguyên
  if (url.startsWith('http://') || url.startsWith('https://')) {
    return url;
  }

  // Nếu bắt đầu với //, thêm https:
  if (url.startsWith('//')) {
    return 'https:' + url;
  }

  // Ngược lại, thêm https://
  return 'https://' + url;
}

/**
 * Decode HTML entities và Unicode escapes
 */
function decodeHtmlEntities(text: string): string {
  if (!text) return text;

  return text
    .replace(/&#039;/g, "'")
    .replace(/&quot;/g, '"')
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/\\u([0-9a-fA-F]{4})/g, (match, hex) => String.fromCharCode(parseInt(hex, 16)));
}

// ============================================================================
// MESSAGE HANDLING HELPERS
// ============================================================================

/**
 * Tạo response message với format chuẩn
 */
function createResponseMessage(type: string, data: any = {}, error: string | null = null): any {
  const response: any = {
    from: "SCAN_FACEBOOK_EXTENSION",
    type: type
  };

  if (error) {
    response.error = error;
  }

  return {...response, ...data};
}

/**
 * Xử lý response từ ChatCore operations
 */
async function handleChatCoreOperation(
  operation: Promise<any>,
  successType: string,
  failureType: string,
  tabId: any,
  isFromExtensionUI: boolean,
  sendResponse: any,
  dataMapper?: (rs: any) => any
) {
  try {
    const result = await operation;

    log('handleChatCoreOperation result:', result);

    if (result?.error) {
      log(`Operation failed: ${failureType}`, result.error);
      const mappedData = dataMapper ? dataMapper(result) : {};
      log('Mapped error data:', mappedData);
      // Final response - failure
      sendMessageToUI(
        tabId,
        createResponseMessage(failureType, mappedData, result.error),
        isFromExtensionUI,
        sendResponse,
        true  // isFinalResponse = true
      );
    } else if (result) {
      log(`Operation success: ${successType}`, result);
      const mappedData = dataMapper ? dataMapper(result) : result;
      log('Mapped success data:', mappedData);
      const message = createResponseMessage(successType, mappedData);
      log('Final message to send:', message);
      // Final response - success
      sendMessageToUI(
        tabId,
        message,
        isFromExtensionUI,
        sendResponse,
        true  // isFinalResponse = true
      );
    } else {
      log(`Operation returned null: ${failureType}`);
      // Final response - failure (null result)
      sendMessageToUI(
        tabId,
        createResponseMessage(failureType, {}, 'No result returned'),
        isFromExtensionUI,
        sendResponse,
        true  // isFinalResponse = true
      );
    }
  } catch (err) {
    logError(`Exception in operation ${failureType}:`, err);
    // Final response - failure (exception)
    sendMessageToUI(
      tabId,
      createResponseMessage(failureType, {}, String(err)),
      isFromExtensionUI,
      sendResponse,
      true  // isFinalResponse = true
    );
  }
}

function h(e: any) {
  throw new Error('"' + e + '" is read-only')
}

function k(e: any) {
  if ("undefined" != typeof Symbol && Symbol.iterator in Object(e)) return Array.from(e)
  throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
}

function m() {
  var e = 4022871197, t = function (t: any) {
    t = t.toString();
    for (var r = 0; r < t.length; r++) {
      var n = .02519603282416938 * (h("a"), e += t.charCodeAt(r));
      h("a"), n -= e = n >>> 0, n *= e, h("a"), n -= e = n >>> 0, h("a"), e += 4294967296 * n
    }
    return 2.3283064365386963e-10 * (e >>> 0)
  };
  return t
}

let G: any;
// @ts-ignore
let Q = new function () {
  return function () {
    for (var e = 0, t = 0, r = 0, n = 1, a = arguments.length, o = new Array(a), s = 0; s < a; s++) o[s] = arguments[s];
    // @ts-ignore
    var i = o.length > 0 ? o : [new Date], c = new m;
    e = c(" "), t = c(" "), r = c(" ");
    for (var u = 0; u < i.length; u++) (e -= c(i[u])) < 0 && (e += 1), (t -= c(i[u])) < 0 && (t += 1), (r -= c(i[u])) < 0 && (r += 1);
    c = null;
    var l = function () {
      var a = 2091639 * e + 2.3283064365386963e-10 * n;
      return e = t, t = r, r = a - (n = 0 | a)
    };
    return l
  }
}

function b(e: any) {
  return null == G && (G = Q(e)), G
}

function d(e: any, t: any) {
  if (!(e instanceof t)) throw new TypeError("Cannot call a class as a function")
}

function p(e: any, t: any) {
  for (var r = 0; r < t.length; r++) {
    var n = t[r];
    n.enumerable = n.enumerable || !1, n.configurable = !0, "value" in n && (n.writable = !0), Object.defineProperty(e, n.key, n)
  }
}

function f(e: any, t: any, r: any) {
  return t && p(e.prototype, t), r && p(e, r), e
}

function Y(e: any, t: any) {
  for (var r = function (r: any) {
    function n(t: any) {
      for (var r = 0, n = t - 1; n >= 0 && "\\" === e[n]; n--) r++;
      return r % 2 == 1
    }

    for (var a = "", o = !1, i = !1, c = r; c < e.length; c++) {
      var u = e[c];
      if (o) switch (u) {
        case"{":
        case"}":
        case"[":
        case"]":
          if (!i) {
            var l = Z.push(u, c), d = l.done, p = l.end, f = l.start;
            if (d) return {start: f, end: p, done: !1}
          }
          break;
        case'"':
          n(c) || (i = !i)
      } else t[a.length] === u ? (a += u).length === t.length && (o = !0) : a = ""
    }
    return {done: !0}
  }, n = [], a = 0; ;) {
    var o = r(a), s = o.start, i = o.end;
    if (o.done) break;
    n.push({start: s, end: i}), a = i + 1
  }
  return n.map(function (t) {
    var r = t.start, n = t.end;
    return e.slice(r, n + 1)
  })
}

var Z = {
  init: function () {
    // @ts-ignore
    this.stack = [], this.pairs = {"{": "}", "[": "]"}, this.startIndex = null, this.endIndex = null
  },
  // @ts-ignore
  push: function (e: any, t: any) {
    // @ts-ignore
    if (this.pairs[e]) return null === this.startIndex && (this.startIndex = t), this.stack.push(e), {done: !1};
    var r = this.peek();
    // @ts-ignore
    return r && this.pairs[r] === e && (this.stack.pop(), this.isEmpty()) ? (this.endIndex = t, {
      done: !0,  // @ts-ignore
      start: this.startIndex,  // @ts-ignore
      end: this.endIndex
    }) : {done: !1}
  },
  // @ts-ignore
  peek: function () {
    // @ts-ignore
    return this.isEmpty() ? null : this.stack[this.stack.length - 1]
  },
  // @ts-ignore
  isEmpty: function () {
    // @ts-ignore
    return 0 === this.stack.length
  }
}
Z.init();

var K = 4294967296, W = {Session: null}, J = Math.pow(36, 6);

function g() {
  let msCrypto;
  var e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "",
    t = "function" == typeof Uint32Array ? new Uint32Array(1) : null, r = crypto || msCrypto;
  if (null != t) try {
    var n = null == r ? void 0 : r.getRandomValues;
    if ("function" == typeof n) {
      var a = n.bind(r);
      return function () {
        try {
          a(t)
        } catch (t) {
          return b(e)()
        }
        // @ts-ignore
        return t[0] / K
      }
    }
  } catch (e) {
  }
  return b(e)
}

var handleWebSesion = {
  init: function () {
    var t, r = Date.now();
    // @ts-ignore
    this.sessionStorage = {}, t = null != (t = t) ? t : r + 35e3;
    var n = this.r(r);
    // @ts-ignore
    n && n.expiryTime >= t || t <= r || (null != r && (n = null == n ? this.o() : n.id, W.Session = {
      id: n,
      expiryTime: t
      // @ts-ignore
    }), this.p = null)
  },
  reset: function () {
    var e, t = Date.now();
    e = null != (e = e) ? e : t + 35e3;
    var r = this.r(t);
    // @ts-ignore
    r && r.expiryTime >= e || e <= t || null != t && (r = null == r ? this.o() : r.id, W.Session = {
      id: r,
      expiryTime: e
    })
  },
  setServerNonce: function (e: any) {
    // @ts-ignore
    this.ServerNonce = e
  },
  // @ts-ignore
  getId: function (ServerNonce = null) {
    if (ServerNonce) {
      // @ts-ignore
      this.ServerNonce = ServerNonce
    }
    this.reset();
    // @ts-ignore
    var e, t, r = this.q();
    return (e = null != (e = this.s()) ? e : "") + ":" + (t = null != (t = this.t()) ? t : "") + ":" + r
  },
  k: function (e: any) {
    return null == e || !1 === Number.isFinite(e) || e <= 0 ? null : e
  },
  l: function (e: any) {
    if (null == e) return null;
    var t = parseInt(e, 10);
    return "" + t !== "".concat(e) ? null : this.k(t)
  },
  m: function (e: any) {
    return null == e || 6 !== e.length ? null : Number.isInteger(e) ? 1 : !1 === /^[a-z0-9]+$/.test(e) ? null : e
  },
  n: function (e: any) {
    if (null == e) return null;
    var t = e.id, r = e.expiryTime;
    return r = this.l(r), t = this.m(t), null == r || null == t ? null : {expiryTime: r, id: t}
  },
  o: function () {
    // @ts-ignore
    let e = Math.floor(g(this.ServerNonce)() * J);
    // @ts-ignore
    return e = e.toString(36), "0".repeat(6 - e.length) + e
  },
  // @ts-ignore
  q: function () {
    // @ts-ignore
    return null == this.p && (this.p = this.o()), this.p
  },
  r: function (e: any) {
    void 0 === e && (e = Date.now());
    var t = this.n(W.Session);
    return t && e < t.expiryTime ? t : null
  },
  s: function () {
    var e;
    // @ts-ignore
    return null == (e = this.r()) ? void 0 : e.id
  },
  // @ts-ignore
  t: function () {
    // @ts-ignore
    var e = this.m(this.sessionStorage.TabId);
    if (null == e) {
      var t = this.o();
      // @ts-ignore
      return this.sessionStorage.TabId = t, t
    }
    return e
  }
}
handleWebSesion.init();

let request_count = 50, activityId = activity(), graph_docId: any;

/**
 * Helper: Check if error is session expired error
 */
function isSessionExpiredError(errorCode: any): boolean {
  return errorCode == 1357004 || errorCode == 1357001 || errorCode == 1357032;
}

/**
 * Helper: Clear cache and reinit for pageId
 */
async function replayInit(pageId: any): Promise<void> {
  log('replayInit: Clearing cache and reinitializing for pageId:', pageId);
  await chrome.storage.local.remove([pageId]);
  await ChatCore.init([pageId]);
  await ChatCore.delay(1000);
  log('replayInit: Completed for pageId:', pageId);
}

/**
 * Helper: Handle replay logic for userId-based functions
 * @param parsed - Parsed GraphQL response
 * @param options - Function options object
 * @param userId - User ID
 * @param url - URL for re-init
 * @param replayCallback - Callback function to retry
 * @returns Result object or null to continue
 */
async function handleReplayWithUserId(
  parsed: any,
  options: any,
  userId: string,
  url: string,
  replayCallback: () => Promise<any>
): Promise<any | null> {
  if (!parsed.replay) {
    return null; // No replay needed, continue normal flow
  }

  // Ensure params object exists
  if (!options.params) {
    options.params = {};
  }

  options.params.replay = (options.params.replay || 0) + 1;

  // Replay lại 1 lần, nếu vượt quá thì báo lỗi
  if (options.params.replay > 1) {
    return {error: parsed.error || 'Session expired'};
  }

  // Xoá dataCore[userId] và init lại
  delete dataCore[userId];
  await ChatCore.initProfile(userId, url);

  // Delay 1s trước khi replay
  await ChatCore.delay(1000);

  // Replay lại hàm
  return await replayCallback();
}

/**
 * Helper: Parse GraphQL response and check for errors
 * Returns: {data: parsed, error: null} or {data: null, error: message} or {replay: 1}
 */
function parseGraphQLResponse(responseText: string, functionName: string = ''): any {
  try {
    let data: any;

    if (responseText.includes('for (;;);')) {
      data = JSON.parse(responseText.replace('for (;;);', ''));
    } else {
      const jsonObjects = responseText.trim().split('\n').filter(Boolean).map((str: string) => JSON.parse(str));
      data = jsonObjects.length > 0 ? jsonObjects[0] : null;
    }

    // Check for errors
    if (!data) {
      return {data: null, error: 'Empty response'};
    }

    if (data?.error) {
      // Check session expired
      const errorCode = data.error.code || data.error;
      if (isSessionExpiredError(errorCode)) {
        log(`${functionName}: Session expired error detected:`, errorCode);
        return {replay: 1};
      }
      return {data: null, error: data?.errorDescription || data?.errorSummary || 'Unknown error'};
    }

    return {data: data, error: null};
  } catch (err) {
    logError(`${functionName}: Parse response error:`, err);
    return {data: null, error: String(err)};
  }
}

/**
 * Parse response đặc biệt cho scanPost
 * Response có dạng multiple JSON objects, cần tìm object chứa data
 */
// src/background.ts
function parseScanPostResponse(responseText: string, type: string = 'profile'): any {
  let cursor = '';
  let data: any = null;

  try {
    if (!responseText) return {edges: null, cursor: null};

    if (responseText.includes('for (;;);')) {
      data = JSON.parse(responseText.replace('for (;;);', ''));
    } else {
      const jsonObjects = responseText
        .trim()
        .split('\n')
        .filter(Boolean)
        .map((str: string) => JSON.parse(str));

      // Check for session expiration in any object
      for (const obj of jsonObjects) {
        if (obj?.error && isSessionExpiredError(obj.error.code || obj.error)) {
          log('parseScanPostResponse: Session expired error detected');
          return {replay: 1};
        }
      }

      if (jsonObjects.length > 1) {
        data = {edges: []};
        for (const obj of jsonObjects) {
          if (
            obj?.data?.node?.group_feed?.edges?.[0] ||
            obj?.data?.node?.timeline_list_feed_units?.edges?.[0] ||
            obj?.data?.node?.post_id
          ) {
            const item =
              obj?.data?.node?.group_feed?.edges?.[0] ??
              obj?.data?.node?.timeline_list_feed_units?.edges?.[0] ??
              obj?.data;
            data.edges.push(item);
          } else if (obj?.data?.page_info?.end_cursor) {
            cursor = obj.data.page_info.end_cursor;
          }
        }
      } else if (jsonObjects.length === 1) {
        data = jsonObjects[0];
        cursor =
          jsonObjects[0]?.data?.node?.group_feed?.page_info?.end_cursor ??
          jsonObjects[0]?.data?.node?.timeline_list_feed_units?.page_info?.end_cursor ??
          jsonObjects[0]?.data?.page_info?.end_cursor ??
          '';
      } else {
        data = null;
      }
    }
  } catch (err) {
    log('parseScanPostResponse: JSON parse error', err);
    return {edges: null, cursor: null};
  }

  const edges =
    data?.edges ??
    data?.data?.node?.timeline_list_feed_units?.edges ??
    data?.data?.node?.group_feed?.edges ??
    data?.data?.edges ??
    null;

  return {edges, cursor};
}

async function dataUrlToBlob(dataUrl: string): Promise<Blob | null> {
  if (!dataUrl || typeof dataUrl !== 'string') return null;
  try {
    // Using fetch on the data URL is more robust than manual atob loop
    const resp = await fetch(dataUrl);
    const blob = await resp.blob();
    return blob;
  } catch (err) {
    logError('dataUrlToBlob error:', err);
    return null;
  }
}

let tabId = Math.floor(Math.random() * Math.pow(36, 6)).toString(36).padStart(6, "0");
let dataCore: any = {};

var ChatCore = {
  init: async function (pageIds: any) {
    var t = this;

    // ✅ Normalize to array (handle both single pageId and array)
    const pageIdsArray = Array.isArray(pageIds) ? pageIds : [pageIds];

    // ✅ Process each pageId
    await Promise.all(pageIdsArray.map(async function (pageId) {
      // Try to load from cache first
      const cachedData = await chrome.storage.local.get([pageId]);
      dataCore[pageId] = cachedData[pageId] ?? '';

      if (!dataCore[pageId] || !dataCore[pageId]?.ctx || !dataCore[pageId]?.ctx?.userID) {
        log('init: dataCore does not exist, running loadHtml for:', pageId);

        // Init fresh
        dataCore[pageId] = {
          ctx: {},
          env: '',
          lastLoadHtmlAt: '',
          sprinkle_config: '',
          siteData: '',
          ServerNonce: '',
          WebConnectionClassServerGuess: '',
          MercuryServerRequestsConfig: ''
        };

        await t.loadHtml(pageId);

        if (!dataCore[pageId]?.env?.isCQuick) {
          await t.delay(1000);
          const url = t.getCompatIframeSource(t.markeUrl(pageId), pageId);
          await t.loadHtml(pageId, url);

          // Verify and save to cache
          if (!dataCore[pageId]?.ctx || !dataCore[pageId]?.ctx?.userID) {
            logError('init: Failed to load page data for:', pageId);
            log('init: dataCore after loadHtml:', dataCore);
            delete dataCore[pageId];
          } else {
            await chrome.storage.local.set({[pageId]: dataCore[pageId]});
            log("init: Success load & cache base page:", pageId);
          }
        }
      } else {
        log('init: Loading dataCore from cache for pageId:', pageId);
      }
    }));

    const rs = await chrome.storage.local.get(["graph_docId"]);
    if (rs["graph_docId"]) {
      graph_docId = rs["graph_docId"];
    } else {
      // Load docId for first pageId
      const firstPageId = pageIdsArray[0];
      await t.loadDocsIdFormView(t.markeUrl(firstPageId));
      console.log("Load doc_id success: " + graph_docId);
    }
  },
  initProfile: async function (userId: any = null, url: any = null) {
    let t = this, uId = userId;
    if (!uId && url) {
      uId = await t.findAccountIdByUrl(url)
    }
    if (uId && !dataCore[uId]) {
      dataCore[uId] = {
        ctx: {}, env: '', lastLoadHtmlAt: '', sprinkle_config: '', siteData: '', ServerNonce: '',
        WebConnectionClassServerGuess: '', MercuryServerRequestsConfig: ''
      }
      await t.loadHtml(uId, t.markeUrlProfile(uId))
      await t.delay(1000);
    }
    return uId;
  },

  /**
   * Lấy danh sách Facebook Pages của user
   * @returns {Promise<Array<{pageId: string, pageName: string, pageAvatar: string}> | null>}
   */

  /**
   * Lấy thông tin Facebook user hiện tại đang đăng nhập
   * @returns {Promise<{userId: string, userName: string} | null>}
   */
  getCurrentFacebookUser: async function () {
    try {
      const response = await fetch('https://www.facebook.com/', {
        method: 'GET',
        headers: {
          Accept: 'text/html,application/xhtml+xml,application/xml;q=0.9,image/webp,image/apng,*/*;q=0.8,application/signed-exchange;v=b3;q=0.7'
        }
      });

      if (!response.ok) {
        return null;
      }

      const html = await response.text();

      // Tìm accountId (user ID hiện tại)
      const userIdMatch = html.match(/"accountId":"(.*?)"/);

      // Tìm tên user
      const userNameMatch = html.match(/"NAME":"(.*?)"/);
      // Tìm short name user
      const shortNameMatch = html.match(/"SHORT_NAME":"(.*?)"/);

      if (userIdMatch && userIdMatch[1]) {
        const userId = userIdMatch[1];
        return {
          userId,
          userName: userNameMatch && userNameMatch[1] ?
            decodeHtmlEntities(userNameMatch[1]) : 'Facebook User',
          shortName: shortNameMatch && shortNameMatch[1] ?
            decodeHtmlEntities(shortNameMatch[1]) : '',
          userAvatar: `https://graph.facebook.com/${userId}/picture?type=square&width=100&height=100`
        };
      }

      return null;
    } catch (err) {
      logError("getCurrentFacebookUser error:", err);
      return null;
    }
  },

  findAccountIdByUrl: async function (url: any) {
    try {
      const normalizedUrl = normalizeUrl(url);

      const response = await fetch(normalizedUrl, {
        method: 'GET',
        headers: {
          Accept: 'text/html,application/xhtml+xml,application/xml;q=0.9,image/webp,image/apng,*/*;q=0.8,application/signed-exchange;v=b3;q=0.7'
        }
      });

      if (response.ok) {
        const html = await response.text();
        const userIdMatch = html.match(/"accountId":"(.*?)"/);

        if (userIdMatch && userIdMatch[1]) {
          return Promise.resolve(userIdMatch[1]);
        } else {
          return Promise.resolve(null);
        }
      } else {
        return Promise.resolve(null);
      }
    } catch (err) {
      logError("findAccountIdByUrl error:", err);
      return Promise.resolve(null);
    }
  },
  loadDocsIdFormView: async function (url: any) {
    await fetch(url, {
      method: 'GET'
    })
      .then((response) => {
        return response.text();
      })
      .then(async (html) => {
        if (html) {
          let listJs: { type: string; src: any; }[] = [],
            scripts = k(html.matchAll(/script src="([^"]+)" data-bootloader-hash="([^"]+)"/g))
          scripts.map(function (e: any) {
            listJs.push({type: 'js', src: e[1]})
          })
          if (listJs.length) {
            var rs = await this.searchDocsId(listJs);
            if (rs) {
              graph_docId = rs
              await chrome.storage.local.set({graph_docId: graph_docId})
            }
          }
        }
      });
  },
  loadDocId: async function (url: any, options: any) {
    // URL ưu tiên theo type – đảm bảo trang đúng sẽ load đúng JS bundle
    const primaryUrl = (() => {
      switch (options.type) {
        case 'postProfile':    return url;
        case 'group':          return url;
        case 'postGroup':      return url;
        case 'search':         return 'https://www.facebook.com/search/groups?q=test';
        case 'pagesList':      return 'https://www.facebook.com/pages/';
        default:               return url;
      }
    })();

    // Fetch HTML với credentials để lấy trang đã đăng nhập (nhiều JS hơn)
    const fetchHtml = async (fetchUrl: string): Promise<string> => {
      const res = await fetch(fetchUrl, {
        method: 'GET',
        credentials: 'include',     // Gửi cookie của user → trang logged-in đầy đủ JS
        redirect: 'follow',
        headers: {
          'Accept': 'text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8',
          'Accept-Language': 'vi-VN,vi;q=0.9,en-US;q=0.8',
        }
      });
      if (!res.ok) throw new Error('HTTP ' + res.status);
      return res.text();
    };

    try {
      const html = await fetchHtml(primaryUrl).catch(async () => {
        // Fallback: thử URL gốc nếu primaryUrl thất bại
        if (primaryUrl !== url) return fetchHtml(url);
        throw new Error('fetch failed');
      });

      if (!html) {
        log('loadDocId: HTML is empty');
        return null;
      }

      if (options.type === 'postReact') {
          const regexRArray = /"CometUFIReactionsDialog\.react"\s*:\s*\{[^]*?"r"\s*:\s*\[([^]*?)\]/g;
          const matchRArray = regexRArray.exec(html);
          if (matchRArray && matchRArray[1]) {
            const rArray = JSON.parse(`[${matchRArray[1]}]`.replace(/\\/g, "\\\\"));
            for (let i = 0; i < rArray.length; i++) {
              const keyword = rArray[i].replace(/\\\\/g, "\\")
              const regexElement = new RegExp(`"${keyword}"\s*:\s*{[^]*?"src":\s*"([^"]+)"`, 'g');
              const matchElement = regexElement.exec(html);
              if (matchElement) {
                const srcValue = matchElement[1].replace(/\\+/g, '');
                const responseG = await fetch(srcValue, {
                  method: 'GET',
                  credentials: 'include',
                });

                if (responseG.ok) {
                  const htmlG = await responseG.text();
                  const extractR = (jsText: string, mod: string) => {
                    const r = new RegExp('"' + mod.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '"[\\s\\S]{0,400}?\\.exports="(\\d+)"');
                    const m = r.exec(jsText); return m ? m[1] : null;
                  };
                  const docId = extractR(htmlG, 'CometUFIReactionsDialogTabContentRefetchQuery_facebookRelayOperation');

                  if (docId) {
                    await chrome.storage.local.set({postReact_docId: docId});
                    return docId;
                  }
                }
              }
            }
          } else return null
        } else {
          let docId = '';

          /**
           * Helper: trích docId từ JS bằng module name.
           * Dùng pattern linh hoạt: tìm tên module rồi lấy .exports="DIGITS" trong 400 ký tự kế tiếp.
           * Xử lý được cả format cũ __d("...",[],( function...) và format mới __d("...",[], function...)
           */
          const extractDocIdFromJS = (jsText: string, moduleName: string): string | null => {
            const r = new RegExp(
              '"' + moduleName.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '"[\\s\\S]{0,400}?\\.exports="(\\d+)"'
            );
            const m = r.exec(jsText);
            return (m && m[1]) ? m[1] : null;
          };

          /**
           * Hàm thực hiện extract docId từ một URL JS.
           * Trả về docId nếu tìm thấy, null nếu không.
           */
          const tryExtractFromUrl = async (scriptUrl: string): Promise<string | null> => {
            try {
              const responseG = await fetch(scriptUrl, {
                method: 'GET',
                credentials: 'include',
              });
              if (!responseG.ok) return null;
              const jsText = await responseG.text();

              if (options.type === 'group') {
                const d = extractDocIdFromJS(jsText, 'GroupsCometMembersPageNewMembersSectionRefetchQuery_facebookRelayOperation');
                if (d) { log('loadDocId: Found group docId:', d); await chrome.storage.local.set({group_docId: d}); return d; }
              } else if (options.type === 'search') {
                const d = extractDocIdFromJS(jsText, 'SearchCometResultsPaginatedResultsQuery_facebookRelayOperation');
                if (d) { log('loadDocId: Found search docId:', d); await chrome.storage.local.set({search_docId: d}); return d; }
              } else if (options.type === 'postProfile') {
                const d = extractDocIdFromJS(jsText, 'ProfileCometTimelineFeedRefetchQuery_facebookRelayOperation');
                if (d) { log('loadDocId: Found postProfile docId:', d); await chrome.storage.local.set({postProfile_docId: d}); return d; }
              } else if (options.type === 'postGroup') {
                const d = extractDocIdFromJS(jsText, 'GroupsCometFeedRegularStoriesPaginationQuery_facebookRelayOperation');
                if (d) { log('loadDocId: Found postGroup docId:', d); await chrome.storage.local.set({postGroup_docId: d}); return d; }
              } else if (options.type === 'commentPost') {
                const d = extractDocIdFromJS(jsText, 'useCometUFICreateCommentMutation_facebookRelayOperation');
                if (d) { log('loadDocId: Found commentPost docId:', d); await chrome.storage.local.set({commentPost_docId: d}); return d; }
              } else if (options.type === 'postComment') {
                const d1 = extractDocIdFromJS(jsText, 'Depth1CommentsListPaginationQuery_facebookRelayOperation');
                const d2 = extractDocIdFromJS(jsText, 'Depth2CommentsListPaginationQuery_facebookRelayOperation');
                const d0 = extractDocIdFromJS(jsText, 'CommentsListComponentsPaginationQuery_facebookRelayOperation');
                if (d1) await chrome.storage.local.set({postCommentDepth1_docId: d1});
                if (d2) await chrome.storage.local.set({postCommentDepth2_docId: d2});
                if (d0) { log('loadDocId: Found postComment docId:', d0); await chrome.storage.local.set({postComment_docId: d0}); return d0; }
              } else if (options.type === 'pagesList') {
                const d = extractDocIdFromJS(jsText, 'PagesCometLaunchPointUnifiedQueryPagesListRedesignedUpdatedPagesSectionQuery_facebookRelayOperation');
                if (d) { log('loadDocId: Found pagesList docId:', d); await chrome.storage.local.set({pageList_docId: d}); return d; }
              }
            } catch (e) {
              // bỏ qua lỗi từng file
            }
            return null;
          };

          // ── Bước 0: Scan inline <script> content trước (không cần network) ──
          {
            const inlineParts: string[] = [];
            for (const m of html.matchAll(/<script\b(?![^>]*\bsrc=)[^>]*>([\s\S]*?)<\/script>/gi)) {
              if (m[1] && m[1].length > 10) inlineParts.push(m[1]);
            }
            const combinedInline = inlineParts.join('\n');
            if (combinedInline.length > 0) {
              log(`loadDocId: Scanning ${combinedInline.length} chars of inline scripts for type: ${options.type}`);
              const checkInline = (jsText: string): string | null => {
                if (options.type === 'group')
                  return extractDocIdFromJS(jsText, 'GroupsCometMembersPageNewMembersSectionRefetchQuery_facebookRelayOperation');
                if (options.type === 'search')
                  return extractDocIdFromJS(jsText, 'SearchCometResultsPaginatedResultsQuery_facebookRelayOperation');
                if (options.type === 'postProfile')
                  return extractDocIdFromJS(jsText, 'ProfileCometTimelineFeedRefetchQuery_facebookRelayOperation');
                if (options.type === 'postGroup')
                  return extractDocIdFromJS(jsText, 'GroupsCometFeedRegularStoriesPaginationQuery_facebookRelayOperation');
                if (options.type === 'commentPost')
                  return extractDocIdFromJS(jsText, 'useCometUFICreateCommentMutation_facebookRelayOperation');
                if (options.type === 'postComment')
                  return extractDocIdFromJS(jsText, 'CommentsListComponentsPaginationQuery_facebookRelayOperation');
                if (options.type === 'pagesList')
                  return extractDocIdFromJS(jsText, 'PagesCometLaunchPointUnifiedQueryPagesListRedesignedUpdatedPagesSectionQuery_facebookRelayOperation');
                return null;
              };
              const inlineId = checkInline(combinedInline);
              if (inlineId) {
                log(`loadDocId: ✅ Found docId in inline scripts: ${inlineId}`);
                const storeKey: Record<string, string> = {
                  group: 'group_docId', search: 'search_docId',
                  postProfile: 'postProfile_docId',
                  postGroup: 'postGroup_docId', commentPost: 'commentPost_docId',
                  postComment: 'postComment_docId', pagesList: 'pageList_docId',
                };
                if (storeKey[options.type]) await chrome.storage.local.set({ [storeKey[options.type]]: inlineId });
                docId = inlineId;
              }
            }
          }

          // ── Bước 0b: Tìm lazy bundle qua FB BootloaderMap trong HTML ──────────
          // FB nhúng bootloader config: "ModuleName":{"r":["hash"],"p":N,...}
          // và resource map: "hash":{"src":"https://static.xx.fbcdn.net/.../HASH.js"}
          // Dùng cách này để tìm đúng lazy bundle chứa docId mà KHÔNG có trong link/script tags
          if (!docId) {
            const getModuleNameForType = (): string | null => {
              const typeToModule: Record<string, string> = {
                group: 'GroupsCometMembersPageNewMembersSectionRefetchQuery_facebookRelayOperation',
                search: 'SearchCometResultsPaginatedResultsQuery_facebookRelayOperation',
                postProfile: 'ProfileCometTimelineFeedRefetchQuery_facebookRelayOperation',
                postGroup: 'GroupsCometFeedRegularStoriesPaginationQuery_facebookRelayOperation',
                commentPost: 'useCometUFICreateCommentMutation_facebookRelayOperation',
                postComment: 'CommentsListComponentsPaginationQuery_facebookRelayOperation',
                pagesList: 'PagesCometLaunchPointUnifiedQueryPagesListRedesignedUpdatedPagesSectionQuery_facebookRelayOperation',
              };
              return typeToModule[options.type] ?? null;
            };
            const targetModule = getModuleNameForType();
            if (targetModule) {
              const escapedMod = targetModule.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
              // Tìm mảng resource hashes của module này trong HTML
              const rxR = new RegExp('"' + escapedMod + '"\\s*:\\s*\\{[^{}]*?"r"\\s*:\\s*\\[([^\\]]*?)\\]');
              const mR = rxR.exec(html);
              if (mR && mR[1]) {
                let hashes: string[] = [];
                try { hashes = JSON.parse(`[${mR[1]}]`.replace(/\\(?!")/g, '\\\\')); }
                catch { hashes = [...mR[1].matchAll(/"([^"]+)"/g)].map(x => x[1]); }
                log(`loadDocId: BootloaderMap found ${hashes.length} hashes for ${targetModule}:`, hashes);
                for (const hash of hashes) {
                  const hashEsc = hash.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
                  const rxSrc = new RegExp('"' + hashEsc + '"\\s*:\\s*\\{[^{}]*?"src"\\s*:\\s*"([^"]+)"');
                  const mSrc = rxSrc.exec(html);
                  if (mSrc) {
                    const srcUrl = mSrc[1].replace(/\\+/g, '');
                    log(`loadDocId: BootloaderMap → fetching ${srcUrl}`);
                    const bFound = await tryExtractFromUrl(srcUrl);
                    if (bFound) { docId = bFound; break; }
                  } else {
                    log(`loadDocId: BootloaderMap hash "${hash}" has no src in HTML`);
                  }
                }
              } else {
                log(`loadDocId: BootloaderMap: module "${targetModule}" not found in HTML`);
              }
            }
          }

          // ── Thu thập TẤT CẢ JS URLs từ HTML ─────────────────────────────────
          if (!docId) {
          // 1) <link> với as="script" (bất kỳ thứ tự attribute nào)
          const linkTagUrls: string[] = [];
          for (const m of html.matchAll(/<link\b([^>]*)\bas="script"\b([^>]*)>/g)) {
            const attrs = (m[1] || '') + (m[2] || '');
            const hm = /\bhref="([^"]+)"/.exec(attrs);
            if (hm) linkTagUrls.push(hm[1]);
          }

          // 2) <script src="...">
          const scriptTagUrls: string[] = [];
          for (const m of html.matchAll(/<script\b[^>]*\bsrc="([^"]+\.js[^"]*)"[^>]*>/g)) {
            scriptTagUrls.push(m[1]);
          }

          // 3) Tất cả rsrc.php URL JS trong HTML (cả absolute lẫn relative path)
          const rsrcUrls: string[] = [];
          for (const m of html.matchAll(/["'](https?:\/\/[^"']*rsrc\.php\/[^"']*\.js[^"']*)['"]/g)) {
            rsrcUrls.push(m[1]);
          }
          // Relative paths: "/rsrc.php/..." → thêm domain
          for (const m of html.matchAll(/"(\/rsrc\.php\/[^"]*\.js[^"]*)"/g)) {
            rsrcUrls.push('https://static.xx.fbcdn.net' + m[1]);
          }

          // Gộp, deduplicate, chỉ giữ .js
          const allUrls = [...new Set([...linkTagUrls, ...scriptTagUrls, ...rsrcUrls])]
            .filter(u => u.includes('.js'));

          log(`loadDocId: Checking ${allUrls.length} JS files (link:${linkTagUrls.length}, script:${scriptTagUrls.length}, rsrc:${rsrcUrls.length}) for type: ${options.type}`);

          for (const scriptUrl of allUrls) {
            const found = await tryExtractFromUrl(scriptUrl);
            if (found) {
              docId = found;
              break;
            }
          }
          } // end if (!docId)

          if (!docId) {
            logError(`loadDocId: No docId found for type: ${options.type}`);
            return null;
          }
        }

    } catch (err) {
      logError('loadDocId error:', err);
      return null
    }
    log('loadDocId: Reached end of function, returning null');
    return null;
  },
  buildParams: function (pageId: any) {
    const KEY_PC = "__pc", KEY_CCG = "__ccg", KEY_DPR = "dpr", KEY_BEOA = "__beoa",
      KEY_SPIN_R = "__spin_r", KEY_SPIN_T = "__spin_t", KEY_REV = '__rev',
      KEY_SPIN_B = "__spin_b", KEY_SPIN_DEV = "__spin_dev_mhenv",
      KEY_HSI = "__hsi", KEY_HS = "__hs", KEY_CSR = "__csr", KEY_COMET_REQ = "__comet_req";

    let params: any = {
      av: pageId,
      __user: dataCore[pageId].ctx.userID,
      __a: 1,
      __req: (request_count++).toString(36),
      __ccg: "EXCELLENT",
    };

    // ✅ Process siteData (matches the comma operator logic)
    if (dataCore[pageId].siteData) {
      params[KEY_CSR] = "";
      params[KEY_BEOA] = dataCore[pageId].siteData.be_one_ahead ? 1 : 0;
      params[KEY_PC] = dataCore[pageId].siteData.pkg_cohort;
      params[KEY_DPR] = dataCore[pageId].siteData.pr;

      // ✅ Check WebConnectionClassServerGuess INSIDE siteData block (CRITICAL!)
      if (dataCore[pageId].WebConnectionClassServerGuess) {
        params[KEY_CCG] = dataCore[pageId].WebConnectionClassServerGuess.connectionClass;
      }

      params[KEY_REV] = dataCore[pageId].siteData.client_revision;
      params[KEY_HSI] = dataCore[pageId].siteData.hsi;
      params[KEY_HS] = dataCore[pageId].siteData.haste_session;
      params[KEY_COMET_REQ] = dataCore[pageId].siteData.is_comet ? 1 : 0;

      // ✅ Spin params
      if (dataCore[pageId].siteData.spin) {
        params[KEY_SPIN_R] = dataCore[pageId].siteData[KEY_SPIN_R];
        params[KEY_SPIN_B] = dataCore[pageId].siteData[KEY_SPIN_B];
        params[KEY_SPIN_T] = dataCore[pageId].siteData[KEY_SPIN_T];

        if (dataCore[pageId].siteData[KEY_SPIN_DEV]) {
          params[KEY_SPIN_DEV] = dataCore[pageId].siteData[KEY_SPIN_DEV];
        }
      }

      // ✅ Force blue
      if (dataCore[pageId].siteData.force_blue) {
        params.force_blue = 1;
      }

      // ✅ ServerNonce - MUST check inside siteData block (CRITICAL!)
      params.__s = handleWebSesion.getId(dataCore[pageId].ServerNonce.ServerNonce);
    }

    // ✅ Fallback __rev if not set
    if (!params[KEY_REV]) {
      params[KEY_REV] = dataCore[pageId].ctx.client_revision;
    }

    // ✅ fb_dtsg and jazoest
    if (dataCore[pageId].ctx.dtsg) {
      params.fb_dtsg = dataCore[pageId].ctx.dtsg;

      if (dataCore[pageId].sprinkle_config && dataCore[pageId].sprinkle_config.version == 2) {
        params[dataCore[pageId].sprinkle_config.param_name] = this.calcJazoestV2(dataCore[pageId].ctx.dtsg, pageId);
      } else if (dataCore[pageId].sprinkle_config) {
        params[dataCore[pageId].sprinkle_config.param_name] = this.calcJazoest(dataCore[pageId].ctx.dtsg);
      }
    }

    // ✅ cquick params
    if (dataCore[pageId].env && dataCore[pageId].env.isCQuick) {
      params = Object.assign(params, {
        cquick: dataCore[pageId].env.iframeKey,
        cquick_token: dataCore[pageId].env.iframeToken,
        ctarget: encodeURIComponent(dataCore[pageId].env.iframeTarget)
      });
    }

    // ✅ Fallback spin params from ctx
    if (!params[KEY_SPIN_R] && dataCore[pageId].ctx.spin) {
      params[KEY_SPIN_R] = dataCore[pageId].ctx.__spin_r;
      params[KEY_SPIN_B] = dataCore[pageId].ctx.__spin_b;
      params[KEY_SPIN_T] = dataCore[pageId].ctx.__spin_t;
    }

    // ✅ lsd (MUST be set, not conditional)
    params.lsd = dataCore[pageId].ctx.lsd;

    return params;
  },
  buildParamsProfile: function (userId: any) {
    // Định nghĩa các key constants
    const KEY_PC = "__pc";
    const KEY_CCG = "__ccg";
    const KEY_DPR = "dpr";
    const KEY_BEOA = "__beoa";
    const KEY_SPIN_R = "__spin_r";
    const KEY_SPIN_T = "__spin_t";
    const KEY_REV = '__rev';
    const KEY_SPIN_B = "__spin_b";
    const KEY_SPIN_DEV = "__spin_dev_mhenv";
    const KEY_HSI = "__hsi";
    const KEY_HS = "__hs";
    const KEY_CSR = "__csr";
    const KEY_COMET_REQ = "__comet_req";

    // Khởi tạo params cơ bản
    let params: any = {
      av: userId,
      __user: userId,
      __aaid: 0,
      __a: 1,
      __req: (request_count++).toString(36),
    }

    // Thêm __s từ ServerNonce nếu có
    if (dataCore[userId].ServerNonce && dataCore[userId].ServerNonce.ServerNonce) {
      params.__s = handleWebSesion.getId(dataCore[userId].ServerNonce.ServerNonce);
    }

    // Thêm WebConnectionClassServerGuess nếu có
    if (dataCore[userId].WebConnectionClassServerGuess) {
      params[KEY_CCG] = dataCore[userId].WebConnectionClassServerGuess.connectionClass;
    }


    // Thêm fb_dtsg và jazoest
    if (dataCore[userId].ctx.dtsg) {
      params.fb_dtsg = dataCore[userId].ctx.dtsg;

      if (dataCore[userId].sprinkle_config && dataCore[userId].sprinkle_config.version == 2) {
        params[dataCore[userId].sprinkle_config.param_name] = this.calcJazoestV2(dataCore[userId].ctx.dtsg, userId);
      } else if (dataCore[userId].sprinkle_config) {
        params[dataCore[userId].sprinkle_config.param_name] = this.calcJazoest(dataCore[userId].ctx.dtsg);
      }
    }

    // Fallback spin params từ ctx nếu chưa có
    if (!params[KEY_SPIN_R] && dataCore[userId].ctx.spin) {
      params[KEY_SPIN_R] = dataCore[userId].ctx.__spin_r;
      params[KEY_SPIN_B] = dataCore[userId].ctx.__spin_b;
      params[KEY_SPIN_T] = dataCore[userId].ctx.__spin_t;
    }

    // Thêm lsd
    if (dataCore[userId].ctx.lsd) {
      params.lsd = dataCore[userId].ctx.lsd;
    }

    return params;
  },
  loadHtml: async function (pageId: any, url: any = null) {
    if (!url) {
      url = this.markeUrl(pageId);
    }

    const response = await fetch(url, {
      method: 'GET',
      headers: {
        Accept: 'text/html,application/xhtml+xml,application/xml;q=0.9,image/webp,image/apng,*/*;q=0.8,application/signed-exchange;v=b3;q=0.7'
      }
    });

    if (!response.ok) {
      return Promise.reject(`loadHtml: HTTP ${response.status} for ${url}`);
    }

    const html = await response.text();
    let data: any;

    // Parse basic context data
    const userIdMatch = html.match(/"userID":"(\d+)"/);
    if (userIdMatch) {
      dataCore[pageId].ctx.userID = userIdMatch[1];
    }

    const dtsgMatch = html.match(/"DTSGInitialData",\[\],\{"token":"([^"]+)"/);
    if (dtsgMatch) {
      dataCore[pageId].ctx.dtsg = dtsgMatch[1];
    } else {
      const dtsgMatch2 = html.match(/"token":"([\w:]+)","ttl":\d+}/);
      if (dtsgMatch2) {
        dataCore[pageId].ctx.dtsg = dtsgMatch2[1];
      }
    }

    const sprinkleMatch = html.match(/\["SprinkleConfig",\[\],([^\]]+),\d+\]/);
    if (sprinkleMatch) {
      try {
        dataCore[pageId].sprinkle_config = JSON.parse(sprinkleMatch[1]);
      } catch (e) {
        log("Error parsing SprinkleConfig:", e);
      }
    }

    if ((data = html.match(/\["SiteData",\[\],([^\]]+),\d+\]/))) {
      try {
        dataCore[pageId].siteData = JSON.parse(data[1]);
      } catch (e) {
        log("Error parsing SiteData:", e);
      }
    }

    if ((data = html.match(/\["ServerNonce",\[\],([^\]]+),\d+\]/))) {
      try {
        dataCore[pageId].ServerNonce = JSON.parse(data[1]);
        if (dataCore[pageId].ServerNonce && dataCore[pageId].ServerNonce.ServerNonce) {
          handleWebSesion.setServerNonce(dataCore[pageId].ServerNonce.ServerNonce);
        }
      } catch (e) {
        log("Error parsing ServerNonce:", e);
      }
    }

    if ((data = html.match(/\["WebConnectionClassServerGuess",\[\],([^\]]+),\d+\]/))) {
      try {
        dataCore[pageId].WebConnectionClassServerGuess = JSON.parse(data[1]);
      } catch (e) {
        log("Error parsing WebConnectionClassServerGuess:", e);
      }
    }

    if ((data = html.match(/\["MercuryServerRequestsConfig",\[\],([^\]]+),\d+\]/))) {
      try {
        dataCore[pageId].MercuryServerRequestsConfig = JSON.parse(data[1]);
      } catch (e) {
        log("Error parsing MercuryServerRequestsConfig:", e);
      }
    }

    if ((data = html.match(/\["USIDMetadata",\[\],([^\]]+),\d+\]/))) {
      try {
        dataCore[pageId].ctx.usid_metadata = JSON.parse(data[1]);
      } catch (e) {
        log("Error parsing USIDMetadata:", e);
      }
    }

    // Extract revision and region data
    if ((data = html.match(/server_revision":(\d+)/))) {
      dataCore[pageId].ctx.server_revision = data[1];
    }
    if ((data = html.match(/client_revision":(\d+)/))) {
      dataCore[pageId].ctx.client_revision = data[1];
    }
    if ((data = html.match(/sequenceId":(\d+)/))) {
      dataCore[pageId].ctx.sequence_id = data[1];
    }
    if (!dataCore[pageId].ctx.messenger_region) {
      if ((data = html.match(/"(?:regionNullable|msgrRegion)":"(\w+)"/))) {
        dataCore[pageId].ctx.messenger_region = data[1];
      } else {
        dataCore[pageId].ctx.messenger_region = "PRN";
      }
    }

    if (dataCore[pageId].ctx.usid_metadata) {
      if ((data = html.match(/\["LSD",\[\],([^\]]+),\d+\]/))) {
        try {
          dataCore[pageId].ctx.lsd = JSON.parse(data[1]).token;
        } catch (e) {
          log("Error parsing LSD:", e);
        }
      }
    }

    return Promise.resolve();
  },
  calcJazoest: function (data: any) {
    for (var t = "", r = 0; r < data.length; r++) t += data.charCodeAt(r);
    return "2" + t
  },
  calcJazoestV2: function (data: any, pageId: any) {
    for (var t = 0, r = 0; r < data.length; r++) t += data.charCodeAt(r);
    // @ts-ignore
    return t = t.toString(), dataCore[pageId].sprinkle_config.should_randomize ? t : "2" + t;
  },
  delay: function (delayInms: any) {
    return new Promise(resolve => setTimeout(resolve, delayInms));
  },
  getCompatIframeSource: function (url: any, pageId: any) {
    var t = "https://business.facebook.com",
      r = -1 !== url.indexOf("?") ? "&" : "?", n = this.cometUniqueID();
    return "" + url + r + "cquick=" + n + "&ctarget=" + encodeURIComponent(t) + "&cquick_token=" + (null != dataCore[pageId].env.compat_iframe_token ? dataCore[pageId].env.compat_iframe_token : "")
  },
  cometUniqueID: function () {
    var e, t = 0;
    return e = "c", t = Math.floor(6 * Math.random()) + 10, "jsc_" + e + "_" + (t++).toString(36)
  },
  markeUrl: function (pageId: any) {
    return "https://business.facebook.com/latest/inbox/all?asset_id=".concat(pageId, "&nav_ref=diode_page_inbox&mailbox_id=").concat(pageId);
  },
  markeUrlProfile: function (userId: any) {
    return "https://www.facebook.com/" + userId;
  },
  markeUrlGroup: function (userId: any) {
    return "https://www.facebook.com/groups/" + userId;
  },
  findUidByUrl: async function (options: any) {
    log('findUidByUrl called with:', options);
    try {
      // Normalize URL để đảm bảo có protocol
      const normalizedUrl = normalizeUrl(options.url);
      log('Normalized URL:', normalizedUrl);

      const response = await fetch(normalizedUrl, {
        method: 'GET',
        headers: {
          Accept: 'text/html,application/xhtml+xml,application/xml;q=0.9,image/webp,image/apng,*/*;q=0.8,application/signed-exchange;v=b3;q=0.7'
        }
      });

      if (!response.ok) {
        console.log('Request failed with status: ' + response.status);
        return null;
      }

      const html = await response.text();

      if (html) {
        let name: any, uId: any;
        if (options.type == 'fanpage') {
          // Tìm profile_owner object có đầy đủ id và short_name
          let profileMatch = html.match(/"profile_owner"\s*:\s*\{[^}]*"id"\s*:\s*"([^"]+)"[^}]*"name"\s*:\s*"([^"]+)"[^}]*\}/i);
          if (profileMatch && profileMatch[1] && profileMatch[2]) {
            const id = profileMatch[1];
            const name = decodeHtmlEntities(profileMatch[2]);
            log('Fanpage found - id:', id, 'name:', name);
            return {uId: `${id}|${name}`};
          } else {
            logError('Error in extracting fanpage ID - profile_owner not found or missing fields');
            return null;
          }
        } else if (options.type == 'profile') {
          name = html.match(/<h1[^>]*>(.*?)<\/h1>/i);
          uId = html.match(/(?<=userID":")\d+(?=")/i);
          if (uId && uId[0]) {
            if (name && name[1]) {
              const decodedName = decodeHtmlEntities(name[1]);
              return {uId: `${uId[0]}|${decodedName}`};
            } else {
              return {uId: uId[0]};
            }
          } else {
            return null;
          }
        } else {
          return null;
        }
      } else {
        log('Empty HTML in the first request');
        return null;
      }
    } catch (err) {
      log('Error in the first request: ' + err);
      return null;
    }
  },
  scanGroupMembers: async function (tabId: any, options: any) {
    if (!options.params) {
      let groupId: any = await this.findUidByUrl({
        url: options.url,
        type: 'group',
      })
      options.params = {
        before: null,
        groupId: groupId ? groupId.uId.split('|')[0] : ''
      }
    }
    let userId = options.params.userId ?? '';
    let docId = options.params.docId ?? '';
    if (!userId || !dataCore[userId]) {
      userId = await this.initProfile(userId, options.url)
    }
    if (!docId) {
      await chrome.storage.local.get(["group_docId"]).then(async (result) => {
        if (result["group_docId"]) {
          docId = result["group_docId"]
        } else {
          docId = await this.loadDocId(options.url, {type: 'group'})
        }
      });
    }
    if (!userId || !docId || !options.params.groupId) {
      return {error: 'Kiểm tra lại link, kết nối hoặc nội dung quét không được chia sẻ'}
    }
    let params = Object.assign(this.buildParamsProfile(userId), {
      fb_api_caller_class: "RelayModern",
      fb_api_req_friendly_name: "GroupsCometMembersPageNewMembersSectionRefetchQuery",
      variables: JSON.stringify({
        count: 10,
        cursor: options.params.before ?? '',
        groupID: options.params.groupId,
        recruitingGroupFilterNonCompliant: false,
        scale: 1.5,
        id: options.params.groupId,
      }),
      doc_id: docId,
    })
    var formData = parseFormData(params);
    try {
      const response = await fetch("https://www.facebook.com/api/graphql/", {
        method: 'POST',
        mode: 'cors',
        cache: 'no-cache',
        credentials: 'same-origin',
        headers: {
          'Content-Type': 'application/x-www-form-urlencoded',
          "x-fb-friendly-name": "GroupsCometMembersPageNewMembersSectionRefetchQuery",
          "x-fb-lsd": params.lsd,
        },
        referrerPolicy: 'strict-origin-when-cross-origin',
        body: formData
      });

      if (!response.ok) {
        return {error: 'Request failed with status: ' + response.status}
      }

      const responseText = await response.text();
      const parsed = parseGraphQLResponse(responseText, 'getReactInPost');

      // Handle replay if needed
      const replayResult = await handleReplayWithUserId(
        parsed,
        options,
        userId,
        options.url,
        () => this.scanGroupMembers(tabId, options)
      );
      if (replayResult !== null) return replayResult;
      if (parsed.error) {
        return {error: parsed.error};
      }

      const data = parsed.data;

      let newItems = data?.data?.node?.new_members?.edges ?? '';

      if (newItems && newItems.length) {
        await this.handleScanGroupMembers(tabId, newItems);
        return {
          params: {
            userId: userId,
            docId: docId,
            groupId: options.params.groupId,
            before: data?.data?.node?.new_members?.page_info?.end_cursor ?? ''
          }
        };
      } else {
        return null;
      }
    } catch (err) {
      console.log('error scanGroupMembers: ' + err);
      return {error: 'error scanGroupMembers: ' + err}
    }
  },
  handleScanGroupMembers: async function (tabId: any, newItems: any, isFromExtensionUI: boolean = false, sendResponse: any = null) {
    let uIds: any[] = [];
    for (var i = 0; i < newItems.length; ++i) {
      let item = newItems[i];
      if (item.node.id && item.node.name) {
        uIds.push(item.node.id + '|' + item.node.name)
      }
    }
    await this.delay(500);
    sendMessageToUI(tabId, {
      type: "SCAN_FACEBOOK_SCAN_GROUP_MEMBERS_ITEM",
      from: "SCAN_FACEBOOK_EXTENSION",
      uIds: uIds,
    }, isFromExtensionUI, sendResponse, false);
    return;
  },
  scanSearchComet: async function (tabId: any, options: any, isFromExtensionUI: boolean = false, sendResponse: any = null) {
    options.url = 'https://www.facebook.com/search/groups?q=' + options.text;
    let typeSearch = 'GROUPS_TAB';
    let filters = [];
    if (options.type == 'post') {
      options.url = 'https://www.facebook.com/search/posts?q=' + options.text;
      typeSearch = 'POSTS_TAB';
    }
    if (options.type == 'page') {
      options.url = 'https://www.facebook.com/search/pages?q=' + options.text;
      typeSearch = 'PAGES_TAB';
    }
    // Case filters
    if (options?.params?.filters && options?.params?.filters.length) {
      filters = options.params.filters
    } else if (options?.filters) {
      if (options.type == 'group') {
        if (options?.filters?.public) {
          filters.push("{\"name\":\"public_groups\",\"args\":\"\"}")
        }
      } else if (options.type == 'post') {
        if (options?.filters?.recent) {
          filters.push("{\"name\":\"recent_posts\",\"args\":\"\"}")
        }
        if (options?.filters?.year) {
          const startYear = options.filters.year;
          const startMonth = `${startYear}-1`;
          const endYear = startYear;
          const endMonth = `${startYear}-12`;
          const startDay = `${startYear}-1-1`;
          const endDay = `${startYear}-12-31`;

          filters.push("{\"name\":\"creation_time\",\"args\":\"{\\\"start_year\\\":\\\"" + startYear + "\\\",\\\"start_month\\\":\\\"" + startMonth + "\\\",\\\"end_year\\\":\\\"" + endYear + "\\\",\\\"end_month\\\":\\\"" + endMonth + "\\\",\\\"start_day\\\":\\\"" + startDay + "\\\",\\\"end_day\\\":\\\"" + endDay + "\\\"}\"}");
        }
      }
    }
    let userId = options?.params?.userId || '';
    let docId = options?.params?.docId || '';
    if (!userId || !dataCore[userId]) {
      userId = await this.initProfile(userId, options.url)
    }
    if (!docId) {
      await chrome.storage.local.get(["search_docId"]).then(async (result) => {
        if (result["search_docId"]) {
          docId = result["search_docId"]
        } else {
          docId = await this.loadDocId(options.url, {type: 'search'})
        }
      });
    }
    // Xác định success/failure type dựa theo loại scan (cần trước early return)
    const successType = options.type == 'group' ? "SCAN_FACEBOOK_SCAN_GROUP_KEYWORD_SUCCESS"
      : options.type == 'post' ? "SCAN_FACEBOOK_SCAN_POST_KEYWORD_SUCCESS"
        : "SCAN_FACEBOOK_SCAN_PAGE_KEYWORD_SUCCESS";
    const failureType = options.type == 'group' ? "SCAN_FACEBOOK_SCAN_GROUP_KEYWORD_FAILURE"
      : options.type == 'post' ? "SCAN_FACEBOOK_SCAN_POST_KEYWORD_FAILURE"
        : "SCAN_FACEBOOK_SCAN_PAGE_KEYWORD_FAILURE";

    if (!userId || !docId || !options.text) {
      const errMsg = 'Kiểm tra lại link, kết nối hoặc nội dung quét không được chia sẻ';
      sendMessageToUI(tabId, {
        from: "SCAN_FACEBOOK_EXTENSION",
        type: failureType,
        error: errMsg
      }, isFromExtensionUI, sendResponse, false);
      return {error: errMsg};
    }
    let variables: any = {};

    if (options.type == 'group') {
      // Updated variables theo FB mới (2026)
      variables = {
        "allow_streaming": false,
        "args": {
          "callsite": "COMET_GLOBAL_SEARCH",
          "config": {
            "exact_match": false,
            "high_confidence_config": null,
            "intercept_config": null,
            "sts_disambiguation": null,
            "watch_config": null
          },
          "context": {
            "bsid": options?.params?.bsid ?? null,
            "tsid": options?.params?.tsid ?? null
          },
          "experience": {
            "client_defined_experiences": ["ADS_PARALLEL_FETCH"],
            "encoded_server_defined_params": null,
            "fbid": null,
            "type": typeSearch
          },
          "filters": filters,
          "text": options.text
        },
        "count": 5,
        "cursor": options?.params?.before ?? null,
        "feedLocation": "SEARCH",
        "feedbackSource": 23,
        "fetch_filters": true,
        "focusCommentID": null,
        "locale": null,
        "privacySelectorRenderLocation": "COMET_STREAM",
        "referringStoryRenderLocation": null,
        "renderLocation": "search_results_page",
        "scale": 2,
        "stream_initial_count": 0,
        "useDefaultActor": false,
        "__relay_internal__pv__GHLShouldChangeAdIdFieldNamerelayprovider": true,
        "__relay_internal__pv__GHLShouldChangeSponsoredDataFieldNamerelayprovider": true,
        "__relay_internal__pv__CometFeedStory_enable_reactor_facepilerelayprovider": false,
        "__relay_internal__pv__CometFeedStory_enable_post_permalink_white_space_clickrelayprovider": false,
        "__relay_internal__pv__CometUFICommentActionLinksRewriteEnabledrelayprovider": false,
        "__relay_internal__pv__CometUFICommentAvatarStickerAnimatedImagerelayprovider": true,
        "__relay_internal__pv__IsWorkUserrelayprovider": false,
        "__relay_internal__pv__TestPilotShouldIncludeDemoAdUseCaserelayprovider": false,
        "__relay_internal__pv__FBReels_deprecate_short_form_video_context_gkrelayprovider": true,
        "__relay_internal__pv__FBReels_enable_view_dubbed_audio_type_gkrelayprovider": true,
        "__relay_internal__pv__CometFeedShareMedia_shouldPrefetchShareImagerelayprovider": false,
        "__relay_internal__pv__CometImmersivePhotoCanUserDisable3DMotionrelayprovider": false,
        "__relay_internal__pv__WorkCometIsEmployeeGKProviderrelayprovider": false,
        "__relay_internal__pv__IsMergQAPollsrelayprovider": false,
        "__relay_internal__pv__FBReelsMediaFooter_comet_enable_reels_ads_gkrelayprovider": true,
        "__relay_internal__pv__CometUFIReactionsEnableShortNamerelayprovider": false,
        "__relay_internal__pv__CometUFICommentAutoTranslationTyperelayprovider": "ORIGINAL",
        "__relay_internal__pv__CometUFIShareActionMigrationrelayprovider": true,
        "__relay_internal__pv__CometUFISingleLineUFIrelayprovider": true,
        "__relay_internal__pv__relay_provider_comet_ufi_ssr_seo_deferrelayprovider": true,
        "__relay_internal__pv__CometUFI_dedicated_comment_routable_dialog_gkrelayprovider": true,
        "__relay_internal__pv__ReelsIFUCard_reelsIFULikeCountrelayprovider": false,
        "__relay_internal__pv__FBReelsIFUTileContent_reelsIFUPlayOnHoverrelayprovider": true,
        "__relay_internal__pv__GroupsCometGYSJFeedItemHeightrelayprovider": 206,
        "__relay_internal__pv__ShouldEnableBakedInTextStoriesrelayprovider": true,
        "__relay_internal__pv__StoriesShouldIncludeFbNotesrelayprovider": false
      };
    } else {
      // For post and page types - updated relay providers theo FB mới (2026)
      variables = {
        "UFI2CommentsProvider_commentsKey": "SearchCometResultsInitialResultsQuery",
        "allow_streaming": false,
        "args": {
          "callsite": "COMET_GLOBAL_SEARCH",
          "config": {
            "exact_match": false,
            "high_confidence_config": null,
            "intercept_config": null,
            "sts_disambiguation": null,
            "watch_config": null
          },
          "context": {
            "bsid": options?.params?.bsid ?? null,
            "tsid": options?.params?.tsid ?? null
          },
          "experience": {
            "client_defined_experiences": ["ADS_PARALLEL_FETCH"],
            "encoded_server_defined_params": null,
            "fbid": null,
            "type": typeSearch
          },
          "filters": filters,
          "text": options.text
        },
        "count": 5,
        "cursor": options?.params?.before ?? null,
        "feedLocation": "SEARCH",
        "feedbackSource": 23,
        "fetch_filters": true,
        "focusCommentID": null,
        "locale": null,
        "privacySelectorRenderLocation": "COMET_STREAM",
        "referringStoryRenderLocation": null,
        "renderLocation": "search_results_page",
        "scale": 2,
        "stream_initial_count": 0,
        "useDefaultActor": false,
        "__relay_internal__pv__GHLShouldChangeAdIdFieldNamerelayprovider": true,
        "__relay_internal__pv__GHLShouldChangeSponsoredDataFieldNamerelayprovider": true,
        "__relay_internal__pv__CometFeedStory_enable_reactor_facepilerelayprovider": false,
        "__relay_internal__pv__CometFeedStory_enable_post_permalink_white_space_clickrelayprovider": false,
        "__relay_internal__pv__CometUFICommentActionLinksRewriteEnabledrelayprovider": false,
        "__relay_internal__pv__CometUFICommentAvatarStickerAnimatedImagerelayprovider": true,
        "__relay_internal__pv__IsWorkUserrelayprovider": false,
        "__relay_internal__pv__TestPilotShouldIncludeDemoAdUseCaserelayprovider": false,
        "__relay_internal__pv__FBReels_deprecate_short_form_video_context_gkrelayprovider": true,
        "__relay_internal__pv__FBReels_enable_view_dubbed_audio_type_gkrelayprovider": true,
        "__relay_internal__pv__CometFeedShareMedia_shouldPrefetchShareImagerelayprovider": false,
        "__relay_internal__pv__CometImmersivePhotoCanUserDisable3DMotionrelayprovider": false,
        "__relay_internal__pv__WorkCometIsEmployeeGKProviderrelayprovider": false,
        "__relay_internal__pv__IsMergQAPollsrelayprovider": false,
        "__relay_internal__pv__FBReelsMediaFooter_comet_enable_reels_ads_gkrelayprovider": true,
        "__relay_internal__pv__CometUFIReactionsEnableShortNamerelayprovider": false,
        "__relay_internal__pv__CometUFICommentAutoTranslationTyperelayprovider": "ORIGINAL",
        "__relay_internal__pv__CometUFIShareActionMigrationrelayprovider": true,
        "__relay_internal__pv__CometUFISingleLineUFIrelayprovider": true,
        "__relay_internal__pv__relay_provider_comet_ufi_ssr_seo_deferrelayprovider": true,
        "__relay_internal__pv__CometUFI_dedicated_comment_routable_dialog_gkrelayprovider": true,
        "__relay_internal__pv__ReelsIFUCard_reelsIFULikeCountrelayprovider": false,
        "__relay_internal__pv__FBReelsIFUTileContent_reelsIFUPlayOnHoverrelayprovider": true,
        "__relay_internal__pv__ShouldEnableBakedInTextStoriesrelayprovider": true,
        "__relay_internal__pv__StoriesShouldIncludeFbNotesrelayprovider": false
      };
    }

    let params = Object.assign(this.buildParamsProfile(userId), {
      fb_api_caller_class: "RelayModern",
      fb_api_req_friendly_name: "SearchCometResultsPaginatedResultsQuery",
      variables: JSON.stringify(variables),
      server_timestamps: true,
      doc_id: docId,
    })
    var formData = parseFormData(params);
    try {
      const response = await fetch("https://www.facebook.com/api/graphql/", {
        method: 'POST',
        mode: 'cors',
        cache: 'no-cache',
        credentials: 'same-origin',
        headers: {
          'Content-Type': 'application/x-www-form-urlencoded',
          "x-fb-friendly-name": "SearchCometResultsPaginatedResultsQuery",
          "x-fb-lsd": params.lsd,
        },
        referrerPolicy: 'strict-origin-when-cross-origin',
        body: formData
      });

      if (!response.ok) {
        return {error: 'Request failed with status: ' + response.status}
      }

      const responseText = await response.text();
      const parsed = parseGraphQLResponse(responseText, 'scanSearchComet');

      // Handle replay if needed
      const replayResult = await handleReplayWithUserId(
        parsed,
        options,
        userId,
        options.url,
        () => this.scanSearchComet(tabId, options, isFromExtensionUI, sendResponse)
      );
      if (replayResult !== null) return replayResult;

      if (parsed.error) {
        sendMessageToUI(tabId, {
          from: "SCAN_FACEBOOK_EXTENSION",
          type: failureType,
          error: parsed.error
        }, isFromExtensionUI, sendResponse, false);
        return {error: parsed.error};
      }

      const data = parsed.data;
      let newItems = data?.data?.serpResponse?.results?.edges ?? '';

      // Tìm end_cursor từ nhiều path khác nhau (FB thay đổi structure thường xuyên)
      // Cũng parse TẤT CẢ JSON objects trong response (FB có thể trả multi-line JSON)
      let endCursor = data?.data?.serpResponse?.results?.page_info?.end_cursor
        || data?.data?.serpResponse?.page_info?.end_cursor
        || data?.serpResponse?.results?.page_info?.end_cursor
        || data?.serpResponse?.page_info?.end_cursor
        || '';

      // Nếu chưa tìm thấy, parse tất cả JSON objects còn lại trong responseText
      if (!endCursor && responseText) {
        try {
          const allObjects = responseText.replace('for (;;);', '').trim().split('\n')
            .filter(Boolean).map((s: string) => { try { return JSON.parse(s); } catch { return null; } })
            .filter(Boolean);
          for (const obj of allObjects) {
            const cursor = obj?.data?.serpResponse?.results?.page_info?.end_cursor
              || obj?.data?.serpResponse?.page_info?.end_cursor
              || obj?.serpResponse?.results?.page_info?.end_cursor;
            if (cursor) { endCursor = cursor; break; }
          }
        } catch (e) {
          logError('scanSearchComet: error parsing multi-object response for cursor:', e);
        }
      }

      // Cũng cố gắng lấy từ chaining_params của item cuối (backup)
      const lastItem = newItems && newItems.length ? newItems[newItems.length - 1] : null;
      const firstItem = newItems && newItems.length ? newItems[0] : null;
      const bsid = firstItem?.relay_rendering_strategy?.view_model?.chaining_action_view_model?.chaining_params?.bsid
        || firstItem?.rendering_strategy?.view_model?.chaining_action_view_model?.chaining_params?.bsid
        || '';
      const tsid = firstItem?.relay_rendering_strategy?.view_model?.chaining_action_view_model?.chaining_params?.tsid
        || firstItem?.rendering_strategy?.view_model?.chaining_action_view_model?.chaining_params?.tsid
        || '';

      console.log('[scanSearchComet] type:', options.type, '| items:', newItems?.length ?? 0, '| endCursor:', endCursor ? 'FOUND (' + String(endCursor).substring(0, 30) + '...)' : 'NOT FOUND');

      if (newItems && newItems.length) {
        if (options.type == 'group') {
          await this.handleScanGroupKeyword(tabId, newItems, isFromExtensionUI, sendResponse);
        } else if (options.type == 'post') {
          await this.handleScanPostKeyword(tabId, newItems, isFromExtensionUI, sendResponse);
        } else if (options.type == 'page') {
          await this.handleScanPageKeyword(tabId, newItems, isFromExtensionUI, sendResponse);
        }

        const paginationParams = {
          userId: userId,
          docId: docId,
          filters: filters,
          bsid: bsid,
          tsid: tsid,
          before: endCursor
        };

        // Gửi SUCCESS với pagination params để component request trang tiếp theo
        sendMessageToUI(tabId, {
          from: "SCAN_FACEBOOK_EXTENSION",
          type: successType,
          data: {params: endCursor ? paginationParams : {}}
        }, isFromExtensionUI, sendResponse, false);

        return {params: paginationParams};
      } else {
        // Không còn dữ liệu → gửi SUCCESS với params rỗng để component kết thúc
        sendMessageToUI(tabId, {
          from: "SCAN_FACEBOOK_EXTENSION",
          type: successType,
          data: {params: {}}
        }, isFromExtensionUI, sendResponse, false);
        return null;
      }
    } catch (err) {
      console.log('error scanSearchComet: ' + err);
      sendMessageToUI(tabId, {
        from: "SCAN_FACEBOOK_EXTENSION",
        type: failureType,
        error: 'error scanSearchComet: ' + err
      }, isFromExtensionUI, sendResponse, false);
      return {error: 'error scanSearchComet: ' + err}
    }
  },
  handleScanGroupKeyword: async function (tabId: any, newItems: any, isFromExtensionUI: boolean = false, sendResponse: any = null) {
    let uIds: any[] = [];
    for (var i = 0; i < newItems.length; ++i) {
      let item = newItems[i];
      // Hỗ trợ cả rendering_strategy và relay_rendering_strategy
      let renderStrategy = item?.rendering_strategy || item?.relay_rendering_strategy;
      let name = renderStrategy?.view_model?.profile?.name ?? ''
      let uid = renderStrategy?.view_model?.profile?.id ?? ''
      let picture = renderStrategy?.view_model?.profile?.profile_picture?.uri ?? ''
      let textEntities = renderStrategy?.view_model?.primary_snippet_text_with_entities?.text || '';
      let separatedText = textEntities.split(' · ');
      let type = separatedText[0] || '';
      let members = separatedText[1] || '';
      if (name && uid) {
        uIds.push({
          uid: uid,
          name: name,
          picture: picture,
          type: type,
          members: members,
        })
      }
    }
    await this.delay(500);
    sendMessageToUI(tabId, {
      type: "SCAN_FACEBOOK_SCAN_GROUP_KEYWORD_ITEM",
      from: "SCAN_FACEBOOK_EXTENSION",
      uIds: uIds,
    }, isFromExtensionUI, sendResponse, false);
    return;
  },
  handleScanPostKeyword: async function (tabId: any, newItems: any, isFromExtensionUI: boolean = false, sendResponse: any = null) {
    let uIds: any[] = [];
    for (var i = 0; i < newItems.length; ++i) {
      let item = newItems[i];
      // Hỗ trợ cả rendering_strategy và relay_rendering_strategy
      let renderStrategy = item?.rendering_strategy || item?.relay_rendering_strategy;
      let story = renderStrategy?.view_model?.click_model?.story;

      // Lấy nội dung bài viết
      let name = story?.comet_sections?.content?.story?.message?.text ?? '';

      // Lấy post ID
      let uid = story?.post_id ?? '';

      // Lấy feedback data
      // Correct path: comet_sections.feedback.story.story_ufi_container.story.feedback_context.feedback_target_with_context.comet_ufi_summary_and_actions_renderer.feedback
      let feedbackContainer = story?.comet_sections?.feedback?.story?.story_ufi_container?.story?.feedback_context?.feedback_target_with_context;
      let feedbackData = feedbackContainer?.comet_ufi_summary_and_actions_renderer?.feedback;

      // Lượt thích (reaction_count)
      let like_count = feedbackData?.reaction_count?.count ?? 0;

      // Lượt bình luận (comment_count) - từ comments_count_summary_renderer
      let comment_count = feedbackData?.comments_count_summary_renderer?.feedback?.comment_rendering_instance?.comments?.total_count ?? 0;

      // Lượt chia sẻ (share_count)
      let share_count = feedbackData?.share_count?.count ?? 0;

      // Ngày tạo (creation_time) - từ story
      let createdTime = story?.comet_sections?.timestamp?.story?.creation_time ?? '';

      // Lấy ảnh đầu tiên (nếu có)
      let photo_image = story?.attachments?.[0]?.styles?.attachment?.media?.photo_image?.uri ?? '';

      if (name && uid) {
        uIds.push({
          uid: uid,
          name: name,
          likeCount: like_count,
          commentCount: comment_count,
          shareCount: share_count,
          createdTime: createdTime,
          photoImage: photo_image
        })
      }
    }
    await this.delay(500);
    sendMessageToUI(tabId, {
      type: "SCAN_FACEBOOK_SCAN_POST_KEYWORD_ITEM",
      from: "SCAN_FACEBOOK_EXTENSION",
      uIds: uIds,
    }, isFromExtensionUI, sendResponse, false);
    return;
  },
  handleScanPageKeyword: async function (tabId: any, newItems: any, isFromExtensionUI: boolean = false, sendResponse: any = null) {
    let uIds: any[] = [];
    for (var i = 0; i < newItems.length; ++i) {
      let item = newItems[i];
      // Hỗ trợ cả rendering_strategy và relay_rendering_strategy
      let renderStrategy = item?.rendering_strategy || item?.relay_rendering_strategy;
      let name = renderStrategy?.view_model?.profile?.name ?? ''
      let uid = renderStrategy?.view_model?.profile?.id ?? ''
      let picture = renderStrategy?.view_model?.profile?.profile_picture?.uri ?? ''
      let textEntities = renderStrategy?.view_model?.primary_snippet_text_with_entities?.text || '';
      let followersMatch = textEntities.match(/\b\d+(?:\.\d+)?\s?(triệu\s+)?K?\s?M?\s?(người theo dõi|lượt thích|followers)\b/i);

      if (name && uid) {
        uIds.push({
          uid: uid,
          name: name,
          picture: picture,
          followers: followersMatch ? followersMatch[0] : 0,
        })
      }
    }
    await this.delay(500);
    sendMessageToUI(tabId, {
      type: "SCAN_FACEBOOK_SCAN_PAGE_KEYWORD_ITEM",
      from: "SCAN_FACEBOOK_EXTENSION",
      uIds: uIds,
    }, isFromExtensionUI, sendResponse, false);
    return;
  },
  scanPostReact: async function (tabId: any, options: any, isFromExtensionUI: boolean = false, sendResponse: any = null) {
    if (!options.params) {
      let feedbackTargetID: any = await this.findUidByUrl({
        url: options.url,
        type: 'feedbackTargetID',
      })
      options.params = {
        before: null,
        feedbackTargetID: feedbackTargetID ? feedbackTargetID.uId : ''
      }
    }
    let userId = options.params.userId ?? '';
    let docId = options.params.docId ?? '';
    if (!userId || !dataCore[userId]) {
      userId = await this.initProfile(userId, options.url)
    }
    if (!docId) {
      await chrome.storage.local.get(["postReact_docId"]).then(async (result) => {
        if (result["postReact_docId"]) {
          docId = result["postReact_docId"]
        } else {
          docId = await this.loadDocId(options.url, {type: 'postReact'})
        }
      });
    }
    if (!userId || !docId || !options.params.feedbackTargetID) {
      return {error: 'Kiểm tra lại link, kết nối hoặc nội dung quét không được chia sẻ'}
    }
    const params = Object.assign(this.buildParamsProfile(userId), {
      fb_api_caller_class: "RelayModern",
      fb_api_req_friendly_name: "CometUFIReactionsDialogTabContentRefetchQuery",
      variables: JSON.stringify({
        count: 10,
        cursor: options.params.before ?? '',
        feedbackTargetID: options.params.feedbackTargetID,
        scale: 1.5,
        id: options.params.feedbackTargetID,
      }),
      doc_id: docId,
    });

    const formData = parseFormData(params);
    try {
      const response = await fetch("https://www.facebook.com/api/graphql/", {
        method: 'POST',
        mode: 'cors',
        cache: 'no-cache',
        credentials: 'same-origin',
        headers: {
          'Content-Type': 'application/x-www-form-urlencoded',
          "x-fb-friendly-name": "CometUFIReactionsDialogTabContentRefetchQuery",
          "x-fb-lsd": params.lsd,
        },
        referrerPolicy: 'strict-origin-when-cross-origin',
        body: formData,
      });

      if (!response.ok) {
        return {error: 'Request failed with status: ' + response.status}
      }

      const responseText = await response.text();
      const parsed = parseGraphQLResponse(responseText, 'scanGroupMembers');

      // Handle replay if needed
      const replayResult = await handleReplayWithUserId(
        parsed,
        options,
        userId,
        options.url,
        () => this.scanPostReact(tabId, options, isFromExtensionUI, sendResponse)
      );
      if (replayResult !== null) return replayResult;

      if (parsed.error) {
        return {error: parsed.error};
      }

      const data = parsed.data;

      const newItems = data?.data?.node?.reactors?.edges ?? '';
      if (newItems && newItems.length) {
        await this.handleScanPostReact(tabId, newItems, isFromExtensionUI, sendResponse);
        return {
          params: {
            userId: userId,
            docId: docId,
            feedbackTargetID: options?.params?.feedbackTargetID,
            before: data?.data?.node?.reactors?.page_info?.end_cursor ?? ''
          }
        };
      } else {
        return null
      }
    } catch (err) {
      console.log('error scanPostReact: ' + err);
      return {error: 'error scanPostReact: ' + err}
    }
  },
  handleScanPostReact: async function (tabId: any, newItems: any, isFromExtensionUI: boolean = false, sendResponse: any = null) {
    let uIds: any[] = [];
    for (var i = 0; i < newItems.length; ++i) {
      let item = newItems[i];
      if (item.node.id && item.node.name) {
        uIds.push(item.node.id + '|' + item.node.name)
      }
    }
    await this.delay(500);
    sendMessageToUI(tabId, {
      type: "SCAN_FACEBOOK_SCAN_POST_REACT_ITEM",
      from: "SCAN_FACEBOOK_EXTENSION",
      uIds: uIds,
    }, isFromExtensionUI, sendResponse, false);
    return;
  },
  scanPostComment: async function (tabId: any, options: any, isFromExtensionUI: boolean = false, sendResponse: any = null) {
    if (!options.params) {
      let feedbackTargetID: any = await this.findUidByUrl({
        url: options.url,
        type: 'feedbackTargetID',
      })
      options.params = {
        before: null,
        feedbackTargetID: feedbackTargetID ? feedbackTargetID.uId : ''
      }
    }
    let userId = options.params.userId ?? '';
    let docId = options.params.docId ?? '';
    let level = options.params.level ?? '';
    if (!userId || !dataCore[userId]) {
      userId = await this.initProfile(userId, options.url)
    }
    if (!docId) {
      await chrome.storage.local.get(["postComment_docId"]).then(async (result) => {
        if (result["postComment_docId"]) {
          docId = result["postComment_docId"]
        } else {
          docId = await this.loadDocId(options.url, {type: 'postComment'})
        }
      });
    }
    if (!userId || !docId || !options.params.feedbackTargetID) {
      return {error: 'Kiểm tra lại link, kết nối hoặc nội dung quét không được chia sẻ'}
    }
    let friendly_name = "CommentsListComponentsPaginationQuery";
    let beforeParams: any = {
      "commentsAfterCount": -1,
      "commentsAfterCursor": options.params.before ?? null,
      "commentsBeforeCount": null,
      "commentsBeforeCursor": null,
      "commentsIntentToken": "CHRONOLOGICAL_UNFILTERED_INTENT_V1",
    }
    if (level) {
      if (!options.params.expansionToken) return null
      beforeParams = {
        "clientKey": null,
        "expansionToken": options.params.expansionToken,
        "repliesAfterCount": null,
        "repliesAfterCursor": options.params.before ?? null,
        "repliesBeforeCount": null,
        "repliesBeforeCursor": null,
      }
      if (level == '1') {
        friendly_name = "Depth1CommentsListPaginationQuery"
      } else if (level == '2') {
        friendly_name = "Depth2CommentsListPaginationQuery"
      }
    }
    let params = Object.assign(this.buildParamsProfile(userId), {
      fb_api_caller_class: "RelayModern",
      fb_api_req_friendly_name: friendly_name,
      variables: JSON.stringify({
        ...beforeParams, ...{
          "feedLocation": "COMET_MEDIA_VIEWER",
          "focusCommentID": null,
          "scale": 1.5,
          "useDefaultActor": false,
          "id": options.params.feedbackTargetID,
        }
      }),
      doc_id: docId,
    })
    var formData = parseFormData(params);
    try {
      const response = await fetch("https://www.facebook.com/api/graphql/", {
        method: 'POST',
        mode: 'cors',
        cache: 'no-cache',
        credentials: 'same-origin',
        headers: {
          'Content-Type': 'application/x-www-form-urlencoded',
          "x-fb-friendly-name": friendly_name,
          "x-fb-lsd": params.lsd,
        },
        referrerPolicy: 'strict-origin-when-cross-origin',
        body: formData,
      });

      if (!response.ok) {
        return {error: 'Request failed with status: ' + response.status}
      }

      const responseText = await response.text();
      const parsed = parseGraphQLResponse(responseText, 'getPostInProfile');

      // Handle replay if needed
      const replayResult = await handleReplayWithUserId(
        parsed,
        options,
        userId,
        options.url,
        () => this.scanPostComment(tabId, options, isFromExtensionUI, sendResponse)
      );
      if (replayResult !== null) return replayResult;

      if (parsed.error) {
        return {error: parsed.error || 'Kiểm tra lại link, kết nối hoặc nội dung quét không được chia sẻ'};
      }

      const data = parsed.data;

      let parenItem = data?.data?.node?.replies_connection ?? data?.data?.node?.comment_rendering_instance_for_feed_location?.comments;
      const newItems = parenItem?.edges ?? '';

      if (newItems && newItems.length) {
        await this.handleScanPostComment(tabId, newItems, level, userId, isFromExtensionUI, sendResponse);

        if (parenItem?.page_info?.has_next_page) {
          return {
            params: {
              userId: userId,
              level: level,
              docId: docId,
              feedbackTargetID: options.params.feedbackTargetID,
              before: parenItem?.page_info?.end_cursor ?? ''
            }
          };
        } else {
          return {
            params: {
              level: level,
              before: '',
            }
          }
        }
      } else {
        return {
          params: {
            level: level,
            before: '',
          }
        }
      }
    } catch (err) {
      console.log('error scanPostComment: ' + err)
      return null;
    }
  },
  handleScanPostComment: async function (tabId: any, newItems: any, level: any, userId: any, isFromExtensionUI: boolean = false, sendResponse: any = null) {
    let uIds: any[] = [];
    let feedbackIds: any[] = [];
    for (var i = 0; i < newItems.length; ++i) {
      let item = newItems[i];
      if (item.node.author.id && item.node.author.name) {
        uIds.push(item.node.author.id + '|' + item.node.author.name)
      }
      if (item.node.feedback.total_comment_count > 0) {
        feedbackIds.push({
          id: item.node.feedback.id,
          expansionToken: item.node.feedback.expansion_info.expansion_token ?? '',
        })
      }
    }
    sendMessageToUI(tabId, {
      type: "SCAN_FACEBOOK_SCAN_POST_COMMENT_ITEM",
      from: "SCAN_FACEBOOK_EXTENSION",
      uIds: uIds,
    }, isFromExtensionUI, sendResponse, false);
    if (feedbackIds.length && level != '2') {
      let nextLevel = '1';
      if (level == '1') {
        nextLevel = '2';
      }
      await chrome.storage.local.get(["postCommentDepth" + nextLevel + "_docId"]).then(async (result) => {
        if (result["postCommentDepth" + nextLevel + "_docId"]) {
          sendMessageToUI(tabId, {
            type: "SCAN_FACEBOOK_SCAN_POST_COMMENT_LEVEL",
            from: "SCAN_FACEBOOK_EXTENSION",
            feedbackIds: feedbackIds,
            docId: result["postCommentDepth" + nextLevel + "_docId"],
            userId: userId,
            nextLevel: nextLevel,
          }, isFromExtensionUI, sendResponse, false);
        }
      });
    }
    await this.delay(5000);
    return;
  },
  scanPost: async function (tabId: any, options: any, isFromExtensionUI: boolean = false, sendResponse: any = null) {
    if (!options?.params?.id) {
      if (options.type == 'fanpage' || options.type == 'profile') {
        let profile: any = await this.findUidByUrl({
          url: options.url,
          type: options.type,
        })
        options.params.before = null;
        options.params.id = profile ? profile.uId.split('|')[0].trim() : '';
      } else if (options.type == 'group') {
        let group: any = await this.findUidByUrl({
          url: options.url,
          type: 'group',
        })
        options.params.before = null;
        options.params.id = group ? group.uId.split('|')[0].trim() : ''
      }
    }
    let userId = options?.params?.userId ?? '';
    let docId = options?.params?.docId ?? '';
    if (!userId || !dataCore[userId]) {
      userId = await this.initProfile(userId, options.url)
    }
    if (!docId) {
      if (options.type == 'fanpage' || options.type == 'profile') {
        await chrome.storage.local.get(["postProfile_docId"]).then(async (result) => {
          if (result["postProfile_docId"]) {
            docId = result["postProfile_docId"]
          } else {
            docId = await this.loadDocId(options.url, {type: 'postProfile'})
          }
        });
      } else if (options.type == 'group') {
        await chrome.storage.local.get(["postGroup_docId"]).then(async (result) => {
          if (result["postGroup_docId"]) {
            docId = result["postGroup_docId"]
          } else {
            docId = await this.loadDocId(options.url, {type: 'postGroup'})
          }
        });
      }
    }
    if (!userId || !docId || !options.params.id) {
      return {error: 'Kiểm tra lại link hoặc kết nối'}
    }
    let friendly_name = "ProfileCometTimelineFeedRefetchQuery";
    let variables: any = {};

    if (options.type == 'group') {
      friendly_name = "GroupsCometFeedRegularStoriesPaginationQuery";
      variables = {
        "UFI2CommentsProvider_commentsKey": "CometGroupDiscussionRootSuccessQuery",
        "count": 3,
        "cursor": options.params.before ?? null,
        "feedLocation": "GROUP",
        "feedType": "DISCUSSION",
        "feedbackSource": 0,
        "focusCommentID": null,
        "privacySelectorRenderLocation": "COMET_STREAM",
        "renderLocation": "group",
        "scale": 1.5,
        "sortingSetting": null,
        "stream_initial_count": 1,
        "useDefaultActor": false,
        "id": options.params.id,
        "__relay_internal__pv__GHLShouldChangeAdIdFieldNamerelayprovider": true,
        "__relay_internal__pv__GHLShouldChangeSponsoredDataFieldNamerelayprovider": true,
        "__relay_internal__pv__CometUFICommentAvatarStickerAnimatedImagerelayprovider": true,
        "__relay_internal__pv__IsWorkUserrelayprovider": false,
        "__relay_internal__pv__TestPilotShouldIncludeDemoAdUseCaserelayprovider": false,
        "__relay_internal__pv__FBReels_deprecate_short_form_video_context_gkrelayprovider": true,
        "__relay_internal__pv__FeedDeepDiveTopicPillThreadViewEnabledrelayprovider": false,
        "__relay_internal__pv__FBReels_enable_view_dubbed_audio_type_gkrelayprovider": true,
        "__relay_internal__pv__CometImmersivePhotoCanUserDisable3DMotionrelayprovider": false,
        "__relay_internal__pv__WorkCometIsEmployeeGKProviderrelayprovider": false,
        "__relay_internal__pv__IsMergQAPollsrelayprovider": false,
        "__relay_internal__pv__FBReels_enable_meta_ai_label_gkrelayprovider": true,
        "__relay_internal__pv__FBReelsMediaFooter_comet_enable_reels_ads_gkrelayprovider": true,
        "__relay_internal__pv__FBUnifiedLightweightVideoAttachmentWrapper_wearable_attribution_on_comet_reels_qerelayprovider": false,
        "__relay_internal__pv__CometUFIReactionsEnableShortNamerelayprovider": false,
        "__relay_internal__pv__CometUFIShareActionMigrationrelayprovider": true,
        "__relay_internal__pv__CometUFI_dedicated_comment_routable_dialog_gkrelayprovider": false,
        "__relay_internal__pv__StoriesArmadilloReplyEnabledrelayprovider": true,
        "__relay_internal__pv__FBReelsIFUTileContent_reelsIFUPlayOnHoverrelayprovider": true,
        "__relay_internal__pv__GroupsCometGYSJFeedItemHeightrelayprovider": 150,
        "__relay_internal__pv__ShouldEnableBakedInTextStoriesrelayprovider": true,
        "__relay_internal__pv__StoriesShouldIncludeFbNotesrelayprovider": false
      };
    } else {
      // For fanpage and profile
      variables = {
        "UFI2CommentsProvider_commentsKey": "ProfileCometTimelineRoute",
        "count": 3,
        "cursor": options.params.before ?? null,
        "afterTime": null,
        "beforeTime": null,
        "feedLocation": "TIMELINE",
        "feedbackSource": 0,
        "focusCommentID": null,
        "memorializedSplitTimeFilter": null,
        "omitPinnedPost": true,
        "postedBy": {
          "group": "OWNER"
        },
        "privacy": null,
        "privacySelectorRenderLocation": "COMET_STREAM",
        "renderLocation": "timeline",
        "scale": 1.5,
        "stream_count": 1,
        "taggedInOnly": null,
        "useDefaultActor": false,
        "id": options.params.id,
        "displayCommentsContextEnableComment": null,
        "displayCommentsContextIsAdPreview": null,
        "displayCommentsContextIsAggregatedShare": null,
        "displayCommentsContextIsStorySet": null,
        "displayCommentsFeedbackContext": null,
        "__relay_internal__pv__IsWorkUserrelayprovider": false,
        "__relay_internal__pv__IsMergQAPollsrelayprovider": false,
        "__relay_internal__pv__CometUFIReactionsEnableShortNamerelayprovider": false,
        "__relay_internal__pv__CometUFIIsRTAEnabledrelayprovider": false,
        "__relay_internal__pv__StoriesArmadilloReplyEnabledrelayprovider": false,
        "__relay_internal__pv__StoriesRingrelayprovider": false
      };
    }

    const params = Object.assign(await this.buildParamsProfile(userId), {
      fb_api_caller_class: "RelayModern",
      fb_api_req_friendly_name: friendly_name,
      variables: JSON.stringify(variables),
      doc_id: docId,
    });

    const formData = parseFormData(params);
    try {
      const response = await fetch("https://www.facebook.com/api/graphql/", {
        method: 'POST',
        mode: 'cors',
        cache: 'no-cache',
        credentials: 'same-origin',
        headers: {
          'Content-Type': 'application/x-www-form-urlencoded',
          "x-fb-friendly-name": friendly_name,
          "x-fb-lsd": params.lsd,
        },
        referrerPolicy: 'strict-origin-when-cross-origin',
        body: formData,
      });

      if (!response.ok) {
        return {error: 'Request failed with status: ' + response.status}
      }

      let responseText = await response.text();
      const parsed = parseScanPostResponse(responseText, options.type);

      // Handle replay if needed
      const replayResult = await handleReplayWithUserId(
        parsed,
        options,
        userId,
        options.url,
        () => this.scanPost(tabId, options, isFromExtensionUI, sendResponse)
      );
      if (replayResult !== null) return replayResult;

      if (parsed.error) {
        sendMessageToUI(tabId, {
          type: "SCAN_FACEBOOK_SCAN_POST_FAILURE",
          from: "SCAN_FACEBOOK_EXTENSION",
          error: parsed.error,
          lineId: options.params.lineId,
        }, isFromExtensionUI, sendResponse, false);
        return {error: parsed.error};
      }

      const newItems = parsed.edges;
      const cursor = parsed.cursor || '';

      if (newItems && newItems.length) {
        await this.handleScanPost(tabId, newItems, options.params.lineId, isFromExtensionUI, sendResponse);
        return {
          params: {
            userId: userId,
            docId: docId,
            url: options.url,
            id: options?.params?.id,
            before: cursor,
            lineId: options.params.lineId,
          }
        };
      } else {
        // Không còn bài viết nào
        sendMessageToUI(tabId, {
          type: "SCAN_FACEBOOK_SCAN_POST_COMPLETE",
          from: "SCAN_FACEBOOK_EXTENSION",
          lineId: options.params.lineId,
        }, isFromExtensionUI, sendResponse, false);
        return null
      }
    } catch (err) {
      sendMessageToUI(tabId, {
        type: "SCAN_FACEBOOK_SCAN_POST_FAILURE",
        from: "SCAN_FACEBOOK_EXTENSION",
        error: String(err),
        lineId: options.params.lineId,
      }, isFromExtensionUI, sendResponse, false);
      return {error: String(err)}
    }
  },
  handleScanPost: async function (tabId: any, newItems: any, lineId: any, isFromExtensionUI: boolean = false, sendResponse: any = null) {
    let uIds: any[] = [];
    for (var i = 0; i < newItems.length; ++i) {
      let item = newItems[i];
      if (item?.node?.post_id) {
        uIds.push(item.node.post_id)
      }
    }
    sendMessageToUI(tabId, {
      type: "SCAN_FACEBOOK_SCAN_POST_ITEM",
      from: "SCAN_FACEBOOK_EXTENSION",
      uIds: uIds,
      lineId: lineId,
    }, isFromExtensionUI, sendResponse, false);
    return;
  },
}


chrome.runtime.onMessage.addListener(function (msg: any, sender: any, sendResponse: any) {
  if (msg.from !== "SCAN_FACEBOOK_WEB") {
    return false;
  }

  // Kiểm tra xem message đến từ content script hay extension UI
  // Extension UI: sender.url sẽ bắt đầu với chrome-extension://
  // Content script: sender.url sẽ là http:// hoặc https://
  let tabId = sender.tab?.id;
  let isFromExtensionUI = sender.url && sender.url.startsWith('chrome-extension://');

  // Async handler - phải wrap để return true ngay lập tức
  (async () => {
    try {
      if (msg?.pageId && (!dataCore[msg.pageId] || isEmptyObject(dataCore))) {
        log('Initializing ChatCore for pageId:', msg.pageId);
        await ChatCore.init([msg.pageId])
        handleMessage(msg, tabId, isFromExtensionUI, sendResponse)
      } else if (msg?.pageIds) {
        log('Initializing ChatCore for pageIds:', msg.pageIds);
        await ChatCore.init(msg.pageIds);
        handleMessage(msg, tabId, isFromExtensionUI, sendResponse)
      } else {
        handleMessage(msg, tabId, isFromExtensionUI, sendResponse)
      }
    } catch (err) {
      logError('Error handling message:', err);
      if (sendResponse && isFromExtensionUI) {
        sendResponse(createResponseMessage('ERROR', {}, String(err)));
      }
    }
  })();

  // Return true để giữ channel mở cho async response
  return true;
});

function sendMessageToUI(tabId: any, message: any, isFromExtensionUI: boolean = false, sendResponse: any = null, isFinalResponse: boolean = false) {
  if (isFromExtensionUI) {
    // Extension popup context: dùng runtime.sendMessage để broadcast
    // sendResponse chỉ gọi được 1 lần, dùng sendMessage cho nhiều messages (ITEM, SUCCESS, FAILURE)
    chrome.runtime.sendMessage(message, (_response: any) => {
      if (chrome.runtime.lastError) {
        // Popup có thể đã đóng – bỏ qua lỗi
      }
    });
  } else {
    sendMessageTab(tabId, message);
  }
}

function handleMessage(msg: any, tabId: any, isFromExtensionUI: boolean = false, sendResponse: any = null) {
  log('Handling message:', msg);

  switch (msg.type) {
    case "SCAN_FACEBOOK_CHECK_EXTENSION":
      sendMessageToUI(
        tabId,
        createResponseMessage("SCAN_FACEBOOK_EXTENSION_LOADED"),
        isFromExtensionUI,
        sendResponse,
        true
      );
      break;

    case "SCAN_FACEBOOK_GET_FACEBOOK_USER":
    case "SCAN_FACEBOOK_GET_FB_USER":
      handleChatCoreOperation(
        ChatCore.getCurrentFacebookUser(),
        "SCAN_FACEBOOK_GET_FB_USER_SUCCESS",
        "SCAN_FACEBOOK_GET_FB_USER_FAILURE",
        tabId, isFromExtensionUI, sendResponse
      );
      break;

    case "SCAN_FACEBOOK_FIND_UID":
      handleChatCoreOperation(
        ChatCore.findUidByUrl({url: msg.url, type: msg.typeSelect || 'profile'}),
        "SCAN_FACEBOOK_FIND_UID_SUCCESS",
        "SCAN_FACEBOOK_FIND_UID_FAILURE",
        tabId, isFromExtensionUI, sendResponse
      );
      break;


    case "SCAN_FACEBOOK_SCAN_GROUP_MEMBERS":
      ChatCore.scanGroupMembers(tabId, msg);
      break;

    case "SCAN_FACEBOOK_SCAN_GROUP_KEYWORD":
      msg.type = 'group';
      ChatCore.scanSearchComet(tabId, msg, isFromExtensionUI, sendResponse);
      break;

    case "SCAN_FACEBOOK_SCAN_POST_KEYWORD":
      msg.type = 'post';
      ChatCore.scanSearchComet(tabId, msg, isFromExtensionUI, sendResponse);
      break;

    case "SCAN_FACEBOOK_SCAN_PAGE_KEYWORD":
      msg.type = 'page';
      ChatCore.scanSearchComet(tabId, msg, isFromExtensionUI, sendResponse);
      break;

    case "SCAN_FACEBOOK_SCAN_POST_REACT":
      ChatCore.scanPostReact(tabId, msg, isFromExtensionUI, sendResponse);
      break;

    case "SCAN_FACEBOOK_SCAN_POST_COMMENT":
      ChatCore.scanPostComment(tabId, msg, isFromExtensionUI, sendResponse);
      break;

    default:
      log('Unknown message type:', msg.type);
      break;
  }
}

/**
 * Helper function: Send message với auto-detect context
 * Dùng cho các hàm cũ chưa refactor isFromExtensionUI
 */
function sendMessage(tabId: any, message: any) {
  // Nếu tabId hợp lệ, giả sử là content script
  if (tabId && typeof tabId === 'number') {
    sendMessageTab(tabId, message);
  } else {
    // Nếu không có tabId, giả sử là Extension UI, dùng runtime.sendMessage
    chrome.runtime.sendMessage(message, (response) => {
      if (chrome.runtime.lastError) {
        logError('sendMessage runtime.sendMessage error:', chrome.runtime.lastError.message);
      }
    });
  }
}

function sendMessageTab(tabId: any, message: any) {
  // Validate tabId
  if (!tabId || typeof tabId !== 'number') {
    logError('sendMessageTab: Invalid tabId:', tabId);
    return;
  }

  log('sendMessageTab: Sending to tab', tabId, 'message type:', message.type);

  // Send message to tab với error handling
  chrome.tabs.sendMessage(tabId, message, (response) => {
    if (chrome.runtime.lastError) {
      logError('sendMessageTab error:', chrome.runtime.lastError.message);
      logError('Failed to send message type:', message.type, 'to tab:', tabId);
    } else {
      log('sendMessageTab: Message sent successfully, type:', message.type);
    }
  });
}

// Thực hiện hành động khi extension được cài đặt
chrome.runtime.onInstalled.addListener(function (details) {
  if (details.reason === "install") {
    chrome.tabs.create({url: chrome.runtime.getURL('index.html')});

    // Yêu cầu ngăn chặn màn hình tắt khi tiện ích được cài đặt
    chrome.power.requestKeepAwake('display');
  }
});

chrome.action.onClicked.addListener(() => {
  chrome.tabs.create({url: chrome.runtime.getURL('index.html')});
});

// Thực hiện hành động khi extension gỡ cài đặt
chrome.runtime.setUninstallURL("https://github.com/babyvibe/facebook-scan-data-extension");
