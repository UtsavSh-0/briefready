(function (factory) {
  if (typeof define === 'function' && define.amd)
    define(['exports', './kotlin-kotlin-stdlib.js', './kotlinx-serialization-kotlinx-serialization-core.js'], factory);
  else if (typeof exports === 'object')
    factory(module.exports, require('./kotlin-kotlin-stdlib.js'), require('./kotlinx-serialization-kotlinx-serialization-core.js'));
  else {
    if (typeof globalThis['kotlin-kotlin-stdlib'] === 'undefined') {
      throw new Error("Error loading module 'briefready-shared'. Its dependency 'kotlin-kotlin-stdlib' was not found. Please, check whether 'kotlin-kotlin-stdlib' is loaded prior to 'briefready-shared'.");
    }
    if (typeof globalThis['kotlinx-serialization-kotlinx-serialization-core'] === 'undefined') {
      throw new Error("Error loading module 'briefready-shared'. Its dependency 'kotlinx-serialization-kotlinx-serialization-core' was not found. Please, check whether 'kotlinx-serialization-kotlinx-serialization-core' is loaded prior to 'briefready-shared'.");
    }
    globalThis['briefready-shared'] = factory(typeof globalThis['briefready-shared'] === 'undefined' ? {} : globalThis['briefready-shared'], globalThis['kotlin-kotlin-stdlib'], globalThis['kotlinx-serialization-kotlinx-serialization-core']);
  }
}(function (_, kotlin_kotlin, kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core) {
  'use strict';
  //region block: imports
  var imul = Math.imul;
  var VOID = kotlin_kotlin.$_$.b;
  var joinToString = kotlin_kotlin.$_$.a5;
  var ArrayList_init_$Create$ = kotlin_kotlin.$_$.f;
  var isBlank = kotlin_kotlin.$_$.r8;
  var Unit_instance = kotlin_kotlin.$_$.n3;
  var collectionSizeOrDefault = kotlin_kotlin.$_$.f4;
  var ArrayList_init_$Create$_0 = kotlin_kotlin.$_$.e;
  var plus = kotlin_kotlin.$_$.k5;
  var Collection = kotlin_kotlin.$_$.p3;
  var isInterface = kotlin_kotlin.$_$.q7;
  var checkCountOverflow = kotlin_kotlin.$_$.d4;
  var emptyList = kotlin_kotlin.$_$.t4;
  var listOf = kotlin_kotlin.$_$.f5;
  var plus_0 = kotlin_kotlin.$_$.j5;
  var Regex_init_$Create$ = kotlin_kotlin.$_$.s;
  var RegexOption_IGNORE_CASE_getInstance = kotlin_kotlin.$_$.c;
  var Regex_init_$Create$_0 = kotlin_kotlin.$_$.t;
  var LazyThreadSafetyMode_PUBLICATION_getInstance = kotlin_kotlin.$_$.d;
  var lazy = kotlin_kotlin.$_$.sa;
  var protoOf = kotlin_kotlin.$_$.y7;
  var initMetadataForCompanion = kotlin_kotlin.$_$.d7;
  var PluginGeneratedSerialDescriptor = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core.$_$.r1;
  var THROW_CCE = kotlin_kotlin.$_$.z9;
  var UnknownFieldException_init_$Create$ = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core.$_$.c;
  var StringSerializer_getInstance = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core.$_$.m;
  var BooleanSerializer_getInstance = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core.$_$.l;
  var typeParametersSerializers = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core.$_$.n1;
  var GeneratedSerializer = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core.$_$.o1;
  var initMetadataForObject = kotlin_kotlin.$_$.h7;
  var throwMissingFieldException = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core.$_$.v1;
  var objectCreate = kotlin_kotlin.$_$.x7;
  var getStringHashCode = kotlin_kotlin.$_$.a7;
  var getBooleanHashCode = kotlin_kotlin.$_$.y6;
  var initMetadataForClass = kotlin_kotlin.$_$.c7;
  var createSimpleEnumSerializer = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core.$_$.t1;
  var enumEntries = kotlin_kotlin.$_$.y5;
  var SerializerFactory = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core.$_$.s1;
  var Enum = kotlin_kotlin.$_$.t9;
  var THROW_IAE = kotlin_kotlin.$_$.aa;
  var ArrayListSerializer = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core.$_$.l1;
  var equals = kotlin_kotlin.$_$.x6;
  var toString = kotlin_kotlin.$_$.a8;
  var hashCode = kotlin_kotlin.$_$.b7;
  var NoSuchElementException_init_$Create$ = kotlin_kotlin.$_$.c1;
  //endregion
  //region block: pre-declaration
  initMetadataForCompanion(Companion);
  initMetadataForObject($serializer, '$serializer', VOID, VOID, [GeneratedSerializer]);
  initMetadataForClass(Item, 'Item', VOID, VOID, VOID, VOID, VOID, {0: $serializer_getInstance});
  initMetadataForCompanion(Companion_0, VOID, [SerializerFactory]);
  initMetadataForClass(Category, 'Category', VOID, Enum, VOID, VOID, VOID, {0: Companion_getInstance_0});
  initMetadataForCompanion(Companion_1, VOID, [SerializerFactory]);
  initMetadataForClass(Status, 'Status', VOID, Enum, VOID, VOID, VOID, {0: Companion_getInstance_1});
  initMetadataForCompanion(Companion_2);
  initMetadataForObject($serializer_0, '$serializer', VOID, VOID, [GeneratedSerializer]);
  initMetadataForClass(AnalyseRequest, 'AnalyseRequest', VOID, VOID, VOID, VOID, VOID, {0: $serializer_getInstance_0});
  initMetadataForCompanion(Companion_3);
  initMetadataForObject($serializer_1, '$serializer', VOID, VOID, [GeneratedSerializer]);
  initMetadataForClass(Review, 'Review', VOID, VOID, VOID, VOID, VOID, {0: $serializer_getInstance_1});
  initMetadataForCompanion(Companion_4);
  initMetadataForObject($serializer_2, '$serializer', VOID, VOID, [GeneratedSerializer]);
  initMetadataForClass(DecisionQuestion, 'DecisionQuestion', VOID, VOID, VOID, VOID, VOID, {0: $serializer_getInstance_2});
  initMetadataForCompanion(Companion_5);
  initMetadataForObject($serializer_3, '$serializer', VOID, VOID, [GeneratedSerializer]);
  initMetadataForClass(ApiError, 'ApiError', VOID, VOID, VOID, VOID, VOID, {0: $serializer_getInstance_3});
  initMetadataForCompanion(Companion_6, VOID, [SerializerFactory]);
  initMetadataForClass(Decision, 'Decision', VOID, Enum, VOID, VOID, VOID, {0: Companion_getInstance_6});
  //endregion
  var marks;
  var vague;
  var deadlineVague;
  var standaloneDeadlineVague;
  var modern;
  var pageCount;
  function buildBrief(items) {
    _init_properties_Logic_kt__371fcc();
    var tmp = get_entries();
    return 'Project brief\n\n' + joinToString(tmp, '\n\n', VOID, VOID, VOID, VOID, buildBrief$lambda(items));
  }
  function checklist(items) {
    _init_properties_Logic_kt__371fcc();
    // Inline function 'kotlin.collections.filter' call
    // Inline function 'kotlin.collections.filterTo' call
    var destination = ArrayList_init_$Create$();
    var _iterator__ex2g4s = items.h();
    while (_iterator__ex2g4s.i()) {
      var element = _iterator__ex2g4s.j();
      var tmp;
      if (element.s10_1.equals(Category_DELIVERABLE_getInstance())) {
        // Inline function 'kotlin.text.isNotBlank' call
        var this_0 = element.t10_1;
        tmp = !isBlank(this_0);
      } else {
        tmp = false;
      }
      if (tmp) {
        destination.f(element);
      }
    }
    var all = destination;
    // Inline function 'kotlin.collections.filter' call
    // Inline function 'kotlin.collections.filterTo' call
    var destination_0 = ArrayList_init_$Create$();
    var _iterator__ex2g4s_0 = all.h();
    while (_iterator__ex2g4s_0.i()) {
      var element_0 = _iterator__ex2g4s_0.j();
      if (element_0.u10_1.equals(Status_CONFIRMED_getInstance())) {
        destination_0.f(element_0);
      }
    }
    // Inline function 'kotlin.collections.map' call
    // Inline function 'kotlin.collections.mapTo' call
    var destination_1 = ArrayList_init_$Create$_0(collectionSizeOrDefault(destination_0, 10));
    var _iterator__ex2g4s_1 = destination_0.h();
    while (_iterator__ex2g4s_1.i()) {
      var item = _iterator__ex2g4s_1.j();
      var tmp$ret$7 = item.t10_1;
      destination_1.f(tmp$ret$7);
    }
    var done = destination_1;
    return all.q() || done.k() < all.k() ? plus(done, 'To be confirmed') : done;
  }
  function itemSummary(items) {
    _init_properties_Logic_kt__371fcc();
    var tmp$ret$0;
    $l$block: {
      // Inline function 'kotlin.collections.count' call
      var tmp;
      if (isInterface(items, Collection)) {
        tmp = items.q();
      } else {
        tmp = false;
      }
      if (tmp) {
        tmp$ret$0 = 0;
        break $l$block;
      }
      var count = 0;
      var _iterator__ex2g4s = items.h();
      while (_iterator__ex2g4s.i()) {
        var element = _iterator__ex2g4s.j();
        if (element.u10_1.equals(Status_CONFIRMED_getInstance())) {
          count = count + 1 | 0;
          checkCountOverflow(count);
        }
      }
      tmp$ret$0 = count;
    }
    var tmp_0 = '' + tmp$ret$0 + ' confirmed, ';
    var tmp$ret$2;
    $l$block_0: {
      // Inline function 'kotlin.collections.count' call
      var tmp_1;
      if (isInterface(items, Collection)) {
        tmp_1 = items.q();
      } else {
        tmp_1 = false;
      }
      if (tmp_1) {
        tmp$ret$2 = 0;
        break $l$block_0;
      }
      var count_0 = 0;
      var _iterator__ex2g4s_0 = items.h();
      while (_iterator__ex2g4s_0.i()) {
        var element_0 = _iterator__ex2g4s_0.j();
        if (element_0.u10_1.equals(Status_UNCLEAR_getInstance())) {
          count_0 = count_0 + 1 | 0;
          checkCountOverflow(count_0);
        }
      }
      tmp$ret$2 = count_0;
    }
    var tmp_2 = '' + tmp$ret$2 + ' unclear, ';
    var tmp$ret$4;
    $l$block_1: {
      // Inline function 'kotlin.collections.count' call
      var tmp_3;
      if (isInterface(items, Collection)) {
        tmp_3 = items.q();
      } else {
        tmp_3 = false;
      }
      if (tmp_3) {
        tmp$ret$4 = 0;
        break $l$block_1;
      }
      var count_1 = 0;
      var _iterator__ex2g4s_1 = items.h();
      while (_iterator__ex2g4s_1.i()) {
        var element_1 = _iterator__ex2g4s_1.j();
        if (element_1.u10_1.equals(Status_MISSING_getInstance())) {
          count_1 = count_1 + 1 | 0;
          checkCountOverflow(count_1);
        }
      }
      tmp$ret$4 = count_1;
    }
    return tmp_0 + tmp_2 + ('' + tmp$ret$4 + ' missing');
  }
  function buildBrief$lambda($items) {
    return function (c) {
      // Inline function 'kotlin.collections.filter' call
      var tmp0 = $items;
      // Inline function 'kotlin.collections.filterTo' call
      var destination = ArrayList_init_$Create$();
      var _iterator__ex2g4s = tmp0.h();
      while (_iterator__ex2g4s.i()) {
        var element = _iterator__ex2g4s.j();
        var tmp;
        if (element.s10_1.equals(c)) {
          // Inline function 'kotlin.text.isNotBlank' call
          var this_0 = element.t10_1;
          tmp = !isBlank(this_0);
        } else {
          tmp = false;
        }
        if (tmp) {
          destination.f(element);
        }
      }
      var all = destination;
      // Inline function 'kotlin.collections.filter' call
      // Inline function 'kotlin.collections.filterTo' call
      var destination_0 = ArrayList_init_$Create$();
      var _iterator__ex2g4s_0 = all.h();
      while (_iterator__ex2g4s_0.i()) {
        var element_0 = _iterator__ex2g4s_0.j();
        if (element_0.u10_1.equals(Status_CONFIRMED_getInstance())) {
          destination_0.f(element_0);
        }
      }
      // Inline function 'kotlin.collections.map' call
      // Inline function 'kotlin.collections.mapTo' call
      var destination_1 = ArrayList_init_$Create$_0(collectionSizeOrDefault(destination_0, 10));
      var _iterator__ex2g4s_1 = destination_0.h();
      while (_iterator__ex2g4s_1.i()) {
        var item = _iterator__ex2g4s_1.j();
        var tmp$ret$7 = '- ' + item.t10_1 + (item.w10_1 ? ' (Confirmed by you)' : '');
        destination_1.f(tmp$ret$7);
      }
      var lines = destination_1;
      var tmp_0;
      if (all.q()) {
        tmp_0 = true;
      } else {
        var tmp$ret$10;
        $l$block_0: {
          // Inline function 'kotlin.collections.any' call
          var tmp_1;
          if (isInterface(all, Collection)) {
            tmp_1 = all.q();
          } else {
            tmp_1 = false;
          }
          if (tmp_1) {
            tmp$ret$10 = false;
            break $l$block_0;
          }
          var _iterator__ex2g4s_2 = all.h();
          while (_iterator__ex2g4s_2.i()) {
            var element_1 = _iterator__ex2g4s_2.j();
            if (!element_1.u10_1.equals(Status_CONFIRMED_getInstance())) {
              tmp$ret$10 = true;
              break $l$block_0;
            }
          }
          tmp$ret$10 = false;
        }
        tmp_0 = tmp$ret$10;
      }
      var open = tmp_0;
      return c.a11_1 + '\n' + joinToString(plus_0(lines, open ? listOf('- To be confirmed') : emptyList()), '\n');
    };
  }
  var properties_initialized_Logic_kt_fso30u;
  function _init_properties_Logic_kt__371fcc() {
    if (!properties_initialized_Logic_kt_fso30u) {
      properties_initialized_Logic_kt_fso30u = true;
      marks = '"\u201C\u201D\u201E\xAB\xBB\u2018\u2019\u201A`\xB4';
      vague = Regex_init_$Create$('\\b(modern|simple|quickly|quick|asap|soon|nice|clean|easy|fast|professional|user[- ]friendly|as soon as possible)\\b');
      deadlineVague = Regex_init_$Create$_0('\\b(quickly|quick|asap|soon|as soon as possible)\\b', RegexOption_IGNORE_CASE_getInstance());
      standaloneDeadlineVague = Regex_init_$Create$('^(quickly|quick|asap|soon|as soon as possible)[.!?]*$');
      modern = Regex_init_$Create$_0('\\bmodern\\b', RegexOption_IGNORE_CASE_getInstance());
      pageCount = Regex_init_$Create$('\\b(?:\\d+|one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|thirteen|fourteen|fifteen|sixteen|seventeen|eighteen|nineteen|twenty)\\s*[- ]?\\s*pages?\\b');
    }
  }
  function Item$Companion$$childSerializers$_anonymous__5t04d3() {
    return Companion_getInstance_0().c11();
  }
  function Item$Companion$$childSerializers$_anonymous__5t04d3_0() {
    return Companion_getInstance_1().c11();
  }
  function Item$Companion$$childSerializers$_anonymous__5t04d3_1() {
    return Companion_getInstance_6().c11();
  }
  function Companion() {
    Companion_instance = this;
    var tmp = this;
    var tmp_0 = LazyThreadSafetyMode_PUBLICATION_getInstance();
    var tmp_1 = lazy(tmp_0, Item$Companion$$childSerializers$_anonymous__5t04d3);
    var tmp_2 = LazyThreadSafetyMode_PUBLICATION_getInstance();
    var tmp_3 = lazy(tmp_2, Item$Companion$$childSerializers$_anonymous__5t04d3_0);
    var tmp_4 = LazyThreadSafetyMode_PUBLICATION_getInstance();
    // Inline function 'kotlin.arrayOf' call
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    tmp.f11_1 = [null, tmp_1, null, tmp_3, null, null, lazy(tmp_4, Item$Companion$$childSerializers$_anonymous__5t04d3_1)];
  }
  var Companion_instance;
  function Companion_getInstance() {
    if (Companion_instance == null)
      new Companion();
    return Companion_instance;
  }
  function $serializer() {
    $serializer_instance = this;
    var tmp0_serialDesc = new PluginGeneratedSerialDescriptor('Item', this, 7);
    tmp0_serialDesc.mr('id', true);
    tmp0_serialDesc.mr('category', false);
    tmp0_serialDesc.mr('text', false);
    tmp0_serialDesc.mr('status', false);
    tmp0_serialDesc.mr('quote', true);
    tmp0_serialDesc.mr('byUser', true);
    tmp0_serialDesc.mr('decision', true);
    this.g11_1 = tmp0_serialDesc;
  }
  protoOf($serializer).h11 = function (encoder, value) {
    var tmp0_desc = this.g11_1;
    var tmp1_output = encoder.zj(tmp0_desc);
    var tmp2_cached = Companion_getInstance().f11_1;
    if (tmp1_output.tl(tmp0_desc, 0) ? true : !(value.r10_1 === '')) {
      tmp1_output.nl(tmp0_desc, 0, value.r10_1);
    }
    tmp1_output.pl(tmp0_desc, 1, tmp2_cached[1].n1(), value.s10_1);
    tmp1_output.nl(tmp0_desc, 2, value.t10_1);
    tmp1_output.pl(tmp0_desc, 3, tmp2_cached[3].n1(), value.u10_1);
    if (tmp1_output.tl(tmp0_desc, 4) ? true : !(value.v10_1 === '')) {
      tmp1_output.nl(tmp0_desc, 4, value.v10_1);
    }
    if (tmp1_output.tl(tmp0_desc, 5) ? true : !(value.w10_1 === false)) {
      tmp1_output.fl(tmp0_desc, 5, value.w10_1);
    }
    if (tmp1_output.tl(tmp0_desc, 6) ? true : !value.x10_1.equals(Companion_getInstance_6().i11(value.s10_1))) {
      tmp1_output.pl(tmp0_desc, 6, tmp2_cached[6].n1(), value.x10_1);
    }
    tmp1_output.ak(tmp0_desc);
  };
  protoOf($serializer).zg = function (encoder, value) {
    return this.h11(encoder, value instanceof Item ? value : THROW_CCE());
  };
  protoOf($serializer).ah = function (decoder) {
    var tmp0_desc = this.g11_1;
    var tmp1_flag = true;
    var tmp2_index = 0;
    var tmp3_bitMask0 = 0;
    var tmp4_local0 = null;
    var tmp5_local1 = null;
    var tmp6_local2 = null;
    var tmp7_local3 = null;
    var tmp8_local4 = null;
    var tmp9_local5 = false;
    var tmp10_local6 = null;
    var tmp11_input = decoder.zj(tmp0_desc);
    var tmp12_cached = Companion_getInstance().f11_1;
    if (tmp11_input.ok()) {
      tmp4_local0 = tmp11_input.jk(tmp0_desc, 0);
      tmp3_bitMask0 = tmp3_bitMask0 | 1;
      tmp5_local1 = tmp11_input.lk(tmp0_desc, 1, tmp12_cached[1].n1(), tmp5_local1);
      tmp3_bitMask0 = tmp3_bitMask0 | 2;
      tmp6_local2 = tmp11_input.jk(tmp0_desc, 2);
      tmp3_bitMask0 = tmp3_bitMask0 | 4;
      tmp7_local3 = tmp11_input.lk(tmp0_desc, 3, tmp12_cached[3].n1(), tmp7_local3);
      tmp3_bitMask0 = tmp3_bitMask0 | 8;
      tmp8_local4 = tmp11_input.jk(tmp0_desc, 4);
      tmp3_bitMask0 = tmp3_bitMask0 | 16;
      tmp9_local5 = tmp11_input.bk(tmp0_desc, 5);
      tmp3_bitMask0 = tmp3_bitMask0 | 32;
      tmp10_local6 = tmp11_input.lk(tmp0_desc, 6, tmp12_cached[6].n1(), tmp10_local6);
      tmp3_bitMask0 = tmp3_bitMask0 | 64;
    } else
      while (tmp1_flag) {
        tmp2_index = tmp11_input.pk(tmp0_desc);
        switch (tmp2_index) {
          case -1:
            tmp1_flag = false;
            break;
          case 0:
            tmp4_local0 = tmp11_input.jk(tmp0_desc, 0);
            tmp3_bitMask0 = tmp3_bitMask0 | 1;
            break;
          case 1:
            tmp5_local1 = tmp11_input.lk(tmp0_desc, 1, tmp12_cached[1].n1(), tmp5_local1);
            tmp3_bitMask0 = tmp3_bitMask0 | 2;
            break;
          case 2:
            tmp6_local2 = tmp11_input.jk(tmp0_desc, 2);
            tmp3_bitMask0 = tmp3_bitMask0 | 4;
            break;
          case 3:
            tmp7_local3 = tmp11_input.lk(tmp0_desc, 3, tmp12_cached[3].n1(), tmp7_local3);
            tmp3_bitMask0 = tmp3_bitMask0 | 8;
            break;
          case 4:
            tmp8_local4 = tmp11_input.jk(tmp0_desc, 4);
            tmp3_bitMask0 = tmp3_bitMask0 | 16;
            break;
          case 5:
            tmp9_local5 = tmp11_input.bk(tmp0_desc, 5);
            tmp3_bitMask0 = tmp3_bitMask0 | 32;
            break;
          case 6:
            tmp10_local6 = tmp11_input.lk(tmp0_desc, 6, tmp12_cached[6].n1(), tmp10_local6);
            tmp3_bitMask0 = tmp3_bitMask0 | 64;
            break;
          default:
            throw UnknownFieldException_init_$Create$(tmp2_index);
        }
      }
    tmp11_input.ak(tmp0_desc);
    return Item_init_$Create$(tmp3_bitMask0, tmp4_local0, tmp5_local1, tmp6_local2, tmp7_local3, tmp8_local4, tmp9_local5, tmp10_local6, null);
  };
  protoOf($serializer).yg = function () {
    return this.g11_1;
  };
  protoOf($serializer).bs = function () {
    var tmp0_cached = Companion_getInstance().f11_1;
    // Inline function 'kotlin.arrayOf' call
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    return [StringSerializer_getInstance(), tmp0_cached[1].n1(), StringSerializer_getInstance(), tmp0_cached[3].n1(), StringSerializer_getInstance(), BooleanSerializer_getInstance(), tmp0_cached[6].n1()];
  };
  var $serializer_instance;
  function $serializer_getInstance() {
    if ($serializer_instance == null)
      new $serializer();
    return $serializer_instance;
  }
  function Item_init_$Init$(seen0, id, category, text, status, quote, byUser, decision, serializationConstructorMarker, $this) {
    if (!(14 === (14 & seen0))) {
      throwMissingFieldException(seen0, 14, $serializer_getInstance().g11_1);
    }
    if (0 === (seen0 & 1))
      $this.r10_1 = '';
    else
      $this.r10_1 = id;
    $this.s10_1 = category;
    $this.t10_1 = text;
    $this.u10_1 = status;
    if (0 === (seen0 & 16))
      $this.v10_1 = '';
    else
      $this.v10_1 = quote;
    if (0 === (seen0 & 32))
      $this.w10_1 = false;
    else
      $this.w10_1 = byUser;
    if (0 === (seen0 & 64))
      $this.x10_1 = Companion_getInstance_6().i11($this.s10_1);
    else
      $this.x10_1 = decision;
    return $this;
  }
  function Item_init_$Create$(seen0, id, category, text, status, quote, byUser, decision, serializationConstructorMarker) {
    return Item_init_$Init$(seen0, id, category, text, status, quote, byUser, decision, serializationConstructorMarker, objectCreate(protoOf(Item)));
  }
  function Item(id, category, text, status, quote, byUser, decision) {
    Companion_getInstance();
    id = id === VOID ? '' : id;
    quote = quote === VOID ? '' : quote;
    byUser = byUser === VOID ? false : byUser;
    decision = decision === VOID ? Companion_getInstance_6().i11(category) : decision;
    this.r10_1 = id;
    this.s10_1 = category;
    this.t10_1 = text;
    this.u10_1 = status;
    this.v10_1 = quote;
    this.w10_1 = byUser;
    this.x10_1 = decision;
  }
  protoOf(Item).j11 = function (id, category, text, status, quote, byUser, decision) {
    return new Item(id, category, text, status, quote, byUser, decision);
  };
  protoOf(Item).k11 = function (id, category, text, status, quote, byUser, decision, $super) {
    id = id === VOID ? this.r10_1 : id;
    category = category === VOID ? this.s10_1 : category;
    text = text === VOID ? this.t10_1 : text;
    status = status === VOID ? this.u10_1 : status;
    quote = quote === VOID ? this.v10_1 : quote;
    byUser = byUser === VOID ? this.w10_1 : byUser;
    decision = decision === VOID ? this.x10_1 : decision;
    return $super === VOID ? this.j11(id, category, text, status, quote, byUser, decision) : $super.j11.call(this, id, category, text, status, quote, byUser, decision);
  };
  protoOf(Item).toString = function () {
    return 'Item(id=' + this.r10_1 + ', category=' + this.s10_1.toString() + ', text=' + this.t10_1 + ', status=' + this.u10_1.toString() + ', quote=' + this.v10_1 + ', byUser=' + this.w10_1 + ', decision=' + this.x10_1.toString() + ')';
  };
  protoOf(Item).hashCode = function () {
    var result = getStringHashCode(this.r10_1);
    result = imul(result, 31) + this.s10_1.hashCode() | 0;
    result = imul(result, 31) + getStringHashCode(this.t10_1) | 0;
    result = imul(result, 31) + this.u10_1.hashCode() | 0;
    result = imul(result, 31) + getStringHashCode(this.v10_1) | 0;
    result = imul(result, 31) + getBooleanHashCode(this.w10_1) | 0;
    result = imul(result, 31) + this.x10_1.hashCode() | 0;
    return result;
  };
  protoOf(Item).equals = function (other) {
    if (this === other)
      return true;
    if (!(other instanceof Item))
      return false;
    if (!(this.r10_1 === other.r10_1))
      return false;
    if (!this.s10_1.equals(other.s10_1))
      return false;
    if (!(this.t10_1 === other.t10_1))
      return false;
    if (!this.u10_1.equals(other.u10_1))
      return false;
    if (!(this.v10_1 === other.v10_1))
      return false;
    if (!(this.w10_1 === other.w10_1))
      return false;
    if (!this.x10_1.equals(other.x10_1))
      return false;
    return true;
  };
  function _get_$cachedSerializer__te6jhj($this) {
    return $this.b11_1.n1();
  }
  function Category$Companion$_anonymous__i5239t() {
    return createSimpleEnumSerializer('Category', values());
  }
  var Category_DELIVERABLE_instance;
  var Category_FEATURE_instance;
  var Category_CONSTRAINT_instance;
  var Category_DATE_instance;
  var Category_RESPONSIBILITY_instance;
  var Category_CONTENT_instance;
  var Category_DONE_instance;
  function values() {
    return [Category_DELIVERABLE_getInstance(), Category_FEATURE_getInstance(), Category_CONSTRAINT_getInstance(), Category_DATE_getInstance(), Category_RESPONSIBILITY_getInstance(), Category_CONTENT_getInstance(), Category_DONE_getInstance()];
  }
  function get_entries() {
    if ($ENTRIES == null)
      $ENTRIES = enumEntries(values());
    return $ENTRIES;
  }
  function Companion_0() {
    Companion_instance_0 = this;
    var tmp = this;
    var tmp_0 = LazyThreadSafetyMode_PUBLICATION_getInstance();
    tmp.b11_1 = lazy(tmp_0, Category$Companion$_anonymous__i5239t);
  }
  protoOf(Companion_0).c11 = function () {
    return _get_$cachedSerializer__te6jhj(this);
  };
  protoOf(Companion_0).os = function (typeParamsSerializers) {
    return this.c11();
  };
  var Companion_instance_0;
  function Companion_getInstance_0() {
    Category_initEntries();
    if (Companion_instance_0 == null)
      new Companion_0();
    return Companion_instance_0;
  }
  var Category_entriesInitialized;
  function Category_initEntries() {
    if (Category_entriesInitialized)
      return Unit_instance;
    Category_entriesInitialized = true;
    Category_DELIVERABLE_instance = new Category('DELIVERABLE', 0, 'Deliverables');
    Category_FEATURE_instance = new Category('FEATURE', 1, 'Features');
    Category_CONSTRAINT_instance = new Category('CONSTRAINT', 2, 'Constraints');
    Category_DATE_instance = new Category('DATE', 3, 'Dates');
    Category_RESPONSIBILITY_instance = new Category('RESPONSIBILITY', 4, 'Responsibilities');
    Category_CONTENT_instance = new Category('CONTENT', 5, 'Content');
    Category_DONE_instance = new Category('DONE', 6, 'Definition of done');
    Companion_getInstance_0();
  }
  var $ENTRIES;
  function Category(name, ordinal, title) {
    Enum.call(this, name, ordinal);
    this.a11_1 = title;
  }
  function _get_$cachedSerializer__te6jhj_0($this) {
    return $this.d11_1.n1();
  }
  function Status$Companion$_anonymous__179rfh() {
    return createSimpleEnumSerializer('Status', values_0());
  }
  var Status_CONFIRMED_instance;
  var Status_UNCLEAR_instance;
  var Status_MISSING_instance;
  function values_0() {
    return [Status_CONFIRMED_getInstance(), Status_UNCLEAR_getInstance(), Status_MISSING_getInstance()];
  }
  function valueOf(value) {
    switch (value) {
      case 'CONFIRMED':
        return Status_CONFIRMED_getInstance();
      case 'UNCLEAR':
        return Status_UNCLEAR_getInstance();
      case 'MISSING':
        return Status_MISSING_getInstance();
      default:
        Status_initEntries();
        THROW_IAE('No enum constant Status.' + value);
        break;
    }
  }
  function get_entries_0() {
    if ($ENTRIES_0 == null)
      $ENTRIES_0 = enumEntries(values_0());
    return $ENTRIES_0;
  }
  function Companion_1() {
    Companion_instance_1 = this;
    var tmp = this;
    var tmp_0 = LazyThreadSafetyMode_PUBLICATION_getInstance();
    tmp.d11_1 = lazy(tmp_0, Status$Companion$_anonymous__179rfh);
  }
  protoOf(Companion_1).c11 = function () {
    return _get_$cachedSerializer__te6jhj_0(this);
  };
  protoOf(Companion_1).os = function (typeParamsSerializers) {
    return this.c11();
  };
  var Companion_instance_1;
  function Companion_getInstance_1() {
    Status_initEntries();
    if (Companion_instance_1 == null)
      new Companion_1();
    return Companion_instance_1;
  }
  var Status_entriesInitialized;
  function Status_initEntries() {
    if (Status_entriesInitialized)
      return Unit_instance;
    Status_entriesInitialized = true;
    Status_CONFIRMED_instance = new Status('CONFIRMED', 0);
    Status_UNCLEAR_instance = new Status('UNCLEAR', 1);
    Status_MISSING_instance = new Status('MISSING', 2);
    Companion_getInstance_1();
  }
  var $ENTRIES_0;
  function Status(name, ordinal) {
    Enum.call(this, name, ordinal);
  }
  function Companion_2() {
  }
  var Companion_instance_2;
  function Companion_getInstance_2() {
    return Companion_instance_2;
  }
  function $serializer_0() {
    $serializer_instance_0 = this;
    var tmp0_serialDesc = new PluginGeneratedSerialDescriptor('AnalyseRequest', this, 1);
    tmp0_serialDesc.mr('request', false);
    this.l11_1 = tmp0_serialDesc;
  }
  protoOf($serializer_0).m11 = function (encoder, value) {
    var tmp0_desc = this.l11_1;
    var tmp1_output = encoder.zj(tmp0_desc);
    tmp1_output.nl(tmp0_desc, 0, value.n11_1);
    tmp1_output.ak(tmp0_desc);
  };
  protoOf($serializer_0).zg = function (encoder, value) {
    return this.m11(encoder, value instanceof AnalyseRequest ? value : THROW_CCE());
  };
  protoOf($serializer_0).ah = function (decoder) {
    var tmp0_desc = this.l11_1;
    var tmp1_flag = true;
    var tmp2_index = 0;
    var tmp3_bitMask0 = 0;
    var tmp4_local0 = null;
    var tmp5_input = decoder.zj(tmp0_desc);
    if (tmp5_input.ok()) {
      tmp4_local0 = tmp5_input.jk(tmp0_desc, 0);
      tmp3_bitMask0 = tmp3_bitMask0 | 1;
    } else
      while (tmp1_flag) {
        tmp2_index = tmp5_input.pk(tmp0_desc);
        switch (tmp2_index) {
          case -1:
            tmp1_flag = false;
            break;
          case 0:
            tmp4_local0 = tmp5_input.jk(tmp0_desc, 0);
            tmp3_bitMask0 = tmp3_bitMask0 | 1;
            break;
          default:
            throw UnknownFieldException_init_$Create$(tmp2_index);
        }
      }
    tmp5_input.ak(tmp0_desc);
    return AnalyseRequest_init_$Create$(tmp3_bitMask0, tmp4_local0, null);
  };
  protoOf($serializer_0).yg = function () {
    return this.l11_1;
  };
  protoOf($serializer_0).bs = function () {
    // Inline function 'kotlin.arrayOf' call
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    return [StringSerializer_getInstance()];
  };
  var $serializer_instance_0;
  function $serializer_getInstance_0() {
    if ($serializer_instance_0 == null)
      new $serializer_0();
    return $serializer_instance_0;
  }
  function AnalyseRequest_init_$Init$(seen0, request, serializationConstructorMarker, $this) {
    if (!(1 === (1 & seen0))) {
      throwMissingFieldException(seen0, 1, $serializer_getInstance_0().l11_1);
    }
    $this.n11_1 = request;
    return $this;
  }
  function AnalyseRequest_init_$Create$(seen0, request, serializationConstructorMarker) {
    return AnalyseRequest_init_$Init$(seen0, request, serializationConstructorMarker, objectCreate(protoOf(AnalyseRequest)));
  }
  function AnalyseRequest(request) {
    this.n11_1 = request;
  }
  protoOf(AnalyseRequest).toString = function () {
    return 'AnalyseRequest(request=' + this.n11_1 + ')';
  };
  protoOf(AnalyseRequest).hashCode = function () {
    return getStringHashCode(this.n11_1);
  };
  protoOf(AnalyseRequest).equals = function (other) {
    if (this === other)
      return true;
    if (!(other instanceof AnalyseRequest))
      return false;
    if (!(this.n11_1 === other.n11_1))
      return false;
    return true;
  };
  function Review$Companion$$childSerializers$_anonymous__gva7n2() {
    return new ArrayListSerializer($serializer_getInstance());
  }
  function Review$Companion$$childSerializers$_anonymous__gva7n2_0() {
    return new ArrayListSerializer($serializer_getInstance_2());
  }
  function Companion_3() {
    Companion_instance_3 = this;
    var tmp = this;
    var tmp_0 = LazyThreadSafetyMode_PUBLICATION_getInstance();
    var tmp_1 = lazy(tmp_0, Review$Companion$$childSerializers$_anonymous__gva7n2);
    var tmp_2 = LazyThreadSafetyMode_PUBLICATION_getInstance();
    // Inline function 'kotlin.arrayOf' call
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    tmp.o11_1 = [null, tmp_1, lazy(tmp_2, Review$Companion$$childSerializers$_anonymous__gva7n2_0)];
  }
  var Companion_instance_3;
  function Companion_getInstance_3() {
    if (Companion_instance_3 == null)
      new Companion_3();
    return Companion_instance_3;
  }
  function $serializer_1() {
    $serializer_instance_1 = this;
    var tmp0_serialDesc = new PluginGeneratedSerialDescriptor('Review', this, 3);
    tmp0_serialDesc.mr('isProject', false);
    tmp0_serialDesc.mr('items', true);
    tmp0_serialDesc.mr('questions', true);
    this.p11_1 = tmp0_serialDesc;
  }
  protoOf($serializer_1).q11 = function (encoder, value) {
    var tmp0_desc = this.p11_1;
    var tmp1_output = encoder.zj(tmp0_desc);
    var tmp2_cached = Companion_getInstance_3().o11_1;
    tmp1_output.fl(tmp0_desc, 0, value.r11_1);
    if (tmp1_output.tl(tmp0_desc, 1) ? true : !equals(value.s11_1, emptyList())) {
      tmp1_output.pl(tmp0_desc, 1, tmp2_cached[1].n1(), value.s11_1);
    }
    if (tmp1_output.tl(tmp0_desc, 2) ? true : !equals(value.t11_1, emptyList())) {
      tmp1_output.pl(tmp0_desc, 2, tmp2_cached[2].n1(), value.t11_1);
    }
    tmp1_output.ak(tmp0_desc);
  };
  protoOf($serializer_1).zg = function (encoder, value) {
    return this.q11(encoder, value instanceof Review ? value : THROW_CCE());
  };
  protoOf($serializer_1).ah = function (decoder) {
    var tmp0_desc = this.p11_1;
    var tmp1_flag = true;
    var tmp2_index = 0;
    var tmp3_bitMask0 = 0;
    var tmp4_local0 = false;
    var tmp5_local1 = null;
    var tmp6_local2 = null;
    var tmp7_input = decoder.zj(tmp0_desc);
    var tmp8_cached = Companion_getInstance_3().o11_1;
    if (tmp7_input.ok()) {
      tmp4_local0 = tmp7_input.bk(tmp0_desc, 0);
      tmp3_bitMask0 = tmp3_bitMask0 | 1;
      tmp5_local1 = tmp7_input.lk(tmp0_desc, 1, tmp8_cached[1].n1(), tmp5_local1);
      tmp3_bitMask0 = tmp3_bitMask0 | 2;
      tmp6_local2 = tmp7_input.lk(tmp0_desc, 2, tmp8_cached[2].n1(), tmp6_local2);
      tmp3_bitMask0 = tmp3_bitMask0 | 4;
    } else
      while (tmp1_flag) {
        tmp2_index = tmp7_input.pk(tmp0_desc);
        switch (tmp2_index) {
          case -1:
            tmp1_flag = false;
            break;
          case 0:
            tmp4_local0 = tmp7_input.bk(tmp0_desc, 0);
            tmp3_bitMask0 = tmp3_bitMask0 | 1;
            break;
          case 1:
            tmp5_local1 = tmp7_input.lk(tmp0_desc, 1, tmp8_cached[1].n1(), tmp5_local1);
            tmp3_bitMask0 = tmp3_bitMask0 | 2;
            break;
          case 2:
            tmp6_local2 = tmp7_input.lk(tmp0_desc, 2, tmp8_cached[2].n1(), tmp6_local2);
            tmp3_bitMask0 = tmp3_bitMask0 | 4;
            break;
          default:
            throw UnknownFieldException_init_$Create$(tmp2_index);
        }
      }
    tmp7_input.ak(tmp0_desc);
    return Review_init_$Create$(tmp3_bitMask0, tmp4_local0, tmp5_local1, tmp6_local2, null);
  };
  protoOf($serializer_1).yg = function () {
    return this.p11_1;
  };
  protoOf($serializer_1).bs = function () {
    var tmp0_cached = Companion_getInstance_3().o11_1;
    // Inline function 'kotlin.arrayOf' call
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    return [BooleanSerializer_getInstance(), tmp0_cached[1].n1(), tmp0_cached[2].n1()];
  };
  var $serializer_instance_1;
  function $serializer_getInstance_1() {
    if ($serializer_instance_1 == null)
      new $serializer_1();
    return $serializer_instance_1;
  }
  function Review_init_$Init$(seen0, isProject, items, questions, serializationConstructorMarker, $this) {
    if (!(1 === (1 & seen0))) {
      throwMissingFieldException(seen0, 1, $serializer_getInstance_1().p11_1);
    }
    $this.r11_1 = isProject;
    if (0 === (seen0 & 2))
      $this.s11_1 = emptyList();
    else
      $this.s11_1 = items;
    if (0 === (seen0 & 4))
      $this.t11_1 = emptyList();
    else
      $this.t11_1 = questions;
    return $this;
  }
  function Review_init_$Create$(seen0, isProject, items, questions, serializationConstructorMarker) {
    return Review_init_$Init$(seen0, isProject, items, questions, serializationConstructorMarker, objectCreate(protoOf(Review)));
  }
  function Review(isProject, items, questions) {
    Companion_getInstance_3();
    items = items === VOID ? emptyList() : items;
    questions = questions === VOID ? emptyList() : questions;
    this.r11_1 = isProject;
    this.s11_1 = items;
    this.t11_1 = questions;
  }
  protoOf(Review).toString = function () {
    return 'Review(isProject=' + this.r11_1 + ', items=' + toString(this.s11_1) + ', questions=' + toString(this.t11_1) + ')';
  };
  protoOf(Review).hashCode = function () {
    var result = getBooleanHashCode(this.r11_1);
    result = imul(result, 31) + hashCode(this.s11_1) | 0;
    result = imul(result, 31) + hashCode(this.t11_1) | 0;
    return result;
  };
  protoOf(Review).equals = function (other) {
    if (this === other)
      return true;
    if (!(other instanceof Review))
      return false;
    if (!(this.r11_1 === other.r11_1))
      return false;
    if (!equals(this.s11_1, other.s11_1))
      return false;
    if (!equals(this.t11_1, other.t11_1))
      return false;
    return true;
  };
  function DecisionQuestion$Companion$$childSerializers$_anonymous__ew2zpk() {
    return Companion_getInstance_6().c11();
  }
  function Companion_4() {
    Companion_instance_4 = this;
    var tmp = this;
    var tmp_0 = LazyThreadSafetyMode_PUBLICATION_getInstance();
    // Inline function 'kotlin.arrayOf' call
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    tmp.u11_1 = [lazy(tmp_0, DecisionQuestion$Companion$$childSerializers$_anonymous__ew2zpk), null];
  }
  var Companion_instance_4;
  function Companion_getInstance_4() {
    if (Companion_instance_4 == null)
      new Companion_4();
    return Companion_instance_4;
  }
  function $serializer_2() {
    $serializer_instance_2 = this;
    var tmp0_serialDesc = new PluginGeneratedSerialDescriptor('DecisionQuestion', this, 2);
    tmp0_serialDesc.mr('decision', false);
    tmp0_serialDesc.mr('text', false);
    this.v11_1 = tmp0_serialDesc;
  }
  protoOf($serializer_2).w11 = function (encoder, value) {
    var tmp0_desc = this.v11_1;
    var tmp1_output = encoder.zj(tmp0_desc);
    var tmp2_cached = Companion_getInstance_4().u11_1;
    tmp1_output.pl(tmp0_desc, 0, tmp2_cached[0].n1(), value.x11_1);
    tmp1_output.nl(tmp0_desc, 1, value.y11_1);
    tmp1_output.ak(tmp0_desc);
  };
  protoOf($serializer_2).zg = function (encoder, value) {
    return this.w11(encoder, value instanceof DecisionQuestion ? value : THROW_CCE());
  };
  protoOf($serializer_2).ah = function (decoder) {
    var tmp0_desc = this.v11_1;
    var tmp1_flag = true;
    var tmp2_index = 0;
    var tmp3_bitMask0 = 0;
    var tmp4_local0 = null;
    var tmp5_local1 = null;
    var tmp6_input = decoder.zj(tmp0_desc);
    var tmp7_cached = Companion_getInstance_4().u11_1;
    if (tmp6_input.ok()) {
      tmp4_local0 = tmp6_input.lk(tmp0_desc, 0, tmp7_cached[0].n1(), tmp4_local0);
      tmp3_bitMask0 = tmp3_bitMask0 | 1;
      tmp5_local1 = tmp6_input.jk(tmp0_desc, 1);
      tmp3_bitMask0 = tmp3_bitMask0 | 2;
    } else
      while (tmp1_flag) {
        tmp2_index = tmp6_input.pk(tmp0_desc);
        switch (tmp2_index) {
          case -1:
            tmp1_flag = false;
            break;
          case 0:
            tmp4_local0 = tmp6_input.lk(tmp0_desc, 0, tmp7_cached[0].n1(), tmp4_local0);
            tmp3_bitMask0 = tmp3_bitMask0 | 1;
            break;
          case 1:
            tmp5_local1 = tmp6_input.jk(tmp0_desc, 1);
            tmp3_bitMask0 = tmp3_bitMask0 | 2;
            break;
          default:
            throw UnknownFieldException_init_$Create$(tmp2_index);
        }
      }
    tmp6_input.ak(tmp0_desc);
    return DecisionQuestion_init_$Create$(tmp3_bitMask0, tmp4_local0, tmp5_local1, null);
  };
  protoOf($serializer_2).yg = function () {
    return this.v11_1;
  };
  protoOf($serializer_2).bs = function () {
    // Inline function 'kotlin.arrayOf' call
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    return [Companion_getInstance_4().u11_1[0].n1(), StringSerializer_getInstance()];
  };
  var $serializer_instance_2;
  function $serializer_getInstance_2() {
    if ($serializer_instance_2 == null)
      new $serializer_2();
    return $serializer_instance_2;
  }
  function DecisionQuestion_init_$Init$(seen0, decision, text, serializationConstructorMarker, $this) {
    if (!(3 === (3 & seen0))) {
      throwMissingFieldException(seen0, 3, $serializer_getInstance_2().v11_1);
    }
    $this.x11_1 = decision;
    $this.y11_1 = text;
    return $this;
  }
  function DecisionQuestion_init_$Create$(seen0, decision, text, serializationConstructorMarker) {
    return DecisionQuestion_init_$Init$(seen0, decision, text, serializationConstructorMarker, objectCreate(protoOf(DecisionQuestion)));
  }
  function DecisionQuestion() {
  }
  protoOf(DecisionQuestion).toString = function () {
    return 'DecisionQuestion(decision=' + this.x11_1.toString() + ', text=' + this.y11_1 + ')';
  };
  protoOf(DecisionQuestion).hashCode = function () {
    var result = this.x11_1.hashCode();
    result = imul(result, 31) + getStringHashCode(this.y11_1) | 0;
    return result;
  };
  protoOf(DecisionQuestion).equals = function (other) {
    if (this === other)
      return true;
    if (!(other instanceof DecisionQuestion))
      return false;
    if (!this.x11_1.equals(other.x11_1))
      return false;
    if (!(this.y11_1 === other.y11_1))
      return false;
    return true;
  };
  function Companion_5() {
  }
  var Companion_instance_5;
  function Companion_getInstance_5() {
    return Companion_instance_5;
  }
  function $serializer_3() {
    $serializer_instance_3 = this;
    var tmp0_serialDesc = new PluginGeneratedSerialDescriptor('ApiError', this, 1);
    tmp0_serialDesc.mr('error', false);
    this.z11_1 = tmp0_serialDesc;
  }
  protoOf($serializer_3).a12 = function (encoder, value) {
    var tmp0_desc = this.z11_1;
    var tmp1_output = encoder.zj(tmp0_desc);
    tmp1_output.nl(tmp0_desc, 0, value.b12_1);
    tmp1_output.ak(tmp0_desc);
  };
  protoOf($serializer_3).zg = function (encoder, value) {
    return this.a12(encoder, value instanceof ApiError ? value : THROW_CCE());
  };
  protoOf($serializer_3).ah = function (decoder) {
    var tmp0_desc = this.z11_1;
    var tmp1_flag = true;
    var tmp2_index = 0;
    var tmp3_bitMask0 = 0;
    var tmp4_local0 = null;
    var tmp5_input = decoder.zj(tmp0_desc);
    if (tmp5_input.ok()) {
      tmp4_local0 = tmp5_input.jk(tmp0_desc, 0);
      tmp3_bitMask0 = tmp3_bitMask0 | 1;
    } else
      while (tmp1_flag) {
        tmp2_index = tmp5_input.pk(tmp0_desc);
        switch (tmp2_index) {
          case -1:
            tmp1_flag = false;
            break;
          case 0:
            tmp4_local0 = tmp5_input.jk(tmp0_desc, 0);
            tmp3_bitMask0 = tmp3_bitMask0 | 1;
            break;
          default:
            throw UnknownFieldException_init_$Create$(tmp2_index);
        }
      }
    tmp5_input.ak(tmp0_desc);
    return ApiError_init_$Create$(tmp3_bitMask0, tmp4_local0, null);
  };
  protoOf($serializer_3).yg = function () {
    return this.z11_1;
  };
  protoOf($serializer_3).bs = function () {
    // Inline function 'kotlin.arrayOf' call
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    return [StringSerializer_getInstance()];
  };
  var $serializer_instance_3;
  function $serializer_getInstance_3() {
    if ($serializer_instance_3 == null)
      new $serializer_3();
    return $serializer_instance_3;
  }
  function ApiError_init_$Init$(seen0, error, serializationConstructorMarker, $this) {
    if (!(1 === (1 & seen0))) {
      throwMissingFieldException(seen0, 1, $serializer_getInstance_3().z11_1);
    }
    $this.b12_1 = error;
    return $this;
  }
  function ApiError_init_$Create$(seen0, error, serializationConstructorMarker) {
    return ApiError_init_$Init$(seen0, error, serializationConstructorMarker, objectCreate(protoOf(ApiError)));
  }
  function ApiError(error) {
    this.b12_1 = error;
  }
  protoOf(ApiError).toString = function () {
    return 'ApiError(error=' + this.b12_1 + ')';
  };
  protoOf(ApiError).hashCode = function () {
    return getStringHashCode(this.b12_1);
  };
  protoOf(ApiError).equals = function (other) {
    if (this === other)
      return true;
    if (!(other instanceof ApiError))
      return false;
    if (!(this.b12_1 === other.b12_1))
      return false;
    return true;
  };
  function _get_$cachedSerializer__te6jhj_1($this) {
    return $this.e11_1.n1();
  }
  function Decision$Companion$_anonymous__a7xj65() {
    return createSimpleEnumSerializer('Decision', values_1());
  }
  var Decision_PAGES_instance;
  var Decision_FEATURES_instance;
  var Decision_STYLE_instance;
  var Decision_DEADLINE_instance;
  var Decision_CONTENT_instance;
  var Decision_DEFINITION_OF_DONE_instance;
  var Decision_RESPONSIBILITIES_instance;
  var Decision_BUDGET_instance;
  function Companion_6() {
    Companion_instance_6 = this;
    var tmp = this;
    var tmp_0 = LazyThreadSafetyMode_PUBLICATION_getInstance();
    tmp.e11_1 = lazy(tmp_0, Decision$Companion$_anonymous__a7xj65);
  }
  protoOf(Companion_6).i11 = function (category) {
    var tmp0 = get_entries_1();
    var tmp$ret$1;
    $l$block: {
      // Inline function 'kotlin.collections.first' call
      var _iterator__ex2g4s = tmp0.h();
      while (_iterator__ex2g4s.i()) {
        var element = _iterator__ex2g4s.j();
        if (element.e12_1.equals(category)) {
          tmp$ret$1 = element;
          break $l$block;
        }
      }
      throw NoSuchElementException_init_$Create$('Collection contains no element matching the predicate.');
    }
    return tmp$ret$1;
  };
  protoOf(Companion_6).c11 = function () {
    return _get_$cachedSerializer__te6jhj_1(this);
  };
  protoOf(Companion_6).os = function (typeParamsSerializers) {
    return this.c11();
  };
  var Companion_instance_6;
  function Companion_getInstance_6() {
    Decision_initEntries();
    if (Companion_instance_6 == null)
      new Companion_6();
    return Companion_instance_6;
  }
  function values_1() {
    return [Decision_PAGES_getInstance(), Decision_FEATURES_getInstance(), Decision_STYLE_getInstance(), Decision_DEADLINE_getInstance(), Decision_CONTENT_getInstance(), Decision_DEFINITION_OF_DONE_getInstance(), Decision_RESPONSIBILITIES_getInstance(), Decision_BUDGET_getInstance()];
  }
  function get_entries_1() {
    if ($ENTRIES_1 == null)
      $ENTRIES_1 = enumEntries(values_1());
    return $ENTRIES_1;
  }
  var Decision_entriesInitialized;
  function Decision_initEntries() {
    if (Decision_entriesInitialized)
      return Unit_instance;
    Decision_entriesInitialized = true;
    Decision_PAGES_instance = new Decision('PAGES', 0, Category_DELIVERABLE_getInstance(), 'Number of pages', 'How many pages are required?');
    Decision_FEATURES_instance = new Decision('FEATURES', 1, Category_FEATURE_getInstance(), 'Required features and functionality', 'Which features and functionality are required?');
    Decision_STYLE_instance = new Decision('STYLE', 2, Category_FEATURE_getInstance(), 'Visual style', 'What do you mean by modern?', false);
    Decision_DEADLINE_instance = new Decision('DEADLINE', 3, Category_DATE_getInstance(), 'Deadline', 'What is the target deadline?');
    Decision_CONTENT_instance = new Decision('CONTENT', 4, Category_CONTENT_getInstance(), 'Content and assets', 'Who will provide the text, images, and other content?');
    Decision_DEFINITION_OF_DONE_instance = new Decision('DEFINITION_OF_DONE', 5, Category_DONE_getInstance(), 'Acceptance criteria', 'What must be true for the work to be considered complete?');
    Decision_RESPONSIBILITIES_instance = new Decision('RESPONSIBILITIES', 6, Category_RESPONSIBILITY_getInstance(), 'Responsibilities', 'Who is responsible for each part of the work?');
    Decision_BUDGET_instance = new Decision('BUDGET', 7, Category_CONSTRAINT_getInstance(), 'Budget', 'What is the available budget?');
    Companion_getInstance_6();
  }
  var $ENTRIES_1;
  function Decision(name, ordinal, category, missingText, fallbackQuestion, requiredForCoverage) {
    requiredForCoverage = requiredForCoverage === VOID ? true : requiredForCoverage;
    Enum.call(this, name, ordinal);
    this.e12_1 = category;
    this.f12_1 = missingText;
    this.g12_1 = fallbackQuestion;
    this.h12_1 = requiredForCoverage;
  }
  function Category_DELIVERABLE_getInstance() {
    Category_initEntries();
    return Category_DELIVERABLE_instance;
  }
  function Category_FEATURE_getInstance() {
    Category_initEntries();
    return Category_FEATURE_instance;
  }
  function Category_CONSTRAINT_getInstance() {
    Category_initEntries();
    return Category_CONSTRAINT_instance;
  }
  function Category_DATE_getInstance() {
    Category_initEntries();
    return Category_DATE_instance;
  }
  function Category_RESPONSIBILITY_getInstance() {
    Category_initEntries();
    return Category_RESPONSIBILITY_instance;
  }
  function Category_CONTENT_getInstance() {
    Category_initEntries();
    return Category_CONTENT_instance;
  }
  function Category_DONE_getInstance() {
    Category_initEntries();
    return Category_DONE_instance;
  }
  function Status_CONFIRMED_getInstance() {
    Status_initEntries();
    return Status_CONFIRMED_instance;
  }
  function Status_UNCLEAR_getInstance() {
    Status_initEntries();
    return Status_UNCLEAR_instance;
  }
  function Status_MISSING_getInstance() {
    Status_initEntries();
    return Status_MISSING_instance;
  }
  function Decision_PAGES_getInstance() {
    Decision_initEntries();
    return Decision_PAGES_instance;
  }
  function Decision_FEATURES_getInstance() {
    Decision_initEntries();
    return Decision_FEATURES_instance;
  }
  function Decision_STYLE_getInstance() {
    Decision_initEntries();
    return Decision_STYLE_instance;
  }
  function Decision_DEADLINE_getInstance() {
    Decision_initEntries();
    return Decision_DEADLINE_instance;
  }
  function Decision_CONTENT_getInstance() {
    Decision_initEntries();
    return Decision_CONTENT_instance;
  }
  function Decision_DEFINITION_OF_DONE_getInstance() {
    Decision_initEntries();
    return Decision_DEFINITION_OF_DONE_instance;
  }
  function Decision_RESPONSIBILITIES_getInstance() {
    Decision_initEntries();
    return Decision_RESPONSIBILITIES_instance;
  }
  function Decision_BUDGET_getInstance() {
    Decision_initEntries();
    return Decision_BUDGET_instance;
  }
  //region block: post-declaration
  protoOf($serializer).cs = typeParametersSerializers;
  protoOf($serializer_0).cs = typeParametersSerializers;
  protoOf($serializer_1).cs = typeParametersSerializers;
  protoOf($serializer_2).cs = typeParametersSerializers;
  protoOf($serializer_3).cs = typeParametersSerializers;
  //endregion
  //region block: init
  Companion_instance_2 = new Companion_2();
  Companion_instance_5 = new Companion_5();
  //endregion
  //region block: exports
  _.$_$ = _.$_$ || {};
  _.$_$.a = AnalyseRequest;
  _.$_$.b = ApiError;
  _.$_$.c = get_entries;
  _.$_$.d = Item;
  _.$_$.e = Review;
  _.$_$.f = get_entries_0;
  _.$_$.g = valueOf;
  _.$_$.h = buildBrief;
  _.$_$.i = checklist;
  _.$_$.j = itemSummary;
  _.$_$.k = Status_CONFIRMED_getInstance;
  //endregion
  return _;
}));

//# sourceMappingURL=briefready-shared.js.map
