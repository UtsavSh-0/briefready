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
  var ArrayList_init_$Create$ = kotlin_kotlin.$_$.g;
  var THROW_CCE = kotlin_kotlin.$_$.m8;
  var isCharSequence = kotlin_kotlin.$_$.q6;
  var trim = kotlin_kotlin.$_$.b8;
  var toString = kotlin_kotlin.$_$.e7;
  var collectionSizeOrDefault = kotlin_kotlin.$_$.f4;
  var ArrayList_init_$Create$_0 = kotlin_kotlin.$_$.f;
  var plus = kotlin_kotlin.$_$.e5;
  var Collection = kotlin_kotlin.$_$.n3;
  var isInterface = kotlin_kotlin.$_$.u6;
  var VOID = kotlin_kotlin.$_$.c;
  var charSequenceLength = kotlin_kotlin.$_$.a6;
  var indexOf = kotlin_kotlin.$_$.q7;
  var charCodeAt = kotlin_kotlin.$_$.y5;
  var isLetterOrDigit = kotlin_kotlin.$_$.t7;
  var first = kotlin_kotlin.$_$.p7;
  var last = kotlin_kotlin.$_$.v7;
  var checkCountOverflow = kotlin_kotlin.$_$.d4;
  var joinToString = kotlin_kotlin.$_$.y4;
  var LinkedHashSet_init_$Create$ = kotlin_kotlin.$_$.q;
  var toMutableList = kotlin_kotlin.$_$.n5;
  var isBlank = kotlin_kotlin.$_$.s7;
  var charSequenceGet = kotlin_kotlin.$_$.z5;
  var _Char___init__impl__6a9atx = kotlin_kotlin.$_$.g1;
  var contains = kotlin_kotlin.$_$.o7;
  var Char = kotlin_kotlin.$_$.g8;
  var Regex_init_$Create$ = kotlin_kotlin.$_$.s;
  var isWhitespace = kotlin_kotlin.$_$.u7;
  var charSequenceSubSequence = kotlin_kotlin.$_$.b6;
  var noWhenBranchMatchedException = kotlin_kotlin.$_$.c9;
  var addAll = kotlin_kotlin.$_$.b4;
  var Unit_getInstance = kotlin_kotlin.$_$.l3;
  var checkIndexOverflow = kotlin_kotlin.$_$.e4;
  var take = kotlin_kotlin.$_$.i5;
  var indexOf_0 = kotlin_kotlin.$_$.r7;
  var listOf = kotlin_kotlin.$_$.a5;
  var min = kotlin_kotlin.$_$.c5;
  var substring = kotlin_kotlin.$_$.y7;
  var charArrayOf = kotlin_kotlin.$_$.w5;
  var trimEnd = kotlin_kotlin.$_$.a8;
  var emptyList = kotlin_kotlin.$_$.s4;
  var listOf_0 = kotlin_kotlin.$_$.z4;
  var plus_0 = kotlin_kotlin.$_$.d5;
  var RegexOption_IGNORE_CASE_getInstance = kotlin_kotlin.$_$.d;
  var Regex_init_$Create$_0 = kotlin_kotlin.$_$.t;
  var LazyThreadSafetyMode_PUBLICATION_getInstance = kotlin_kotlin.$_$.e;
  var lazy = kotlin_kotlin.$_$.a9;
  var protoOf = kotlin_kotlin.$_$.c7;
  var initMetadataForCompanion = kotlin_kotlin.$_$.j6;
  var PluginGeneratedSerialDescriptor = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core.$_$.m;
  var UnknownFieldException_init_$Create$ = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core.$_$.a;
  var StringSerializer_getInstance = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core.$_$.c;
  var BooleanSerializer_getInstance = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core.$_$.b;
  var typeParametersSerializers = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core.$_$.j;
  var GeneratedSerializer = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core.$_$.k;
  var initMetadataForObject = kotlin_kotlin.$_$.l6;
  var throwMissingFieldException = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core.$_$.p;
  var objectCreate = kotlin_kotlin.$_$.b7;
  var getStringHashCode = kotlin_kotlin.$_$.g6;
  var getBooleanHashCode = kotlin_kotlin.$_$.e6;
  var makeAssociatedObjectMapES5 = kotlin_kotlin.$_$.b;
  var SerializableWith = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core.$_$.q;
  var initMetadataForClass = kotlin_kotlin.$_$.i6;
  var createSimpleEnumSerializer = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core.$_$.o;
  var THROW_IAE = kotlin_kotlin.$_$.n8;
  var enumEntries = kotlin_kotlin.$_$.q5;
  var SerializerFactory = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core.$_$.n;
  var Enum = kotlin_kotlin.$_$.h8;
  var NoSuchElementException_init_$Create$ = kotlin_kotlin.$_$.c1;
  var ArrayListSerializer = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core.$_$.i;
  var equals = kotlin_kotlin.$_$.d6;
  var hashCode = kotlin_kotlin.$_$.h6;
  var subtract = kotlin_kotlin.$_$.s5;
  var Long = kotlin_kotlin.$_$.j8;
  var compare = kotlin_kotlin.$_$.r5;
  var HashMap_init_$Create$ = kotlin_kotlin.$_$.j;
  var removeAll = kotlin_kotlin.$_$.g5;
  var removeAll_0 = kotlin_kotlin.$_$.f5;
  var Monotonic_getInstance = kotlin_kotlin.$_$.c3;
  var ValueTimeMark__elapsedNow_impl_eonqvs = kotlin_kotlin.$_$.f1;
  var _Duration___get_inWholeMilliseconds__impl__msfiry = kotlin_kotlin.$_$.d1;
  //endregion
  //region block: pre-declaration
  initMetadataForCompanion(Companion);
  initMetadataForObject($serializer, '$serializer', VOID, VOID, [GeneratedSerializer]);
  initMetadataForClass(Item, 'Item', VOID, VOID, VOID, VOID, VOID, makeAssociatedObjectMapES5([SerializableWith, $serializer_getInstance]));
  initMetadataForCompanion(Companion_0, VOID, [SerializerFactory]);
  initMetadataForClass(Status, 'Status', VOID, Enum, VOID, VOID, VOID, makeAssociatedObjectMapES5([SerializableWith, Companion_getInstance_0]));
  initMetadataForCompanion(Companion_1, VOID, [SerializerFactory]);
  initMetadataForClass(Category, 'Category', VOID, Enum, VOID, VOID, VOID, makeAssociatedObjectMapES5([SerializableWith, Companion_getInstance_1]));
  initMetadataForCompanion(Companion_2, VOID, [SerializerFactory]);
  initMetadataForClass(Decision, 'Decision', VOID, Enum, VOID, VOID, VOID, makeAssociatedObjectMapES5([SerializableWith, Companion_getInstance_2]));
  initMetadataForCompanion(Companion_3);
  initMetadataForObject($serializer_0, '$serializer', VOID, VOID, [GeneratedSerializer]);
  initMetadataForClass(Review, 'Review', VOID, VOID, VOID, VOID, VOID, makeAssociatedObjectMapES5([SerializableWith, $serializer_getInstance_0]));
  initMetadataForCompanion(Companion_4);
  initMetadataForObject($serializer_1, '$serializer', VOID, VOID, [GeneratedSerializer]);
  initMetadataForClass(DecisionQuestion, 'DecisionQuestion', VOID, VOID, VOID, VOID, VOID, makeAssociatedObjectMapES5([SerializableWith, $serializer_getInstance_1]));
  initMetadataForClass(RateLimiter, 'RateLimiter', RateLimiter);
  //endregion
  function get_marks() {
    _init_properties_Logic_kt__371fcc();
    return marks;
  }
  var marks;
  function get_vague() {
    _init_properties_Logic_kt__371fcc();
    return vague;
  }
  var vague;
  function get_deadlineVague() {
    _init_properties_Logic_kt__371fcc();
    return deadlineVague;
  }
  var deadlineVague;
  function get_standaloneDeadlineVague() {
    _init_properties_Logic_kt__371fcc();
    return standaloneDeadlineVague;
  }
  var standaloneDeadlineVague;
  function get_modern() {
    _init_properties_Logic_kt__371fcc();
    return modern;
  }
  var modern;
  function get_pageCount() {
    _init_properties_Logic_kt__371fcc();
    return pageCount;
  }
  var pageCount;
  function get_responsibilityStatement() {
    _init_properties_Logic_kt__371fcc();
    return responsibilityStatement;
  }
  var responsibilityStatement;
  function checklist(items) {
    _init_properties_Logic_kt__371fcc();
    // Inline function 'kotlin.collections.filter' call
    // Inline function 'kotlin.collections.filterTo' call
    var destination = ArrayList_init_$Create$();
    var _iterator__ex2g4s = items.iterator_jk1svi_k$();
    while (_iterator__ex2g4s.hasNext_bitz1p_k$()) {
      var element = _iterator__ex2g4s.next_20eer_k$();
      if (element.get_category_uyv41l_k$().equals(Category_DELIVERABLE_getInstance()) && hasMeaningfulText(element.get_text_wouvsm_k$())) {
        destination.add_utx5q5_k$(element);
      }
    }
    var all = destination;
    // Inline function 'kotlin.collections.filter' call
    // Inline function 'kotlin.collections.filterTo' call
    var destination_0 = ArrayList_init_$Create$();
    var _iterator__ex2g4s_0 = all.iterator_jk1svi_k$();
    while (_iterator__ex2g4s_0.hasNext_bitz1p_k$()) {
      var element_0 = _iterator__ex2g4s_0.next_20eer_k$();
      var tmp;
      if (element_0.get_status_jnf6d7_k$().equals(Status_CONFIRMED_getInstance())) {
        // Inline function 'kotlin.text.trim' call
        var this_0 = element_0.get_text_wouvsm_k$();
        tmp = !(toString(trim(isCharSequence(this_0) ? this_0 : THROW_CCE())) === element_0.get_decision_mg4f2z_k$().get_missingText_yu9c52_k$());
      } else {
        tmp = false;
      }
      if (tmp) {
        destination_0.add_utx5q5_k$(element_0);
      }
    }
    // Inline function 'kotlin.collections.map' call
    // Inline function 'kotlin.collections.mapTo' call
    var destination_1 = ArrayList_init_$Create$_0(collectionSizeOrDefault(destination_0, 10));
    var _iterator__ex2g4s_1 = destination_0.iterator_jk1svi_k$();
    while (_iterator__ex2g4s_1.hasNext_bitz1p_k$()) {
      var item = _iterator__ex2g4s_1.next_20eer_k$();
      var tmp$ret$7 = item.get_text_wouvsm_k$();
      destination_1.add_utx5q5_k$(tmp$ret$7);
    }
    var done = destination_1;
    return all.isEmpty_y1axqb_k$() || done.get_size_woubt6_k$() < all.get_size_woubt6_k$() ? plus(done, 'To be confirmed') : done;
  }
  function ensureMissingPlaceholder(items, category) {
    _init_properties_Logic_kt__371fcc();
    var tmp$ret$0;
    $l$block_0: {
      // Inline function 'kotlin.collections.any' call
      var tmp;
      if (isInterface(items, Collection)) {
        tmp = items.isEmpty_y1axqb_k$();
      } else {
        tmp = false;
      }
      if (tmp) {
        tmp$ret$0 = false;
        break $l$block_0;
      }
      var _iterator__ex2g4s = items.iterator_jk1svi_k$();
      while (_iterator__ex2g4s.hasNext_bitz1p_k$()) {
        var element = _iterator__ex2g4s.next_20eer_k$();
        var tmp_0;
        if (element.get_category_uyv41l_k$().equals(category) && element.get_status_jnf6d7_k$().equals(Status_CONFIRMED_getInstance()) && hasMeaningfulText(element.get_text_wouvsm_k$())) {
          // Inline function 'kotlin.text.trim' call
          var this_0 = element.get_text_wouvsm_k$();
          tmp_0 = !(toString(trim(isCharSequence(this_0) ? this_0 : THROW_CCE())) === element.get_decision_mg4f2z_k$().get_missingText_yu9c52_k$());
        } else {
          tmp_0 = false;
        }
        if (tmp_0) {
          tmp$ret$0 = true;
          break $l$block_0;
        }
      }
      tmp$ret$0 = false;
    }
    var hasConfirmed = tmp$ret$0;
    var tmp_1;
    if (hasConfirmed) {
      tmp_1 = true;
    } else {
      var tmp$ret$3;
      $l$block_2: {
        // Inline function 'kotlin.collections.any' call
        var tmp_2;
        if (isInterface(items, Collection)) {
          tmp_2 = items.isEmpty_y1axqb_k$();
        } else {
          tmp_2 = false;
        }
        if (tmp_2) {
          tmp$ret$3 = false;
          break $l$block_2;
        }
        var _iterator__ex2g4s_0 = items.iterator_jk1svi_k$();
        while (_iterator__ex2g4s_0.hasNext_bitz1p_k$()) {
          var element_0 = _iterator__ex2g4s_0.next_20eer_k$();
          if (isGenericMissingItem(element_0) && element_0.get_category_uyv41l_k$().equals(category)) {
            tmp$ret$3 = true;
            break $l$block_2;
          }
        }
        tmp$ret$3 = false;
      }
      tmp_1 = tmp$ret$3;
    }
    if (tmp_1)
      return items;
    var decision = Companion_getInstance_2().forCategory_ndmw0d_k$(category);
    return plus(items, new Item(VOID, category, decision.get_missingText_yu9c52_k$(), Status_MISSING_getInstance(), VOID, VOID, decision));
  }
  function quoteExists(quote, request) {
    _init_properties_Logic_kt__371fcc();
    var q = normalise(bare(quote));
    var r = normalise(request);
    // Inline function 'kotlin.text.isEmpty' call
    if (charSequenceLength(q) === 0)
      return false;
    var i = indexOf(r, q);
    while (i >= 0) {
      var startOk = i === 0 || !(isLetterOrDigit(charCodeAt(r, i - 1 | 0)) && isLetterOrDigit(first(q)));
      var end = i + q.length | 0;
      var endOk = end === r.length || !(isLetterOrDigit(charCodeAt(r, end)) && isLetterOrDigit(last(q)));
      if (startOk && endOk)
        return true;
      i = indexOf(r, q, i + 1 | 0);
    }
    return false;
  }
  function itemSummary(items) {
    _init_properties_Logic_kt__371fcc();
    var tmp$ret$0;
    $l$block: {
      // Inline function 'kotlin.collections.count' call
      var tmp;
      if (isInterface(items, Collection)) {
        tmp = items.isEmpty_y1axqb_k$();
      } else {
        tmp = false;
      }
      if (tmp) {
        tmp$ret$0 = 0;
        break $l$block;
      }
      var count = 0;
      var _iterator__ex2g4s = items.iterator_jk1svi_k$();
      while (_iterator__ex2g4s.hasNext_bitz1p_k$()) {
        var element = _iterator__ex2g4s.next_20eer_k$();
        var tmp_0;
        if (element.get_status_jnf6d7_k$().equals(Status_CONFIRMED_getInstance()) && hasMeaningfulText(element.get_text_wouvsm_k$())) {
          // Inline function 'kotlin.text.trim' call
          var this_0 = element.get_text_wouvsm_k$();
          tmp_0 = !(toString(trim(isCharSequence(this_0) ? this_0 : THROW_CCE())) === element.get_decision_mg4f2z_k$().get_missingText_yu9c52_k$());
        } else {
          tmp_0 = false;
        }
        if (tmp_0) {
          count = count + 1 | 0;
          checkCountOverflow(count);
        }
      }
      tmp$ret$0 = count;
    }
    var tmp_1 = '' + tmp$ret$0 + ' confirmed, ';
    var tmp$ret$3;
    $l$block_0: {
      // Inline function 'kotlin.collections.count' call
      var tmp_2;
      if (isInterface(items, Collection)) {
        tmp_2 = items.isEmpty_y1axqb_k$();
      } else {
        tmp_2 = false;
      }
      if (tmp_2) {
        tmp$ret$3 = 0;
        break $l$block_0;
      }
      var count_0 = 0;
      var _iterator__ex2g4s_0 = items.iterator_jk1svi_k$();
      while (_iterator__ex2g4s_0.hasNext_bitz1p_k$()) {
        var element_0 = _iterator__ex2g4s_0.next_20eer_k$();
        var tmp_3;
        if (element_0.get_status_jnf6d7_k$().equals(Status_UNCLEAR_getInstance()) && hasMeaningfulText(element_0.get_text_wouvsm_k$())) {
          // Inline function 'kotlin.text.trim' call
          var this_1 = element_0.get_text_wouvsm_k$();
          tmp_3 = !(toString(trim(isCharSequence(this_1) ? this_1 : THROW_CCE())) === element_0.get_decision_mg4f2z_k$().get_missingText_yu9c52_k$());
        } else {
          tmp_3 = false;
        }
        if (tmp_3) {
          count_0 = count_0 + 1 | 0;
          checkCountOverflow(count_0);
        }
      }
      tmp$ret$3 = count_0;
    }
    var tmp_4 = '' + tmp$ret$3 + ' unclear, ';
    var tmp$ret$6;
    $l$block_1: {
      // Inline function 'kotlin.collections.count' call
      var tmp_5;
      if (isInterface(items, Collection)) {
        tmp_5 = items.isEmpty_y1axqb_k$();
      } else {
        tmp_5 = false;
      }
      if (tmp_5) {
        tmp$ret$6 = 0;
        break $l$block_1;
      }
      var count_1 = 0;
      var _iterator__ex2g4s_1 = items.iterator_jk1svi_k$();
      while (_iterator__ex2g4s_1.hasNext_bitz1p_k$()) {
        var element_1 = _iterator__ex2g4s_1.next_20eer_k$();
        if (element_1.get_status_jnf6d7_k$().equals(Status_MISSING_getInstance())) {
          count_1 = count_1 + 1 | 0;
          checkCountOverflow(count_1);
        }
      }
      tmp$ret$6 = count_1;
    }
    return tmp_1 + tmp_4 + ('' + tmp$ret$6 + ' missing');
  }
  function buildBrief(items) {
    _init_properties_Logic_kt__371fcc();
    var tmp = get_entries_0();
    return 'Project brief\n\n' + joinToString(tmp, '\n\n', VOID, VOID, VOID, VOID, buildBrief$lambda(items));
  }
  function reconcileMissingPlaceholders(items) {
    _init_properties_Logic_kt__371fcc();
    // Inline function 'kotlin.collections.filter' call
    // Inline function 'kotlin.collections.filterTo' call
    var destination = ArrayList_init_$Create$();
    var _iterator__ex2g4s = items.iterator_jk1svi_k$();
    while (_iterator__ex2g4s.hasNext_bitz1p_k$()) {
      var element = _iterator__ex2g4s.next_20eer_k$();
      var tmp;
      if (element.get_status_jnf6d7_k$().equals(Status_CONFIRMED_getInstance()) && element.get_byUser_bo6vnv_k$() && hasMeaningfulText(element.get_text_wouvsm_k$())) {
        // Inline function 'kotlin.text.trim' call
        var this_0 = element.get_text_wouvsm_k$();
        tmp = !(toString(trim(isCharSequence(this_0) ? this_0 : THROW_CCE())) === element.get_decision_mg4f2z_k$().get_missingText_yu9c52_k$());
      } else {
        tmp = false;
      }
      if (tmp) {
        destination.add_utx5q5_k$(element);
      }
    }
    // Inline function 'kotlin.collections.mutableSetOf' call
    // Inline function 'kotlin.collections.mapTo' call
    var destination_0 = LinkedHashSet_init_$Create$();
    var _iterator__ex2g4s_0 = destination.iterator_jk1svi_k$();
    while (_iterator__ex2g4s_0.hasNext_bitz1p_k$()) {
      var item = _iterator__ex2g4s_0.next_20eer_k$();
      var tmp$ret$5 = item.get_category_uyv41l_k$();
      destination_0.add_utx5q5_k$(tmp$ret$5);
    }
    var confirmedByCategory = destination_0;
    // Inline function 'kotlin.collections.filter' call
    // Inline function 'kotlin.collections.filterTo' call
    var destination_1 = ArrayList_init_$Create$();
    var _iterator__ex2g4s_1 = items.iterator_jk1svi_k$();
    while (_iterator__ex2g4s_1.hasNext_bitz1p_k$()) {
      var element_0 = _iterator__ex2g4s_1.next_20eer_k$();
      if (hasMeaningfulText(element_0.get_text_wouvsm_k$()) && (!isGenericMissingItem(element_0) || !confirmedByCategory.contains_aljjnj_k$(element_0.get_category_uyv41l_k$()))) {
        destination_1.add_utx5q5_k$(element_0);
      }
    }
    var result = toMutableList(destination_1);
    return result;
  }
  function verify(request, ask) {
    _init_properties_Logic_kt__371fcc();
    var review = ask();
    var tmp;
    if (review.get_isProject_66tgka_k$()) {
      var tmp0 = review.get_items_it823b_k$();
      var tmp$ret$0;
      $l$block_0: {
        // Inline function 'kotlin.collections.any' call
        var tmp_0;
        if (isInterface(tmp0, Collection)) {
          tmp_0 = tmp0.isEmpty_y1axqb_k$();
        } else {
          tmp_0 = false;
        }
        if (tmp_0) {
          tmp$ret$0 = false;
          break $l$block_0;
        }
        var _iterator__ex2g4s = tmp0.iterator_jk1svi_k$();
        while (_iterator__ex2g4s.hasNext_bitz1p_k$()) {
          var element = _iterator__ex2g4s.next_20eer_k$();
          if (!element.get_status_jnf6d7_k$().equals(Status_MISSING_getInstance()) && !quoteExists(element.get_quote_ixn9eb_k$(), request)) {
            tmp$ret$0 = true;
            break $l$block_0;
          }
        }
        tmp$ret$0 = false;
      }
      tmp = tmp$ret$0;
    } else {
      tmp = false;
    }
    if (tmp)
      review = ask();
    return review.get_isProject_66tgka_k$() ? clean(request, review) : new Review(false);
  }
  function isGenericMissingItem(item) {
    _init_properties_Logic_kt__371fcc();
    var tmp;
    if (item.get_status_jnf6d7_k$().equals(Status_MISSING_getInstance()) && isBlank(item.get_quote_ixn9eb_k$())) {
      // Inline function 'kotlin.text.trim' call
      var this_0 = item.get_text_wouvsm_k$();
      tmp = toString(trim(isCharSequence(this_0) ? this_0 : THROW_CCE())) === item.get_decision_mg4f2z_k$().get_missingText_yu9c52_k$();
    } else {
      tmp = false;
    }
    return tmp;
  }
  function hasMeaningfulText(text) {
    _init_properties_Logic_kt__371fcc();
    var tmp$ret$1;
    $l$block: {
      // Inline function 'kotlin.text.any' call
      var inductionVariable = 0;
      while (inductionVariable < charSequenceLength(text)) {
        var element = charSequenceGet(text, inductionVariable);
        inductionVariable = inductionVariable + 1 | 0;
        if (isLetterOrDigit(element)) {
          tmp$ret$1 = true;
          break $l$block;
        }
      }
      tmp$ret$1 = false;
    }
    return tmp$ret$1;
  }
  function normalise(s) {
    _init_properties_Logic_kt__371fcc();
    // Inline function 'kotlin.text.lowercase' call
    // Inline function 'kotlin.js.asDynamic' call
    // Inline function 'kotlin.text.map' call
    var this_0 = s.toLowerCase();
    // Inline function 'kotlin.text.mapTo' call
    var destination = ArrayList_init_$Create$_0(charSequenceLength(this_0));
    var inductionVariable = 0;
    while (inductionVariable < charSequenceLength(this_0)) {
      var item = charSequenceGet(this_0, inductionVariable);
      inductionVariable = inductionVariable + 1 | 0;
      var tmp$ret$2 = new Char(contains(get_marks(), item) ? _Char___init__impl__6a9atx(39) : item);
      destination.add_utx5q5_k$(tmp$ret$2);
    }
    var tmp0 = joinToString(destination, '');
    // Inline function 'kotlin.text.replace' call
    // Inline function 'kotlin.text.trim' call
    var this_1 = Regex_init_$Create$('\\s+').replace_1ix0wf_k$(tmp0, ' ');
    return toString(trim(isCharSequence(this_1) ? this_1 : THROW_CCE()));
  }
  function bare(quote) {
    _init_properties_Logic_kt__371fcc();
    // Inline function 'kotlin.text.trim' call
    // Inline function 'kotlin.text.trim' call
    var this_0 = toString(trim(isCharSequence(quote) ? quote : THROW_CCE()));
    // Inline function 'kotlin.text.trim' call
    var this_1 = isCharSequence(this_0) ? this_0 : THROW_CCE();
    var startIndex = 0;
    var endIndex = charSequenceLength(this_1) - 1 | 0;
    var startFound = false;
    $l$loop: while (startIndex <= endIndex) {
      var index = !startFound ? startIndex : endIndex;
      var it = charSequenceGet(this_1, index);
      var match = contains(get_marks(), it) || it === _Char___init__impl__6a9atx(39) || isWhitespace(it);
      if (!startFound) {
        if (!match)
          startFound = true;
        else
          startIndex = startIndex + 1 | 0;
      } else {
        if (!match)
          break $l$loop;
        else
          endIndex = endIndex - 1 | 0;
      }
    }
    var tmp$ret$2 = charSequenceSubSequence(this_1, startIndex, endIndex + 1 | 0);
    return toString(tmp$ret$2);
  }
  function clean(request, review) {
    _init_properties_Logic_kt__371fcc();
    // Inline function 'kotlin.collections.map' call
    var this_0 = review.get_items_it823b_k$();
    // Inline function 'kotlin.collections.mapTo' call
    var destination = ArrayList_init_$Create$_0(collectionSizeOrDefault(this_0, 10));
    var _iterator__ex2g4s = this_0.iterator_jk1svi_k$();
    while (_iterator__ex2g4s.hasNext_bitz1p_k$()) {
      var item = _iterator__ex2g4s.next_20eer_k$();
      var quote = bare(item.get_quote_ixn9eb_k$());
      var decision = get_modern().containsMatchIn_gpzk5u_k$(normalise(quote)) ? Decision_STYLE_getInstance() : get_standaloneDeadlineVague().matches_evli6i_k$(normalise(quote)) ? Decision_DEADLINE_getInstance() : item.get_decision_mg4f2z_k$();
      var meaningfulQuote = hasMeaningfulText(quote);
      var status = !meaningfulQuote ? Status_MISSING_getInstance() : !quoteExists(quote, request) ? Status_MISSING_getInstance() : item.get_status_jnf6d7_k$().equals(Status_UNCLEAR_getInstance()) || get_vague().containsMatchIn_gpzk5u_k$(normalise(quote)) ? Status_UNCLEAR_getInstance() : item.get_status_jnf6d7_k$().equals(Status_MISSING_getInstance()) ? Status_MISSING_getInstance() : Status_CONFIRMED_getInstance();
      var tmp;
      switch (status.get_ordinal_ip24qg_k$()) {
        case 0:
          tmp = quote;
          break;
        case 1:
          // Inline function 'kotlin.text.ifBlank' call

          var this_1 = item.get_text_wouvsm_k$();
          var tmp_0;
          if (isBlank(this_1)) {
            tmp_0 = quote;
          } else {
            tmp_0 = this_1;
          }

          tmp = tmp_0;
          break;
        case 2:
          // Inline function 'kotlin.text.ifBlank' call

          var this_2 = item.get_text_wouvsm_k$();
          var tmp_1;
          if (isBlank(this_2)) {
            tmp_1 = decision.get_missingText_yu9c52_k$();
          } else {
            tmp_1 = this_2;
          }

          tmp = tmp_1;
          break;
        default:
          noWhenBranchMatchedException();
          break;
      }
      var text = tmp;
      var tmp$ret$4 = item.copy_f8ll7w_k$('', decision.get_category_uyv41l_k$(), text, status, status.equals(Status_MISSING_getInstance()) ? '' : quote, false, decision);
      destination.add_utx5q5_k$(tmp$ret$4);
    }
    var cleaned = destination;
    var complete = toMutableList(cleaned);
    var tmp$ret$7;
    $l$block_0: {
      // Inline function 'kotlin.collections.any' call
      var tmp_2;
      if (isInterface(complete, Collection)) {
        tmp_2 = complete.isEmpty_y1axqb_k$();
      } else {
        tmp_2 = false;
      }
      if (tmp_2) {
        tmp$ret$7 = false;
        break $l$block_0;
      }
      var _iterator__ex2g4s_0 = complete.iterator_jk1svi_k$();
      while (_iterator__ex2g4s_0.hasNext_bitz1p_k$()) {
        var element = _iterator__ex2g4s_0.next_20eer_k$();
        if (element.get_decision_mg4f2z_k$().equals(Decision_PAGES_getInstance()) && element.get_status_jnf6d7_k$().equals(Status_CONFIRMED_getInstance()) && get_pageCount().containsMatchIn_gpzk5u_k$(normalise(element.get_quote_ixn9eb_k$()))) {
          tmp$ret$7 = true;
          break $l$block_0;
        }
      }
      tmp$ret$7 = false;
    }
    var hasPageCount = tmp$ret$7;
    if (!hasPageCount) {
      var tmp$ret$10;
      $l$block_1: {
        // Inline function 'kotlin.collections.indexOfFirst' call
        var index = 0;
        var _iterator__ex2g4s_1 = complete.iterator_jk1svi_k$();
        while (_iterator__ex2g4s_1.hasNext_bitz1p_k$()) {
          var item_0 = _iterator__ex2g4s_1.next_20eer_k$();
          if (item_0.get_decision_mg4f2z_k$().equals(Decision_PAGES_getInstance()) && item_0.get_status_jnf6d7_k$().equals(Status_MISSING_getInstance())) {
            tmp$ret$10 = index;
            break $l$block_1;
          }
          index = index + 1 | 0;
        }
        tmp$ret$10 = -1;
      }
      var existingMissingPages = tmp$ret$10;
      if (existingMissingPages >= 0) {
        complete.set_82063s_k$(existingMissingPages, complete.get_c1px32_k$(existingMissingPages).copy$default_khiri1_k$(VOID, VOID, Decision_PAGES_getInstance().get_missingText_yu9c52_k$()));
      } else {
        complete.add_utx5q5_k$(new Item(VOID, Decision_PAGES_getInstance().get_category_uyv41l_k$(), Decision_PAGES_getInstance().get_missingText_yu9c52_k$(), Status_MISSING_getInstance(), VOID, VOID, Decision_PAGES_getInstance()));
      }
    }
    var tmp0_safe_receiver = get_modern().find$default_xakyli_k$(request);
    var modernPhrase = tmp0_safe_receiver == null ? null : tmp0_safe_receiver.get_value_j01efc_k$();
    var tmp_3;
    if (!(modernPhrase == null)) {
      var tmp$ret$11;
      $l$block_3: {
        // Inline function 'kotlin.collections.none' call
        var tmp_4;
        if (isInterface(complete, Collection)) {
          tmp_4 = complete.isEmpty_y1axqb_k$();
        } else {
          tmp_4 = false;
        }
        if (tmp_4) {
          tmp$ret$11 = true;
          break $l$block_3;
        }
        var _iterator__ex2g4s_2 = complete.iterator_jk1svi_k$();
        while (_iterator__ex2g4s_2.hasNext_bitz1p_k$()) {
          var element_0 = _iterator__ex2g4s_2.next_20eer_k$();
          if (element_0.get_decision_mg4f2z_k$().equals(Decision_STYLE_getInstance()) && get_modern().containsMatchIn_gpzk5u_k$(normalise(element_0.get_quote_ixn9eb_k$()))) {
            tmp$ret$11 = false;
            break $l$block_3;
          }
        }
        tmp$ret$11 = true;
      }
      tmp_3 = tmp$ret$11;
    } else {
      tmp_3 = false;
    }
    if (tmp_3) {
      complete.add_utx5q5_k$(new Item(VOID, Decision_STYLE_getInstance().get_category_uyv41l_k$(), modernPhrase, Status_UNCLEAR_getInstance(), modernPhrase, VOID, Decision_STYLE_getInstance()));
    }
    var tmp1_safe_receiver = get_deadlineVague().find$default_xakyli_k$(request);
    var deadlinePhrase = tmp1_safe_receiver == null ? null : tmp1_safe_receiver.get_value_j01efc_k$();
    var tmp_5;
    if (!(deadlinePhrase == null)) {
      var tmp$ret$13;
      $l$block_5: {
        // Inline function 'kotlin.collections.none' call
        var tmp_6;
        if (isInterface(complete, Collection)) {
          tmp_6 = complete.isEmpty_y1axqb_k$();
        } else {
          tmp_6 = false;
        }
        if (tmp_6) {
          tmp$ret$13 = true;
          break $l$block_5;
        }
        var _iterator__ex2g4s_3 = complete.iterator_jk1svi_k$();
        while (_iterator__ex2g4s_3.hasNext_bitz1p_k$()) {
          var element_1 = _iterator__ex2g4s_3.next_20eer_k$();
          if (element_1.get_decision_mg4f2z_k$().equals(Decision_DEADLINE_getInstance()) && quoteExists(deadlinePhrase, element_1.get_quote_ixn9eb_k$())) {
            tmp$ret$13 = false;
            break $l$block_5;
          }
        }
        tmp$ret$13 = true;
      }
      tmp_5 = tmp$ret$13;
    } else {
      tmp_5 = false;
    }
    if (tmp_5) {
      complete.add_utx5q5_k$(new Item(VOID, Decision_DEADLINE_getInstance().get_category_uyv41l_k$(), deadlinePhrase, Status_UNCLEAR_getInstance(), deadlinePhrase, VOID, Decision_DEADLINE_getInstance()));
    }
    var responsibilityQuote_0 = responsibilityQuote(request);
    if (!(responsibilityQuote_0 == null)) {
      var tmp$ret$16;
      $l$block_6: {
        // Inline function 'kotlin.collections.indexOfFirst' call
        var index_0 = 0;
        var _iterator__ex2g4s_4 = complete.iterator_jk1svi_k$();
        while (_iterator__ex2g4s_4.hasNext_bitz1p_k$()) {
          var item_1 = _iterator__ex2g4s_4.next_20eer_k$();
          if (item_1.get_decision_mg4f2z_k$().equals(Decision_RESPONSIBILITIES_getInstance())) {
            tmp$ret$16 = index_0;
            break $l$block_6;
          }
          index_0 = index_0 + 1 | 0;
        }
        tmp$ret$16 = -1;
      }
      var existing = tmp$ret$16;
      if (existing >= 0) {
        var tmp2_$this = complete.get_c1px32_k$(existing);
        var tmp4_status = Status_CONFIRMED_getInstance();
        var tmp6_category = Category_RESPONSIBILITY_getInstance();
        var tmp7_decision = Decision_RESPONSIBILITIES_getInstance();
        complete.set_82063s_k$(existing, tmp2_$this.copy$default_khiri1_k$(VOID, tmp6_category, responsibilityQuote_0, tmp4_status, responsibilityQuote_0, false, tmp7_decision));
      } else {
        complete.add_utx5q5_k$(new Item(VOID, Category_RESPONSIBILITY_getInstance(), responsibilityQuote_0, Status_CONFIRMED_getInstance(), responsibilityQuote_0, VOID, Decision_RESPONSIBILITIES_getInstance()));
      }
    }
    // Inline function 'kotlin.collections.mutableSetOf' call
    // Inline function 'kotlin.collections.mapTo' call
    var destination_0 = LinkedHashSet_init_$Create$();
    var _iterator__ex2g4s_5 = complete.iterator_jk1svi_k$();
    while (_iterator__ex2g4s_5.hasNext_bitz1p_k$()) {
      var item_2 = _iterator__ex2g4s_5.next_20eer_k$();
      var tmp$ret$18 = item_2.get_decision_mg4f2z_k$();
      destination_0.add_utx5q5_k$(tmp$ret$18);
    }
    var covered = destination_0;
    // Inline function 'kotlin.collections.filter' call
    var tmp0 = get_entries_1();
    // Inline function 'kotlin.collections.filterTo' call
    var destination_1 = ArrayList_init_$Create$();
    var _iterator__ex2g4s_6 = tmp0.iterator_jk1svi_k$();
    while (_iterator__ex2g4s_6.hasNext_bitz1p_k$()) {
      var element_2 = _iterator__ex2g4s_6.next_20eer_k$();
      if (element_2.get_requiredForCoverage_v5ba9j_k$()) {
        destination_1.add_utx5q5_k$(element_2);
      }
    }
    var required = destination_1;
    // Inline function 'kotlin.collections.filterNot' call
    // Inline function 'kotlin.collections.filterNotTo' call
    var destination_2 = ArrayList_init_$Create$();
    var _iterator__ex2g4s_7 = required.iterator_jk1svi_k$();
    while (_iterator__ex2g4s_7.hasNext_bitz1p_k$()) {
      var element_3 = _iterator__ex2g4s_7.next_20eer_k$();
      if (!covered.contains_aljjnj_k$(element_3)) {
        destination_2.add_utx5q5_k$(element_3);
      }
    }
    // Inline function 'kotlin.collections.map' call
    // Inline function 'kotlin.collections.mapTo' call
    var destination_3 = ArrayList_init_$Create$_0(collectionSizeOrDefault(destination_2, 10));
    var _iterator__ex2g4s_8 = destination_2.iterator_jk1svi_k$();
    while (_iterator__ex2g4s_8.hasNext_bitz1p_k$()) {
      var item_3 = _iterator__ex2g4s_8.next_20eer_k$();
      var tmp$ret$26 = new Item(VOID, item_3.get_category_uyv41l_k$(), item_3.get_missingText_yu9c52_k$(), Status_MISSING_getInstance(), VOID, VOID, item_3);
      destination_3.add_utx5q5_k$(tmp$ret$26);
    }
    // Inline function 'kotlin.collections.plusAssign' call
    addAll(complete, destination_3);
    var reconciled = toMutableList(reconcileMissingPlaceholders(complete));
    complete.clear_j9egeb_k$();
    complete.addAll_4lagoh_k$(reconciled);
    // Inline function 'kotlin.collections.mapIndexed' call
    // Inline function 'kotlin.collections.mapIndexedTo' call
    var destination_4 = ArrayList_init_$Create$_0(collectionSizeOrDefault(complete, 10));
    var index_1 = 0;
    var _iterator__ex2g4s_9 = complete.iterator_jk1svi_k$();
    while (_iterator__ex2g4s_9.hasNext_bitz1p_k$()) {
      var item_4 = _iterator__ex2g4s_9.next_20eer_k$();
      var _unary__edvuaz = index_1;
      index_1 = _unary__edvuaz + 1 | 0;
      var n = checkIndexOverflow(_unary__edvuaz);
      var tmp$ret$30 = item_4.copy$default_khiri1_k$('i' + (n + 1 | 0));
      destination_4.add_utx5q5_k$(tmp$ret$30);
    }
    var items = destination_4;
    // Inline function 'kotlin.collections.mapNotNull' call
    var tmp0_0 = get_entries_1();
    // Inline function 'kotlin.collections.mapNotNullTo' call
    var destination_5 = ArrayList_init_$Create$();
    // Inline function 'kotlin.collections.forEach' call
    var _iterator__ex2g4s_10 = tmp0_0.iterator_jk1svi_k$();
    while (_iterator__ex2g4s_10.hasNext_bitz1p_k$()) {
      var element_4 = _iterator__ex2g4s_10.next_20eer_k$();
      var tmp$ret$35;
      $l$block_9: {
        var tmp$ret$33;
        $l$block_8: {
          // Inline function 'kotlin.collections.none' call
          var tmp_7;
          if (isInterface(items, Collection)) {
            tmp_7 = items.isEmpty_y1axqb_k$();
          } else {
            tmp_7 = false;
          }
          if (tmp_7) {
            tmp$ret$33 = true;
            break $l$block_8;
          }
          var _iterator__ex2g4s_11 = items.iterator_jk1svi_k$();
          while (_iterator__ex2g4s_11.hasNext_bitz1p_k$()) {
            var element_5 = _iterator__ex2g4s_11.next_20eer_k$();
            if (element_5.get_decision_mg4f2z_k$().equals(element_4) && !element_5.get_status_jnf6d7_k$().equals(Status_CONFIRMED_getInstance())) {
              tmp$ret$33 = false;
              break $l$block_8;
            }
          }
          tmp$ret$33 = true;
        }
        if (tmp$ret$33) {
          tmp$ret$35 = null;
          break $l$block_9;
        }
        var tmp0_1 = review.get_questions_kyknz0_k$();
        var tmp$ret$38;
        $l$block_10: {
          // Inline function 'kotlin.collections.firstOrNull' call
          var _iterator__ex2g4s_12 = tmp0_1.iterator_jk1svi_k$();
          while (_iterator__ex2g4s_12.hasNext_bitz1p_k$()) {
            var element_6 = _iterator__ex2g4s_12.next_20eer_k$();
            var tmp_8;
            // Inline function 'kotlin.text.isNotBlank' call
            var this_3 = element_6.get_text_wouvsm_k$();
            if (!isBlank(this_3)) {
              tmp_8 = get_modern().containsMatchIn_gpzk5u_k$(normalise(element_6.get_text_wouvsm_k$())) ? Decision_STYLE_getInstance().equals(element_4) : get_deadlineVague().containsMatchIn_gpzk5u_k$(normalise(element_6.get_text_wouvsm_k$())) ? Decision_DEADLINE_getInstance().equals(element_4) : element_6.get_decision_mg4f2z_k$().equals(element_4);
            } else {
              tmp_8 = false;
            }
            if (tmp_8) {
              tmp$ret$38 = element_6;
              break $l$block_10;
            }
          }
          tmp$ret$38 = null;
        }
        var tmp0_safe_receiver_0 = tmp$ret$38;
        var tmp1_safe_receiver_0 = tmp0_safe_receiver_0 == null ? null : tmp0_safe_receiver_0.get_text_wouvsm_k$();
        var tmp_9;
        if (tmp1_safe_receiver_0 == null) {
          tmp_9 = null;
        } else {
          // Inline function 'kotlin.text.trim' call
          tmp_9 = toString(trim(isCharSequence(tmp1_safe_receiver_0) ? tmp1_safe_receiver_0 : THROW_CCE()));
        }
        var question = tmp_9;
        tmp$ret$35 = new DecisionQuestion(element_4, question == null ? element_4.get_fallbackQuestion_jt6jin_k$() : question);
      }
      var tmp0_safe_receiver_1 = tmp$ret$35;
      if (tmp0_safe_receiver_1 == null)
        null;
      else {
        // Inline function 'kotlin.let' call
        destination_5.add_utx5q5_k$(tmp0_safe_receiver_1);
      }
    }
    var questions = take(destination_5, 7);
    return review.copy$default_xgr5iv_k$(VOID, items, questions);
  }
  function responsibilityQuote(request) {
    _init_properties_Logic_kt__371fcc();
    var match = get_responsibilityStatement().find$default_xakyli_k$(normalise(request));
    if (match == null)
      return null;
    // Inline function 'kotlin.takeIf' call
    var this_0 = indexOf(request, match.get_value_j01efc_k$(), VOID, true);
    var tmp;
    if (this_0 >= 0) {
      tmp = this_0;
    } else {
      tmp = null;
    }
    var tmp0_elvis_lhs = tmp;
    var tmp_0;
    if (tmp0_elvis_lhs == null) {
      return null;
    } else {
      tmp_0 = tmp0_elvis_lhs;
    }
    var start = tmp_0;
    // Inline function 'kotlin.collections.filter' call
    var tmp0 = listOf([indexOf_0(request, _Char___init__impl__6a9atx(46), start), indexOf_0(request, _Char___init__impl__6a9atx(33), start), indexOf_0(request, _Char___init__impl__6a9atx(63), start)]);
    // Inline function 'kotlin.collections.filterTo' call
    var destination = ArrayList_init_$Create$();
    var _iterator__ex2g4s = tmp0.iterator_jk1svi_k$();
    while (_iterator__ex2g4s.hasNext_bitz1p_k$()) {
      var element = _iterator__ex2g4s.next_20eer_k$();
      if (element >= start) {
        destination.add_utx5q5_k$(element);
      }
    }
    var endCandidates = destination;
    var end = endCandidates.isEmpty_y1axqb_k$() ? request.length : min(endCandidates);
    // Inline function 'kotlin.text.trim' call
    var this_1 = substring(request, start, end);
    var tmp$ret$5 = toString(trim(isCharSequence(this_1) ? this_1 : THROW_CCE()));
    // Inline function 'kotlin.takeIf' call
    var this_2 = trimEnd(tmp$ret$5, charArrayOf([_Char___init__impl__6a9atx(44), _Char___init__impl__6a9atx(59)]));
    var tmp_1;
    if (hasMeaningfulText(this_2)) {
      tmp_1 = this_2;
    } else {
      tmp_1 = null;
    }
    return tmp_1;
  }
  function buildBrief$lambda($items) {
    return function (c) {
      // Inline function 'kotlin.collections.filter' call
      var tmp0 = $items;
      // Inline function 'kotlin.collections.filterTo' call
      var destination = ArrayList_init_$Create$();
      var _iterator__ex2g4s = tmp0.iterator_jk1svi_k$();
      while (_iterator__ex2g4s.hasNext_bitz1p_k$()) {
        var element = _iterator__ex2g4s.next_20eer_k$();
        if (element.get_category_uyv41l_k$().equals(c) && hasMeaningfulText(element.get_text_wouvsm_k$())) {
          destination.add_utx5q5_k$(element);
        }
      }
      var all = destination;
      // Inline function 'kotlin.collections.filter' call
      // Inline function 'kotlin.collections.filterTo' call
      var destination_0 = ArrayList_init_$Create$();
      var _iterator__ex2g4s_0 = all.iterator_jk1svi_k$();
      while (_iterator__ex2g4s_0.hasNext_bitz1p_k$()) {
        var element_0 = _iterator__ex2g4s_0.next_20eer_k$();
        var tmp;
        if (element_0.get_status_jnf6d7_k$().equals(Status_CONFIRMED_getInstance())) {
          // Inline function 'kotlin.text.trim' call
          var this_0 = element_0.get_text_wouvsm_k$();
          tmp = !(toString(trim(isCharSequence(this_0) ? this_0 : THROW_CCE())) === element_0.get_decision_mg4f2z_k$().get_missingText_yu9c52_k$());
        } else {
          tmp = false;
        }
        if (tmp) {
          destination_0.add_utx5q5_k$(element_0);
        }
      }
      // Inline function 'kotlin.collections.map' call
      // Inline function 'kotlin.collections.mapTo' call
      var destination_1 = ArrayList_init_$Create$_0(collectionSizeOrDefault(destination_0, 10));
      var _iterator__ex2g4s_1 = destination_0.iterator_jk1svi_k$();
      while (_iterator__ex2g4s_1.hasNext_bitz1p_k$()) {
        var item = _iterator__ex2g4s_1.next_20eer_k$();
        var tmp$ret$7 = '- ' + item.get_text_wouvsm_k$() + (item.get_byUser_bo6vnv_k$() ? ' (Confirmed by you)' : '');
        destination_1.add_utx5q5_k$(tmp$ret$7);
      }
      var lines = destination_1;
      var tmp_0;
      if (all.isEmpty_y1axqb_k$()) {
        tmp_0 = true;
      } else {
        var tmp$ret$10;
        $l$block_0: {
          // Inline function 'kotlin.collections.any' call
          var tmp_1;
          if (isInterface(all, Collection)) {
            tmp_1 = all.isEmpty_y1axqb_k$();
          } else {
            tmp_1 = false;
          }
          if (tmp_1) {
            tmp$ret$10 = false;
            break $l$block_0;
          }
          var _iterator__ex2g4s_2 = all.iterator_jk1svi_k$();
          while (_iterator__ex2g4s_2.hasNext_bitz1p_k$()) {
            var element_1 = _iterator__ex2g4s_2.next_20eer_k$();
            if (!element_1.get_status_jnf6d7_k$().equals(Status_CONFIRMED_getInstance())) {
              tmp$ret$10 = true;
              break $l$block_0;
            }
          }
          tmp$ret$10 = false;
        }
        tmp_0 = tmp$ret$10;
      }
      var open = tmp_0;
      return c.get_title_iz32un_k$() + '\n' + joinToString(plus_0(lines, open ? listOf_0('- To be confirmed') : emptyList()), '\n');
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
      responsibilityStatement = Regex_init_$Create$('(?i)\\b(?:we|i|our(?:\\s+(?:team|company|agency))?|you|your(?:\\s+(?:team|company|agency))?|they|the\\s+(?:client|customer|company|team|agency|designer|developer|contractor))\\b[^.!?]*\\b(?:provide|supplied|supply|deliver|prepare|send|do|handle|create|develop|build|design|write|responsible)\\w*\\b');
    }
  }
  function _get_$childSerializers__r2zwns($this) {
    return $this.$childSerializers_1;
  }
  function Item$Companion$$childSerializers$_anonymous__5t04d3() {
    return Companion_getInstance_1().serializer_9w0wvi_k$();
  }
  function Item$Companion$$childSerializers$_anonymous__5t04d3_0() {
    return Companion_getInstance_0().serializer_9w0wvi_k$();
  }
  function Item$Companion$$childSerializers$_anonymous__5t04d3_1() {
    return Companion_getInstance_2().serializer_9w0wvi_k$();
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
    tmp.$childSerializers_1 = [null, tmp_1, null, tmp_3, null, null, lazy(tmp_4, Item$Companion$$childSerializers$_anonymous__5t04d3_1)];
  }
  protoOf(Companion).serializer_9w0wvi_k$ = function () {
    return $serializer_getInstance();
  };
  var Companion_instance;
  function Companion_getInstance() {
    if (Companion_instance == null)
      new Companion();
    return Companion_instance;
  }
  function $serializer() {
    $serializer_instance = this;
    var tmp0_serialDesc = new PluginGeneratedSerialDescriptor('Item', this, 7);
    tmp0_serialDesc.addElement_5pzumi_k$('id', true);
    tmp0_serialDesc.addElement_5pzumi_k$('category', false);
    tmp0_serialDesc.addElement_5pzumi_k$('text', false);
    tmp0_serialDesc.addElement_5pzumi_k$('status', false);
    tmp0_serialDesc.addElement_5pzumi_k$('quote', true);
    tmp0_serialDesc.addElement_5pzumi_k$('byUser', true);
    tmp0_serialDesc.addElement_5pzumi_k$('decision', true);
    this.descriptor_1 = tmp0_serialDesc;
  }
  protoOf($serializer).serialize_thr4zh_k$ = function (encoder, value) {
    var tmp0_desc = this.descriptor_1;
    var tmp1_output = encoder.beginStructure_yljocp_k$(tmp0_desc);
    var tmp2_cached = Companion_getInstance().$childSerializers_1;
    if (tmp1_output.shouldEncodeElementDefault_x8eyid_k$(tmp0_desc, 0) ? true : !(value.id_1 === '')) {
      tmp1_output.encodeStringElement_1n5wu2_k$(tmp0_desc, 0, value.id_1);
    }
    tmp1_output.encodeSerializableElement_isqxcl_k$(tmp0_desc, 1, tmp2_cached[1].get_value_j01efc_k$(), value.category_1);
    tmp1_output.encodeStringElement_1n5wu2_k$(tmp0_desc, 2, value.text_1);
    tmp1_output.encodeSerializableElement_isqxcl_k$(tmp0_desc, 3, tmp2_cached[3].get_value_j01efc_k$(), value.status_1);
    if (tmp1_output.shouldEncodeElementDefault_x8eyid_k$(tmp0_desc, 4) ? true : !(value.quote_1 === '')) {
      tmp1_output.encodeStringElement_1n5wu2_k$(tmp0_desc, 4, value.quote_1);
    }
    if (tmp1_output.shouldEncodeElementDefault_x8eyid_k$(tmp0_desc, 5) ? true : !(value.byUser_1 === false)) {
      tmp1_output.encodeBooleanElement_ydht7q_k$(tmp0_desc, 5, value.byUser_1);
    }
    if (tmp1_output.shouldEncodeElementDefault_x8eyid_k$(tmp0_desc, 6) ? true : !value.decision_1.equals(Companion_getInstance_2().forCategory_ndmw0d_k$(value.category_1))) {
      tmp1_output.encodeSerializableElement_isqxcl_k$(tmp0_desc, 6, tmp2_cached[6].get_value_j01efc_k$(), value.decision_1);
    }
    tmp1_output.endStructure_1xqz0n_k$(tmp0_desc);
  };
  protoOf($serializer).serialize_5ase3y_k$ = function (encoder, value) {
    return this.serialize_thr4zh_k$(encoder, value instanceof Item ? value : THROW_CCE());
  };
  protoOf($serializer).deserialize_sy6x50_k$ = function (decoder) {
    var tmp0_desc = this.descriptor_1;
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
    var tmp11_input = decoder.beginStructure_yljocp_k$(tmp0_desc);
    var tmp12_cached = Companion_getInstance().$childSerializers_1;
    if (tmp11_input.decodeSequentially_xlblqy_k$()) {
      tmp4_local0 = tmp11_input.decodeStringElement_3oenpg_k$(tmp0_desc, 0);
      tmp3_bitMask0 = tmp3_bitMask0 | 1;
      tmp5_local1 = tmp11_input.decodeSerializableElement_uahnnv_k$(tmp0_desc, 1, tmp12_cached[1].get_value_j01efc_k$(), tmp5_local1);
      tmp3_bitMask0 = tmp3_bitMask0 | 2;
      tmp6_local2 = tmp11_input.decodeStringElement_3oenpg_k$(tmp0_desc, 2);
      tmp3_bitMask0 = tmp3_bitMask0 | 4;
      tmp7_local3 = tmp11_input.decodeSerializableElement_uahnnv_k$(tmp0_desc, 3, tmp12_cached[3].get_value_j01efc_k$(), tmp7_local3);
      tmp3_bitMask0 = tmp3_bitMask0 | 8;
      tmp8_local4 = tmp11_input.decodeStringElement_3oenpg_k$(tmp0_desc, 4);
      tmp3_bitMask0 = tmp3_bitMask0 | 16;
      tmp9_local5 = tmp11_input.decodeBooleanElement_vuyhtj_k$(tmp0_desc, 5);
      tmp3_bitMask0 = tmp3_bitMask0 | 32;
      tmp10_local6 = tmp11_input.decodeSerializableElement_uahnnv_k$(tmp0_desc, 6, tmp12_cached[6].get_value_j01efc_k$(), tmp10_local6);
      tmp3_bitMask0 = tmp3_bitMask0 | 64;
    } else
      while (tmp1_flag) {
        tmp2_index = tmp11_input.decodeElementIndex_bstkhp_k$(tmp0_desc);
        switch (tmp2_index) {
          case -1:
            tmp1_flag = false;
            break;
          case 0:
            tmp4_local0 = tmp11_input.decodeStringElement_3oenpg_k$(tmp0_desc, 0);
            tmp3_bitMask0 = tmp3_bitMask0 | 1;
            break;
          case 1:
            tmp5_local1 = tmp11_input.decodeSerializableElement_uahnnv_k$(tmp0_desc, 1, tmp12_cached[1].get_value_j01efc_k$(), tmp5_local1);
            tmp3_bitMask0 = tmp3_bitMask0 | 2;
            break;
          case 2:
            tmp6_local2 = tmp11_input.decodeStringElement_3oenpg_k$(tmp0_desc, 2);
            tmp3_bitMask0 = tmp3_bitMask0 | 4;
            break;
          case 3:
            tmp7_local3 = tmp11_input.decodeSerializableElement_uahnnv_k$(tmp0_desc, 3, tmp12_cached[3].get_value_j01efc_k$(), tmp7_local3);
            tmp3_bitMask0 = tmp3_bitMask0 | 8;
            break;
          case 4:
            tmp8_local4 = tmp11_input.decodeStringElement_3oenpg_k$(tmp0_desc, 4);
            tmp3_bitMask0 = tmp3_bitMask0 | 16;
            break;
          case 5:
            tmp9_local5 = tmp11_input.decodeBooleanElement_vuyhtj_k$(tmp0_desc, 5);
            tmp3_bitMask0 = tmp3_bitMask0 | 32;
            break;
          case 6:
            tmp10_local6 = tmp11_input.decodeSerializableElement_uahnnv_k$(tmp0_desc, 6, tmp12_cached[6].get_value_j01efc_k$(), tmp10_local6);
            tmp3_bitMask0 = tmp3_bitMask0 | 64;
            break;
          default:
            throw UnknownFieldException_init_$Create$(tmp2_index);
        }
      }
    tmp11_input.endStructure_1xqz0n_k$(tmp0_desc);
    return Item_init_$Create$(tmp3_bitMask0, tmp4_local0, tmp5_local1, tmp6_local2, tmp7_local3, tmp8_local4, tmp9_local5, tmp10_local6, null);
  };
  protoOf($serializer).get_descriptor_wjt6a0_k$ = function () {
    return this.descriptor_1;
  };
  protoOf($serializer).childSerializers_5ghqw5_k$ = function () {
    var tmp0_cached = Companion_getInstance().$childSerializers_1;
    // Inline function 'kotlin.arrayOf' call
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    return [StringSerializer_getInstance(), tmp0_cached[1].get_value_j01efc_k$(), StringSerializer_getInstance(), tmp0_cached[3].get_value_j01efc_k$(), StringSerializer_getInstance(), BooleanSerializer_getInstance(), tmp0_cached[6].get_value_j01efc_k$()];
  };
  var $serializer_instance;
  function $serializer_getInstance() {
    if ($serializer_instance == null)
      new $serializer();
    return $serializer_instance;
  }
  function Item_init_$Init$(seen0, id, category, text, status, quote, byUser, decision, serializationConstructorMarker, $this) {
    if (!(14 === (14 & seen0))) {
      throwMissingFieldException(seen0, 14, $serializer_getInstance().descriptor_1);
    }
    if (0 === (seen0 & 1))
      $this.id_1 = '';
    else
      $this.id_1 = id;
    $this.category_1 = category;
    $this.text_1 = text;
    $this.status_1 = status;
    if (0 === (seen0 & 16))
      $this.quote_1 = '';
    else
      $this.quote_1 = quote;
    if (0 === (seen0 & 32))
      $this.byUser_1 = false;
    else
      $this.byUser_1 = byUser;
    if (0 === (seen0 & 64))
      $this.decision_1 = Companion_getInstance_2().forCategory_ndmw0d_k$($this.category_1);
    else
      $this.decision_1 = decision;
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
    decision = decision === VOID ? Companion_getInstance_2().forCategory_ndmw0d_k$(category) : decision;
    this.id_1 = id;
    this.category_1 = category;
    this.text_1 = text;
    this.status_1 = status;
    this.quote_1 = quote;
    this.byUser_1 = byUser;
    this.decision_1 = decision;
  }
  protoOf(Item).get_id_kntnx8_k$ = function () {
    return this.id_1;
  };
  protoOf(Item).get_category_uyv41l_k$ = function () {
    return this.category_1;
  };
  protoOf(Item).get_text_wouvsm_k$ = function () {
    return this.text_1;
  };
  protoOf(Item).get_status_jnf6d7_k$ = function () {
    return this.status_1;
  };
  protoOf(Item).get_quote_ixn9eb_k$ = function () {
    return this.quote_1;
  };
  protoOf(Item).get_byUser_bo6vnv_k$ = function () {
    return this.byUser_1;
  };
  protoOf(Item).get_decision_mg4f2z_k$ = function () {
    return this.decision_1;
  };
  protoOf(Item).component1_7eebsc_k$ = function () {
    return this.id_1;
  };
  protoOf(Item).component2_7eebsb_k$ = function () {
    return this.category_1;
  };
  protoOf(Item).component3_7eebsa_k$ = function () {
    return this.text_1;
  };
  protoOf(Item).component4_7eebs9_k$ = function () {
    return this.status_1;
  };
  protoOf(Item).component5_7eebs8_k$ = function () {
    return this.quote_1;
  };
  protoOf(Item).component6_7eebs7_k$ = function () {
    return this.byUser_1;
  };
  protoOf(Item).component7_7eebs6_k$ = function () {
    return this.decision_1;
  };
  protoOf(Item).copy_f8ll7w_k$ = function (id, category, text, status, quote, byUser, decision) {
    return new Item(id, category, text, status, quote, byUser, decision);
  };
  protoOf(Item).copy$default_khiri1_k$ = function (id, category, text, status, quote, byUser, decision, $super) {
    id = id === VOID ? this.id_1 : id;
    category = category === VOID ? this.category_1 : category;
    text = text === VOID ? this.text_1 : text;
    status = status === VOID ? this.status_1 : status;
    quote = quote === VOID ? this.quote_1 : quote;
    byUser = byUser === VOID ? this.byUser_1 : byUser;
    decision = decision === VOID ? this.decision_1 : decision;
    return $super === VOID ? this.copy_f8ll7w_k$(id, category, text, status, quote, byUser, decision) : $super.copy_f8ll7w_k$.call(this, id, category, text, status, quote, byUser, decision);
  };
  protoOf(Item).toString = function () {
    return 'Item(id=' + this.id_1 + ', category=' + this.category_1.toString() + ', text=' + this.text_1 + ', status=' + this.status_1.toString() + ', quote=' + this.quote_1 + ', byUser=' + this.byUser_1 + ', decision=' + this.decision_1.toString() + ')';
  };
  protoOf(Item).hashCode = function () {
    var result = getStringHashCode(this.id_1);
    result = imul(result, 31) + this.category_1.hashCode() | 0;
    result = imul(result, 31) + getStringHashCode(this.text_1) | 0;
    result = imul(result, 31) + this.status_1.hashCode() | 0;
    result = imul(result, 31) + getStringHashCode(this.quote_1) | 0;
    result = imul(result, 31) + getBooleanHashCode(this.byUser_1) | 0;
    result = imul(result, 31) + this.decision_1.hashCode() | 0;
    return result;
  };
  protoOf(Item).equals = function (other) {
    if (this === other)
      return true;
    if (!(other instanceof Item))
      return false;
    if (!(this.id_1 === other.id_1))
      return false;
    if (!this.category_1.equals(other.category_1))
      return false;
    if (!(this.text_1 === other.text_1))
      return false;
    if (!this.status_1.equals(other.status_1))
      return false;
    if (!(this.quote_1 === other.quote_1))
      return false;
    if (!(this.byUser_1 === other.byUser_1))
      return false;
    if (!this.decision_1.equals(other.decision_1))
      return false;
    return true;
  };
  function _get_$cachedSerializer__te6jhj($this) {
    return $this.$cachedSerializer$delegate_1.get_value_j01efc_k$();
  }
  function Status$Companion$_anonymous__179rfh() {
    return createSimpleEnumSerializer('Status', values());
  }
  var Status_CONFIRMED_instance;
  var Status_UNCLEAR_instance;
  var Status_MISSING_instance;
  function values() {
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
  function get_entries() {
    if ($ENTRIES == null)
      $ENTRIES = enumEntries(values());
    return $ENTRIES;
  }
  function Companion_0() {
    Companion_instance_0 = this;
    var tmp = this;
    var tmp_0 = LazyThreadSafetyMode_PUBLICATION_getInstance();
    tmp.$cachedSerializer$delegate_1 = lazy(tmp_0, Status$Companion$_anonymous__179rfh);
  }
  protoOf(Companion_0).serializer_9w0wvi_k$ = function () {
    return _get_$cachedSerializer__te6jhj(this);
  };
  protoOf(Companion_0).serializer_nv39qc_k$ = function (typeParamsSerializers) {
    return this.serializer_9w0wvi_k$();
  };
  var Companion_instance_0;
  function Companion_getInstance_0() {
    Status_initEntries();
    if (Companion_instance_0 == null)
      new Companion_0();
    return Companion_instance_0;
  }
  var Status_entriesInitialized;
  function Status_initEntries() {
    if (Status_entriesInitialized)
      return Unit_getInstance();
    Status_entriesInitialized = true;
    Status_CONFIRMED_instance = new Status('CONFIRMED', 0);
    Status_UNCLEAR_instance = new Status('UNCLEAR', 1);
    Status_MISSING_instance = new Status('MISSING', 2);
    Companion_getInstance_0();
  }
  var $ENTRIES;
  function Status(name, ordinal) {
    Enum.call(this, name, ordinal);
  }
  function _get_$cachedSerializer__te6jhj_0($this) {
    return $this.$cachedSerializer$delegate_1.get_value_j01efc_k$();
  }
  function Category$Companion$_anonymous__i5239t() {
    return createSimpleEnumSerializer('Category', values_0());
  }
  var Category_DELIVERABLE_instance;
  var Category_FEATURE_instance;
  var Category_CONSTRAINT_instance;
  var Category_DATE_instance;
  var Category_RESPONSIBILITY_instance;
  var Category_CONTENT_instance;
  var Category_DONE_instance;
  function values_0() {
    return [Category_DELIVERABLE_getInstance(), Category_FEATURE_getInstance(), Category_CONSTRAINT_getInstance(), Category_DATE_getInstance(), Category_RESPONSIBILITY_getInstance(), Category_CONTENT_getInstance(), Category_DONE_getInstance()];
  }
  function valueOf_0(value) {
    switch (value) {
      case 'DELIVERABLE':
        return Category_DELIVERABLE_getInstance();
      case 'FEATURE':
        return Category_FEATURE_getInstance();
      case 'CONSTRAINT':
        return Category_CONSTRAINT_getInstance();
      case 'DATE':
        return Category_DATE_getInstance();
      case 'RESPONSIBILITY':
        return Category_RESPONSIBILITY_getInstance();
      case 'CONTENT':
        return Category_CONTENT_getInstance();
      case 'DONE':
        return Category_DONE_getInstance();
      default:
        Category_initEntries();
        THROW_IAE('No enum constant Category.' + value);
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
    tmp.$cachedSerializer$delegate_1 = lazy(tmp_0, Category$Companion$_anonymous__i5239t);
  }
  protoOf(Companion_1).serializer_9w0wvi_k$ = function () {
    return _get_$cachedSerializer__te6jhj_0(this);
  };
  protoOf(Companion_1).serializer_nv39qc_k$ = function (typeParamsSerializers) {
    return this.serializer_9w0wvi_k$();
  };
  var Companion_instance_1;
  function Companion_getInstance_1() {
    Category_initEntries();
    if (Companion_instance_1 == null)
      new Companion_1();
    return Companion_instance_1;
  }
  var Category_entriesInitialized;
  function Category_initEntries() {
    if (Category_entriesInitialized)
      return Unit_getInstance();
    Category_entriesInitialized = true;
    Category_DELIVERABLE_instance = new Category('DELIVERABLE', 0, 'Deliverables');
    Category_FEATURE_instance = new Category('FEATURE', 1, 'Features');
    Category_CONSTRAINT_instance = new Category('CONSTRAINT', 2, 'Constraints');
    Category_DATE_instance = new Category('DATE', 3, 'Dates');
    Category_RESPONSIBILITY_instance = new Category('RESPONSIBILITY', 4, 'Responsibilities');
    Category_CONTENT_instance = new Category('CONTENT', 5, 'Content');
    Category_DONE_instance = new Category('DONE', 6, 'Definition of done');
    Companion_getInstance_1();
  }
  var $ENTRIES_0;
  function Category(name, ordinal, title) {
    Enum.call(this, name, ordinal);
    this.title_1 = title;
  }
  protoOf(Category).get_title_iz32un_k$ = function () {
    return this.title_1;
  };
  function _get_$cachedSerializer__te6jhj_1($this) {
    return $this.$cachedSerializer$delegate_1.get_value_j01efc_k$();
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
  function Companion_2() {
    Companion_instance_2 = this;
    var tmp = this;
    var tmp_0 = LazyThreadSafetyMode_PUBLICATION_getInstance();
    tmp.$cachedSerializer$delegate_1 = lazy(tmp_0, Decision$Companion$_anonymous__a7xj65);
  }
  protoOf(Companion_2).forCategory_ndmw0d_k$ = function (category) {
    var tmp0 = get_entries_1();
    var tmp$ret$1;
    $l$block: {
      // Inline function 'kotlin.collections.first' call
      var _iterator__ex2g4s = tmp0.iterator_jk1svi_k$();
      while (_iterator__ex2g4s.hasNext_bitz1p_k$()) {
        var element = _iterator__ex2g4s.next_20eer_k$();
        if (element.category_1.equals(category)) {
          tmp$ret$1 = element;
          break $l$block;
        }
      }
      throw NoSuchElementException_init_$Create$('Collection contains no element matching the predicate.');
    }
    return tmp$ret$1;
  };
  protoOf(Companion_2).serializer_9w0wvi_k$ = function () {
    return _get_$cachedSerializer__te6jhj_1(this);
  };
  protoOf(Companion_2).serializer_nv39qc_k$ = function (typeParamsSerializers) {
    return this.serializer_9w0wvi_k$();
  };
  var Companion_instance_2;
  function Companion_getInstance_2() {
    Decision_initEntries();
    if (Companion_instance_2 == null)
      new Companion_2();
    return Companion_instance_2;
  }
  function values_1() {
    return [Decision_PAGES_getInstance(), Decision_FEATURES_getInstance(), Decision_STYLE_getInstance(), Decision_DEADLINE_getInstance(), Decision_CONTENT_getInstance(), Decision_DEFINITION_OF_DONE_getInstance(), Decision_RESPONSIBILITIES_getInstance(), Decision_BUDGET_getInstance()];
  }
  function valueOf_1(value) {
    switch (value) {
      case 'PAGES':
        return Decision_PAGES_getInstance();
      case 'FEATURES':
        return Decision_FEATURES_getInstance();
      case 'STYLE':
        return Decision_STYLE_getInstance();
      case 'DEADLINE':
        return Decision_DEADLINE_getInstance();
      case 'CONTENT':
        return Decision_CONTENT_getInstance();
      case 'DEFINITION_OF_DONE':
        return Decision_DEFINITION_OF_DONE_getInstance();
      case 'RESPONSIBILITIES':
        return Decision_RESPONSIBILITIES_getInstance();
      case 'BUDGET':
        return Decision_BUDGET_getInstance();
      default:
        Decision_initEntries();
        THROW_IAE('No enum constant Decision.' + value);
        break;
    }
  }
  function get_entries_1() {
    if ($ENTRIES_1 == null)
      $ENTRIES_1 = enumEntries(values_1());
    return $ENTRIES_1;
  }
  var Decision_entriesInitialized;
  function Decision_initEntries() {
    if (Decision_entriesInitialized)
      return Unit_getInstance();
    Decision_entriesInitialized = true;
    Decision_PAGES_instance = new Decision('PAGES', 0, Category_DELIVERABLE_getInstance(), 'Number of pages', 'How many pages are required?');
    Decision_FEATURES_instance = new Decision('FEATURES', 1, Category_FEATURE_getInstance(), 'Required features and functionality', 'Which features and functionality are required?');
    Decision_STYLE_instance = new Decision('STYLE', 2, Category_FEATURE_getInstance(), 'Visual style', 'What do you mean by modern?', false);
    Decision_DEADLINE_instance = new Decision('DEADLINE', 3, Category_DATE_getInstance(), 'Deadline', 'What is the target deadline?');
    Decision_CONTENT_instance = new Decision('CONTENT', 4, Category_CONTENT_getInstance(), 'Content and assets', 'Who will provide the text, images, and other content?');
    Decision_DEFINITION_OF_DONE_instance = new Decision('DEFINITION_OF_DONE', 5, Category_DONE_getInstance(), 'Acceptance criteria', 'What must be true for the work to be considered complete?');
    Decision_RESPONSIBILITIES_instance = new Decision('RESPONSIBILITIES', 6, Category_RESPONSIBILITY_getInstance(), 'Responsibilities', 'Who is responsible for each part of the work?');
    Decision_BUDGET_instance = new Decision('BUDGET', 7, Category_CONSTRAINT_getInstance(), 'Budget', 'What is the available budget?');
    Companion_getInstance_2();
  }
  var $ENTRIES_1;
  function Decision(name, ordinal, category, missingText, fallbackQuestion, requiredForCoverage) {
    requiredForCoverage = requiredForCoverage === VOID ? true : requiredForCoverage;
    Enum.call(this, name, ordinal);
    this.category_1 = category;
    this.missingText_1 = missingText;
    this.fallbackQuestion_1 = fallbackQuestion;
    this.requiredForCoverage_1 = requiredForCoverage;
  }
  protoOf(Decision).get_category_uyv41l_k$ = function () {
    return this.category_1;
  };
  protoOf(Decision).get_missingText_yu9c52_k$ = function () {
    return this.missingText_1;
  };
  protoOf(Decision).get_fallbackQuestion_jt6jin_k$ = function () {
    return this.fallbackQuestion_1;
  };
  protoOf(Decision).get_requiredForCoverage_v5ba9j_k$ = function () {
    return this.requiredForCoverage_1;
  };
  function _get_$childSerializers__r2zwns_0($this) {
    return $this.$childSerializers_1;
  }
  function Review$Companion$$childSerializers$_anonymous__gva7n2() {
    return new ArrayListSerializer($serializer_getInstance());
  }
  function Review$Companion$$childSerializers$_anonymous__gva7n2_0() {
    return new ArrayListSerializer($serializer_getInstance_1());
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
    tmp.$childSerializers_1 = [null, tmp_1, lazy(tmp_2, Review$Companion$$childSerializers$_anonymous__gva7n2_0)];
  }
  protoOf(Companion_3).serializer_9w0wvi_k$ = function () {
    return $serializer_getInstance_0();
  };
  var Companion_instance_3;
  function Companion_getInstance_3() {
    if (Companion_instance_3 == null)
      new Companion_3();
    return Companion_instance_3;
  }
  function $serializer_0() {
    $serializer_instance_0 = this;
    var tmp0_serialDesc = new PluginGeneratedSerialDescriptor('Review', this, 3);
    tmp0_serialDesc.addElement_5pzumi_k$('isProject', false);
    tmp0_serialDesc.addElement_5pzumi_k$('items', true);
    tmp0_serialDesc.addElement_5pzumi_k$('questions', true);
    this.descriptor_1 = tmp0_serialDesc;
  }
  protoOf($serializer_0).serialize_qw88gu_k$ = function (encoder, value) {
    var tmp0_desc = this.descriptor_1;
    var tmp1_output = encoder.beginStructure_yljocp_k$(tmp0_desc);
    var tmp2_cached = Companion_getInstance_3().$childSerializers_1;
    tmp1_output.encodeBooleanElement_ydht7q_k$(tmp0_desc, 0, value.isProject_1);
    if (tmp1_output.shouldEncodeElementDefault_x8eyid_k$(tmp0_desc, 1) ? true : !equals(value.items_1, emptyList())) {
      tmp1_output.encodeSerializableElement_isqxcl_k$(tmp0_desc, 1, tmp2_cached[1].get_value_j01efc_k$(), value.items_1);
    }
    if (tmp1_output.shouldEncodeElementDefault_x8eyid_k$(tmp0_desc, 2) ? true : !equals(value.questions_1, emptyList())) {
      tmp1_output.encodeSerializableElement_isqxcl_k$(tmp0_desc, 2, tmp2_cached[2].get_value_j01efc_k$(), value.questions_1);
    }
    tmp1_output.endStructure_1xqz0n_k$(tmp0_desc);
  };
  protoOf($serializer_0).serialize_5ase3y_k$ = function (encoder, value) {
    return this.serialize_qw88gu_k$(encoder, value instanceof Review ? value : THROW_CCE());
  };
  protoOf($serializer_0).deserialize_sy6x50_k$ = function (decoder) {
    var tmp0_desc = this.descriptor_1;
    var tmp1_flag = true;
    var tmp2_index = 0;
    var tmp3_bitMask0 = 0;
    var tmp4_local0 = false;
    var tmp5_local1 = null;
    var tmp6_local2 = null;
    var tmp7_input = decoder.beginStructure_yljocp_k$(tmp0_desc);
    var tmp8_cached = Companion_getInstance_3().$childSerializers_1;
    if (tmp7_input.decodeSequentially_xlblqy_k$()) {
      tmp4_local0 = tmp7_input.decodeBooleanElement_vuyhtj_k$(tmp0_desc, 0);
      tmp3_bitMask0 = tmp3_bitMask0 | 1;
      tmp5_local1 = tmp7_input.decodeSerializableElement_uahnnv_k$(tmp0_desc, 1, tmp8_cached[1].get_value_j01efc_k$(), tmp5_local1);
      tmp3_bitMask0 = tmp3_bitMask0 | 2;
      tmp6_local2 = tmp7_input.decodeSerializableElement_uahnnv_k$(tmp0_desc, 2, tmp8_cached[2].get_value_j01efc_k$(), tmp6_local2);
      tmp3_bitMask0 = tmp3_bitMask0 | 4;
    } else
      while (tmp1_flag) {
        tmp2_index = tmp7_input.decodeElementIndex_bstkhp_k$(tmp0_desc);
        switch (tmp2_index) {
          case -1:
            tmp1_flag = false;
            break;
          case 0:
            tmp4_local0 = tmp7_input.decodeBooleanElement_vuyhtj_k$(tmp0_desc, 0);
            tmp3_bitMask0 = tmp3_bitMask0 | 1;
            break;
          case 1:
            tmp5_local1 = tmp7_input.decodeSerializableElement_uahnnv_k$(tmp0_desc, 1, tmp8_cached[1].get_value_j01efc_k$(), tmp5_local1);
            tmp3_bitMask0 = tmp3_bitMask0 | 2;
            break;
          case 2:
            tmp6_local2 = tmp7_input.decodeSerializableElement_uahnnv_k$(tmp0_desc, 2, tmp8_cached[2].get_value_j01efc_k$(), tmp6_local2);
            tmp3_bitMask0 = tmp3_bitMask0 | 4;
            break;
          default:
            throw UnknownFieldException_init_$Create$(tmp2_index);
        }
      }
    tmp7_input.endStructure_1xqz0n_k$(tmp0_desc);
    return Review_init_$Create$(tmp3_bitMask0, tmp4_local0, tmp5_local1, tmp6_local2, null);
  };
  protoOf($serializer_0).get_descriptor_wjt6a0_k$ = function () {
    return this.descriptor_1;
  };
  protoOf($serializer_0).childSerializers_5ghqw5_k$ = function () {
    var tmp0_cached = Companion_getInstance_3().$childSerializers_1;
    // Inline function 'kotlin.arrayOf' call
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    return [BooleanSerializer_getInstance(), tmp0_cached[1].get_value_j01efc_k$(), tmp0_cached[2].get_value_j01efc_k$()];
  };
  var $serializer_instance_0;
  function $serializer_getInstance_0() {
    if ($serializer_instance_0 == null)
      new $serializer_0();
    return $serializer_instance_0;
  }
  function Review_init_$Init$(seen0, isProject, items, questions, serializationConstructorMarker, $this) {
    if (!(1 === (1 & seen0))) {
      throwMissingFieldException(seen0, 1, $serializer_getInstance_0().descriptor_1);
    }
    $this.isProject_1 = isProject;
    if (0 === (seen0 & 2))
      $this.items_1 = emptyList();
    else
      $this.items_1 = items;
    if (0 === (seen0 & 4))
      $this.questions_1 = emptyList();
    else
      $this.questions_1 = questions;
    return $this;
  }
  function Review_init_$Create$(seen0, isProject, items, questions, serializationConstructorMarker) {
    return Review_init_$Init$(seen0, isProject, items, questions, serializationConstructorMarker, objectCreate(protoOf(Review)));
  }
  function Review(isProject, items, questions) {
    Companion_getInstance_3();
    items = items === VOID ? emptyList() : items;
    questions = questions === VOID ? emptyList() : questions;
    this.isProject_1 = isProject;
    this.items_1 = items;
    this.questions_1 = questions;
  }
  protoOf(Review).get_isProject_66tgka_k$ = function () {
    return this.isProject_1;
  };
  protoOf(Review).get_items_it823b_k$ = function () {
    return this.items_1;
  };
  protoOf(Review).get_questions_kyknz0_k$ = function () {
    return this.questions_1;
  };
  protoOf(Review).component1_7eebsc_k$ = function () {
    return this.isProject_1;
  };
  protoOf(Review).component2_7eebsb_k$ = function () {
    return this.items_1;
  };
  protoOf(Review).component3_7eebsa_k$ = function () {
    return this.questions_1;
  };
  protoOf(Review).copy_hnyyar_k$ = function (isProject, items, questions) {
    return new Review(isProject, items, questions);
  };
  protoOf(Review).copy$default_xgr5iv_k$ = function (isProject, items, questions, $super) {
    isProject = isProject === VOID ? this.isProject_1 : isProject;
    items = items === VOID ? this.items_1 : items;
    questions = questions === VOID ? this.questions_1 : questions;
    return $super === VOID ? this.copy_hnyyar_k$(isProject, items, questions) : $super.copy_hnyyar_k$.call(this, isProject, items, questions);
  };
  protoOf(Review).toString = function () {
    return 'Review(isProject=' + this.isProject_1 + ', items=' + toString(this.items_1) + ', questions=' + toString(this.questions_1) + ')';
  };
  protoOf(Review).hashCode = function () {
    var result = getBooleanHashCode(this.isProject_1);
    result = imul(result, 31) + hashCode(this.items_1) | 0;
    result = imul(result, 31) + hashCode(this.questions_1) | 0;
    return result;
  };
  protoOf(Review).equals = function (other) {
    if (this === other)
      return true;
    if (!(other instanceof Review))
      return false;
    if (!(this.isProject_1 === other.isProject_1))
      return false;
    if (!equals(this.items_1, other.items_1))
      return false;
    if (!equals(this.questions_1, other.questions_1))
      return false;
    return true;
  };
  function _get_$childSerializers__r2zwns_1($this) {
    return $this.$childSerializers_1;
  }
  function DecisionQuestion$Companion$$childSerializers$_anonymous__ew2zpk() {
    return Companion_getInstance_2().serializer_9w0wvi_k$();
  }
  function Companion_4() {
    Companion_instance_4 = this;
    var tmp = this;
    var tmp_0 = LazyThreadSafetyMode_PUBLICATION_getInstance();
    // Inline function 'kotlin.arrayOf' call
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    tmp.$childSerializers_1 = [lazy(tmp_0, DecisionQuestion$Companion$$childSerializers$_anonymous__ew2zpk), null];
  }
  protoOf(Companion_4).serializer_9w0wvi_k$ = function () {
    return $serializer_getInstance_1();
  };
  var Companion_instance_4;
  function Companion_getInstance_4() {
    if (Companion_instance_4 == null)
      new Companion_4();
    return Companion_instance_4;
  }
  function $serializer_1() {
    $serializer_instance_1 = this;
    var tmp0_serialDesc = new PluginGeneratedSerialDescriptor('DecisionQuestion', this, 2);
    tmp0_serialDesc.addElement_5pzumi_k$('decision', false);
    tmp0_serialDesc.addElement_5pzumi_k$('text', false);
    this.descriptor_1 = tmp0_serialDesc;
  }
  protoOf($serializer_1).serialize_piu82c_k$ = function (encoder, value) {
    var tmp0_desc = this.descriptor_1;
    var tmp1_output = encoder.beginStructure_yljocp_k$(tmp0_desc);
    var tmp2_cached = Companion_getInstance_4().$childSerializers_1;
    tmp1_output.encodeSerializableElement_isqxcl_k$(tmp0_desc, 0, tmp2_cached[0].get_value_j01efc_k$(), value.decision_1);
    tmp1_output.encodeStringElement_1n5wu2_k$(tmp0_desc, 1, value.text_1);
    tmp1_output.endStructure_1xqz0n_k$(tmp0_desc);
  };
  protoOf($serializer_1).serialize_5ase3y_k$ = function (encoder, value) {
    return this.serialize_piu82c_k$(encoder, value instanceof DecisionQuestion ? value : THROW_CCE());
  };
  protoOf($serializer_1).deserialize_sy6x50_k$ = function (decoder) {
    var tmp0_desc = this.descriptor_1;
    var tmp1_flag = true;
    var tmp2_index = 0;
    var tmp3_bitMask0 = 0;
    var tmp4_local0 = null;
    var tmp5_local1 = null;
    var tmp6_input = decoder.beginStructure_yljocp_k$(tmp0_desc);
    var tmp7_cached = Companion_getInstance_4().$childSerializers_1;
    if (tmp6_input.decodeSequentially_xlblqy_k$()) {
      tmp4_local0 = tmp6_input.decodeSerializableElement_uahnnv_k$(tmp0_desc, 0, tmp7_cached[0].get_value_j01efc_k$(), tmp4_local0);
      tmp3_bitMask0 = tmp3_bitMask0 | 1;
      tmp5_local1 = tmp6_input.decodeStringElement_3oenpg_k$(tmp0_desc, 1);
      tmp3_bitMask0 = tmp3_bitMask0 | 2;
    } else
      while (tmp1_flag) {
        tmp2_index = tmp6_input.decodeElementIndex_bstkhp_k$(tmp0_desc);
        switch (tmp2_index) {
          case -1:
            tmp1_flag = false;
            break;
          case 0:
            tmp4_local0 = tmp6_input.decodeSerializableElement_uahnnv_k$(tmp0_desc, 0, tmp7_cached[0].get_value_j01efc_k$(), tmp4_local0);
            tmp3_bitMask0 = tmp3_bitMask0 | 1;
            break;
          case 1:
            tmp5_local1 = tmp6_input.decodeStringElement_3oenpg_k$(tmp0_desc, 1);
            tmp3_bitMask0 = tmp3_bitMask0 | 2;
            break;
          default:
            throw UnknownFieldException_init_$Create$(tmp2_index);
        }
      }
    tmp6_input.endStructure_1xqz0n_k$(tmp0_desc);
    return DecisionQuestion_init_$Create$(tmp3_bitMask0, tmp4_local0, tmp5_local1, null);
  };
  protoOf($serializer_1).get_descriptor_wjt6a0_k$ = function () {
    return this.descriptor_1;
  };
  protoOf($serializer_1).childSerializers_5ghqw5_k$ = function () {
    // Inline function 'kotlin.arrayOf' call
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    return [Companion_getInstance_4().$childSerializers_1[0].get_value_j01efc_k$(), StringSerializer_getInstance()];
  };
  var $serializer_instance_1;
  function $serializer_getInstance_1() {
    if ($serializer_instance_1 == null)
      new $serializer_1();
    return $serializer_instance_1;
  }
  function DecisionQuestion_init_$Init$(seen0, decision, text, serializationConstructorMarker, $this) {
    if (!(3 === (3 & seen0))) {
      throwMissingFieldException(seen0, 3, $serializer_getInstance_1().descriptor_1);
    }
    $this.decision_1 = decision;
    $this.text_1 = text;
    return $this;
  }
  function DecisionQuestion_init_$Create$(seen0, decision, text, serializationConstructorMarker) {
    return DecisionQuestion_init_$Init$(seen0, decision, text, serializationConstructorMarker, objectCreate(protoOf(DecisionQuestion)));
  }
  function DecisionQuestion(decision, text) {
    Companion_getInstance_4();
    this.decision_1 = decision;
    this.text_1 = text;
  }
  protoOf(DecisionQuestion).get_decision_mg4f2z_k$ = function () {
    return this.decision_1;
  };
  protoOf(DecisionQuestion).get_text_wouvsm_k$ = function () {
    return this.text_1;
  };
  protoOf(DecisionQuestion).component1_7eebsc_k$ = function () {
    return this.decision_1;
  };
  protoOf(DecisionQuestion).component2_7eebsb_k$ = function () {
    return this.text_1;
  };
  protoOf(DecisionQuestion).copy_rkdlef_k$ = function (decision, text) {
    return new DecisionQuestion(decision, text);
  };
  protoOf(DecisionQuestion).copy$default_p437u4_k$ = function (decision, text, $super) {
    decision = decision === VOID ? this.decision_1 : decision;
    text = text === VOID ? this.text_1 : text;
    return $super === VOID ? this.copy_rkdlef_k$(decision, text) : $super.copy_rkdlef_k$.call(this, decision, text);
  };
  protoOf(DecisionQuestion).toString = function () {
    return 'DecisionQuestion(decision=' + this.decision_1.toString() + ', text=' + this.text_1 + ')';
  };
  protoOf(DecisionQuestion).hashCode = function () {
    var result = this.decision_1.hashCode();
    result = imul(result, 31) + getStringHashCode(this.text_1) | 0;
    return result;
  };
  protoOf(DecisionQuestion).equals = function (other) {
    if (this === other)
      return true;
    if (!(other instanceof DecisionQuestion))
      return false;
    if (!this.decision_1.equals(other.decision_1))
      return false;
    if (!(this.text_1 === other.text_1))
      return false;
    return true;
  };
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
  function _get_perClient__641ud3($this) {
    return $this.perClient_1;
  }
  function _get_total__aucycz($this) {
    return $this.total_1;
  }
  function _get_now__e6dlkr($this) {
    return $this.now_1;
  }
  function _get_hits__d7mmmj($this) {
    return $this.hits_1;
  }
  function RateLimiter$allow$lambda($t) {
    return function (it) {
      return compare(subtract($t, it), new Long(60000, 0)) >= 0;
    };
  }
  function RateLimiter$allow$lambda_0(it) {
    return it.isEmpty_y1axqb_k$();
  }
  function RateLimiter(perClient, total, now) {
    perClient = perClient === VOID ? 5 : perClient;
    total = total === VOID ? 30 : total;
    now = now === VOID ? monotonicMillis() : now;
    this.perClient_1 = perClient;
    this.total_1 = total;
    this.now_1 = now;
    this.hits_1 = HashMap_init_$Create$();
  }
  protoOf(RateLimiter).allow_nr3ucv_k$ = function (client) {
    var t = this.now_1();
    // Inline function 'kotlin.collections.forEach' call
    var _iterator__ex2g4s = this.hits_1.get_values_ksazhn_k$().iterator_jk1svi_k$();
    while (_iterator__ex2g4s.hasNext_bitz1p_k$()) {
      var element = _iterator__ex2g4s.next_20eer_k$();
      removeAll(element, RateLimiter$allow$lambda(t));
    }
    var tmp = this.hits_1.get_values_ksazhn_k$();
    removeAll_0(tmp, RateLimiter$allow$lambda_0);
    var tmp_0;
    var tmp0_safe_receiver = this.hits_1.get_wei43m_k$(client);
    var tmp1_elvis_lhs = tmp0_safe_receiver == null ? null : tmp0_safe_receiver.get_size_woubt6_k$();
    if ((tmp1_elvis_lhs == null ? 0 : tmp1_elvis_lhs) >= this.perClient_1) {
      tmp_0 = true;
    } else {
      // Inline function 'kotlin.collections.sumOf' call
      var sum = 0;
      var _iterator__ex2g4s_0 = this.hits_1.get_values_ksazhn_k$().iterator_jk1svi_k$();
      while (_iterator__ex2g4s_0.hasNext_bitz1p_k$()) {
        var element_0 = _iterator__ex2g4s_0.next_20eer_k$();
        var tmp_1 = sum;
        sum = tmp_1 + element_0.get_size_woubt6_k$() | 0;
      }
      tmp_0 = sum >= this.total_1;
    }
    if (tmp_0)
      return false;
    // Inline function 'kotlin.collections.getOrPut' call
    var this_0 = this.hits_1;
    var value = this_0.get_wei43m_k$(client);
    var tmp_2;
    if (value == null) {
      // Inline function 'kotlin.collections.mutableListOf' call
      var answer = ArrayList_init_$Create$();
      this_0.put_4fpzoq_k$(client, answer);
      tmp_2 = answer;
    } else {
      tmp_2 = value;
    }
    tmp_2.add_utx5q5_k$(t);
    return true;
  };
  function monotonicMillis() {
    var start = Monotonic_getInstance().markNow_ns2ype_k$();
    return monotonicMillis$lambda(start);
  }
  function monotonicMillis$lambda($start) {
    return function () {
      return _Duration___get_inWholeMilliseconds__impl__msfiry(ValueTimeMark__elapsedNow_impl_eonqvs($start));
    };
  }
  //region block: post-declaration
  protoOf($serializer).typeParametersSerializers_fr94fx_k$ = typeParametersSerializers;
  protoOf($serializer_0).typeParametersSerializers_fr94fx_k$ = typeParametersSerializers;
  protoOf($serializer_1).typeParametersSerializers_fr94fx_k$ = typeParametersSerializers;
  //endregion
  //region block: exports
  _.$_$ = _.$_$ || {};
  _.$_$.a = get_entries_0;
  _.$_$.b = get_entries_1;
  _.$_$.c = DecisionQuestion;
  _.$_$.d = Item;
  _.$_$.e = RateLimiter;
  _.$_$.f = Review;
  _.$_$.g = buildBrief;
  _.$_$.h = checklist;
  _.$_$.i = clean;
  _.$_$.j = ensureMissingPlaceholder;
  _.$_$.k = isGenericMissingItem;
  _.$_$.l = itemSummary;
  _.$_$.m = quoteExists;
  _.$_$.n = reconcileMissingPlaceholders;
  _.$_$.o = Category_DATE_getInstance;
  _.$_$.p = Category_DELIVERABLE_getInstance;
  _.$_$.q = Category_FEATURE_getInstance;
  _.$_$.r = Category_RESPONSIBILITY_getInstance;
  _.$_$.s = Decision_CONTENT_getInstance;
  _.$_$.t = Decision_DEADLINE_getInstance;
  _.$_$.u = Decision_DEFINITION_OF_DONE_getInstance;
  _.$_$.v = Decision_FEATURES_getInstance;
  _.$_$.w = Decision_PAGES_getInstance;
  _.$_$.x = Decision_RESPONSIBILITIES_getInstance;
  _.$_$.y = Decision_STYLE_getInstance;
  _.$_$.z = Status_CONFIRMED_getInstance;
  _.$_$.a1 = Status_MISSING_getInstance;
  _.$_$.b1 = Status_UNCLEAR_getInstance;
  _.$_$.c1 = Companion_getInstance_2;
  //endregion
  return _;
}));

//# sourceMappingURL=briefready-shared.js.map
