(function (factory) {
  if (typeof define === 'function' && define.amd)
    define(['exports', './kotlin-kotlin-stdlib.js', './briefready-shared.js', './kotlinx-html.js', './kotlinx-serialization-kotlinx-serialization-json.js', './kotlinx-serialization-kotlinx-serialization-core.js'], factory);
  else if (typeof exports === 'object')
    factory(module.exports, require('./kotlin-kotlin-stdlib.js'), require('./briefready-shared.js'), require('./kotlinx-html.js'), require('./kotlinx-serialization-kotlinx-serialization-json.js'), require('./kotlinx-serialization-kotlinx-serialization-core.js'));
  else {
    if (typeof globalThis['kotlin-kotlin-stdlib'] === 'undefined') {
      throw new Error("Error loading module 'briefready:web'. Its dependency 'kotlin-kotlin-stdlib' was not found. Please, check whether 'kotlin-kotlin-stdlib' is loaded prior to 'briefready:web'.");
    }
    if (typeof globalThis['briefready-shared'] === 'undefined') {
      throw new Error("Error loading module 'briefready:web'. Its dependency 'briefready-shared' was not found. Please, check whether 'briefready-shared' is loaded prior to 'briefready:web'.");
    }
    if (typeof globalThis['kotlinx-html'] === 'undefined') {
      throw new Error("Error loading module 'briefready:web'. Its dependency 'kotlinx-html' was not found. Please, check whether 'kotlinx-html' is loaded prior to 'briefready:web'.");
    }
    if (typeof globalThis['kotlinx-serialization-kotlinx-serialization-json'] === 'undefined') {
      throw new Error("Error loading module 'briefready:web'. Its dependency 'kotlinx-serialization-kotlinx-serialization-json' was not found. Please, check whether 'kotlinx-serialization-kotlinx-serialization-json' is loaded prior to 'briefready:web'.");
    }
    if (typeof globalThis['kotlinx-serialization-kotlinx-serialization-core'] === 'undefined') {
      throw new Error("Error loading module 'briefready:web'. Its dependency 'kotlinx-serialization-kotlinx-serialization-core' was not found. Please, check whether 'kotlinx-serialization-kotlinx-serialization-core' is loaded prior to 'briefready:web'.");
    }
    globalThis['briefready:web'] = factory(typeof globalThis['briefready:web'] === 'undefined' ? {} : globalThis['briefready:web'], globalThis['kotlin-kotlin-stdlib'], globalThis['briefready-shared'], globalThis['kotlinx-html'], globalThis['kotlinx-serialization-kotlinx-serialization-json'], globalThis['kotlinx-serialization-kotlinx-serialization-core']);
  }
}(function (_, kotlin_kotlin, kotlin_briefready_shared, kotlin_org_jetbrains_kotlinx_kotlinx_html, kotlin_org_jetbrains_kotlinx_kotlinx_serialization_json, kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core) {
  'use strict';
  //region block: imports
  var THROW_CCE = kotlin_kotlin.$_$.z9;
  var Unit_instance = kotlin_kotlin.$_$.n3;
  var buildBrief = kotlin_briefready_shared.$_$.h;
  var append = kotlin_org_jetbrains_kotlinx_kotlinx_html.$_$.d;
  var itemSummary = kotlin_briefready_shared.$_$.j;
  var isCharSequence = kotlin_kotlin.$_$.m7;
  var trim = kotlin_kotlin.$_$.m9;
  var toString = kotlin_kotlin.$_$.a8;
  var charSequenceLength = kotlin_kotlin.$_$.v6;
  var Default_getInstance = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_json.$_$.a;
  var AnalyseRequest = kotlin_briefready_shared.$_$.a;
  var getKClass = kotlin_kotlin.$_$.j8;
  var arrayOf = kotlin_kotlin.$_$.la;
  var createKType = kotlin_kotlin.$_$.h8;
  var serializer = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core.$_$.f2;
  var KSerializer = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core.$_$.y1;
  var isInterface = kotlin_kotlin.$_$.q7;
  var checklist = kotlin_briefready_shared.$_$.i;
  var attributesMapOf = kotlin_org_jetbrains_kotlinx_kotlinx_html.$_$.q;
  var DIV = kotlin_org_jetbrains_kotlinx_kotlinx_html.$_$.h;
  var IllegalArgumentException_init_$Create$ = kotlin_kotlin.$_$.y;
  var LABEL = kotlin_org_jetbrains_kotlinx_kotlinx_html.$_$.k;
  var InputType_checkBox_getInstance = kotlin_org_jetbrains_kotlinx_kotlinx_html.$_$.a;
  var enumEncode = kotlin_org_jetbrains_kotlinx_kotlinx_html.$_$.c;
  var attributesMapOf_0 = kotlin_org_jetbrains_kotlinx_kotlinx_html.$_$.p;
  var INPUT = kotlin_org_jetbrains_kotlinx_kotlinx_html.$_$.j;
  var get_entries = kotlin_briefready_shared.$_$.c;
  var H3 = kotlin_org_jetbrains_kotlinx_kotlinx_html.$_$.i;
  var ArrayList_init_$Create$ = kotlin_kotlin.$_$.f;
  var InputType_text_getInstance = kotlin_org_jetbrains_kotlinx_kotlinx_html.$_$.b;
  var set_onChangeFunction = kotlin_org_jetbrains_kotlinx_kotlinx_html.$_$.e;
  var SELECT = kotlin_org_jetbrains_kotlinx_kotlinx_html.$_$.n;
  var get_entries_0 = kotlin_briefready_shared.$_$.f;
  var OPTION = kotlin_org_jetbrains_kotlinx_kotlinx_html.$_$.l;
  var charCodeAt = kotlin_kotlin.$_$.t6;
  var toString_0 = kotlin_kotlin.$_$.h1;
  var substring = kotlin_kotlin.$_$.y8;
  var STRONG = kotlin_org_jetbrains_kotlinx_kotlinx_html.$_$.o;
  var Q = kotlin_org_jetbrains_kotlinx_kotlinx_html.$_$.m;
  var BUTTON = kotlin_org_jetbrains_kotlinx_kotlinx_html.$_$.g;
  var set_onClickFunction = kotlin_org_jetbrains_kotlinx_kotlinx_html.$_$.f;
  var VOID = kotlin_kotlin.$_$.b;
  var valueOf = kotlin_briefready_shared.$_$.g;
  var removeAll = kotlin_kotlin.$_$.l5;
  var Status_CONFIRMED_getInstance = kotlin_briefready_shared.$_$.k;
  var Item = kotlin_briefready_shared.$_$.d;
  var checkIndexOverflow = kotlin_kotlin.$_$.e4;
  var ApiError = kotlin_briefready_shared.$_$.b;
  var Review = kotlin_briefready_shared.$_$.e;
  var collectionSizeOrDefault = kotlin_kotlin.$_$.f4;
  var ArrayList_init_$Create$_0 = kotlin_kotlin.$_$.e;
  var Exception = kotlin_kotlin.$_$.u9;
  var isBlank = kotlin_kotlin.$_$.r8;
  var joinToString = kotlin_kotlin.$_$.a5;
  //endregion
  //region block: pre-declaration
  //endregion
  function get_items() {
    _init_properties_Main_kt__xi25uv();
    return items;
  }
  var items;
  function get_questions() {
    _init_properties_Main_kt__xi25uv();
    return questions;
  }
  var questions;
  function set_nextId(_set____db54di) {
    _init_properties_Main_kt__xi25uv();
    nextId = _set____db54di;
  }
  function get_nextId() {
    _init_properties_Main_kt__xi25uv();
    return nextId;
  }
  var nextId;
  function set_briefEdited(_set____db54di) {
    _init_properties_Main_kt__xi25uv();
    briefEdited = _set____db54di;
  }
  function get_briefEdited() {
    _init_properties_Main_kt__xi25uv();
    return briefEdited;
  }
  var briefEdited;
  function set_edited(_set____db54di) {
    _init_properties_Main_kt__xi25uv();
    edited = _set____db54di;
  }
  function get_edited() {
    _init_properties_Main_kt__xi25uv();
    return edited;
  }
  var edited;
  function el(id) {
    _init_properties_Main_kt__xi25uv();
    var tmp = document.getElementById(id);
    return tmp instanceof HTMLElement ? tmp : THROW_CCE();
  }
  function get_input() {
    _init_properties_Main_kt__xi25uv();
    var tmp = el('input');
    return tmp instanceof HTMLTextAreaElement ? tmp : THROW_CCE();
  }
  function get_brief() {
    _init_properties_Main_kt__xi25uv();
    var tmp = el('brief');
    return tmp instanceof HTMLTextAreaElement ? tmp : THROW_CCE();
  }
  function say(text) {
    _init_properties_Main_kt__xi25uv();
    el('message').textContent = text;
  }
  function send(body) {
    _init_properties_Main_kt__xi25uv();
    return fetch('/api/analyse', {method: 'POST', headers: {'Content-Type': 'application/json'}, body: body, signal: AbortSignal.timeout(100000)});
  }
  function write(text) {
    _init_properties_Main_kt__xi25uv();
    return navigator.clipboard.writeText(text);
  }
  function copy(text) {
    _init_properties_Main_kt__xi25uv();
    var tmp = copy$lambda;
    write(text).then(tmp, copy$lambda_0);
  }
  function outputs() {
    _init_properties_Main_kt__xi25uv();
    set_edited(true);
    el('stale').hidden = !get_briefEdited();
    if (!get_briefEdited()) {
      get_brief().value = buildBrief(get_items());
    }
    // Inline function 'kotlin.apply' call
    var this_0 = el('checklist');
    this_0.innerHTML = '';
    append(this_0, outputs$lambda);
  }
  function change(id, edit) {
    _init_properties_Main_kt__xi25uv();
    var tmp0 = get_items();
    var tmp$ret$1;
    $l$block: {
      // Inline function 'kotlin.collections.indexOfFirst' call
      var index = 0;
      var _iterator__ex2g4s = tmp0.h();
      while (_iterator__ex2g4s.i()) {
        var item = _iterator__ex2g4s.j();
        if (item.r10_1 === id) {
          tmp$ret$1 = index;
          break $l$block;
        }
        index = index + 1 | 0;
      }
      tmp$ret$1 = -1;
    }
    var i = tmp$ret$1;
    if (i >= 0) {
      get_items().x1(i, edit(get_items().l(i)));
    }
  }
  function drawItems() {
    _init_properties_Main_kt__xi25uv();
    el('summary').textContent = itemSummary(get_items());
    // Inline function 'kotlin.apply' call
    var this_0 = el('items');
    this_0.innerHTML = '';
    append(this_0, drawItems$lambda);
  }
  function drawQuestions() {
    _init_properties_Main_kt__xi25uv();
    var tmp = el('addQuestion');
    (tmp instanceof HTMLButtonElement ? tmp : THROW_CCE()).disabled = get_questions().k() >= 7;
    // Inline function 'kotlin.apply' call
    var this_0 = el('questions');
    this_0.innerHTML = '';
    append(this_0, drawQuestions$lambda);
  }
  function analyse() {
    _init_properties_Main_kt__xi25uv();
    // Inline function 'kotlin.text.trim' call
    var this_0 = get_input().value;
    var text = toString(trim(isCharSequence(this_0) ? this_0 : THROW_CCE()));
    // Inline function 'kotlin.text.isEmpty' call
    if (charSequenceLength(text) === 0)
      return say('Paste a project request first.');
    if (text.length > 5000)
      return say('Keep the request under 5000 characters. It is ' + text.length + ' now.');
    if (get_edited() && !window.confirm('Analysing again replaces your edits. Continue?'))
      return Unit_instance;
    var tmp = el('analyse');
    var button = tmp instanceof HTMLButtonElement ? tmp : THROW_CCE();
    button.disabled = true;
    say('Analysing. This can take a minute.');
    var tmp0 = Default_getInstance();
    // Inline function 'kotlinx.serialization.json.Json.encodeToString' call
    var value = new AnalyseRequest(text);
    // Inline function 'kotlinx.serialization.serializer' call
    var this_1 = tmp0.nk();
    // Inline function 'kotlinx.serialization.internal.cast' call
    var this_2 = serializer(this_1, createKType(getKClass(AnalyseRequest), arrayOf([]), false));
    var tmp$ret$3 = isInterface(this_2, KSerializer) ? this_2 : THROW_CCE();
    var tmp$ret$4 = tmp0.i19(tmp$ret$3, value);
    var tmp_0 = analyse$lambda(text, button);
    send(tmp$ret$4).then(tmp_0, analyse$lambda_0(button));
  }
  function main() {
    _init_properties_Main_kt__xi25uv();
    try {
      var tmp = get_input();
      var tmp0_elvis_lhs = localStorage.getItem('draft');
      tmp.value = tmp0_elvis_lhs == null ? '' : tmp0_elvis_lhs;
    } catch ($p) {
      if ($p instanceof Error) {
        var e = $p;
      } else {
        throw $p;
      }
    }
    main$count();
    var tmp_0 = get_input();
    tmp_0.oninput = main$lambda;
    var tmp_1 = el('analyse');
    tmp_1.onclick = main$lambda_0;
    var tmp_2 = get_brief();
    tmp_2.oninput = main$lambda_1;
    var tmp_3 = el('rebuild');
    tmp_3.onclick = main$lambda_2;
    var tmp_4 = el('addQuestion');
    tmp_4.onclick = main$lambda_3;
    var tmp_5 = el('copyBrief');
    tmp_5.onclick = main$lambda_4;
    var tmp_6 = el('copyQuestions');
    tmp_6.onclick = main$lambda_5;
  }
  function analyse$fail(button, message) {
    button.disabled = false;
    say(message);
  }
  function main$count() {
    el('count').textContent = '' + get_input().value.length + ' / 5000';
  }
  function copy$lambda() {
    _init_properties_Main_kt__xi25uv();
    say('Copied.');
    return Unit_instance;
  }
  function copy$lambda_0() {
    _init_properties_Main_kt__xi25uv();
    say('Copy failed. Select the text and copy it yourself.');
    return Unit_instance;
  }
  function outputs$lambda($this$render) {
    _init_properties_Main_kt__xi25uv();
    // Inline function 'kotlin.collections.forEach' call
    var _iterator__ex2g4s = checklist(get_items()).h();
    while (_iterator__ex2g4s.i()) {
      var element = _iterator__ex2g4s.j();
      // Inline function 'kotlinx.html.js.div' call
      // Inline function 'kotlinx.html.visitAndFinalize' call
      // Inline function 'kotlinx.html.visitTagAndFinalize' call
      var this_0 = new DIV(attributesMapOf('class', null), $this$render);
      if (!(this_0.k12() === $this$render)) {
        throw IllegalArgumentException_init_$Create$('Wrong exception');
      }
      // Inline function 'kotlinx.html.visitTag' call
      this_0.k12().u13(this_0);
      // Inline function 'kotlinx.html.label' call
      // Inline function 'kotlinx.html.visit' call
      // Inline function 'kotlinx.html.visitTag' call
      var this_1 = new LABEL(attributesMapOf('class', null), this_0.k12());
      this_1.k12().u13(this_1);
      if (!(element === 'To be confirmed')) {
        // Inline function 'kotlinx.html.input' call
        var tmp0_safe_receiver = InputType_checkBox_getInstance();
        var tmp = tmp0_safe_receiver == null ? null : enumEncode(tmp0_safe_receiver);
        var tmp_0 = null == null ? null : enumEncode(null);
        // Inline function 'kotlinx.html.visit' call
        // Inline function 'kotlinx.html.visitTag' call
        var this_2 = new INPUT(attributesMapOf_0(['type', tmp, 'formenctype', tmp_0, 'formmethod', null == null ? null : enumEncode(null), 'name', null, 'class', null]), this_1.k12());
        this_2.k12().u13(this_2);
        this_2.k12().v13(this_2);
      }
      this_1.o12(' ' + element);
      this_1.k12().v13(this_1);
      this_0.k12().v13(this_0);
      var tmp_1 = $this$render.x13();
      tmp_1 instanceof HTMLDivElement || THROW_CCE();
    }
    return Unit_instance;
  }
  function drawItems$lambda($this$render) {
    _init_properties_Main_kt__xi25uv();
    // Inline function 'kotlin.collections.forEach' call
    var _iterator__ex2g4s = get_entries().h();
    while (_iterator__ex2g4s.i()) {
      var element = _iterator__ex2g4s.j();
      // Inline function 'kotlinx.html.js.h3' call
      // Inline function 'kotlinx.html.visitAndFinalize' call
      // Inline function 'kotlinx.html.visitTagAndFinalize' call
      var this_0 = new H3(attributesMapOf('class', null), $this$render);
      if (!(this_0.k12() === $this$render)) {
        throw IllegalArgumentException_init_$Create$('Wrong exception');
      }
      // Inline function 'kotlinx.html.visitTag' call
      this_0.k12().u13(this_0);
      this_0.o12(element.a11_1);
      this_0.k12().v13(this_0);
      var tmp = $this$render.x13();
      tmp instanceof HTMLHeadingElement || THROW_CCE();
      // Inline function 'kotlin.collections.filter' call
      var tmp0 = get_items();
      // Inline function 'kotlin.collections.filterTo' call
      var destination = ArrayList_init_$Create$();
      var _iterator__ex2g4s_0 = tmp0.h();
      while (_iterator__ex2g4s_0.i()) {
        var element_0 = _iterator__ex2g4s_0.j();
        if (element_0.s10_1.equals(element)) {
          destination.f(element_0);
        }
      }
      // Inline function 'kotlin.collections.forEach' call
      var _iterator__ex2g4s_1 = destination.h();
      while (_iterator__ex2g4s_1.i()) {
        var element_1 = _iterator__ex2g4s_1.j();
        // Inline function 'kotlinx.html.js.div' call
        // Inline function 'kotlinx.html.visitAndFinalize' call
        // Inline function 'kotlinx.html.visitTagAndFinalize' call
        var this_1 = new DIV(attributesMapOf('class', 'item'), $this$render);
        if (!(this_1.k12() === $this$render)) {
          throw IllegalArgumentException_init_$Create$('Wrong exception');
        }
        // Inline function 'kotlinx.html.visitTag' call
        this_1.k12().u13(this_1);
        // Inline function 'kotlinx.html.input' call
        var tmp0_safe_receiver = InputType_text_getInstance();
        var tmp_0 = tmp0_safe_receiver == null ? null : enumEncode(tmp0_safe_receiver);
        var tmp_1 = null == null ? null : enumEncode(null);
        // Inline function 'kotlinx.html.visit' call
        // Inline function 'kotlinx.html.visitTag' call
        var this_2 = new INPUT(attributesMapOf_0(['type', tmp_0, 'formenctype', tmp_1, 'formmethod', null == null ? null : enumEncode(null), 'name', null, 'class', null]), this_1.k12());
        this_2.k12().u13(this_2);
        this_2.r17(element_1.t10_1);
        var tmp0_0 = this_2.m12();
        var tmp2 = 'aria-label';
        // Inline function 'kotlin.collections.set' call
        var value = 'Item text';
        tmp0_0.u1(tmp2, value);
        set_onChangeFunction(this_2, drawItems$lambda$lambda(element_1));
        this_2.k12().v13(this_2);
        // Inline function 'kotlinx.html.div' call
        // Inline function 'kotlinx.html.visit' call
        // Inline function 'kotlinx.html.visitTag' call
        var this_3 = new DIV(attributesMapOf('class', 'row'), this_1.k12());
        this_3.k12().u13(this_3);
        // Inline function 'kotlinx.html.select' call
        // Inline function 'kotlinx.html.visit' call
        // Inline function 'kotlinx.html.visitTag' call
        var this_4 = new SELECT(attributesMapOf('class', null), this_3.k12());
        this_4.k12().u13(this_4);
        var tmp0_1 = this_4.m12();
        // Inline function 'kotlin.collections.set' call
        var key = 'aria-label';
        tmp0_1.u1(key, 'Status');
        // Inline function 'kotlin.collections.forEach' call
        var _iterator__ex2g4s_2 = get_entries_0().h();
        while (_iterator__ex2g4s_2.i()) {
          var element_2 = _iterator__ex2g4s_2.j();
          // Inline function 'kotlinx.html.option' call
          // Inline function 'kotlinx.html.visit' call
          // Inline function 'kotlinx.html.visitTag' call
          var this_5 = new OPTION(attributesMapOf('class', null), this_4.k12());
          this_5.k12().u13(this_5);
          this_5.r17(element_2.a2_1);
          this_5.g18(element_2.equals(element_1.u10_1));
          // Inline function 'kotlin.text.lowercase' call
          // Inline function 'kotlin.js.asDynamic' call
          // Inline function 'kotlin.text.replaceFirstChar' call
          var this_6 = element_2.a2_1.toLowerCase();
          var tmp_2;
          // Inline function 'kotlin.text.isNotEmpty' call
          if (charSequenceLength(this_6) > 0) {
            // Inline function 'kotlin.text.uppercase' call
            var this_7 = charCodeAt(this_6, 0);
            // Inline function 'kotlin.js.asDynamic' call
            // Inline function 'kotlin.js.unsafeCast' call
            var tmp$ret$22 = toString_0(this_7).toUpperCase();
            tmp_2 = toString(tmp$ret$22) + substring(this_6, 1);
          } else {
            tmp_2 = this_6;
          }
          var tmp$ret$23 = tmp_2;
          this_5.o12(tmp$ret$23);
          this_5.k12().v13(this_5);
        }
        set_onChangeFunction(this_4, drawItems$lambda$lambda_0(element_1));
        this_4.k12().v13(this_4);
        if (element_1.w10_1) {
          // Inline function 'kotlinx.html.strong' call
          // Inline function 'kotlinx.html.visit' call
          // Inline function 'kotlinx.html.visitTag' call
          var this_8 = new STRONG(attributesMapOf('class', null), this_3.k12());
          this_8.k12().u13(this_8);
          this_8.o12('Confirmed by you');
          this_8.k12().v13(this_8);
        }
        // Inline function 'kotlin.text.isNotEmpty' call
        var this_9 = element_1.v10_1;
        if (charSequenceLength(this_9) > 0) {
          // Inline function 'kotlinx.html.q' call
          // Inline function 'kotlinx.html.visit' call
          // Inline function 'kotlinx.html.visitTag' call
          var this_10 = new Q(attributesMapOf('class', null), this_3.k12());
          this_10.k12().u13(this_10);
          this_10.o12(element_1.v10_1);
          this_10.k12().v13(this_10);
        }
        // Inline function 'kotlinx.html.button' call
        var tmp_3 = null == null ? null : enumEncode(null);
        var tmp_4 = null == null ? null : enumEncode(null);
        // Inline function 'kotlinx.html.visit' call
        // Inline function 'kotlinx.html.visitTag' call
        var this_11 = new BUTTON(attributesMapOf_0(['formenctype', tmp_3, 'formmethod', tmp_4, 'name', null, 'type', null == null ? null : enumEncode(null), 'class', null]), this_3.k12());
        this_11.k12().u13(this_11);
        this_11.o12('Delete');
        set_onClickFunction(this_11, drawItems$lambda$lambda_1(element_1));
        this_11.k12().v13(this_11);
        this_3.k12().v13(this_3);
        this_1.k12().v13(this_1);
        var tmp_5 = $this$render.x13();
        tmp_5 instanceof HTMLDivElement || THROW_CCE();
      }
      // Inline function 'kotlinx.html.js.button' call
      var tmp_6 = null == null ? null : enumEncode(null);
      var tmp_7 = null == null ? null : enumEncode(null);
      // Inline function 'kotlinx.html.visitAndFinalize' call
      // Inline function 'kotlinx.html.visitTagAndFinalize' call
      var this_12 = new BUTTON(attributesMapOf_0(['formenctype', tmp_6, 'formmethod', tmp_7, 'name', null, 'type', null == null ? null : enumEncode(null), 'class', null]), $this$render);
      if (!(this_12.k12() === $this$render)) {
        throw IllegalArgumentException_init_$Create$('Wrong exception');
      }
      // Inline function 'kotlinx.html.visitTag' call
      this_12.k12().u13(this_12);
      // Inline function 'kotlin.text.lowercase' call
      // Inline function 'kotlin.js.asDynamic' call
      var tmp$ret$66 = element.a11_1.toLowerCase();
      this_12.o12('Add to ' + tmp$ret$66);
      set_onClickFunction(this_12, drawItems$lambda$lambda_2(element));
      this_12.k12().v13(this_12);
      var tmp_8 = $this$render.x13();
      tmp_8 instanceof HTMLButtonElement || THROW_CCE();
    }
    return Unit_instance;
  }
  function drawItems$lambda$lambda$lambda($v) {
    return function (it) {
      return it.k11(VOID, VOID, $v, VOID, VOID, true);
    };
  }
  function drawItems$lambda$lambda($item) {
    return function (e) {
      var tmp = e.target;
      var v = (tmp instanceof HTMLInputElement ? tmp : THROW_CCE()).value;
      change($item.r10_1, drawItems$lambda$lambda$lambda(v));
      drawItems();
      outputs();
      return Unit_instance;
    };
  }
  function drawItems$lambda$lambda$lambda_0($s) {
    return function (it) {
      return it.k11(VOID, VOID, VOID, $s, VOID, true);
    };
  }
  function drawItems$lambda$lambda_0($item) {
    return function (e) {
      var tmp = e.target;
      var s = valueOf((tmp instanceof HTMLSelectElement ? tmp : THROW_CCE()).value);
      change($item.r10_1, drawItems$lambda$lambda$lambda_0(s));
      drawItems();
      outputs();
      return Unit_instance;
    };
  }
  function drawItems$lambda$lambda$lambda_1($item) {
    return function (it) {
      return it.r10_1 === $item.r10_1;
    };
  }
  function drawItems$lambda$lambda_1($item) {
    return function (it) {
      var tmp = get_items();
      removeAll(tmp, drawItems$lambda$lambda$lambda_1($item));
      drawItems();
      outputs();
      return Unit_instance;
    };
  }
  function drawItems$lambda$lambda_2($c) {
    return function (it) {
      var tmp = get_items();
      set_nextId(get_nextId() + 1 | 0);
      tmp.f(new Item('u' + get_nextId(), $c, '', Status_CONFIRMED_getInstance(), VOID, true));
      drawItems();
      outputs();
      return Unit_instance;
    };
  }
  function drawQuestions$lambda($this$render) {
    _init_properties_Main_kt__xi25uv();
    // Inline function 'kotlin.collections.forEachIndexed' call
    var index = 0;
    var _iterator__ex2g4s = get_questions().h();
    while (_iterator__ex2g4s.i()) {
      var item = _iterator__ex2g4s.j();
      var _unary__edvuaz = index;
      index = _unary__edvuaz + 1 | 0;
      var i = checkIndexOverflow(_unary__edvuaz);
      // Inline function 'kotlinx.html.js.div' call
      // Inline function 'kotlinx.html.visitAndFinalize' call
      // Inline function 'kotlinx.html.visitTagAndFinalize' call
      var this_0 = new DIV(attributesMapOf('class', 'item'), $this$render);
      if (!(this_0.k12() === $this$render)) {
        throw IllegalArgumentException_init_$Create$('Wrong exception');
      }
      // Inline function 'kotlinx.html.visitTag' call
      this_0.k12().u13(this_0);
      // Inline function 'kotlinx.html.input' call
      var tmp0_safe_receiver = InputType_text_getInstance();
      var tmp = tmp0_safe_receiver == null ? null : enumEncode(tmp0_safe_receiver);
      var tmp_0 = null == null ? null : enumEncode(null);
      // Inline function 'kotlinx.html.visit' call
      // Inline function 'kotlinx.html.visitTag' call
      var this_1 = new INPUT(attributesMapOf_0(['type', tmp, 'formenctype', tmp_0, 'formmethod', null == null ? null : enumEncode(null), 'name', null, 'class', null]), this_0.k12());
      this_1.k12().u13(this_1);
      this_1.r17(item);
      var tmp0 = this_1.m12();
      var tmp2 = 'aria-label';
      // Inline function 'kotlin.collections.set' call
      var value = 'Question ' + (i + 1 | 0);
      tmp0.u1(tmp2, value);
      set_onChangeFunction(this_1, drawQuestions$lambda$lambda(i));
      this_1.k12().v13(this_1);
      // Inline function 'kotlinx.html.button' call
      var tmp_1 = null == null ? null : enumEncode(null);
      var tmp_2 = null == null ? null : enumEncode(null);
      // Inline function 'kotlinx.html.visit' call
      // Inline function 'kotlinx.html.visitTag' call
      var this_2 = new BUTTON(attributesMapOf_0(['formenctype', tmp_1, 'formmethod', tmp_2, 'name', null, 'type', null == null ? null : enumEncode(null), 'class', null]), this_0.k12());
      this_2.k12().u13(this_2);
      this_2.o12('Delete');
      set_onClickFunction(this_2, drawQuestions$lambda$lambda_0(i));
      this_2.k12().v13(this_2);
      this_0.k12().v13(this_0);
      var tmp_3 = $this$render.x13();
      tmp_3 instanceof HTMLDivElement || THROW_CCE();
    }
    return Unit_instance;
  }
  function drawQuestions$lambda$lambda($i) {
    return function (e) {
      var tmp = get_questions();
      var tmp_0 = e.target;
      tmp.x1($i, (tmp_0 instanceof HTMLInputElement ? tmp_0 : THROW_CCE()).value);
      set_edited(true);
      return Unit_instance;
    };
  }
  function drawQuestions$lambda$lambda_0($i) {
    return function (it) {
      get_questions().y1($i);
      set_edited(true);
      drawQuestions();
      return Unit_instance;
    };
  }
  function analyse$lambda$lambda($response, $text, $button) {
    return function (body) {
      var tmp;
      try {
        var tmp_0;
        if ($response.ok == true) {
          // Inline function 'kotlinx.serialization.json.Json.decodeFromString' call
          var this_0 = Default_getInstance();
          // Inline function 'kotlinx.serialization.serializer' call
          var this_1 = this_0.nk();
          // Inline function 'kotlinx.serialization.internal.cast' call
          var this_2 = serializer(this_1, createKType(getKClass(Review), arrayOf([]), false));
          var tmp$ret$1 = isInterface(this_2, KSerializer) ? this_2 : THROW_CCE();
          var review = this_0.j19(tmp$ret$1, body);
          get_items().w1();
          get_items().p(review.s11_1);
          get_questions().w1();
          var tmp_1 = get_questions();
          // Inline function 'kotlin.collections.map' call
          var this_3 = review.t11_1;
          // Inline function 'kotlin.collections.mapTo' call
          var destination = ArrayList_init_$Create$_0(collectionSizeOrDefault(this_3, 10));
          var _iterator__ex2g4s = this_3.h();
          while (_iterator__ex2g4s.i()) {
            var item = _iterator__ex2g4s.j();
            var tmp$ret$3 = item.y11_1;
            destination.f(tmp$ret$3);
          }
          tmp_1.p(destination);
          set_briefEdited(false);
          el('original').textContent = $text;
          el('result').hidden = false;
          drawItems();
          drawQuestions();
          outputs();
          set_edited(false);
          analyse$fail($button, 'Done. Check each item before you send anything.');
          tmp_0 = Unit_instance;
        } else {
          // Inline function 'kotlinx.serialization.json.Json.decodeFromString' call
          var this_4 = Default_getInstance();
          // Inline function 'kotlinx.serialization.serializer' call
          var this_5 = this_4.nk();
          // Inline function 'kotlinx.serialization.internal.cast' call
          var this_6 = serializer(this_5, createKType(getKClass(ApiError), arrayOf([]), false));
          var tmp$ret$7 = isInterface(this_6, KSerializer) ? this_6 : THROW_CCE();
          var tmp$ret$8 = this_4.j19(tmp$ret$7, body);
          analyse$fail($button, tmp$ret$8.b12_1);
          tmp_0 = Unit_instance;
        }
        tmp = tmp_0;
      } catch ($p) {
        var tmp_2;
        if ($p instanceof Exception) {
          var e = $p;
          analyse$fail($button, 'The server sent an unreadable reply. Try again.');
          tmp_2 = Unit_instance;
        } else {
          throw $p;
        }
        tmp = tmp_2;
      }
      return Unit_instance;
    };
  }
  function analyse$lambda$lambda_0($button) {
    return function (_unused_var__etf5q3) {
      analyse$fail($button, 'The reply was cut off. Try again.');
      return Unit_instance;
    };
  }
  function analyse$lambda($text, $button) {
    return function (response) {
      var tmp = analyse$lambda$lambda(response, $text, $button);
      return response.text().then(tmp, analyse$lambda$lambda_0($button));
    };
  }
  function analyse$lambda_0($button) {
    return function (error) {
      analyse$fail($button, error.name == 'TimeoutError' ? 'This took too long. Try again.' : 'Could not reach the server. Check your connection.');
      return Unit_instance;
    };
  }
  function main$lambda(it) {
    _init_properties_Main_kt__xi25uv();
    main$count();
    try {
      localStorage.setItem('draft', get_input().value);
    } catch ($p) {
      if ($p instanceof Error) {
        var e = $p;
      } else {
        throw $p;
      }
    }
    return Unit_instance;
  }
  function main$lambda_0(it) {
    _init_properties_Main_kt__xi25uv();
    analyse();
    return Unit_instance;
  }
  function main$lambda_1(it) {
    _init_properties_Main_kt__xi25uv();
    set_briefEdited(true);
    set_edited(true);
    return null;
  }
  function main$lambda_2(it) {
    _init_properties_Main_kt__xi25uv();
    set_briefEdited(false);
    outputs();
    return Unit_instance;
  }
  function main$lambda_3(it) {
    _init_properties_Main_kt__xi25uv();
    get_questions().f('');
    set_edited(true);
    drawQuestions();
    return Unit_instance;
  }
  function main$lambda_4(it) {
    _init_properties_Main_kt__xi25uv();
    copy(get_brief().value);
    return Unit_instance;
  }
  function main$lambda_5(it) {
    _init_properties_Main_kt__xi25uv();
    // Inline function 'kotlin.collections.filter' call
    var tmp0 = get_questions();
    // Inline function 'kotlin.collections.filterTo' call
    var destination = ArrayList_init_$Create$();
    var _iterator__ex2g4s = tmp0.h();
    while (_iterator__ex2g4s.i()) {
      var element = _iterator__ex2g4s.j();
      // Inline function 'kotlin.text.isNotBlank' call
      if (!isBlank(element)) {
        destination.f(element);
      }
    }
    // Inline function 'kotlin.collections.mapIndexed' call
    // Inline function 'kotlin.collections.mapIndexedTo' call
    var destination_0 = ArrayList_init_$Create$_0(collectionSizeOrDefault(destination, 10));
    var index = 0;
    var _iterator__ex2g4s_0 = destination.h();
    while (_iterator__ex2g4s_0.i()) {
      var item = _iterator__ex2g4s_0.j();
      var _unary__edvuaz = index;
      index = _unary__edvuaz + 1 | 0;
      var tmp$ret$4 = '' + (checkIndexOverflow(_unary__edvuaz) + 1 | 0) + '. ' + item;
      destination_0.f(tmp$ret$4);
    }
    copy(joinToString(destination_0, '\n'));
    return Unit_instance;
  }
  var properties_initialized_Main_kt_gqj46d;
  function _init_properties_Main_kt__xi25uv() {
    if (!properties_initialized_Main_kt_gqj46d) {
      properties_initialized_Main_kt_gqj46d = true;
      // Inline function 'kotlin.collections.mutableListOf' call
      items = ArrayList_init_$Create$();
      // Inline function 'kotlin.collections.mutableListOf' call
      questions = ArrayList_init_$Create$();
      nextId = 0;
      briefEdited = false;
      edited = false;
    }
  }
  function mainWrapper() {
    main();
  }
  mainWrapper();
  return _;
}));

//# sourceMappingURL=briefready-web.js.map
