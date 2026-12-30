(function (factory) {
  if (typeof define === 'function' && define.amd)
    define(['exports', './kotlin-kotlin-stdlib.js'], factory);
  else if (typeof exports === 'object')
    factory(module.exports, require('./kotlin-kotlin-stdlib.js'));
  else {
    if (typeof globalThis['kotlin-kotlin-stdlib'] === 'undefined') {
      throw new Error("Error loading module 'kotlinx-html'. Its dependency 'kotlin-kotlin-stdlib' was not found. Please, check whether 'kotlin-kotlin-stdlib' is loaded prior to 'kotlinx-html'.");
    }
    globalThis['kotlinx-html'] = factory(typeof globalThis['kotlinx-html'] === 'undefined' ? {} : globalThis['kotlinx-html'], globalThis['kotlin-kotlin-stdlib']);
  }
}(function (_, kotlin_kotlin) {
  'use strict';
  //region block: imports
  var imul = Math.imul;
  var protoOf = kotlin_kotlin.$_$.y7;
  var initMetadataForInterface = kotlin_kotlin.$_$.f7;
  var getProgressionLastElement = kotlin_kotlin.$_$.z5;
  var LinkedHashMap_init_$Create$ = kotlin_kotlin.$_$.o;
  var Unit_instance = kotlin_kotlin.$_$.n3;
  var setOf = kotlin_kotlin.$_$.n5;
  var listOf = kotlin_kotlin.$_$.f5;
  var THROW_CCE = kotlin_kotlin.$_$.z9;
  var getStringHashCode = kotlin_kotlin.$_$.a7;
  var KtMap = kotlin_kotlin.$_$.w3;
  var Entry = kotlin_kotlin.$_$.v3;
  var initMetadataForClass = kotlin_kotlin.$_$.c7;
  var VOID = kotlin_kotlin.$_$.b;
  var emptyMap = kotlin_kotlin.$_$.u4;
  var initMetadataForObject = kotlin_kotlin.$_$.h7;
  var joinToString = kotlin_kotlin.$_$.a5;
  var KtSet = kotlin_kotlin.$_$.a4;
  var isInterface = kotlin_kotlin.$_$.q7;
  var LinkedHashMap_init_$Create$_0 = kotlin_kotlin.$_$.p;
  var KtMutableMap = kotlin_kotlin.$_$.y3;
  var enumEntries = kotlin_kotlin.$_$.y5;
  var Enum = kotlin_kotlin.$_$.t9;
  var collectionSizeOrDefault = kotlin_kotlin.$_$.f4;
  var mapCapacity = kotlin_kotlin.$_$.g5;
  var coerceAtLeast = kotlin_kotlin.$_$.c8;
  var LinkedHashMap_init_$Create$_1 = kotlin_kotlin.$_$.n;
  var ArrayList_init_$Create$ = kotlin_kotlin.$_$.f;
  var IllegalStateException_init_$Create$ = kotlin_kotlin.$_$.a1;
  var ensureNotNull = kotlin_kotlin.$_$.oa;
  var last = kotlin_kotlin.$_$.e5;
  var get_lastIndex = kotlin_kotlin.$_$.c5;
  var toString = kotlin_kotlin.$_$.a8;
  //endregion
  //region block: pre-declaration
  initMetadataForInterface(AttributeEnum, 'AttributeEnum');
  function unaryPlus(_this__u8e3s4) {
    this.p12(_this__u8e3s4);
  }
  function text(s) {
    this.k12().q12(s);
  }
  initMetadataForInterface(Tag, 'Tag');
  initMetadataForClass(SingletonStringMap, 'SingletonStringMap', VOID, VOID, [KtMap, Entry]);
  initMetadataForClass(Attribute, 'Attribute');
  initMetadataForClass(StringAttribute, 'StringAttribute', StringAttribute, Attribute);
  initMetadataForClass(StringSetAttribute, 'StringSetAttribute', StringSetAttribute, Attribute);
  initMetadataForClass(BooleanAttribute, 'BooleanAttribute', BooleanAttribute, Attribute);
  initMetadataForClass(TickerAttribute, 'TickerAttribute', TickerAttribute, Attribute);
  initMetadataForClass(EnumAttribute, 'EnumAttribute', VOID, Attribute);
  initMetadataForObject(StringEncoder, 'StringEncoder');
  initMetadataForObject(StringSetEncoder, 'StringSetEncoder');
  initMetadataForClass(BooleanEncoder, 'BooleanEncoder', BooleanEncoder);
  initMetadataForObject(TickerEncoder, 'TickerEncoder');
  initMetadataForClass(EnumEncoder, 'EnumEncoder');
  initMetadataForClass(DelegatingMap, 'DelegatingMap', VOID, VOID, [KtMutableMap]);
  initMetadataForClass(FinalizeConsumer, 'FinalizeConsumer');
  initMetadataForClass(AReferrerPolicy, 'AReferrerPolicy', VOID, Enum, [AttributeEnum, Enum]);
  initMetadataForClass(AreaShape, 'AreaShape', VOID, Enum, [AttributeEnum, Enum]);
  initMetadataForClass(ButtonFormEncType, 'ButtonFormEncType', VOID, Enum, [AttributeEnum, Enum]);
  initMetadataForClass(ButtonFormMethod, 'ButtonFormMethod', VOID, Enum, [AttributeEnum, Enum]);
  initMetadataForClass(ButtonType, 'ButtonType', VOID, Enum, [AttributeEnum, Enum]);
  initMetadataForClass(CommandType, 'CommandType', VOID, Enum, [AttributeEnum, Enum]);
  initMetadataForClass(Dir, 'Dir', VOID, Enum, [AttributeEnum, Enum]);
  initMetadataForClass(Draggable, 'Draggable', VOID, Enum, [AttributeEnum, Enum]);
  initMetadataForClass(FormEncType, 'FormEncType', VOID, Enum, [AttributeEnum, Enum]);
  initMetadataForClass(FormMethod, 'FormMethod', VOID, Enum, [AttributeEnum, Enum]);
  initMetadataForClass(IframeSandbox, 'IframeSandbox', VOID, Enum, [AttributeEnum, Enum]);
  initMetadataForClass(ImgLoading, 'ImgLoading', VOID, Enum, [AttributeEnum, Enum]);
  initMetadataForClass(InputFormEncType, 'InputFormEncType', VOID, Enum, [AttributeEnum, Enum]);
  initMetadataForClass(InputFormMethod, 'InputFormMethod', VOID, Enum, [AttributeEnum, Enum]);
  initMetadataForClass(InputType, 'InputType', VOID, Enum, [AttributeEnum, Enum]);
  initMetadataForClass(KeyGenKeyType, 'KeyGenKeyType', VOID, Enum, [AttributeEnum, Enum]);
  initMetadataForClass(LinkAs, 'LinkAs', VOID, Enum, [AttributeEnum, Enum]);
  initMetadataForClass(RunAt, 'RunAt', VOID, Enum, [AttributeEnum, Enum]);
  initMetadataForClass(ScriptCrossorigin, 'ScriptCrossorigin', VOID, Enum, [AttributeEnum, Enum]);
  initMetadataForClass(TextAreaWrap, 'TextAreaWrap', VOID, Enum, [AttributeEnum, Enum]);
  initMetadataForClass(ThScope, 'ThScope', VOID, Enum, [AttributeEnum, Enum]);
  initMetadataForClass(HTMLTag, 'HTMLTag', VOID, VOID, [Tag]);
  initMetadataForClass(BUTTON, 'BUTTON', VOID, HTMLTag, [HTMLTag, Tag]);
  initMetadataForClass(DIV, 'DIV', VOID, HTMLTag, [HTMLTag, Tag]);
  initMetadataForClass(H3, 'H3', VOID, HTMLTag, [HTMLTag, Tag]);
  initMetadataForClass(INPUT, 'INPUT', VOID, HTMLTag, [HTMLTag, Tag]);
  initMetadataForClass(LABEL, 'LABEL', VOID, HTMLTag, [HTMLTag, Tag]);
  initMetadataForClass(OPTION, 'OPTION', VOID, HTMLTag, [HTMLTag, Tag]);
  initMetadataForClass(Q, 'Q', VOID, HTMLTag, [HTMLTag, Tag]);
  initMetadataForClass(SELECT, 'SELECT', VOID, HTMLTag, [HTMLTag, Tag]);
  initMetadataForClass(STRONG, 'STRONG', VOID, HTMLTag, [HTMLTag, Tag]);
  initMetadataForClass(JSDOMBuilder, 'JSDOMBuilder');
  //endregion
  function get_emptyMap() {
    _init_properties_api_kt__c2p01k();
    return emptyMap_0;
  }
  var emptyMap_0;
  function AttributeEnum() {
  }
  function Tag() {
  }
  function attributesMapOf(key, value) {
    _init_properties_api_kt__c2p01k();
    return value == null ? get_emptyMap() : singletonMapOf(key, value);
  }
  function attributesMapOf_0(pairs) {
    _init_properties_api_kt__c2p01k();
    var result = null;
    var nestedLast = pairs.length - 1 | 0;
    var inductionVariable = 0;
    var last = getProgressionLastElement(0, nestedLast, 2);
    if (inductionVariable <= last)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 2 | 0;
        var k = pairs[i];
        var v = pairs[i + 1 | 0];
        if (!(k == null) && !(v == null)) {
          if (result == null) {
            // Inline function 'kotlin.collections.linkedMapOf' call
            result = LinkedHashMap_init_$Create$();
          }
          result.u1(k, v);
        }
      }
       while (!(i === last));
    var tmp0_elvis_lhs = result;
    return tmp0_elvis_lhs == null ? get_emptyMap() : tmp0_elvis_lhs;
  }
  function singletonMapOf(key, value) {
    _init_properties_api_kt__c2p01k();
    return new SingletonStringMap(key, value);
  }
  function SingletonStringMap(key, value) {
    this.r12_1 = key;
    this.s12_1 = value;
  }
  protoOf(SingletonStringMap).m1 = function () {
    return this.r12_1;
  };
  protoOf(SingletonStringMap).n1 = function () {
    return this.s12_1;
  };
  protoOf(SingletonStringMap).t1 = function () {
    return setOf(this);
  };
  protoOf(SingletonStringMap).r1 = function () {
    return setOf(this.r12_1);
  };
  protoOf(SingletonStringMap).k = function () {
    return 1;
  };
  protoOf(SingletonStringMap).s1 = function () {
    return listOf(this.s12_1);
  };
  protoOf(SingletonStringMap).t12 = function (key) {
    return key === this.r12_1;
  };
  protoOf(SingletonStringMap).o1 = function (key) {
    if (!(!(key == null) ? typeof key === 'string' : false))
      return false;
    return this.t12((!(key == null) ? typeof key === 'string' : false) ? key : THROW_CCE());
  };
  protoOf(SingletonStringMap).u12 = function (key) {
    return key === this.r12_1 ? this.s12_1 : null;
  };
  protoOf(SingletonStringMap).q1 = function (key) {
    if (!(!(key == null) ? typeof key === 'string' : false))
      return null;
    return this.u12((!(key == null) ? typeof key === 'string' : false) ? key : THROW_CCE());
  };
  protoOf(SingletonStringMap).q = function () {
    return false;
  };
  protoOf(SingletonStringMap).toString = function () {
    return 'SingletonStringMap(key=' + this.r12_1 + ', value=' + this.s12_1 + ')';
  };
  protoOf(SingletonStringMap).hashCode = function () {
    var result = getStringHashCode(this.r12_1);
    result = imul(result, 31) + getStringHashCode(this.s12_1) | 0;
    return result;
  };
  protoOf(SingletonStringMap).equals = function (other) {
    if (this === other)
      return true;
    if (!(other instanceof SingletonStringMap))
      return false;
    var tmp0_other_with_cast = other instanceof SingletonStringMap ? other : THROW_CCE();
    if (!(this.r12_1 === tmp0_other_with_cast.r12_1))
      return false;
    if (!(this.s12_1 === tmp0_other_with_cast.s12_1))
      return false;
    return true;
  };
  var properties_initialized_api_kt_zfwuc6;
  function _init_properties_api_kt__c2p01k() {
    if (!properties_initialized_api_kt_zfwuc6) {
      properties_initialized_api_kt_zfwuc6 = true;
      emptyMap_0 = emptyMap();
    }
  }
  function Attribute(encoder) {
    this.v12_1 = encoder;
  }
  protoOf(Attribute).w12 = function (thisRef, attributeName, value) {
    thisRef.m12().u1(attributeName, this.v12_1.x12(attributeName, value));
  };
  function StringAttribute() {
    Attribute.call(this, StringEncoder_instance);
  }
  function StringSetAttribute() {
    Attribute.call(this, StringSetEncoder_instance);
  }
  function BooleanAttribute(trueValue, falseValue) {
    trueValue = trueValue === VOID ? 'true' : trueValue;
    falseValue = falseValue === VOID ? 'false' : falseValue;
    Attribute.call(this, new BooleanEncoder(trueValue, falseValue));
  }
  function TickerAttribute() {
    Attribute.call(this, TickerEncoder_instance);
  }
  protoOf(TickerAttribute).z12 = function (thisRef, attributeName, value) {
    if (value) {
      thisRef.m12().u1(attributeName, attributeName);
    } else {
      thisRef.m12().v1(attributeName);
    }
  };
  protoOf(TickerAttribute).w12 = function (thisRef, attributeName, value) {
    return this.z12(thisRef, attributeName, (!(value == null) ? typeof value === 'boolean' : false) ? value : THROW_CCE());
  };
  function EnumAttribute(values) {
    Attribute.call(this, new EnumEncoder(values));
    this.b13_1 = values;
  }
  function StringEncoder() {
  }
  protoOf(StringEncoder).c13 = function (attributeName, value) {
    return value;
  };
  protoOf(StringEncoder).x12 = function (attributeName, value) {
    return this.c13(attributeName, (!(value == null) ? typeof value === 'string' : false) ? value : THROW_CCE());
  };
  var StringEncoder_instance;
  function StringEncoder_getInstance() {
    return StringEncoder_instance;
  }
  function StringSetEncoder() {
  }
  protoOf(StringSetEncoder).d13 = function (attributeName, value) {
    return joinToString(value, ' ');
  };
  protoOf(StringSetEncoder).x12 = function (attributeName, value) {
    return this.d13(attributeName, (!(value == null) ? isInterface(value, KtSet) : false) ? value : THROW_CCE());
  };
  var StringSetEncoder_instance;
  function StringSetEncoder_getInstance() {
    return StringSetEncoder_instance;
  }
  function BooleanEncoder(trueValue, falseValue) {
    trueValue = trueValue === VOID ? 'true' : trueValue;
    falseValue = falseValue === VOID ? 'false' : falseValue;
    this.e13_1 = trueValue;
    this.f13_1 = falseValue;
  }
  protoOf(BooleanEncoder).g13 = function (attributeName, value) {
    return value ? this.e13_1 : this.f13_1;
  };
  protoOf(BooleanEncoder).x12 = function (attributeName, value) {
    return this.g13(attributeName, (!(value == null) ? typeof value === 'boolean' : false) ? value : THROW_CCE());
  };
  function TickerEncoder() {
  }
  protoOf(TickerEncoder).g13 = function (attributeName, value) {
    return tickerEncode(value, attributeName);
  };
  protoOf(TickerEncoder).x12 = function (attributeName, value) {
    return this.g13(attributeName, (!(value == null) ? typeof value === 'boolean' : false) ? value : THROW_CCE());
  };
  var TickerEncoder_instance;
  function TickerEncoder_getInstance() {
    return TickerEncoder_instance;
  }
  function EnumEncoder(valuesMap) {
    this.h13_1 = valuesMap;
  }
  protoOf(EnumEncoder).i13 = function (attributeName, value) {
    return value.i12();
  };
  protoOf(EnumEncoder).x12 = function (attributeName, value) {
    return this.i13(attributeName, (!(value == null) ? isInterface(value, AttributeEnum) : false) ? value : THROW_CCE());
  };
  function tickerEncode(_this__u8e3s4, attributeName) {
    return _this__u8e3s4 ? attributeName : '';
  }
  function enumEncode(_this__u8e3s4) {
    return _this__u8e3s4.i12();
  }
  function switchToMutable($this) {
    var tmp;
    if ($this.m13_1) {
      tmp = $this.l13_1;
    } else {
      $this.m13_1 = true;
      $this.l13_1 = LinkedHashMap_init_$Create$_0($this.l13_1);
      tmp = $this.l13_1;
    }
    var tmp_0 = tmp;
    return isInterface(tmp_0, KtMutableMap) ? tmp_0 : THROW_CCE();
  }
  function DelegatingMap(initialValues, tag, consumer) {
    this.j13_1 = tag;
    this.k13_1 = consumer;
    this.l13_1 = initialValues;
    this.m13_1 = false;
  }
  protoOf(DelegatingMap).k = function () {
    return this.l13_1.k();
  };
  protoOf(DelegatingMap).q = function () {
    return this.l13_1.q();
  };
  protoOf(DelegatingMap).t12 = function (key) {
    return this.l13_1.o1(key);
  };
  protoOf(DelegatingMap).o1 = function (key) {
    if (!(!(key == null) ? typeof key === 'string' : false))
      return false;
    return this.t12((!(key == null) ? typeof key === 'string' : false) ? key : THROW_CCE());
  };
  protoOf(DelegatingMap).u12 = function (key) {
    return this.l13_1.q1(key);
  };
  protoOf(DelegatingMap).q1 = function (key) {
    if (!(!(key == null) ? typeof key === 'string' : false))
      return null;
    return this.u12((!(key == null) ? typeof key === 'string' : false) ? key : THROW_CCE());
  };
  protoOf(DelegatingMap).n13 = function (key, value) {
    var mutable = switchToMutable(this);
    var old = mutable.u1(key, value);
    if (!(old === value)) {
      this.k13_1().o13(this.j13_1, key, value);
    }
    return old;
  };
  protoOf(DelegatingMap).u1 = function (key, value) {
    var tmp = (!(key == null) ? typeof key === 'string' : false) ? key : THROW_CCE();
    return this.n13(tmp, (!(value == null) ? typeof value === 'string' : false) ? value : THROW_CCE());
  };
  protoOf(DelegatingMap).p13 = function (key) {
    var mutable = switchToMutable(this);
    var tmp0_safe_receiver = mutable.v1(key);
    var tmp;
    if (tmp0_safe_receiver == null) {
      tmp = null;
    } else {
      // Inline function 'kotlin.let' call
      this.k13_1().o13(this.j13_1, key, null);
      tmp = tmp0_safe_receiver;
    }
    return tmp;
  };
  protoOf(DelegatingMap).v1 = function (key) {
    if (!(!(key == null) ? typeof key === 'string' : false))
      return null;
    return this.p13((!(key == null) ? typeof key === 'string' : false) ? key : THROW_CCE());
  };
  protoOf(DelegatingMap).q13 = function () {
    return this.l13_1.t1();
  };
  protoOf(DelegatingMap).r1 = function () {
    return switchToMutable(this).r1();
  };
  protoOf(DelegatingMap).s1 = function () {
    return switchToMutable(this).s1();
  };
  protoOf(DelegatingMap).t1 = function () {
    return switchToMutable(this).t1();
  };
  function onFinalize(_this__u8e3s4, block) {
    return new FinalizeConsumer(_this__u8e3s4, onFinalize$lambda(block));
  }
  function FinalizeConsumer(downstream, block) {
    this.r13_1 = downstream;
    this.s13_1 = block;
    this.t13_1 = 0;
  }
  protoOf(FinalizeConsumer).u13 = function (tag) {
    this.r13_1.u13(tag);
    this.t13_1 = this.t13_1 + 1 | 0;
  };
  protoOf(FinalizeConsumer).v13 = function (tag) {
    this.r13_1.v13(tag);
    this.t13_1 = this.t13_1 - 1 | 0;
  };
  protoOf(FinalizeConsumer).o13 = function (tag, attribute, value) {
    return this.r13_1.o13(tag, attribute, value);
  };
  protoOf(FinalizeConsumer).w13 = function (tag, event, value) {
    return this.r13_1.w13(tag, event, value);
  };
  protoOf(FinalizeConsumer).q12 = function (content) {
    return this.r13_1.q12(content);
  };
  protoOf(FinalizeConsumer).x13 = function () {
    return this.s13_1(this.r13_1.x13(), this.t13_1 > 0);
  };
  function onFinalize$lambda($block) {
    return function (to, partial) {
      $block(to, partial);
      return to;
    };
  }
  function get_attributeStringString() {
    _init_properties_gen_attributes_kt__jy8yj0();
    return attributeStringString;
  }
  var attributeStringString;
  var attributeSetStringStringSet;
  var attributeBooleanBoolean;
  var attributeBooleanBooleanOnOff;
  function get_attributeBooleanTicker() {
    _init_properties_gen_attributes_kt__jy8yj0();
    return attributeBooleanTicker;
  }
  var attributeBooleanTicker;
  var attributeAReferrerPolicyEnumAReferrerPolicyValues;
  var attributeAreaShapeEnumAreaShapeValues;
  var attributeButtonFormEncTypeEnumButtonFormEncTypeValues;
  var attributeButtonFormMethodEnumButtonFormMethodValues;
  var attributeButtonTypeEnumButtonTypeValues;
  var attributeCommandTypeEnumCommandTypeValues;
  var attributeDirEnumDirValues;
  var attributeDraggableEnumDraggableValues;
  var attributeFormEncTypeEnumFormEncTypeValues;
  var attributeFormMethodEnumFormMethodValues;
  var attributeIframeSandboxEnumIframeSandboxValues;
  var attributeImgLoadingEnumImgLoadingValues;
  var attributeInputFormEncTypeEnumInputFormEncTypeValues;
  var attributeInputFormMethodEnumInputFormMethodValues;
  var attributeInputTypeEnumInputTypeValues;
  var attributeKeyGenKeyTypeEnumKeyGenKeyTypeValues;
  var attributeLinkAsEnumLinkAsValues;
  var attributeRunAtEnumRunAtValues;
  var attributeScriptCrossoriginEnumScriptCrossoriginValues;
  var attributeTextAreaWrapEnumTextAreaWrapValues;
  var attributeThScopeEnumThScopeValues;
  var properties_initialized_gen_attributes_kt_jgv7sa;
  function _init_properties_gen_attributes_kt__jy8yj0() {
    if (!properties_initialized_gen_attributes_kt_jgv7sa) {
      properties_initialized_gen_attributes_kt_jgv7sa = true;
      attributeStringString = new StringAttribute();
      attributeSetStringStringSet = new StringSetAttribute();
      attributeBooleanBoolean = new BooleanAttribute();
      attributeBooleanBooleanOnOff = new BooleanAttribute('on', 'off');
      attributeBooleanTicker = new TickerAttribute();
      attributeAReferrerPolicyEnumAReferrerPolicyValues = new EnumAttribute(get_aReferrerPolicyValues());
      attributeAreaShapeEnumAreaShapeValues = new EnumAttribute(get_areaShapeValues());
      attributeButtonFormEncTypeEnumButtonFormEncTypeValues = new EnumAttribute(get_buttonFormEncTypeValues());
      attributeButtonFormMethodEnumButtonFormMethodValues = new EnumAttribute(get_buttonFormMethodValues());
      attributeButtonTypeEnumButtonTypeValues = new EnumAttribute(get_buttonTypeValues());
      attributeCommandTypeEnumCommandTypeValues = new EnumAttribute(get_commandTypeValues());
      attributeDirEnumDirValues = new EnumAttribute(get_dirValues());
      attributeDraggableEnumDraggableValues = new EnumAttribute(get_draggableValues());
      attributeFormEncTypeEnumFormEncTypeValues = new EnumAttribute(get_formEncTypeValues());
      attributeFormMethodEnumFormMethodValues = new EnumAttribute(get_formMethodValues());
      attributeIframeSandboxEnumIframeSandboxValues = new EnumAttribute(get_iframeSandboxValues());
      attributeImgLoadingEnumImgLoadingValues = new EnumAttribute(get_imgLoadingValues());
      attributeInputFormEncTypeEnumInputFormEncTypeValues = new EnumAttribute(get_inputFormEncTypeValues());
      attributeInputFormMethodEnumInputFormMethodValues = new EnumAttribute(get_inputFormMethodValues());
      attributeInputTypeEnumInputTypeValues = new EnumAttribute(get_inputTypeValues());
      attributeKeyGenKeyTypeEnumKeyGenKeyTypeValues = new EnumAttribute(get_keyGenKeyTypeValues());
      attributeLinkAsEnumLinkAsValues = new EnumAttribute(get_linkAsValues());
      attributeRunAtEnumRunAtValues = new EnumAttribute(get_runAtValues());
      attributeScriptCrossoriginEnumScriptCrossoriginValues = new EnumAttribute(get_scriptCrossoriginValues());
      attributeTextAreaWrapEnumTextAreaWrapValues = new EnumAttribute(get_textAreaWrapValues());
      attributeThScopeEnumThScopeValues = new EnumAttribute(get_thScopeValues());
    }
  }
  function get_dirValues() {
    _init_properties_gen_enums_kt__jr8w3n();
    return dirValues;
  }
  var dirValues;
  function get_draggableValues() {
    _init_properties_gen_enums_kt__jr8w3n();
    return draggableValues;
  }
  var draggableValues;
  function get_runAtValues() {
    _init_properties_gen_enums_kt__jr8w3n();
    return runAtValues;
  }
  var runAtValues;
  function get_aReferrerPolicyValues() {
    _init_properties_gen_enums_kt__jr8w3n();
    return aReferrerPolicyValues;
  }
  var aReferrerPolicyValues;
  function get_areaShapeValues() {
    _init_properties_gen_enums_kt__jr8w3n();
    return areaShapeValues;
  }
  var areaShapeValues;
  function get_buttonFormEncTypeValues() {
    _init_properties_gen_enums_kt__jr8w3n();
    return buttonFormEncTypeValues;
  }
  var buttonFormEncTypeValues;
  function get_buttonFormMethodValues() {
    _init_properties_gen_enums_kt__jr8w3n();
    return buttonFormMethodValues;
  }
  var buttonFormMethodValues;
  function get_buttonTypeValues() {
    _init_properties_gen_enums_kt__jr8w3n();
    return buttonTypeValues;
  }
  var buttonTypeValues;
  function get_commandTypeValues() {
    _init_properties_gen_enums_kt__jr8w3n();
    return commandTypeValues;
  }
  var commandTypeValues;
  function get_formEncTypeValues() {
    _init_properties_gen_enums_kt__jr8w3n();
    return formEncTypeValues;
  }
  var formEncTypeValues;
  function get_formMethodValues() {
    _init_properties_gen_enums_kt__jr8w3n();
    return formMethodValues;
  }
  var formMethodValues;
  function get_iframeSandboxValues() {
    _init_properties_gen_enums_kt__jr8w3n();
    return iframeSandboxValues;
  }
  var iframeSandboxValues;
  function get_imgLoadingValues() {
    _init_properties_gen_enums_kt__jr8w3n();
    return imgLoadingValues;
  }
  var imgLoadingValues;
  function get_inputTypeValues() {
    _init_properties_gen_enums_kt__jr8w3n();
    return inputTypeValues;
  }
  var inputTypeValues;
  function get_inputFormEncTypeValues() {
    _init_properties_gen_enums_kt__jr8w3n();
    return inputFormEncTypeValues;
  }
  var inputFormEncTypeValues;
  function get_inputFormMethodValues() {
    _init_properties_gen_enums_kt__jr8w3n();
    return inputFormMethodValues;
  }
  var inputFormMethodValues;
  function get_keyGenKeyTypeValues() {
    _init_properties_gen_enums_kt__jr8w3n();
    return keyGenKeyTypeValues;
  }
  var keyGenKeyTypeValues;
  function get_linkAsValues() {
    _init_properties_gen_enums_kt__jr8w3n();
    return linkAsValues;
  }
  var linkAsValues;
  function get_scriptCrossoriginValues() {
    _init_properties_gen_enums_kt__jr8w3n();
    return scriptCrossoriginValues;
  }
  var scriptCrossoriginValues;
  function get_textAreaWrapValues() {
    _init_properties_gen_enums_kt__jr8w3n();
    return textAreaWrapValues;
  }
  var textAreaWrapValues;
  function get_thScopeValues() {
    _init_properties_gen_enums_kt__jr8w3n();
    return thScopeValues;
  }
  var thScopeValues;
  var AReferrerPolicy_noReferrer_instance;
  var AReferrerPolicy_noReferrerWhenDowngrade_instance;
  var AReferrerPolicy_origin_instance;
  var AReferrerPolicy_originWhenCrossOrigin_instance;
  var AReferrerPolicy_sameOrigin_instance;
  var AReferrerPolicy_strictOriginWhenCrossOrigin_instance;
  var AReferrerPolicy_unsafeUrl_instance;
  function values() {
    return [AReferrerPolicy_noReferrer_getInstance(), AReferrerPolicy_noReferrerWhenDowngrade_getInstance(), AReferrerPolicy_origin_getInstance(), AReferrerPolicy_originWhenCrossOrigin_getInstance(), AReferrerPolicy_sameOrigin_getInstance(), AReferrerPolicy_strictOriginWhenCrossOrigin_getInstance(), AReferrerPolicy_unsafeUrl_getInstance()];
  }
  function get_entries() {
    if ($ENTRIES == null)
      $ENTRIES = enumEntries(values());
    return $ENTRIES;
  }
  var AReferrerPolicy_entriesInitialized;
  function AReferrerPolicy_initEntries() {
    if (AReferrerPolicy_entriesInitialized)
      return Unit_instance;
    AReferrerPolicy_entriesInitialized = true;
    AReferrerPolicy_noReferrer_instance = new AReferrerPolicy('noReferrer', 0, 'no-referrer');
    AReferrerPolicy_noReferrerWhenDowngrade_instance = new AReferrerPolicy('noReferrerWhenDowngrade', 1, 'no-referrer-when-downgrade');
    AReferrerPolicy_origin_instance = new AReferrerPolicy('origin', 2, 'origin');
    AReferrerPolicy_originWhenCrossOrigin_instance = new AReferrerPolicy('originWhenCrossOrigin', 3, 'origin-when-cross-origin');
    AReferrerPolicy_sameOrigin_instance = new AReferrerPolicy('sameOrigin', 4, 'same-origin');
    AReferrerPolicy_strictOriginWhenCrossOrigin_instance = new AReferrerPolicy('strictOriginWhenCrossOrigin', 5, 'strict-origin-when-cross-origin');
    AReferrerPolicy_unsafeUrl_instance = new AReferrerPolicy('unsafeUrl', 6, 'unsafe-url');
  }
  var $ENTRIES;
  function AReferrerPolicy(name, ordinal, realValue) {
    Enum.call(this, name, ordinal);
    this.a14_1 = realValue;
  }
  protoOf(AReferrerPolicy).i12 = function () {
    return this.a14_1;
  };
  var AreaShape_rect_instance;
  var AreaShape_circle_instance;
  var AreaShape_poly_instance;
  var AreaShape_default_instance;
  function values_0() {
    return [AreaShape_rect_getInstance(), AreaShape_circle_getInstance(), AreaShape_poly_getInstance(), AreaShape_default_getInstance()];
  }
  function get_entries_0() {
    if ($ENTRIES_0 == null)
      $ENTRIES_0 = enumEntries(values_0());
    return $ENTRIES_0;
  }
  var AreaShape_entriesInitialized;
  function AreaShape_initEntries() {
    if (AreaShape_entriesInitialized)
      return Unit_instance;
    AreaShape_entriesInitialized = true;
    AreaShape_rect_instance = new AreaShape('rect', 0, 'rect');
    AreaShape_circle_instance = new AreaShape('circle', 1, 'circle');
    AreaShape_poly_instance = new AreaShape('poly', 2, 'poly');
    AreaShape_default_instance = new AreaShape('default', 3, 'default');
  }
  var $ENTRIES_0;
  function AreaShape(name, ordinal, realValue) {
    Enum.call(this, name, ordinal);
    this.d14_1 = realValue;
  }
  protoOf(AreaShape).i12 = function () {
    return this.d14_1;
  };
  var ButtonFormEncType_multipartFormData_instance;
  var ButtonFormEncType_applicationXWwwFormUrlEncoded_instance;
  var ButtonFormEncType_textPlain_instance;
  function values_1() {
    return [ButtonFormEncType_multipartFormData_getInstance(), ButtonFormEncType_applicationXWwwFormUrlEncoded_getInstance(), ButtonFormEncType_textPlain_getInstance()];
  }
  function get_entries_1() {
    if ($ENTRIES_1 == null)
      $ENTRIES_1 = enumEntries(values_1());
    return $ENTRIES_1;
  }
  var ButtonFormEncType_entriesInitialized;
  function ButtonFormEncType_initEntries() {
    if (ButtonFormEncType_entriesInitialized)
      return Unit_instance;
    ButtonFormEncType_entriesInitialized = true;
    ButtonFormEncType_multipartFormData_instance = new ButtonFormEncType('multipartFormData', 0, 'multipart/form-data');
    ButtonFormEncType_applicationXWwwFormUrlEncoded_instance = new ButtonFormEncType('applicationXWwwFormUrlEncoded', 1, 'application/x-www-form-urlencoded');
    ButtonFormEncType_textPlain_instance = new ButtonFormEncType('textPlain', 2, 'text/plain');
  }
  var $ENTRIES_1;
  function ButtonFormEncType(name, ordinal, realValue) {
    Enum.call(this, name, ordinal);
    this.g14_1 = realValue;
  }
  protoOf(ButtonFormEncType).i12 = function () {
    return this.g14_1;
  };
  var ButtonFormMethod_get_instance;
  var ButtonFormMethod_post_instance;
  var ButtonFormMethod_put_instance;
  var ButtonFormMethod_delete_instance;
  var ButtonFormMethod_patch_instance;
  function values_2() {
    return [ButtonFormMethod_get_getInstance(), ButtonFormMethod_post_getInstance(), ButtonFormMethod_put_getInstance(), ButtonFormMethod_delete_getInstance(), ButtonFormMethod_patch_getInstance()];
  }
  function get_entries_2() {
    if ($ENTRIES_2 == null)
      $ENTRIES_2 = enumEntries(values_2());
    return $ENTRIES_2;
  }
  var ButtonFormMethod_entriesInitialized;
  function ButtonFormMethod_initEntries() {
    if (ButtonFormMethod_entriesInitialized)
      return Unit_instance;
    ButtonFormMethod_entriesInitialized = true;
    ButtonFormMethod_get_instance = new ButtonFormMethod('get', 0, 'get');
    ButtonFormMethod_post_instance = new ButtonFormMethod('post', 1, 'post');
    ButtonFormMethod_put_instance = new ButtonFormMethod('put', 2, 'put');
    ButtonFormMethod_delete_instance = new ButtonFormMethod('delete', 3, 'delete');
    ButtonFormMethod_patch_instance = new ButtonFormMethod('patch', 4, 'patch');
  }
  var $ENTRIES_2;
  function ButtonFormMethod(name, ordinal, realValue) {
    Enum.call(this, name, ordinal);
    this.j14_1 = realValue;
  }
  protoOf(ButtonFormMethod).i12 = function () {
    return this.j14_1;
  };
  var ButtonType_button_instance;
  var ButtonType_reset_instance;
  var ButtonType_submit_instance;
  function values_3() {
    return [ButtonType_button_getInstance(), ButtonType_reset_getInstance(), ButtonType_submit_getInstance()];
  }
  function get_entries_3() {
    if ($ENTRIES_3 == null)
      $ENTRIES_3 = enumEntries(values_3());
    return $ENTRIES_3;
  }
  var ButtonType_entriesInitialized;
  function ButtonType_initEntries() {
    if (ButtonType_entriesInitialized)
      return Unit_instance;
    ButtonType_entriesInitialized = true;
    ButtonType_button_instance = new ButtonType('button', 0, 'button');
    ButtonType_reset_instance = new ButtonType('reset', 1, 'reset');
    ButtonType_submit_instance = new ButtonType('submit', 2, 'submit');
  }
  var $ENTRIES_3;
  function ButtonType(name, ordinal, realValue) {
    Enum.call(this, name, ordinal);
    this.m14_1 = realValue;
  }
  protoOf(ButtonType).i12 = function () {
    return this.m14_1;
  };
  var CommandType_command_instance;
  var CommandType_checkBox_instance;
  var CommandType_radio_instance;
  function values_4() {
    return [CommandType_command_getInstance(), CommandType_checkBox_getInstance(), CommandType_radio_getInstance()];
  }
  function get_entries_4() {
    if ($ENTRIES_4 == null)
      $ENTRIES_4 = enumEntries(values_4());
    return $ENTRIES_4;
  }
  var CommandType_entriesInitialized;
  function CommandType_initEntries() {
    if (CommandType_entriesInitialized)
      return Unit_instance;
    CommandType_entriesInitialized = true;
    CommandType_command_instance = new CommandType('command', 0, 'command');
    CommandType_checkBox_instance = new CommandType('checkBox', 1, 'checkbox');
    CommandType_radio_instance = new CommandType('radio', 2, 'radio');
  }
  var $ENTRIES_4;
  function CommandType(name, ordinal, realValue) {
    Enum.call(this, name, ordinal);
    this.p14_1 = realValue;
  }
  protoOf(CommandType).i12 = function () {
    return this.p14_1;
  };
  var Dir_ltr_instance;
  var Dir_rtl_instance;
  var Dir_auto_instance;
  function values_5() {
    return [Dir_ltr_getInstance(), Dir_rtl_getInstance(), Dir_auto_getInstance()];
  }
  function get_entries_5() {
    if ($ENTRIES_5 == null)
      $ENTRIES_5 = enumEntries(values_5());
    return $ENTRIES_5;
  }
  var Dir_entriesInitialized;
  function Dir_initEntries() {
    if (Dir_entriesInitialized)
      return Unit_instance;
    Dir_entriesInitialized = true;
    Dir_ltr_instance = new Dir('ltr', 0, 'ltr');
    Dir_rtl_instance = new Dir('rtl', 1, 'rtl');
    Dir_auto_instance = new Dir('auto', 2, 'auto');
  }
  var $ENTRIES_5;
  function Dir(name, ordinal, realValue) {
    Enum.call(this, name, ordinal);
    this.s14_1 = realValue;
  }
  protoOf(Dir).i12 = function () {
    return this.s14_1;
  };
  var Draggable_htmlTrue_instance;
  var Draggable_htmlFalse_instance;
  var Draggable_auto_instance;
  function values_6() {
    return [Draggable_htmlTrue_getInstance(), Draggable_htmlFalse_getInstance(), Draggable_auto_getInstance()];
  }
  function get_entries_6() {
    if ($ENTRIES_6 == null)
      $ENTRIES_6 = enumEntries(values_6());
    return $ENTRIES_6;
  }
  var Draggable_entriesInitialized;
  function Draggable_initEntries() {
    if (Draggable_entriesInitialized)
      return Unit_instance;
    Draggable_entriesInitialized = true;
    Draggable_htmlTrue_instance = new Draggable('htmlTrue', 0, 'true');
    Draggable_htmlFalse_instance = new Draggable('htmlFalse', 1, 'false');
    Draggable_auto_instance = new Draggable('auto', 2, 'auto');
  }
  var $ENTRIES_6;
  function Draggable(name, ordinal, realValue) {
    Enum.call(this, name, ordinal);
    this.v14_1 = realValue;
  }
  protoOf(Draggable).i12 = function () {
    return this.v14_1;
  };
  var FormEncType_multipartFormData_instance;
  var FormEncType_applicationXWwwFormUrlEncoded_instance;
  var FormEncType_textPlain_instance;
  function values_7() {
    return [FormEncType_multipartFormData_getInstance(), FormEncType_applicationXWwwFormUrlEncoded_getInstance(), FormEncType_textPlain_getInstance()];
  }
  function get_entries_7() {
    if ($ENTRIES_7 == null)
      $ENTRIES_7 = enumEntries(values_7());
    return $ENTRIES_7;
  }
  var FormEncType_entriesInitialized;
  function FormEncType_initEntries() {
    if (FormEncType_entriesInitialized)
      return Unit_instance;
    FormEncType_entriesInitialized = true;
    FormEncType_multipartFormData_instance = new FormEncType('multipartFormData', 0, 'multipart/form-data');
    FormEncType_applicationXWwwFormUrlEncoded_instance = new FormEncType('applicationXWwwFormUrlEncoded', 1, 'application/x-www-form-urlencoded');
    FormEncType_textPlain_instance = new FormEncType('textPlain', 2, 'text/plain');
  }
  var $ENTRIES_7;
  function FormEncType(name, ordinal, realValue) {
    Enum.call(this, name, ordinal);
    this.y14_1 = realValue;
  }
  protoOf(FormEncType).i12 = function () {
    return this.y14_1;
  };
  var FormMethod_get_instance;
  var FormMethod_post_instance;
  var FormMethod_put_instance;
  var FormMethod_delete_instance;
  var FormMethod_patch_instance;
  function values_8() {
    return [FormMethod_get_getInstance(), FormMethod_post_getInstance(), FormMethod_put_getInstance(), FormMethod_delete_getInstance(), FormMethod_patch_getInstance()];
  }
  function get_entries_8() {
    if ($ENTRIES_8 == null)
      $ENTRIES_8 = enumEntries(values_8());
    return $ENTRIES_8;
  }
  var FormMethod_entriesInitialized;
  function FormMethod_initEntries() {
    if (FormMethod_entriesInitialized)
      return Unit_instance;
    FormMethod_entriesInitialized = true;
    FormMethod_get_instance = new FormMethod('get', 0, 'get');
    FormMethod_post_instance = new FormMethod('post', 1, 'post');
    FormMethod_put_instance = new FormMethod('put', 2, 'put');
    FormMethod_delete_instance = new FormMethod('delete', 3, 'delete');
    FormMethod_patch_instance = new FormMethod('patch', 4, 'patch');
  }
  var $ENTRIES_8;
  function FormMethod(name, ordinal, realValue) {
    Enum.call(this, name, ordinal);
    this.b15_1 = realValue;
  }
  protoOf(FormMethod).i12 = function () {
    return this.b15_1;
  };
  var IframeSandbox_allowSameOrigin_instance;
  var IframeSandbox_allowFormS_instance;
  var IframeSandbox_allowScripts_instance;
  function values_9() {
    return [IframeSandbox_allowSameOrigin_getInstance(), IframeSandbox_allowFormS_getInstance(), IframeSandbox_allowScripts_getInstance()];
  }
  function get_entries_9() {
    if ($ENTRIES_9 == null)
      $ENTRIES_9 = enumEntries(values_9());
    return $ENTRIES_9;
  }
  var IframeSandbox_entriesInitialized;
  function IframeSandbox_initEntries() {
    if (IframeSandbox_entriesInitialized)
      return Unit_instance;
    IframeSandbox_entriesInitialized = true;
    IframeSandbox_allowSameOrigin_instance = new IframeSandbox('allowSameOrigin', 0, 'allow-same-origin');
    IframeSandbox_allowFormS_instance = new IframeSandbox('allowFormS', 1, 'allow-forms');
    IframeSandbox_allowScripts_instance = new IframeSandbox('allowScripts', 2, 'allow-scripts');
  }
  var $ENTRIES_9;
  function IframeSandbox(name, ordinal, realValue) {
    Enum.call(this, name, ordinal);
    this.e15_1 = realValue;
  }
  protoOf(IframeSandbox).i12 = function () {
    return this.e15_1;
  };
  var ImgLoading_eager_instance;
  var ImgLoading_lazy_instance;
  function values_10() {
    return [ImgLoading_eager_getInstance(), ImgLoading_lazy_getInstance()];
  }
  function get_entries_10() {
    if ($ENTRIES_10 == null)
      $ENTRIES_10 = enumEntries(values_10());
    return $ENTRIES_10;
  }
  var ImgLoading_entriesInitialized;
  function ImgLoading_initEntries() {
    if (ImgLoading_entriesInitialized)
      return Unit_instance;
    ImgLoading_entriesInitialized = true;
    ImgLoading_eager_instance = new ImgLoading('eager', 0, 'eager');
    ImgLoading_lazy_instance = new ImgLoading('lazy', 1, 'lazy');
  }
  var $ENTRIES_10;
  function ImgLoading(name, ordinal, realValue) {
    Enum.call(this, name, ordinal);
    this.h15_1 = realValue;
  }
  protoOf(ImgLoading).i12 = function () {
    return this.h15_1;
  };
  var InputFormEncType_multipartFormData_instance;
  var InputFormEncType_applicationXWwwFormUrlEncoded_instance;
  var InputFormEncType_textPlain_instance;
  function values_11() {
    return [InputFormEncType_multipartFormData_getInstance(), InputFormEncType_applicationXWwwFormUrlEncoded_getInstance(), InputFormEncType_textPlain_getInstance()];
  }
  function get_entries_11() {
    if ($ENTRIES_11 == null)
      $ENTRIES_11 = enumEntries(values_11());
    return $ENTRIES_11;
  }
  var InputFormEncType_entriesInitialized;
  function InputFormEncType_initEntries() {
    if (InputFormEncType_entriesInitialized)
      return Unit_instance;
    InputFormEncType_entriesInitialized = true;
    InputFormEncType_multipartFormData_instance = new InputFormEncType('multipartFormData', 0, 'multipart/form-data');
    InputFormEncType_applicationXWwwFormUrlEncoded_instance = new InputFormEncType('applicationXWwwFormUrlEncoded', 1, 'application/x-www-form-urlencoded');
    InputFormEncType_textPlain_instance = new InputFormEncType('textPlain', 2, 'text/plain');
  }
  var $ENTRIES_11;
  function InputFormEncType(name, ordinal, realValue) {
    Enum.call(this, name, ordinal);
    this.k15_1 = realValue;
  }
  protoOf(InputFormEncType).i12 = function () {
    return this.k15_1;
  };
  var InputFormMethod_get_instance;
  var InputFormMethod_post_instance;
  var InputFormMethod_put_instance;
  var InputFormMethod_delete_instance;
  var InputFormMethod_patch_instance;
  function values_12() {
    return [InputFormMethod_get_getInstance(), InputFormMethod_post_getInstance(), InputFormMethod_put_getInstance(), InputFormMethod_delete_getInstance(), InputFormMethod_patch_getInstance()];
  }
  function get_entries_12() {
    if ($ENTRIES_12 == null)
      $ENTRIES_12 = enumEntries(values_12());
    return $ENTRIES_12;
  }
  var InputFormMethod_entriesInitialized;
  function InputFormMethod_initEntries() {
    if (InputFormMethod_entriesInitialized)
      return Unit_instance;
    InputFormMethod_entriesInitialized = true;
    InputFormMethod_get_instance = new InputFormMethod('get', 0, 'get');
    InputFormMethod_post_instance = new InputFormMethod('post', 1, 'post');
    InputFormMethod_put_instance = new InputFormMethod('put', 2, 'put');
    InputFormMethod_delete_instance = new InputFormMethod('delete', 3, 'delete');
    InputFormMethod_patch_instance = new InputFormMethod('patch', 4, 'patch');
  }
  var $ENTRIES_12;
  function InputFormMethod(name, ordinal, realValue) {
    Enum.call(this, name, ordinal);
    this.n15_1 = realValue;
  }
  protoOf(InputFormMethod).i12 = function () {
    return this.n15_1;
  };
  var InputType_button_instance;
  var InputType_checkBox_instance;
  var InputType_color_instance;
  var InputType_date_instance;
  var InputType_dateTime_instance;
  var InputType_dateTimeLocal_instance;
  var InputType_email_instance;
  var InputType_file_instance;
  var InputType_hidden_instance;
  var InputType_image_instance;
  var InputType_month_instance;
  var InputType_number_instance;
  var InputType_password_instance;
  var InputType_radio_instance;
  var InputType_range_instance;
  var InputType_reset_instance;
  var InputType_search_instance;
  var InputType_submit_instance;
  var InputType_text_instance;
  var InputType_tel_instance;
  var InputType_time_instance;
  var InputType_url_instance;
  var InputType_week_instance;
  function values_13() {
    return [InputType_button_getInstance(), InputType_checkBox_getInstance(), InputType_color_getInstance(), InputType_date_getInstance(), InputType_dateTime_getInstance(), InputType_dateTimeLocal_getInstance(), InputType_email_getInstance(), InputType_file_getInstance(), InputType_hidden_getInstance(), InputType_image_getInstance(), InputType_month_getInstance(), InputType_number_getInstance(), InputType_password_getInstance(), InputType_radio_getInstance(), InputType_range_getInstance(), InputType_reset_getInstance(), InputType_search_getInstance(), InputType_submit_getInstance(), InputType_text_getInstance(), InputType_tel_getInstance(), InputType_time_getInstance(), InputType_url_getInstance(), InputType_week_getInstance()];
  }
  function get_entries_13() {
    if ($ENTRIES_13 == null)
      $ENTRIES_13 = enumEntries(values_13());
    return $ENTRIES_13;
  }
  var InputType_entriesInitialized;
  function InputType_initEntries() {
    if (InputType_entriesInitialized)
      return Unit_instance;
    InputType_entriesInitialized = true;
    InputType_button_instance = new InputType('button', 0, 'button');
    InputType_checkBox_instance = new InputType('checkBox', 1, 'checkbox');
    InputType_color_instance = new InputType('color', 2, 'color');
    InputType_date_instance = new InputType('date', 3, 'date');
    InputType_dateTime_instance = new InputType('dateTime', 4, 'datetime');
    InputType_dateTimeLocal_instance = new InputType('dateTimeLocal', 5, 'datetime-local');
    InputType_email_instance = new InputType('email', 6, 'email');
    InputType_file_instance = new InputType('file', 7, 'file');
    InputType_hidden_instance = new InputType('hidden', 8, 'hidden');
    InputType_image_instance = new InputType('image', 9, 'image');
    InputType_month_instance = new InputType('month', 10, 'month');
    InputType_number_instance = new InputType('number', 11, 'number');
    InputType_password_instance = new InputType('password', 12, 'password');
    InputType_radio_instance = new InputType('radio', 13, 'radio');
    InputType_range_instance = new InputType('range', 14, 'range');
    InputType_reset_instance = new InputType('reset', 15, 'reset');
    InputType_search_instance = new InputType('search', 16, 'search');
    InputType_submit_instance = new InputType('submit', 17, 'submit');
    InputType_text_instance = new InputType('text', 18, 'text');
    InputType_tel_instance = new InputType('tel', 19, 'tel');
    InputType_time_instance = new InputType('time', 20, 'time');
    InputType_url_instance = new InputType('url', 21, 'url');
    InputType_week_instance = new InputType('week', 22, 'week');
  }
  var $ENTRIES_13;
  function InputType(name, ordinal, realValue) {
    Enum.call(this, name, ordinal);
    this.q15_1 = realValue;
  }
  protoOf(InputType).i12 = function () {
    return this.q15_1;
  };
  var KeyGenKeyType_rsa_instance;
  function values_14() {
    return [KeyGenKeyType_rsa_getInstance()];
  }
  function get_entries_14() {
    if ($ENTRIES_14 == null)
      $ENTRIES_14 = enumEntries(values_14());
    return $ENTRIES_14;
  }
  var KeyGenKeyType_entriesInitialized;
  function KeyGenKeyType_initEntries() {
    if (KeyGenKeyType_entriesInitialized)
      return Unit_instance;
    KeyGenKeyType_entriesInitialized = true;
    KeyGenKeyType_rsa_instance = new KeyGenKeyType('rsa', 0, 'rsa');
  }
  var $ENTRIES_14;
  function KeyGenKeyType(name, ordinal, realValue) {
    Enum.call(this, name, ordinal);
    this.t15_1 = realValue;
  }
  protoOf(KeyGenKeyType).i12 = function () {
    return this.t15_1;
  };
  var LinkAs_audio_instance;
  var LinkAs_document_instance;
  var LinkAs_embed_instance;
  var LinkAs_fetch_instance;
  var LinkAs_font_instance;
  var LinkAs_image_instance;
  var LinkAs_htmlObject_instance;
  var LinkAs_script_instance;
  var LinkAs_style_instance;
  var LinkAs_track_instance;
  var LinkAs_video_instance;
  var LinkAs_worker_instance;
  function values_15() {
    return [LinkAs_audio_getInstance(), LinkAs_document_getInstance(), LinkAs_embed_getInstance(), LinkAs_fetch_getInstance(), LinkAs_font_getInstance(), LinkAs_image_getInstance(), LinkAs_htmlObject_getInstance(), LinkAs_script_getInstance(), LinkAs_style_getInstance(), LinkAs_track_getInstance(), LinkAs_video_getInstance(), LinkAs_worker_getInstance()];
  }
  function get_entries_15() {
    if ($ENTRIES_15 == null)
      $ENTRIES_15 = enumEntries(values_15());
    return $ENTRIES_15;
  }
  var LinkAs_entriesInitialized;
  function LinkAs_initEntries() {
    if (LinkAs_entriesInitialized)
      return Unit_instance;
    LinkAs_entriesInitialized = true;
    LinkAs_audio_instance = new LinkAs('audio', 0, 'audio');
    LinkAs_document_instance = new LinkAs('document', 1, 'document');
    LinkAs_embed_instance = new LinkAs('embed', 2, 'embed');
    LinkAs_fetch_instance = new LinkAs('fetch', 3, 'fetch');
    LinkAs_font_instance = new LinkAs('font', 4, 'font');
    LinkAs_image_instance = new LinkAs('image', 5, 'image');
    LinkAs_htmlObject_instance = new LinkAs('htmlObject', 6, 'object');
    LinkAs_script_instance = new LinkAs('script', 7, 'script');
    LinkAs_style_instance = new LinkAs('style', 8, 'style');
    LinkAs_track_instance = new LinkAs('track', 9, 'track');
    LinkAs_video_instance = new LinkAs('video', 10, 'video');
    LinkAs_worker_instance = new LinkAs('worker', 11, 'worker');
  }
  var $ENTRIES_15;
  function LinkAs(name, ordinal, realValue) {
    Enum.call(this, name, ordinal);
    this.w15_1 = realValue;
  }
  protoOf(LinkAs).i12 = function () {
    return this.w15_1;
  };
  var RunAt_server_instance;
  function values_16() {
    return [RunAt_server_getInstance()];
  }
  function get_entries_16() {
    if ($ENTRIES_16 == null)
      $ENTRIES_16 = enumEntries(values_16());
    return $ENTRIES_16;
  }
  var RunAt_entriesInitialized;
  function RunAt_initEntries() {
    if (RunAt_entriesInitialized)
      return Unit_instance;
    RunAt_entriesInitialized = true;
    RunAt_server_instance = new RunAt('server', 0, 'server');
  }
  var $ENTRIES_16;
  function RunAt(name, ordinal, realValue) {
    Enum.call(this, name, ordinal);
    this.z15_1 = realValue;
  }
  protoOf(RunAt).i12 = function () {
    return this.z15_1;
  };
  var ScriptCrossorigin_anonymous_instance;
  var ScriptCrossorigin_useCredentials_instance;
  function values_17() {
    return [ScriptCrossorigin_anonymous_getInstance(), ScriptCrossorigin_useCredentials_getInstance()];
  }
  function get_entries_17() {
    if ($ENTRIES_17 == null)
      $ENTRIES_17 = enumEntries(values_17());
    return $ENTRIES_17;
  }
  var ScriptCrossorigin_entriesInitialized;
  function ScriptCrossorigin_initEntries() {
    if (ScriptCrossorigin_entriesInitialized)
      return Unit_instance;
    ScriptCrossorigin_entriesInitialized = true;
    ScriptCrossorigin_anonymous_instance = new ScriptCrossorigin('anonymous', 0, 'anonymous');
    ScriptCrossorigin_useCredentials_instance = new ScriptCrossorigin('useCredentials', 1, 'use-credentials');
  }
  var $ENTRIES_17;
  function ScriptCrossorigin(name, ordinal, realValue) {
    Enum.call(this, name, ordinal);
    this.c16_1 = realValue;
  }
  protoOf(ScriptCrossorigin).i12 = function () {
    return this.c16_1;
  };
  var TextAreaWrap_hard_instance;
  var TextAreaWrap_soft_instance;
  var TextAreaWrap_virtual_instance;
  var TextAreaWrap_physical_instance;
  var TextAreaWrap_off_instance;
  function values_18() {
    return [TextAreaWrap_hard_getInstance(), TextAreaWrap_soft_getInstance(), TextAreaWrap_virtual_getInstance(), TextAreaWrap_physical_getInstance(), TextAreaWrap_off_getInstance()];
  }
  function get_entries_18() {
    if ($ENTRIES_18 == null)
      $ENTRIES_18 = enumEntries(values_18());
    return $ENTRIES_18;
  }
  var TextAreaWrap_entriesInitialized;
  function TextAreaWrap_initEntries() {
    if (TextAreaWrap_entriesInitialized)
      return Unit_instance;
    TextAreaWrap_entriesInitialized = true;
    TextAreaWrap_hard_instance = new TextAreaWrap('hard', 0, 'hard');
    TextAreaWrap_soft_instance = new TextAreaWrap('soft', 1, 'soft');
    TextAreaWrap_virtual_instance = new TextAreaWrap('virtual', 2, 'virtual');
    TextAreaWrap_physical_instance = new TextAreaWrap('physical', 3, 'physical');
    TextAreaWrap_off_instance = new TextAreaWrap('off', 4, 'off');
  }
  var $ENTRIES_18;
  function TextAreaWrap(name, ordinal, realValue) {
    Enum.call(this, name, ordinal);
    this.f16_1 = realValue;
  }
  protoOf(TextAreaWrap).i12 = function () {
    return this.f16_1;
  };
  var ThScope_col_instance;
  var ThScope_colGroup_instance;
  var ThScope_row_instance;
  var ThScope_rowGroup_instance;
  function values_19() {
    return [ThScope_col_getInstance(), ThScope_colGroup_getInstance(), ThScope_row_getInstance(), ThScope_rowGroup_getInstance()];
  }
  function get_entries_19() {
    if ($ENTRIES_19 == null)
      $ENTRIES_19 = enumEntries(values_19());
    return $ENTRIES_19;
  }
  var ThScope_entriesInitialized;
  function ThScope_initEntries() {
    if (ThScope_entriesInitialized)
      return Unit_instance;
    ThScope_entriesInitialized = true;
    ThScope_col_instance = new ThScope('col', 0, 'col');
    ThScope_colGroup_instance = new ThScope('colGroup', 1, 'colgroup');
    ThScope_row_instance = new ThScope('row', 2, 'row');
    ThScope_rowGroup_instance = new ThScope('rowGroup', 3, 'rowgroup');
  }
  var $ENTRIES_19;
  function ThScope(name, ordinal, realValue) {
    Enum.call(this, name, ordinal);
    this.i16_1 = realValue;
  }
  protoOf(ThScope).i12 = function () {
    return this.i16_1;
  };
  function AReferrerPolicy_noReferrer_getInstance() {
    AReferrerPolicy_initEntries();
    return AReferrerPolicy_noReferrer_instance;
  }
  function AReferrerPolicy_noReferrerWhenDowngrade_getInstance() {
    AReferrerPolicy_initEntries();
    return AReferrerPolicy_noReferrerWhenDowngrade_instance;
  }
  function AReferrerPolicy_origin_getInstance() {
    AReferrerPolicy_initEntries();
    return AReferrerPolicy_origin_instance;
  }
  function AReferrerPolicy_originWhenCrossOrigin_getInstance() {
    AReferrerPolicy_initEntries();
    return AReferrerPolicy_originWhenCrossOrigin_instance;
  }
  function AReferrerPolicy_sameOrigin_getInstance() {
    AReferrerPolicy_initEntries();
    return AReferrerPolicy_sameOrigin_instance;
  }
  function AReferrerPolicy_strictOriginWhenCrossOrigin_getInstance() {
    AReferrerPolicy_initEntries();
    return AReferrerPolicy_strictOriginWhenCrossOrigin_instance;
  }
  function AReferrerPolicy_unsafeUrl_getInstance() {
    AReferrerPolicy_initEntries();
    return AReferrerPolicy_unsafeUrl_instance;
  }
  function AreaShape_rect_getInstance() {
    AreaShape_initEntries();
    return AreaShape_rect_instance;
  }
  function AreaShape_circle_getInstance() {
    AreaShape_initEntries();
    return AreaShape_circle_instance;
  }
  function AreaShape_poly_getInstance() {
    AreaShape_initEntries();
    return AreaShape_poly_instance;
  }
  function AreaShape_default_getInstance() {
    AreaShape_initEntries();
    return AreaShape_default_instance;
  }
  function ButtonFormEncType_multipartFormData_getInstance() {
    ButtonFormEncType_initEntries();
    return ButtonFormEncType_multipartFormData_instance;
  }
  function ButtonFormEncType_applicationXWwwFormUrlEncoded_getInstance() {
    ButtonFormEncType_initEntries();
    return ButtonFormEncType_applicationXWwwFormUrlEncoded_instance;
  }
  function ButtonFormEncType_textPlain_getInstance() {
    ButtonFormEncType_initEntries();
    return ButtonFormEncType_textPlain_instance;
  }
  function ButtonFormMethod_get_getInstance() {
    ButtonFormMethod_initEntries();
    return ButtonFormMethod_get_instance;
  }
  function ButtonFormMethod_post_getInstance() {
    ButtonFormMethod_initEntries();
    return ButtonFormMethod_post_instance;
  }
  function ButtonFormMethod_put_getInstance() {
    ButtonFormMethod_initEntries();
    return ButtonFormMethod_put_instance;
  }
  function ButtonFormMethod_delete_getInstance() {
    ButtonFormMethod_initEntries();
    return ButtonFormMethod_delete_instance;
  }
  function ButtonFormMethod_patch_getInstance() {
    ButtonFormMethod_initEntries();
    return ButtonFormMethod_patch_instance;
  }
  function ButtonType_button_getInstance() {
    ButtonType_initEntries();
    return ButtonType_button_instance;
  }
  function ButtonType_reset_getInstance() {
    ButtonType_initEntries();
    return ButtonType_reset_instance;
  }
  function ButtonType_submit_getInstance() {
    ButtonType_initEntries();
    return ButtonType_submit_instance;
  }
  function CommandType_command_getInstance() {
    CommandType_initEntries();
    return CommandType_command_instance;
  }
  function CommandType_checkBox_getInstance() {
    CommandType_initEntries();
    return CommandType_checkBox_instance;
  }
  function CommandType_radio_getInstance() {
    CommandType_initEntries();
    return CommandType_radio_instance;
  }
  function Dir_ltr_getInstance() {
    Dir_initEntries();
    return Dir_ltr_instance;
  }
  function Dir_rtl_getInstance() {
    Dir_initEntries();
    return Dir_rtl_instance;
  }
  function Dir_auto_getInstance() {
    Dir_initEntries();
    return Dir_auto_instance;
  }
  function Draggable_htmlTrue_getInstance() {
    Draggable_initEntries();
    return Draggable_htmlTrue_instance;
  }
  function Draggable_htmlFalse_getInstance() {
    Draggable_initEntries();
    return Draggable_htmlFalse_instance;
  }
  function Draggable_auto_getInstance() {
    Draggable_initEntries();
    return Draggable_auto_instance;
  }
  function FormEncType_multipartFormData_getInstance() {
    FormEncType_initEntries();
    return FormEncType_multipartFormData_instance;
  }
  function FormEncType_applicationXWwwFormUrlEncoded_getInstance() {
    FormEncType_initEntries();
    return FormEncType_applicationXWwwFormUrlEncoded_instance;
  }
  function FormEncType_textPlain_getInstance() {
    FormEncType_initEntries();
    return FormEncType_textPlain_instance;
  }
  function FormMethod_get_getInstance() {
    FormMethod_initEntries();
    return FormMethod_get_instance;
  }
  function FormMethod_post_getInstance() {
    FormMethod_initEntries();
    return FormMethod_post_instance;
  }
  function FormMethod_put_getInstance() {
    FormMethod_initEntries();
    return FormMethod_put_instance;
  }
  function FormMethod_delete_getInstance() {
    FormMethod_initEntries();
    return FormMethod_delete_instance;
  }
  function FormMethod_patch_getInstance() {
    FormMethod_initEntries();
    return FormMethod_patch_instance;
  }
  function IframeSandbox_allowSameOrigin_getInstance() {
    IframeSandbox_initEntries();
    return IframeSandbox_allowSameOrigin_instance;
  }
  function IframeSandbox_allowFormS_getInstance() {
    IframeSandbox_initEntries();
    return IframeSandbox_allowFormS_instance;
  }
  function IframeSandbox_allowScripts_getInstance() {
    IframeSandbox_initEntries();
    return IframeSandbox_allowScripts_instance;
  }
  function ImgLoading_eager_getInstance() {
    ImgLoading_initEntries();
    return ImgLoading_eager_instance;
  }
  function ImgLoading_lazy_getInstance() {
    ImgLoading_initEntries();
    return ImgLoading_lazy_instance;
  }
  function InputFormEncType_multipartFormData_getInstance() {
    InputFormEncType_initEntries();
    return InputFormEncType_multipartFormData_instance;
  }
  function InputFormEncType_applicationXWwwFormUrlEncoded_getInstance() {
    InputFormEncType_initEntries();
    return InputFormEncType_applicationXWwwFormUrlEncoded_instance;
  }
  function InputFormEncType_textPlain_getInstance() {
    InputFormEncType_initEntries();
    return InputFormEncType_textPlain_instance;
  }
  function InputFormMethod_get_getInstance() {
    InputFormMethod_initEntries();
    return InputFormMethod_get_instance;
  }
  function InputFormMethod_post_getInstance() {
    InputFormMethod_initEntries();
    return InputFormMethod_post_instance;
  }
  function InputFormMethod_put_getInstance() {
    InputFormMethod_initEntries();
    return InputFormMethod_put_instance;
  }
  function InputFormMethod_delete_getInstance() {
    InputFormMethod_initEntries();
    return InputFormMethod_delete_instance;
  }
  function InputFormMethod_patch_getInstance() {
    InputFormMethod_initEntries();
    return InputFormMethod_patch_instance;
  }
  function InputType_button_getInstance() {
    InputType_initEntries();
    return InputType_button_instance;
  }
  function InputType_checkBox_getInstance() {
    InputType_initEntries();
    return InputType_checkBox_instance;
  }
  function InputType_color_getInstance() {
    InputType_initEntries();
    return InputType_color_instance;
  }
  function InputType_date_getInstance() {
    InputType_initEntries();
    return InputType_date_instance;
  }
  function InputType_dateTime_getInstance() {
    InputType_initEntries();
    return InputType_dateTime_instance;
  }
  function InputType_dateTimeLocal_getInstance() {
    InputType_initEntries();
    return InputType_dateTimeLocal_instance;
  }
  function InputType_email_getInstance() {
    InputType_initEntries();
    return InputType_email_instance;
  }
  function InputType_file_getInstance() {
    InputType_initEntries();
    return InputType_file_instance;
  }
  function InputType_hidden_getInstance() {
    InputType_initEntries();
    return InputType_hidden_instance;
  }
  function InputType_image_getInstance() {
    InputType_initEntries();
    return InputType_image_instance;
  }
  function InputType_month_getInstance() {
    InputType_initEntries();
    return InputType_month_instance;
  }
  function InputType_number_getInstance() {
    InputType_initEntries();
    return InputType_number_instance;
  }
  function InputType_password_getInstance() {
    InputType_initEntries();
    return InputType_password_instance;
  }
  function InputType_radio_getInstance() {
    InputType_initEntries();
    return InputType_radio_instance;
  }
  function InputType_range_getInstance() {
    InputType_initEntries();
    return InputType_range_instance;
  }
  function InputType_reset_getInstance() {
    InputType_initEntries();
    return InputType_reset_instance;
  }
  function InputType_search_getInstance() {
    InputType_initEntries();
    return InputType_search_instance;
  }
  function InputType_submit_getInstance() {
    InputType_initEntries();
    return InputType_submit_instance;
  }
  function InputType_text_getInstance() {
    InputType_initEntries();
    return InputType_text_instance;
  }
  function InputType_tel_getInstance() {
    InputType_initEntries();
    return InputType_tel_instance;
  }
  function InputType_time_getInstance() {
    InputType_initEntries();
    return InputType_time_instance;
  }
  function InputType_url_getInstance() {
    InputType_initEntries();
    return InputType_url_instance;
  }
  function InputType_week_getInstance() {
    InputType_initEntries();
    return InputType_week_instance;
  }
  function KeyGenKeyType_rsa_getInstance() {
    KeyGenKeyType_initEntries();
    return KeyGenKeyType_rsa_instance;
  }
  function LinkAs_audio_getInstance() {
    LinkAs_initEntries();
    return LinkAs_audio_instance;
  }
  function LinkAs_document_getInstance() {
    LinkAs_initEntries();
    return LinkAs_document_instance;
  }
  function LinkAs_embed_getInstance() {
    LinkAs_initEntries();
    return LinkAs_embed_instance;
  }
  function LinkAs_fetch_getInstance() {
    LinkAs_initEntries();
    return LinkAs_fetch_instance;
  }
  function LinkAs_font_getInstance() {
    LinkAs_initEntries();
    return LinkAs_font_instance;
  }
  function LinkAs_image_getInstance() {
    LinkAs_initEntries();
    return LinkAs_image_instance;
  }
  function LinkAs_htmlObject_getInstance() {
    LinkAs_initEntries();
    return LinkAs_htmlObject_instance;
  }
  function LinkAs_script_getInstance() {
    LinkAs_initEntries();
    return LinkAs_script_instance;
  }
  function LinkAs_style_getInstance() {
    LinkAs_initEntries();
    return LinkAs_style_instance;
  }
  function LinkAs_track_getInstance() {
    LinkAs_initEntries();
    return LinkAs_track_instance;
  }
  function LinkAs_video_getInstance() {
    LinkAs_initEntries();
    return LinkAs_video_instance;
  }
  function LinkAs_worker_getInstance() {
    LinkAs_initEntries();
    return LinkAs_worker_instance;
  }
  function RunAt_server_getInstance() {
    RunAt_initEntries();
    return RunAt_server_instance;
  }
  function ScriptCrossorigin_anonymous_getInstance() {
    ScriptCrossorigin_initEntries();
    return ScriptCrossorigin_anonymous_instance;
  }
  function ScriptCrossorigin_useCredentials_getInstance() {
    ScriptCrossorigin_initEntries();
    return ScriptCrossorigin_useCredentials_instance;
  }
  function TextAreaWrap_hard_getInstance() {
    TextAreaWrap_initEntries();
    return TextAreaWrap_hard_instance;
  }
  function TextAreaWrap_soft_getInstance() {
    TextAreaWrap_initEntries();
    return TextAreaWrap_soft_instance;
  }
  function TextAreaWrap_virtual_getInstance() {
    TextAreaWrap_initEntries();
    return TextAreaWrap_virtual_instance;
  }
  function TextAreaWrap_physical_getInstance() {
    TextAreaWrap_initEntries();
    return TextAreaWrap_physical_instance;
  }
  function TextAreaWrap_off_getInstance() {
    TextAreaWrap_initEntries();
    return TextAreaWrap_off_instance;
  }
  function ThScope_col_getInstance() {
    ThScope_initEntries();
    return ThScope_col_instance;
  }
  function ThScope_colGroup_getInstance() {
    ThScope_initEntries();
    return ThScope_colGroup_instance;
  }
  function ThScope_row_getInstance() {
    ThScope_initEntries();
    return ThScope_row_instance;
  }
  function ThScope_rowGroup_getInstance() {
    ThScope_initEntries();
    return ThScope_rowGroup_instance;
  }
  var properties_initialized_gen_enums_kt_cpcrt1;
  function _init_properties_gen_enums_kt__jr8w3n() {
    if (!properties_initialized_gen_enums_kt_cpcrt1) {
      properties_initialized_gen_enums_kt_cpcrt1 = true;
      // Inline function 'kotlin.collections.associateBy' call
      var this_0 = get_entries_5();
      var capacity = coerceAtLeast(mapCapacity(collectionSizeOrDefault(this_0, 10)), 16);
      // Inline function 'kotlin.collections.associateByTo' call
      var destination = LinkedHashMap_init_$Create$_1(capacity);
      var _iterator__ex2g4s = this_0.h();
      while (_iterator__ex2g4s.i()) {
        var element = _iterator__ex2g4s.j();
        var tmp$ret$0 = element.s14_1;
        destination.u1(tmp$ret$0, element);
      }
      dirValues = destination;
      // Inline function 'kotlin.collections.associateBy' call
      var this_1 = get_entries_6();
      var capacity_0 = coerceAtLeast(mapCapacity(collectionSizeOrDefault(this_1, 10)), 16);
      // Inline function 'kotlin.collections.associateByTo' call
      var destination_0 = LinkedHashMap_init_$Create$_1(capacity_0);
      var _iterator__ex2g4s_0 = this_1.h();
      while (_iterator__ex2g4s_0.i()) {
        var element_0 = _iterator__ex2g4s_0.j();
        var tmp$ret$0_0 = element_0.v14_1;
        destination_0.u1(tmp$ret$0_0, element_0);
      }
      draggableValues = destination_0;
      // Inline function 'kotlin.collections.associateBy' call
      var this_2 = get_entries_16();
      var capacity_1 = coerceAtLeast(mapCapacity(collectionSizeOrDefault(this_2, 10)), 16);
      // Inline function 'kotlin.collections.associateByTo' call
      var destination_1 = LinkedHashMap_init_$Create$_1(capacity_1);
      var _iterator__ex2g4s_1 = this_2.h();
      while (_iterator__ex2g4s_1.i()) {
        var element_1 = _iterator__ex2g4s_1.j();
        var tmp$ret$0_1 = element_1.z15_1;
        destination_1.u1(tmp$ret$0_1, element_1);
      }
      runAtValues = destination_1;
      // Inline function 'kotlin.collections.associateBy' call
      var this_3 = get_entries();
      var capacity_2 = coerceAtLeast(mapCapacity(collectionSizeOrDefault(this_3, 10)), 16);
      // Inline function 'kotlin.collections.associateByTo' call
      var destination_2 = LinkedHashMap_init_$Create$_1(capacity_2);
      var _iterator__ex2g4s_2 = this_3.h();
      while (_iterator__ex2g4s_2.i()) {
        var element_2 = _iterator__ex2g4s_2.j();
        var tmp$ret$0_2 = element_2.a14_1;
        destination_2.u1(tmp$ret$0_2, element_2);
      }
      aReferrerPolicyValues = destination_2;
      // Inline function 'kotlin.collections.associateBy' call
      var this_4 = get_entries_0();
      var capacity_3 = coerceAtLeast(mapCapacity(collectionSizeOrDefault(this_4, 10)), 16);
      // Inline function 'kotlin.collections.associateByTo' call
      var destination_3 = LinkedHashMap_init_$Create$_1(capacity_3);
      var _iterator__ex2g4s_3 = this_4.h();
      while (_iterator__ex2g4s_3.i()) {
        var element_3 = _iterator__ex2g4s_3.j();
        var tmp$ret$0_3 = element_3.d14_1;
        destination_3.u1(tmp$ret$0_3, element_3);
      }
      areaShapeValues = destination_3;
      // Inline function 'kotlin.collections.associateBy' call
      var this_5 = get_entries_1();
      var capacity_4 = coerceAtLeast(mapCapacity(collectionSizeOrDefault(this_5, 10)), 16);
      // Inline function 'kotlin.collections.associateByTo' call
      var destination_4 = LinkedHashMap_init_$Create$_1(capacity_4);
      var _iterator__ex2g4s_4 = this_5.h();
      while (_iterator__ex2g4s_4.i()) {
        var element_4 = _iterator__ex2g4s_4.j();
        var tmp$ret$0_4 = element_4.g14_1;
        destination_4.u1(tmp$ret$0_4, element_4);
      }
      buttonFormEncTypeValues = destination_4;
      // Inline function 'kotlin.collections.associateBy' call
      var this_6 = get_entries_2();
      var capacity_5 = coerceAtLeast(mapCapacity(collectionSizeOrDefault(this_6, 10)), 16);
      // Inline function 'kotlin.collections.associateByTo' call
      var destination_5 = LinkedHashMap_init_$Create$_1(capacity_5);
      var _iterator__ex2g4s_5 = this_6.h();
      while (_iterator__ex2g4s_5.i()) {
        var element_5 = _iterator__ex2g4s_5.j();
        var tmp$ret$0_5 = element_5.j14_1;
        destination_5.u1(tmp$ret$0_5, element_5);
      }
      buttonFormMethodValues = destination_5;
      // Inline function 'kotlin.collections.associateBy' call
      var this_7 = get_entries_3();
      var capacity_6 = coerceAtLeast(mapCapacity(collectionSizeOrDefault(this_7, 10)), 16);
      // Inline function 'kotlin.collections.associateByTo' call
      var destination_6 = LinkedHashMap_init_$Create$_1(capacity_6);
      var _iterator__ex2g4s_6 = this_7.h();
      while (_iterator__ex2g4s_6.i()) {
        var element_6 = _iterator__ex2g4s_6.j();
        var tmp$ret$0_6 = element_6.m14_1;
        destination_6.u1(tmp$ret$0_6, element_6);
      }
      buttonTypeValues = destination_6;
      // Inline function 'kotlin.collections.associateBy' call
      var this_8 = get_entries_4();
      var capacity_7 = coerceAtLeast(mapCapacity(collectionSizeOrDefault(this_8, 10)), 16);
      // Inline function 'kotlin.collections.associateByTo' call
      var destination_7 = LinkedHashMap_init_$Create$_1(capacity_7);
      var _iterator__ex2g4s_7 = this_8.h();
      while (_iterator__ex2g4s_7.i()) {
        var element_7 = _iterator__ex2g4s_7.j();
        var tmp$ret$0_7 = element_7.p14_1;
        destination_7.u1(tmp$ret$0_7, element_7);
      }
      commandTypeValues = destination_7;
      // Inline function 'kotlin.collections.associateBy' call
      var this_9 = get_entries_7();
      var capacity_8 = coerceAtLeast(mapCapacity(collectionSizeOrDefault(this_9, 10)), 16);
      // Inline function 'kotlin.collections.associateByTo' call
      var destination_8 = LinkedHashMap_init_$Create$_1(capacity_8);
      var _iterator__ex2g4s_8 = this_9.h();
      while (_iterator__ex2g4s_8.i()) {
        var element_8 = _iterator__ex2g4s_8.j();
        var tmp$ret$0_8 = element_8.y14_1;
        destination_8.u1(tmp$ret$0_8, element_8);
      }
      formEncTypeValues = destination_8;
      // Inline function 'kotlin.collections.associateBy' call
      var this_10 = get_entries_8();
      var capacity_9 = coerceAtLeast(mapCapacity(collectionSizeOrDefault(this_10, 10)), 16);
      // Inline function 'kotlin.collections.associateByTo' call
      var destination_9 = LinkedHashMap_init_$Create$_1(capacity_9);
      var _iterator__ex2g4s_9 = this_10.h();
      while (_iterator__ex2g4s_9.i()) {
        var element_9 = _iterator__ex2g4s_9.j();
        var tmp$ret$0_9 = element_9.b15_1;
        destination_9.u1(tmp$ret$0_9, element_9);
      }
      formMethodValues = destination_9;
      // Inline function 'kotlin.collections.associateBy' call
      var this_11 = get_entries_9();
      var capacity_10 = coerceAtLeast(mapCapacity(collectionSizeOrDefault(this_11, 10)), 16);
      // Inline function 'kotlin.collections.associateByTo' call
      var destination_10 = LinkedHashMap_init_$Create$_1(capacity_10);
      var _iterator__ex2g4s_10 = this_11.h();
      while (_iterator__ex2g4s_10.i()) {
        var element_10 = _iterator__ex2g4s_10.j();
        var tmp$ret$0_10 = element_10.e15_1;
        destination_10.u1(tmp$ret$0_10, element_10);
      }
      iframeSandboxValues = destination_10;
      // Inline function 'kotlin.collections.associateBy' call
      var this_12 = get_entries_10();
      var capacity_11 = coerceAtLeast(mapCapacity(collectionSizeOrDefault(this_12, 10)), 16);
      // Inline function 'kotlin.collections.associateByTo' call
      var destination_11 = LinkedHashMap_init_$Create$_1(capacity_11);
      var _iterator__ex2g4s_11 = this_12.h();
      while (_iterator__ex2g4s_11.i()) {
        var element_11 = _iterator__ex2g4s_11.j();
        var tmp$ret$0_11 = element_11.h15_1;
        destination_11.u1(tmp$ret$0_11, element_11);
      }
      imgLoadingValues = destination_11;
      // Inline function 'kotlin.collections.associateBy' call
      var this_13 = get_entries_13();
      var capacity_12 = coerceAtLeast(mapCapacity(collectionSizeOrDefault(this_13, 10)), 16);
      // Inline function 'kotlin.collections.associateByTo' call
      var destination_12 = LinkedHashMap_init_$Create$_1(capacity_12);
      var _iterator__ex2g4s_12 = this_13.h();
      while (_iterator__ex2g4s_12.i()) {
        var element_12 = _iterator__ex2g4s_12.j();
        var tmp$ret$0_12 = element_12.q15_1;
        destination_12.u1(tmp$ret$0_12, element_12);
      }
      inputTypeValues = destination_12;
      // Inline function 'kotlin.collections.associateBy' call
      var this_14 = get_entries_11();
      var capacity_13 = coerceAtLeast(mapCapacity(collectionSizeOrDefault(this_14, 10)), 16);
      // Inline function 'kotlin.collections.associateByTo' call
      var destination_13 = LinkedHashMap_init_$Create$_1(capacity_13);
      var _iterator__ex2g4s_13 = this_14.h();
      while (_iterator__ex2g4s_13.i()) {
        var element_13 = _iterator__ex2g4s_13.j();
        var tmp$ret$0_13 = element_13.k15_1;
        destination_13.u1(tmp$ret$0_13, element_13);
      }
      inputFormEncTypeValues = destination_13;
      // Inline function 'kotlin.collections.associateBy' call
      var this_15 = get_entries_12();
      var capacity_14 = coerceAtLeast(mapCapacity(collectionSizeOrDefault(this_15, 10)), 16);
      // Inline function 'kotlin.collections.associateByTo' call
      var destination_14 = LinkedHashMap_init_$Create$_1(capacity_14);
      var _iterator__ex2g4s_14 = this_15.h();
      while (_iterator__ex2g4s_14.i()) {
        var element_14 = _iterator__ex2g4s_14.j();
        var tmp$ret$0_14 = element_14.n15_1;
        destination_14.u1(tmp$ret$0_14, element_14);
      }
      inputFormMethodValues = destination_14;
      // Inline function 'kotlin.collections.associateBy' call
      var this_16 = get_entries_14();
      var capacity_15 = coerceAtLeast(mapCapacity(collectionSizeOrDefault(this_16, 10)), 16);
      // Inline function 'kotlin.collections.associateByTo' call
      var destination_15 = LinkedHashMap_init_$Create$_1(capacity_15);
      var _iterator__ex2g4s_15 = this_16.h();
      while (_iterator__ex2g4s_15.i()) {
        var element_15 = _iterator__ex2g4s_15.j();
        var tmp$ret$0_15 = element_15.t15_1;
        destination_15.u1(tmp$ret$0_15, element_15);
      }
      keyGenKeyTypeValues = destination_15;
      // Inline function 'kotlin.collections.associateBy' call
      var this_17 = get_entries_15();
      var capacity_16 = coerceAtLeast(mapCapacity(collectionSizeOrDefault(this_17, 10)), 16);
      // Inline function 'kotlin.collections.associateByTo' call
      var destination_16 = LinkedHashMap_init_$Create$_1(capacity_16);
      var _iterator__ex2g4s_16 = this_17.h();
      while (_iterator__ex2g4s_16.i()) {
        var element_16 = _iterator__ex2g4s_16.j();
        var tmp$ret$0_16 = element_16.w15_1;
        destination_16.u1(tmp$ret$0_16, element_16);
      }
      linkAsValues = destination_16;
      // Inline function 'kotlin.collections.associateBy' call
      var this_18 = get_entries_17();
      var capacity_17 = coerceAtLeast(mapCapacity(collectionSizeOrDefault(this_18, 10)), 16);
      // Inline function 'kotlin.collections.associateByTo' call
      var destination_17 = LinkedHashMap_init_$Create$_1(capacity_17);
      var _iterator__ex2g4s_17 = this_18.h();
      while (_iterator__ex2g4s_17.i()) {
        var element_17 = _iterator__ex2g4s_17.j();
        var tmp$ret$0_17 = element_17.c16_1;
        destination_17.u1(tmp$ret$0_17, element_17);
      }
      scriptCrossoriginValues = destination_17;
      // Inline function 'kotlin.collections.associateBy' call
      var this_19 = get_entries_18();
      var capacity_18 = coerceAtLeast(mapCapacity(collectionSizeOrDefault(this_19, 10)), 16);
      // Inline function 'kotlin.collections.associateByTo' call
      var destination_18 = LinkedHashMap_init_$Create$_1(capacity_18);
      var _iterator__ex2g4s_18 = this_19.h();
      while (_iterator__ex2g4s_18.i()) {
        var element_18 = _iterator__ex2g4s_18.j();
        var tmp$ret$0_18 = element_18.f16_1;
        destination_18.u1(tmp$ret$0_18, element_18);
      }
      textAreaWrapValues = destination_18;
      // Inline function 'kotlin.collections.associateBy' call
      var this_20 = get_entries_19();
      var capacity_19 = coerceAtLeast(mapCapacity(collectionSizeOrDefault(this_20, 10)), 16);
      // Inline function 'kotlin.collections.associateByTo' call
      var destination_19 = LinkedHashMap_init_$Create$_1(capacity_19);
      var _iterator__ex2g4s_19 = this_20.h();
      while (_iterator__ex2g4s_19.i()) {
        var element_19 = _iterator__ex2g4s_19.j();
        var tmp$ret$0_19 = element_19.i16_1;
        destination_19.u1(tmp$ret$0_19, element_19);
      }
      thScopeValues = destination_19;
    }
  }
  function BUTTON(initialAttributes, consumer) {
    HTMLTag.call(this, 'button', consumer, initialAttributes, null, true, false);
    this.p16_1 = consumer;
  }
  protoOf(BUTTON).k12 = function () {
    return this.p16_1;
  };
  function DIV(initialAttributes, consumer) {
    HTMLTag.call(this, 'div', consumer, initialAttributes, null, false, false);
    this.c17_1 = consumer;
  }
  protoOf(DIV).k12 = function () {
    return this.c17_1;
  };
  function H3(initialAttributes, consumer) {
    HTMLTag.call(this, 'h3', consumer, initialAttributes, null, false, false);
    this.j17_1 = consumer;
  }
  protoOf(H3).k12 = function () {
    return this.j17_1;
  };
  function INPUT(initialAttributes, consumer) {
    HTMLTag.call(this, 'input', consumer, initialAttributes, null, true, true);
    this.q17_1 = consumer;
  }
  protoOf(INPUT).k12 = function () {
    return this.q17_1;
  };
  protoOf(INPUT).r17 = function (newValue) {
    get_attributeStringString().w12(this, 'value', newValue);
  };
  function LABEL(initialAttributes, consumer) {
    HTMLTag.call(this, 'label', consumer, initialAttributes, null, true, false);
    this.y17_1 = consumer;
  }
  protoOf(LABEL).k12 = function () {
    return this.y17_1;
  };
  function OPTION(initialAttributes, consumer) {
    HTMLTag.call(this, 'option', consumer, initialAttributes, null, true, false);
    this.f18_1 = consumer;
  }
  protoOf(OPTION).k12 = function () {
    return this.f18_1;
  };
  protoOf(OPTION).g18 = function (newValue) {
    get_attributeBooleanTicker().w12(this, 'selected', newValue);
  };
  protoOf(OPTION).r17 = function (newValue) {
    get_attributeStringString().w12(this, 'value', newValue);
  };
  function Q(initialAttributes, consumer) {
    HTMLTag.call(this, 'q', consumer, initialAttributes, null, true, false);
    this.n18_1 = consumer;
  }
  protoOf(Q).k12 = function () {
    return this.n18_1;
  };
  function SELECT(initialAttributes, consumer) {
    HTMLTag.call(this, 'select', consumer, initialAttributes, null, true, false);
    this.u18_1 = consumer;
  }
  protoOf(SELECT).k12 = function () {
    return this.u18_1;
  };
  function STRONG(initialAttributes, consumer) {
    HTMLTag.call(this, 'strong', consumer, initialAttributes, null, true, false);
    this.b19_1 = consumer;
  }
  protoOf(STRONG).k12 = function () {
    return this.b19_1;
  };
  function HTMLTag$attributes$lambda(this$0) {
    return function () {
      return this$0.k12();
    };
  }
  function HTMLTag(tagName, consumer, initialAttributes, namespace, inlineTag, emptyTag) {
    namespace = namespace === VOID ? null : namespace;
    this.q16_1 = tagName;
    this.r16_1 = consumer;
    this.s16_1 = namespace;
    this.t16_1 = inlineTag;
    this.u16_1 = emptyTag;
    var tmp = this;
    tmp.v16_1 = new DelegatingMap(initialAttributes, this, HTMLTag$attributes$lambda(this));
  }
  protoOf(HTMLTag).j12 = function () {
    return this.q16_1;
  };
  protoOf(HTMLTag).k12 = function () {
    return this.r16_1;
  };
  protoOf(HTMLTag).l12 = function () {
    return this.s16_1;
  };
  protoOf(HTMLTag).m12 = function () {
    return this.v16_1;
  };
  protoOf(HTMLTag).n12 = function () {
    return this.m12().q13();
  };
  function append(_this__u8e3s4, block) {
    // Inline function 'kotlin.collections.buildList' call
    // Inline function 'kotlin.collections.buildListInternal' call
    // Inline function 'kotlin.apply' call
    var this_0 = ArrayList_init_$Create$();
    var tmp = createTree(get_ownerDocumentExt(_this__u8e3s4));
    block(onFinalize(tmp, append$lambda(this_0, _this__u8e3s4)));
    return this_0.d4();
  }
  function createTree(_this__u8e3s4) {
    return new JSDOMBuilder(_this__u8e3s4);
  }
  function get_ownerDocumentExt(_this__u8e3s4) {
    var tmp;
    if (_this__u8e3s4 instanceof Document) {
      tmp = _this__u8e3s4;
    } else {
      var tmp0_elvis_lhs = _this__u8e3s4.ownerDocument;
      var tmp_0;
      if (tmp0_elvis_lhs == null) {
        throw IllegalStateException_init_$Create$('Node has no ownerDocument');
      } else {
        tmp_0 = tmp0_elvis_lhs;
      }
      tmp = tmp_0;
    }
    return tmp;
  }
  function asR($this, _this__u8e3s4) {
    // Inline function 'kotlin.js.asDynamic' call
    return _this__u8e3s4;
  }
  function JSDOMBuilder(document) {
    this.c19_1 = document;
    var tmp = this;
    // Inline function 'kotlin.collections.arrayListOf' call
    tmp.d19_1 = ArrayList_init_$Create$();
    this.e19_1 = null;
  }
  protoOf(JSDOMBuilder).u13 = function (tag) {
    var tmp;
    if (!(tag.l12() == null)) {
      // Inline function 'kotlin.js.asDynamic' call
      tmp = this.c19_1.createElementNS(ensureNotNull(tag.l12()), tag.j12());
    } else {
      var tmp_0 = this.c19_1.createElement(tag.j12());
      tmp = tmp_0 instanceof HTMLElement ? tmp_0 : THROW_CCE();
    }
    var element = tmp;
    // Inline function 'kotlin.collections.forEach' call
    var _iterator__ex2g4s = tag.n12().h();
    while (_iterator__ex2g4s.i()) {
      var element_0 = _iterator__ex2g4s.j();
      element.setAttribute(element_0.m1(), element_0.n1());
    }
    // Inline function 'kotlin.collections.isNotEmpty' call
    if (!this.d19_1.q()) {
      last(this.d19_1).appendChild(element);
    }
    this.d19_1.f(element);
  };
  protoOf(JSDOMBuilder).o13 = function (tag, attribute, value) {
    if (this.d19_1.q())
      throw IllegalStateException_init_$Create$('No current tag');
    else {
      // Inline function 'kotlin.text.lowercase' call
      // Inline function 'kotlin.js.asDynamic' call
      var tmp = last(this.d19_1).tagName.toLowerCase();
      // Inline function 'kotlin.text.lowercase' call
      // Inline function 'kotlin.js.asDynamic' call
      if (!(tmp === tag.j12().toLowerCase()))
        throw IllegalStateException_init_$Create$('Wrong current tag');
      else {
        // Inline function 'kotlin.let' call
        var node = last(this.d19_1);
        if (value == null) {
          node.removeAttribute(attribute);
        } else {
          node.setAttribute(attribute, value);
        }
      }
    }
  };
  protoOf(JSDOMBuilder).w13 = function (tag, event, value) {
    if (this.d19_1.q())
      throw IllegalStateException_init_$Create$('No current tag');
    else {
      // Inline function 'kotlin.text.lowercase' call
      // Inline function 'kotlin.js.asDynamic' call
      var tmp = last(this.d19_1).tagName.toLowerCase();
      // Inline function 'kotlin.text.lowercase' call
      // Inline function 'kotlin.js.asDynamic' call
      if (!(tmp === tag.j12().toLowerCase()))
        throw IllegalStateException_init_$Create$('Wrong current tag');
      else {
        // Inline function 'kotlinx.html.dom.setEvent' call
        // Inline function 'kotlin.js.asDynamic' call
        last(this.d19_1)[event] = value;
      }
    }
  };
  protoOf(JSDOMBuilder).v13 = function (tag) {
    var tmp;
    if (this.d19_1.q()) {
      tmp = true;
    } else {
      // Inline function 'kotlin.text.lowercase' call
      // Inline function 'kotlin.js.asDynamic' call
      var tmp_0 = last(this.d19_1).tagName.toLowerCase();
      // Inline function 'kotlin.text.lowercase' call
      // Inline function 'kotlin.js.asDynamic' call
      tmp = !(tmp_0 === tag.j12().toLowerCase());
    }
    if (tmp) {
      throw IllegalStateException_init_$Create$("We haven't entered tag " + tag.j12() + ' but trying to leave');
    }
    this.e19_1 = this.d19_1.y1(get_lastIndex(this.d19_1));
  };
  protoOf(JSDOMBuilder).q12 = function (content) {
    if (this.d19_1.q()) {
      throw IllegalStateException_init_$Create$('No current DOM node');
    }
    last(this.d19_1).appendChild(this.c19_1.createTextNode(toString(content)));
  };
  protoOf(JSDOMBuilder).x13 = function () {
    var tmp0_safe_receiver = this.e19_1;
    var tmp1_elvis_lhs = tmp0_safe_receiver == null ? null : asR(this, tmp0_safe_receiver);
    var tmp;
    if (tmp1_elvis_lhs == null) {
      throw IllegalStateException_init_$Create$("We can't finalize as there was no tags");
    } else {
      tmp = tmp1_elvis_lhs;
    }
    return tmp;
  };
  function append$lambda($$this$buildList, $this_append) {
    return function (it, partial) {
      var tmp;
      if (!partial) {
        $$this$buildList.f(it);
        $this_append.appendChild(it);
        tmp = Unit_instance;
      }
      return Unit_instance;
    };
  }
  function set_onChangeFunction(_this__u8e3s4, newValue) {
    _this__u8e3s4.k12().w13(_this__u8e3s4, 'onchange', newValue);
  }
  function set_onClickFunction(_this__u8e3s4, newValue) {
    _this__u8e3s4.k12().w13(_this__u8e3s4, 'onclick', newValue);
  }
  //region block: post-declaration
  protoOf(HTMLTag).o12 = unaryPlus;
  protoOf(HTMLTag).p12 = text;
  //endregion
  //region block: init
  StringEncoder_instance = new StringEncoder();
  StringSetEncoder_instance = new StringSetEncoder();
  TickerEncoder_instance = new TickerEncoder();
  //endregion
  //region block: exports
  _.$_$ = _.$_$ || {};
  _.$_$.a = InputType_checkBox_getInstance;
  _.$_$.b = InputType_text_getInstance;
  _.$_$.c = enumEncode;
  _.$_$.d = append;
  _.$_$.e = set_onChangeFunction;
  _.$_$.f = set_onClickFunction;
  _.$_$.g = BUTTON;
  _.$_$.h = DIV;
  _.$_$.i = H3;
  _.$_$.j = INPUT;
  _.$_$.k = LABEL;
  _.$_$.l = OPTION;
  _.$_$.m = Q;
  _.$_$.n = SELECT;
  _.$_$.o = STRONG;
  _.$_$.p = attributesMapOf_0;
  _.$_$.q = attributesMapOf;
  //endregion
  return _;
}));

//# sourceMappingURL=kotlinx-html.js.map
