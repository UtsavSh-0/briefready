(function (factory) {
  if (typeof define === 'function' && define.amd)
    define(['exports', './kotlinx-serialization-kotlinx-serialization-core.js', './kotlin-kotlin-stdlib.js'], factory);
  else if (typeof exports === 'object')
    factory(module.exports, require('./kotlinx-serialization-kotlinx-serialization-core.js'), require('./kotlin-kotlin-stdlib.js'));
  else {
    if (typeof globalThis['kotlinx-serialization-kotlinx-serialization-core'] === 'undefined') {
      throw new Error("Error loading module 'kotlinx-serialization-kotlinx-serialization-json'. Its dependency 'kotlinx-serialization-kotlinx-serialization-core' was not found. Please, check whether 'kotlinx-serialization-kotlinx-serialization-core' is loaded prior to 'kotlinx-serialization-kotlinx-serialization-json'.");
    }
    if (typeof globalThis['kotlin-kotlin-stdlib'] === 'undefined') {
      throw new Error("Error loading module 'kotlinx-serialization-kotlinx-serialization-json'. Its dependency 'kotlin-kotlin-stdlib' was not found. Please, check whether 'kotlin-kotlin-stdlib' is loaded prior to 'kotlinx-serialization-kotlinx-serialization-json'.");
    }
    globalThis['kotlinx-serialization-kotlinx-serialization-json'] = factory(typeof globalThis['kotlinx-serialization-kotlinx-serialization-json'] === 'undefined' ? {} : globalThis['kotlinx-serialization-kotlinx-serialization-json'], globalThis['kotlinx-serialization-kotlinx-serialization-core'], globalThis['kotlin-kotlin-stdlib']);
  }
}(function (_, kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core, kotlin_kotlin) {
  'use strict';
  //region block: imports
  var imul = Math.imul;
  var EmptySerializersModule = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core.$_$.w1;
  var protoOf = kotlin_kotlin.$_$.y7;
  var initMetadataForObject = kotlin_kotlin.$_$.h7;
  var VOID = kotlin_kotlin.$_$.b;
  var Unit_instance = kotlin_kotlin.$_$.n3;
  var initMetadataForClass = kotlin_kotlin.$_$.c7;
  var toString = kotlin_kotlin.$_$.wa;
  var Enum = kotlin_kotlin.$_$.t9;
  var Decoder = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core.$_$.i1;
  var CompositeDecoder = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core.$_$.g1;
  var initMetadataForInterface = kotlin_kotlin.$_$.f7;
  var initMetadataForCompanion = kotlin_kotlin.$_$.d7;
  var StringBuilder_init_$Create$ = kotlin_kotlin.$_$.v;
  var _Char___init__impl__6a9atx = kotlin_kotlin.$_$.e1;
  var equals = kotlin_kotlin.$_$.x6;
  var hashCode = kotlin_kotlin.$_$.b7;
  var joinToString = kotlin_kotlin.$_$.a5;
  var THROW_CCE = kotlin_kotlin.$_$.z9;
  var KtMap = kotlin_kotlin.$_$.w3;
  var SerializerFactory = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core.$_$.s1;
  var toString_0 = kotlin_kotlin.$_$.a8;
  var IllegalArgumentException_init_$Create$ = kotlin_kotlin.$_$.y;
  var getKClassFromExpression = kotlin_kotlin.$_$.i8;
  var getBooleanHashCode = kotlin_kotlin.$_$.y6;
  var getStringHashCode = kotlin_kotlin.$_$.a7;
  var KtList = kotlin_kotlin.$_$.u3;
  var toDouble = kotlin_kotlin.$_$.c9;
  var StringCompanionObject_instance = kotlin_kotlin.$_$.b3;
  var serializer = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core.$_$.p;
  var InlinePrimitiveDescriptor = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core.$_$.p1;
  var SEALED_getInstance = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core.$_$.d;
  var buildSerialDescriptor = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core.$_$.c1;
  var noWhenBranchMatchedException = kotlin_kotlin.$_$.ua;
  var KSerializer = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core.$_$.y1;
  var MapSerializer = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core.$_$.o;
  var SerialDescriptor = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core.$_$.a1;
  var ListSerializer = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core.$_$.n;
  var STRING_getInstance = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core.$_$.e;
  var ENUM_getInstance = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core.$_$.g;
  var PrimitiveSerialDescriptor = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core.$_$.w;
  var toLongOrNull = kotlin_kotlin.$_$.f9;
  var toULongOrNull = kotlin_kotlin.$_$.i9;
  var ULong = kotlin_kotlin.$_$.ha;
  var Companion_getInstance = kotlin_kotlin.$_$.l3;
  var serializer_0 = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core.$_$.t;
  var _ULong___get_data__impl__fggpzb = kotlin_kotlin.$_$.e2;
  var toDoubleOrNull = kotlin_kotlin.$_$.b9;
  var toBooleanStrictOrNull = kotlin_kotlin.$_$.a9;
  var isInterface = kotlin_kotlin.$_$.q7;
  var IllegalStateException_init_$Create$ = kotlin_kotlin.$_$.a1;
  var KProperty1 = kotlin_kotlin.$_$.l8;
  var getPropertyCallableRef = kotlin_kotlin.$_$.z6;
  var lazy = kotlin_kotlin.$_$.ta;
  var get_isNullable = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core.$_$.z;
  var get_isInline = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core.$_$.y;
  var get_annotations = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core.$_$.x;
  var Encoder = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core.$_$.j1;
  var CompositeEncoder = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core.$_$.h1;
  var fromInt = kotlin_kotlin.$_$.h6;
  var _UInt___init__impl__l7qpdl = kotlin_kotlin.$_$.u1;
  var UInt__toString_impl_dbgl21 = kotlin_kotlin.$_$.w1;
  var _ULong___init__impl__c78o9k = kotlin_kotlin.$_$.d2;
  var ULong__toString_impl_f9au7k = kotlin_kotlin.$_$.f2;
  var _UByte___init__impl__g9hnc4 = kotlin_kotlin.$_$.l1;
  var UByte__toString_impl_v72jg = kotlin_kotlin.$_$.n1;
  var _UShort___init__impl__jigrne = kotlin_kotlin.$_$.m2;
  var UShort__toString_impl_edaoee = kotlin_kotlin.$_$.o2;
  var ElementMarker = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core.$_$.m1;
  var captureStack = kotlin_kotlin.$_$.r6;
  var charSequenceLength = kotlin_kotlin.$_$.v6;
  var charSequenceSubSequence = kotlin_kotlin.$_$.w6;
  var coerceAtLeast = kotlin_kotlin.$_$.c8;
  var coerceAtMost = kotlin_kotlin.$_$.d8;
  var SerializationException = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core.$_$.b2;
  var SerializationException_init_$Init$ = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core.$_$.a;
  var Collection = kotlin_kotlin.$_$.p3;
  var SerializationException_init_$Create$ = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core.$_$.b;
  var CLASS_getInstance = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core.$_$.h;
  var LinkedHashMap_init_$Create$ = kotlin_kotlin.$_$.o;
  var ArrayList_init_$Create$ = kotlin_kotlin.$_$.f;
  var singleOrNull = kotlin_kotlin.$_$.p5;
  var emptyMap = kotlin_kotlin.$_$.u4;
  var getValue = kotlin_kotlin.$_$.w4;
  var copyOf = kotlin_kotlin.$_$.q4;
  var arrayCopy = kotlin_kotlin.$_$.b4;
  var LIST_getInstance = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core.$_$.i;
  var DeepRecursiveFunction = kotlin_kotlin.$_$.r9;
  var invoke = kotlin_kotlin.$_$.pa;
  var CoroutineImpl = kotlin_kotlin.$_$.x5;
  var DeepRecursiveScope = kotlin_kotlin.$_$.s9;
  var Unit = kotlin_kotlin.$_$.ka;
  var get_COROUTINE_SUSPENDED = kotlin_kotlin.$_$.w5;
  var initMetadataForLambda = kotlin_kotlin.$_$.g7;
  var initMetadataForCoroutine = kotlin_kotlin.$_$.e7;
  var SealedClassSerializer = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core.$_$.a2;
  var jsonCachedSerialNames = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core.$_$.u1;
  var ENUM = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core.$_$.b1;
  var PrimitiveKind = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core.$_$.v;
  var PolymorphicKind = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core.$_$.u;
  var AbstractDecoder = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core.$_$.e1;
  var AbstractPolymorphicSerializer = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core.$_$.k1;
  var DeserializationStrategy = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core.$_$.x1;
  var getKClass = kotlin_kotlin.$_$.j8;
  var findPolymorphicSerializer = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core.$_$.d2;
  var ensureNotNull = kotlin_kotlin.$_$.oa;
  var substringBefore = kotlin_kotlin.$_$.x8;
  var removeSuffix = kotlin_kotlin.$_$.t8;
  var substringAfter = kotlin_kotlin.$_$.w8;
  var contains = kotlin_kotlin.$_$.n8;
  var plus = kotlin_kotlin.$_$.va;
  var MissingFieldException = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core.$_$.z1;
  var convertToByte = kotlin_kotlin.$_$.d6;
  var equalsLong = kotlin_kotlin.$_$.g6;
  var convertToShort = kotlin_kotlin.$_$.f6;
  var convertToInt = kotlin_kotlin.$_$.e6;
  var IllegalArgumentException = kotlin_kotlin.$_$.v9;
  var isFinite = kotlin_kotlin.$_$.ra;
  var isFinite_0 = kotlin_kotlin.$_$.qa;
  var charCodeAt = kotlin_kotlin.$_$.t6;
  var toUInt = kotlin_kotlin.$_$.h9;
  var _UInt___get_data__impl__f0vqqw = kotlin_kotlin.$_$.v1;
  var toULong = kotlin_kotlin.$_$.j9;
  var toUByte = kotlin_kotlin.$_$.g9;
  var _UByte___get_data__impl__jof9qr = kotlin_kotlin.$_$.m1;
  var toUShort = kotlin_kotlin.$_$.k9;
  var _UShort___get_data__impl__g0245 = kotlin_kotlin.$_$.n2;
  var objectCreate = kotlin_kotlin.$_$.x7;
  var AbstractEncoder = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core.$_$.f1;
  var OBJECT_getInstance = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core.$_$.k;
  var findPolymorphicSerializer_0 = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core.$_$.e2;
  var SerializationStrategy = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core.$_$.c2;
  var toString_1 = kotlin_kotlin.$_$.h1;
  var Companion_getInstance_0 = kotlin_kotlin.$_$.k3;
  var serializer_1 = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core.$_$.r;
  var Companion_getInstance_1 = kotlin_kotlin.$_$.j3;
  var serializer_2 = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core.$_$.s;
  var Companion_getInstance_2 = kotlin_kotlin.$_$.m3;
  var serializer_3 = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core.$_$.q;
  var setOf = kotlin_kotlin.$_$.o5;
  var Char__toInt_impl_vasixd = kotlin_kotlin.$_$.g1;
  var numberToChar = kotlin_kotlin.$_$.w7;
  var equals_0 = kotlin_kotlin.$_$.o8;
  var toByte = kotlin_kotlin.$_$.z7;
  var startsWith = kotlin_kotlin.$_$.v8;
  var NamedValueDecoder = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core.$_$.q1;
  var MAP_getInstance = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core.$_$.j;
  var numberRangeToNumber = kotlin_kotlin.$_$.v7;
  var ClosedRange = kotlin_kotlin.$_$.b8;
  var contains_0 = kotlin_kotlin.$_$.e8;
  var single = kotlin_kotlin.$_$.u8;
  var Char = kotlin_kotlin.$_$.q9;
  var emptySet = kotlin_kotlin.$_$.v4;
  var plus_0 = kotlin_kotlin.$_$.i5;
  var toInt = kotlin_kotlin.$_$.e9;
  var toList = kotlin_kotlin.$_$.s5;
  var enumEntries = kotlin_kotlin.$_$.y5;
  var getContextualDescriptor = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core.$_$.d1;
  var CONTEXTUAL_getInstance = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core.$_$.f;
  var charSequenceGet = kotlin_kotlin.$_$.u6;
  var toNumber = kotlin_kotlin.$_$.o6;
  var last = kotlin_kotlin.$_$.e5;
  var removeLast = kotlin_kotlin.$_$.m5;
  var lastIndexOf = kotlin_kotlin.$_$.s8;
  var Long = kotlin_kotlin.$_$.w9;
  var Char__minus_impl_a2frrh = kotlin_kotlin.$_$.f1;
  var multiply = kotlin_kotlin.$_$.j6;
  var add = kotlin_kotlin.$_$.a6;
  var subtract = kotlin_kotlin.$_$.n6;
  var compare = kotlin_kotlin.$_$.c6;
  var numberToLong = kotlin_kotlin.$_$.l6;
  var negate = kotlin_kotlin.$_$.k6;
  var charArray = kotlin_kotlin.$_$.s6;
  var indexOf = kotlin_kotlin.$_$.p8;
  var indexOf_0 = kotlin_kotlin.$_$.q8;
  var substring = kotlin_kotlin.$_$.z8;
  var StringBuilder_init_$Create$_0 = kotlin_kotlin.$_$.u;
  var HashMap_init_$Create$ = kotlin_kotlin.$_$.h;
  //endregion
  //region block: pre-declaration
  initMetadataForClass(Json, 'Json');
  initMetadataForObject(Default, 'Default', VOID, Json);
  initMetadataForClass(JsonClassDiscriminator, 'JsonClassDiscriminator');
  initMetadataForClass(JsonIgnoreUnknownKeys, 'JsonIgnoreUnknownKeys');
  initMetadataForClass(JsonNames, 'JsonNames');
  initMetadataForClass(JsonConfiguration, 'JsonConfiguration');
  initMetadataForClass(ClassDiscriminatorMode, 'ClassDiscriminatorMode', VOID, Enum);
  initMetadataForInterface(JsonDecoder, 'JsonDecoder', VOID, VOID, [Decoder, CompositeDecoder]);
  initMetadataForCompanion(Companion);
  initMetadataForClass(JsonElement, 'JsonElement', VOID, VOID, VOID, VOID, VOID, {0: JsonElementSerializer_getInstance});
  initMetadataForCompanion(Companion_0);
  initMetadataForClass(JsonObject, 'JsonObject', VOID, JsonElement, [JsonElement, KtMap], VOID, VOID, {0: JsonObjectSerializer_getInstance});
  initMetadataForClass(JsonPrimitive, 'JsonPrimitive', VOID, JsonElement, VOID, VOID, VOID, {0: JsonPrimitiveSerializer_getInstance});
  initMetadataForObject(JsonNull, 'JsonNull', VOID, JsonPrimitive, [JsonPrimitive, SerializerFactory], VOID, VOID, {0: JsonNullSerializer_getInstance});
  initMetadataForCompanion(Companion_1);
  initMetadataForClass(JsonLiteral, 'JsonLiteral', VOID, JsonPrimitive);
  initMetadataForCompanion(Companion_2);
  initMetadataForClass(JsonArray, 'JsonArray', VOID, JsonElement, [JsonElement, KtList], VOID, VOID, {0: JsonArraySerializer_getInstance});
  initMetadataForObject(JsonElementSerializer, 'JsonElementSerializer', VOID, VOID, [KSerializer]);
  initMetadataForObject(JsonObjectDescriptor, 'JsonObjectDescriptor', VOID, VOID, [SerialDescriptor]);
  initMetadataForObject(JsonObjectSerializer, 'JsonObjectSerializer', VOID, VOID, [KSerializer]);
  initMetadataForObject(JsonArrayDescriptor, 'JsonArrayDescriptor', VOID, VOID, [SerialDescriptor]);
  initMetadataForObject(JsonArraySerializer, 'JsonArraySerializer', VOID, VOID, [KSerializer]);
  initMetadataForObject(JsonPrimitiveSerializer, 'JsonPrimitiveSerializer', VOID, VOID, [KSerializer]);
  initMetadataForObject(JsonNullSerializer, 'JsonNullSerializer', VOID, VOID, [KSerializer]);
  initMetadataForObject(JsonLiteralSerializer, 'JsonLiteralSerializer', VOID, VOID, [KSerializer]);
  initMetadataForClass(defer$1, VOID, VOID, VOID, [SerialDescriptor]);
  initMetadataForInterface(JsonEncoder, 'JsonEncoder', VOID, VOID, [Encoder, CompositeEncoder]);
  initMetadataForClass(Composer, 'Composer');
  initMetadataForClass(ComposerForUnsignedNumbers, 'ComposerForUnsignedNumbers', VOID, Composer);
  initMetadataForClass(ComposerForUnquotedLiterals, 'ComposerForUnquotedLiterals', VOID, Composer);
  initMetadataForClass(ComposerWithPrettyPrint, 'ComposerWithPrettyPrint', VOID, Composer);
  initMetadataForClass(JsonElementMarker, 'JsonElementMarker');
  initMetadataForClass(JsonException, 'JsonException', VOID, SerializationException);
  initMetadataForClass(JsonEncodingException, 'JsonEncodingException', VOID, JsonException);
  initMetadataForClass(JsonDecodingException, 'JsonDecodingException', VOID, JsonException);
  initMetadataForObject(Tombstone, 'Tombstone');
  initMetadataForClass(JsonPath, 'JsonPath', JsonPath);
  initMetadataForLambda(JsonTreeReader$readDeepRecursive$slambda, CoroutineImpl, VOID, [2]);
  initMetadataForCoroutine($readObjectCOROUTINE$, CoroutineImpl);
  initMetadataForClass(JsonTreeReader, 'JsonTreeReader', VOID, VOID, VOID, [1]);
  initMetadataForClass(Key, 'Key', Key);
  initMetadataForClass(DescriptorSchemaCache, 'DescriptorSchemaCache', DescriptorSchemaCache);
  initMetadataForClass(DiscriminatorHolder, 'DiscriminatorHolder');
  initMetadataForClass(StreamingJsonDecoder, 'StreamingJsonDecoder', VOID, AbstractDecoder, [JsonDecoder, AbstractDecoder]);
  initMetadataForClass(JsonDecoderForUnsignedTypes, 'JsonDecoderForUnsignedTypes', VOID, AbstractDecoder);
  initMetadataForClass(StreamingJsonEncoder, 'StreamingJsonEncoder', VOID, AbstractEncoder, [JsonEncoder, AbstractEncoder]);
  initMetadataForClass(AbstractJsonTreeDecoder, 'AbstractJsonTreeDecoder', VOID, NamedValueDecoder, [NamedValueDecoder, JsonDecoder]);
  initMetadataForClass(JsonTreeDecoder, 'JsonTreeDecoder', VOID, AbstractJsonTreeDecoder);
  initMetadataForClass(JsonTreeListDecoder, 'JsonTreeListDecoder', VOID, AbstractJsonTreeDecoder);
  initMetadataForClass(JsonPrimitiveDecoder, 'JsonPrimitiveDecoder', VOID, AbstractJsonTreeDecoder);
  initMetadataForClass(JsonTreeMapDecoder, 'JsonTreeMapDecoder', VOID, JsonTreeDecoder);
  initMetadataForClass(WriteMode, 'WriteMode', VOID, Enum);
  initMetadataForClass(AbstractJsonLexer, 'AbstractJsonLexer');
  initMetadataForObject(CharMappings, 'CharMappings');
  initMetadataForClass(StringJsonLexer, 'StringJsonLexer', VOID, AbstractJsonLexer);
  initMetadataForClass(StringJsonLexerWithComments, 'StringJsonLexerWithComments', VOID, StringJsonLexer);
  initMetadataForClass(JsonToStringWriter, 'JsonToStringWriter', JsonToStringWriter);
  //endregion
  function Default() {
    Default_instance = this;
    Json.call(this, new JsonConfiguration(), EmptySerializersModule());
  }
  var Default_instance;
  function Default_getInstance() {
    if (Default_instance == null)
      new Default();
    return Default_instance;
  }
  function Json(configuration, serializersModule) {
    Default_getInstance();
    this.f19_1 = configuration;
    this.g19_1 = serializersModule;
    this.h19_1 = new DescriptorSchemaCache();
  }
  protoOf(Json).nk = function () {
    return this.g19_1;
  };
  protoOf(Json).i19 = function (serializer, value) {
    var result = new JsonToStringWriter();
    try {
      encodeByWriter(this, result, serializer, value);
      return result.toString();
    }finally {
      result.l19();
    }
  };
  protoOf(Json).j19 = function (deserializer, string) {
    var lexer = StringJsonLexer_0(this, string);
    var input = new StreamingJsonDecoder(this, WriteMode_OBJ_getInstance(), lexer, deserializer.yg(), null);
    var result = input.yj(deserializer);
    lexer.y19();
    return result;
  };
  function JsonClassDiscriminator() {
  }
  function JsonIgnoreUnknownKeys() {
  }
  function JsonNames() {
  }
  function JsonConfiguration(encodeDefaults, ignoreUnknownKeys, isLenient, allowStructuredMapKeys, prettyPrint, explicitNulls, prettyPrintIndent, coerceInputValues, useArrayPolymorphism, classDiscriminator, allowSpecialFloatingPointValues, useAlternativeNames, namingStrategy, decodeEnumsCaseInsensitive, allowTrailingComma, allowComments, classDiscriminatorMode) {
    encodeDefaults = encodeDefaults === VOID ? false : encodeDefaults;
    ignoreUnknownKeys = ignoreUnknownKeys === VOID ? false : ignoreUnknownKeys;
    isLenient = isLenient === VOID ? false : isLenient;
    allowStructuredMapKeys = allowStructuredMapKeys === VOID ? false : allowStructuredMapKeys;
    prettyPrint = prettyPrint === VOID ? false : prettyPrint;
    explicitNulls = explicitNulls === VOID ? true : explicitNulls;
    prettyPrintIndent = prettyPrintIndent === VOID ? '    ' : prettyPrintIndent;
    coerceInputValues = coerceInputValues === VOID ? false : coerceInputValues;
    useArrayPolymorphism = useArrayPolymorphism === VOID ? false : useArrayPolymorphism;
    classDiscriminator = classDiscriminator === VOID ? 'type' : classDiscriminator;
    allowSpecialFloatingPointValues = allowSpecialFloatingPointValues === VOID ? false : allowSpecialFloatingPointValues;
    useAlternativeNames = useAlternativeNames === VOID ? true : useAlternativeNames;
    namingStrategy = namingStrategy === VOID ? null : namingStrategy;
    decodeEnumsCaseInsensitive = decodeEnumsCaseInsensitive === VOID ? false : decodeEnumsCaseInsensitive;
    allowTrailingComma = allowTrailingComma === VOID ? false : allowTrailingComma;
    allowComments = allowComments === VOID ? false : allowComments;
    classDiscriminatorMode = classDiscriminatorMode === VOID ? ClassDiscriminatorMode_POLYMORPHIC_getInstance() : classDiscriminatorMode;
    this.z19_1 = encodeDefaults;
    this.a1a_1 = ignoreUnknownKeys;
    this.b1a_1 = isLenient;
    this.c1a_1 = allowStructuredMapKeys;
    this.d1a_1 = prettyPrint;
    this.e1a_1 = explicitNulls;
    this.f1a_1 = prettyPrintIndent;
    this.g1a_1 = coerceInputValues;
    this.h1a_1 = useArrayPolymorphism;
    this.i1a_1 = classDiscriminator;
    this.j1a_1 = allowSpecialFloatingPointValues;
    this.k1a_1 = useAlternativeNames;
    this.l1a_1 = namingStrategy;
    this.m1a_1 = decodeEnumsCaseInsensitive;
    this.n1a_1 = allowTrailingComma;
    this.o1a_1 = allowComments;
    this.p1a_1 = classDiscriminatorMode;
  }
  protoOf(JsonConfiguration).toString = function () {
    return 'JsonConfiguration(encodeDefaults=' + this.z19_1 + ', ignoreUnknownKeys=' + this.a1a_1 + ', isLenient=' + this.b1a_1 + ', ' + ('allowStructuredMapKeys=' + this.c1a_1 + ', prettyPrint=' + this.d1a_1 + ', explicitNulls=' + this.e1a_1 + ', ') + ("prettyPrintIndent='" + this.f1a_1 + "', coerceInputValues=" + this.g1a_1 + ', useArrayPolymorphism=' + this.h1a_1 + ', ') + ("classDiscriminator='" + this.i1a_1 + "', allowSpecialFloatingPointValues=" + this.j1a_1 + ', ') + ('useAlternativeNames=' + this.k1a_1 + ', namingStrategy=' + toString(this.l1a_1) + ', decodeEnumsCaseInsensitive=' + this.m1a_1 + ', ') + ('allowTrailingComma=' + this.n1a_1 + ', allowComments=' + this.o1a_1 + ', classDiscriminatorMode=' + this.p1a_1.toString() + ')');
  };
  var ClassDiscriminatorMode_NONE_instance;
  var ClassDiscriminatorMode_ALL_JSON_OBJECTS_instance;
  var ClassDiscriminatorMode_POLYMORPHIC_instance;
  var ClassDiscriminatorMode_entriesInitialized;
  function ClassDiscriminatorMode_initEntries() {
    if (ClassDiscriminatorMode_entriesInitialized)
      return Unit_instance;
    ClassDiscriminatorMode_entriesInitialized = true;
    ClassDiscriminatorMode_NONE_instance = new ClassDiscriminatorMode('NONE', 0);
    ClassDiscriminatorMode_ALL_JSON_OBJECTS_instance = new ClassDiscriminatorMode('ALL_JSON_OBJECTS', 1);
    ClassDiscriminatorMode_POLYMORPHIC_instance = new ClassDiscriminatorMode('POLYMORPHIC', 2);
  }
  function ClassDiscriminatorMode(name, ordinal) {
    Enum.call(this, name, ordinal);
  }
  function ClassDiscriminatorMode_NONE_getInstance() {
    ClassDiscriminatorMode_initEntries();
    return ClassDiscriminatorMode_NONE_instance;
  }
  function ClassDiscriminatorMode_POLYMORPHIC_getInstance() {
    ClassDiscriminatorMode_initEntries();
    return ClassDiscriminatorMode_POLYMORPHIC_instance;
  }
  function JsonDecoder() {
  }
  function get_jsonUnquotedLiteralDescriptor() {
    _init_properties_JsonElement_kt__7cbdc2();
    return jsonUnquotedLiteralDescriptor;
  }
  var jsonUnquotedLiteralDescriptor;
  function Companion() {
  }
  var Companion_instance;
  function Companion_getInstance_3() {
    return Companion_instance;
  }
  function JsonElement() {
  }
  function Companion_0() {
  }
  var Companion_instance_0;
  function Companion_getInstance_4() {
    return Companion_instance_0;
  }
  function JsonObject$toString$lambda(_destruct__k2r9zo) {
    // Inline function 'kotlin.collections.component1' call
    var k = _destruct__k2r9zo.m1();
    // Inline function 'kotlin.collections.component2' call
    var v = _destruct__k2r9zo.n1();
    // Inline function 'kotlin.text.buildString' call
    // Inline function 'kotlin.apply' call
    var this_0 = StringBuilder_init_$Create$();
    printQuoted(this_0, k);
    this_0.y6(_Char___init__impl__6a9atx(58));
    this_0.w6(v);
    return this_0.toString();
  }
  function JsonObject(content) {
    JsonElement.call(this);
    this.s1a_1 = content;
  }
  protoOf(JsonObject).equals = function (other) {
    return equals(this.s1a_1, other);
  };
  protoOf(JsonObject).hashCode = function () {
    return hashCode(this.s1a_1);
  };
  protoOf(JsonObject).toString = function () {
    var tmp = this.s1a_1.t1();
    return joinToString(tmp, ',', '{', '}', VOID, VOID, JsonObject$toString$lambda);
  };
  protoOf(JsonObject).q = function () {
    return this.s1a_1.q();
  };
  protoOf(JsonObject).t12 = function (key) {
    return this.s1a_1.o1(key);
  };
  protoOf(JsonObject).o1 = function (key) {
    if (!(!(key == null) ? typeof key === 'string' : false))
      return false;
    return this.t12((!(key == null) ? typeof key === 'string' : false) ? key : THROW_CCE());
  };
  protoOf(JsonObject).u12 = function (key) {
    return this.s1a_1.q1(key);
  };
  protoOf(JsonObject).q1 = function (key) {
    if (!(!(key == null) ? typeof key === 'string' : false))
      return null;
    return this.u12((!(key == null) ? typeof key === 'string' : false) ? key : THROW_CCE());
  };
  protoOf(JsonObject).k = function () {
    return this.s1a_1.k();
  };
  protoOf(JsonObject).r1 = function () {
    return this.s1a_1.r1();
  };
  protoOf(JsonObject).s1 = function () {
    return this.s1a_1.s1();
  };
  protoOf(JsonObject).t1 = function () {
    return this.s1a_1.t1();
  };
  function JsonNull() {
    JsonNull_instance = this;
    JsonPrimitive.call(this);
    this.t1a_1 = 'null';
  }
  protoOf(JsonNull).u1a = function () {
    return this.t1a_1;
  };
  protoOf(JsonNull).c11 = function () {
    return JsonNullSerializer_getInstance();
  };
  protoOf(JsonNull).os = function (typeParamsSerializers) {
    return this.c11();
  };
  var JsonNull_instance;
  function JsonNull_getInstance() {
    if (JsonNull_instance == null)
      new JsonNull();
    return JsonNull_instance;
  }
  function Companion_1() {
  }
  var Companion_instance_1;
  function Companion_getInstance_5() {
    return Companion_instance_1;
  }
  function JsonPrimitive() {
    JsonElement.call(this);
  }
  protoOf(JsonPrimitive).toString = function () {
    return this.u1a();
  };
  function JsonPrimitive_0(value) {
    _init_properties_JsonElement_kt__7cbdc2();
    if (value == null)
      return JsonNull_getInstance();
    return new JsonLiteral(value, true);
  }
  function JsonLiteral(body, isString, coerceToInlineType) {
    coerceToInlineType = coerceToInlineType === VOID ? null : coerceToInlineType;
    JsonPrimitive.call(this);
    this.v1a_1 = isString;
    this.w1a_1 = coerceToInlineType;
    this.x1a_1 = toString_0(body);
    if (!(this.w1a_1 == null)) {
      // Inline function 'kotlin.require' call
      // Inline function 'kotlin.require' call
      if (!this.w1a_1.ei()) {
        var message = 'Failed requirement.';
        throw IllegalArgumentException_init_$Create$(toString_0(message));
      }
    }
  }
  protoOf(JsonLiteral).u1a = function () {
    return this.x1a_1;
  };
  protoOf(JsonLiteral).toString = function () {
    var tmp;
    if (this.v1a_1) {
      // Inline function 'kotlin.text.buildString' call
      // Inline function 'kotlin.apply' call
      var this_0 = StringBuilder_init_$Create$();
      printQuoted(this_0, this.x1a_1);
      tmp = this_0.toString();
    } else {
      tmp = this.x1a_1;
    }
    return tmp;
  };
  protoOf(JsonLiteral).equals = function (other) {
    if (this === other)
      return true;
    if (other == null || !getKClassFromExpression(this).equals(getKClassFromExpression(other)))
      return false;
    if (!(other instanceof JsonLiteral))
      THROW_CCE();
    if (!(this.v1a_1 === other.v1a_1))
      return false;
    if (!(this.x1a_1 === other.x1a_1))
      return false;
    return true;
  };
  protoOf(JsonLiteral).hashCode = function () {
    var result = getBooleanHashCode(this.v1a_1);
    result = imul(31, result) + getStringHashCode(this.x1a_1) | 0;
    return result;
  };
  function Companion_2() {
  }
  var Companion_instance_2;
  function Companion_getInstance_6() {
    return Companion_instance_2;
  }
  function JsonArray(content) {
    JsonElement.call(this);
    this.y1a_1 = content;
  }
  protoOf(JsonArray).equals = function (other) {
    return equals(this.y1a_1, other);
  };
  protoOf(JsonArray).hashCode = function () {
    return hashCode(this.y1a_1);
  };
  protoOf(JsonArray).toString = function () {
    return joinToString(this.y1a_1, ',', '[', ']');
  };
  protoOf(JsonArray).q = function () {
    return this.y1a_1.q();
  };
  protoOf(JsonArray).h = function () {
    return this.y1a_1.h();
  };
  protoOf(JsonArray).l = function (index) {
    return this.y1a_1.l(index);
  };
  protoOf(JsonArray).k = function () {
    return this.y1a_1.k();
  };
  function get_booleanOrNull(_this__u8e3s4) {
    _init_properties_JsonElement_kt__7cbdc2();
    return toBooleanStrictOrNull_0(_this__u8e3s4.u1a());
  }
  function parseLongImpl(_this__u8e3s4) {
    _init_properties_JsonElement_kt__7cbdc2();
    return (new StringJsonLexer(_this__u8e3s4.u1a())).z1a();
  }
  function get_float(_this__u8e3s4) {
    _init_properties_JsonElement_kt__7cbdc2();
    // Inline function 'kotlin.text.toFloat' call
    var this_0 = _this__u8e3s4.u1a();
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    return toDouble(this_0);
  }
  function get_double(_this__u8e3s4) {
    _init_properties_JsonElement_kt__7cbdc2();
    return toDouble(_this__u8e3s4.u1a());
  }
  function get_contentOrNull(_this__u8e3s4) {
    _init_properties_JsonElement_kt__7cbdc2();
    var tmp;
    if (_this__u8e3s4 instanceof JsonNull) {
      tmp = null;
    } else {
      tmp = _this__u8e3s4.u1a();
    }
    return tmp;
  }
  function get_jsonPrimitive(_this__u8e3s4) {
    _init_properties_JsonElement_kt__7cbdc2();
    var tmp0_elvis_lhs = _this__u8e3s4 instanceof JsonPrimitive ? _this__u8e3s4 : null;
    var tmp;
    if (tmp0_elvis_lhs == null) {
      error(_this__u8e3s4, 'JsonPrimitive');
    } else {
      tmp = tmp0_elvis_lhs;
    }
    return tmp;
  }
  function error(_this__u8e3s4, element) {
    _init_properties_JsonElement_kt__7cbdc2();
    throw IllegalArgumentException_init_$Create$('Element ' + toString_0(getKClassFromExpression(_this__u8e3s4)) + ' is not a ' + element);
  }
  var properties_initialized_JsonElement_kt_abxy8s;
  function _init_properties_JsonElement_kt__7cbdc2() {
    if (!properties_initialized_JsonElement_kt_abxy8s) {
      properties_initialized_JsonElement_kt_abxy8s = true;
      jsonUnquotedLiteralDescriptor = InlinePrimitiveDescriptor('kotlinx.serialization.json.JsonUnquotedLiteral', serializer(StringCompanionObject_instance));
    }
  }
  function JsonElementSerializer$descriptor$lambda($this$buildSerialDescriptor) {
    $this$buildSerialDescriptor.jh('JsonPrimitive', defer(JsonElementSerializer$descriptor$lambda$lambda));
    $this$buildSerialDescriptor.jh('JsonNull', defer(JsonElementSerializer$descriptor$lambda$lambda_0));
    $this$buildSerialDescriptor.jh('JsonLiteral', defer(JsonElementSerializer$descriptor$lambda$lambda_1));
    $this$buildSerialDescriptor.jh('JsonObject', defer(JsonElementSerializer$descriptor$lambda$lambda_2));
    $this$buildSerialDescriptor.jh('JsonArray', defer(JsonElementSerializer$descriptor$lambda$lambda_3));
    return Unit_instance;
  }
  function JsonElementSerializer$descriptor$lambda$lambda() {
    return JsonPrimitiveSerializer_getInstance().a1b_1;
  }
  function JsonElementSerializer$descriptor$lambda$lambda_0() {
    return JsonNullSerializer_getInstance().b1b_1;
  }
  function JsonElementSerializer$descriptor$lambda$lambda_1() {
    return JsonLiteralSerializer_getInstance().c1b_1;
  }
  function JsonElementSerializer$descriptor$lambda$lambda_2() {
    return JsonObjectSerializer_getInstance().d1b_1;
  }
  function JsonElementSerializer$descriptor$lambda$lambda_3() {
    return JsonArraySerializer_getInstance().e1b_1;
  }
  function JsonElementSerializer() {
    JsonElementSerializer_instance = this;
    var tmp = this;
    var tmp_0 = SEALED_getInstance();
    tmp.f1b_1 = buildSerialDescriptor('kotlinx.serialization.json.JsonElement', tmp_0, [], JsonElementSerializer$descriptor$lambda);
  }
  protoOf(JsonElementSerializer).yg = function () {
    return this.f1b_1;
  };
  protoOf(JsonElementSerializer).g1b = function (encoder, value) {
    verify(encoder);
    if (value instanceof JsonPrimitive) {
      encoder.ql(JsonPrimitiveSerializer_getInstance(), value);
    } else {
      if (value instanceof JsonObject) {
        encoder.ql(JsonObjectSerializer_getInstance(), value);
      } else {
        if (value instanceof JsonArray) {
          encoder.ql(JsonArraySerializer_getInstance(), value);
        } else {
          noWhenBranchMatchedException();
        }
      }
    }
  };
  protoOf(JsonElementSerializer).zg = function (encoder, value) {
    return this.g1b(encoder, value instanceof JsonElement ? value : THROW_CCE());
  };
  protoOf(JsonElementSerializer).ah = function (decoder) {
    var input = asJsonDecoder(decoder);
    return input.r1a();
  };
  var JsonElementSerializer_instance;
  function JsonElementSerializer_getInstance() {
    if (JsonElementSerializer_instance == null)
      new JsonElementSerializer();
    return JsonElementSerializer_instance;
  }
  function JsonObjectDescriptor() {
    JsonObjectDescriptor_instance = this;
    this.h1b_1 = MapSerializer(serializer(StringCompanionObject_instance), JsonElementSerializer_getInstance()).yg();
    this.i1b_1 = 'kotlinx.serialization.json.JsonObject';
  }
  protoOf(JsonObjectDescriptor).ci = function () {
    return this.i1b_1;
  };
  protoOf(JsonObjectDescriptor).hi = function (index) {
    return this.h1b_1.hi(index);
  };
  protoOf(JsonObjectDescriptor).ii = function (name) {
    return this.h1b_1.ii(name);
  };
  protoOf(JsonObjectDescriptor).ji = function (index) {
    return this.h1b_1.ji(index);
  };
  protoOf(JsonObjectDescriptor).ki = function (index) {
    return this.h1b_1.ki(index);
  };
  protoOf(JsonObjectDescriptor).li = function (index) {
    return this.h1b_1.li(index);
  };
  protoOf(JsonObjectDescriptor).di = function () {
    return this.h1b_1.di();
  };
  protoOf(JsonObjectDescriptor).yh = function () {
    return this.h1b_1.yh();
  };
  protoOf(JsonObjectDescriptor).ei = function () {
    return this.h1b_1.ei();
  };
  protoOf(JsonObjectDescriptor).fi = function () {
    return this.h1b_1.fi();
  };
  protoOf(JsonObjectDescriptor).gi = function () {
    return this.h1b_1.gi();
  };
  var JsonObjectDescriptor_instance;
  function JsonObjectDescriptor_getInstance() {
    if (JsonObjectDescriptor_instance == null)
      new JsonObjectDescriptor();
    return JsonObjectDescriptor_instance;
  }
  function JsonObjectSerializer() {
    JsonObjectSerializer_instance = this;
    this.d1b_1 = JsonObjectDescriptor_getInstance();
  }
  protoOf(JsonObjectSerializer).yg = function () {
    return this.d1b_1;
  };
  protoOf(JsonObjectSerializer).j1b = function (encoder, value) {
    verify(encoder);
    MapSerializer(serializer(StringCompanionObject_instance), JsonElementSerializer_getInstance()).zg(encoder, value);
  };
  protoOf(JsonObjectSerializer).zg = function (encoder, value) {
    return this.j1b(encoder, value instanceof JsonObject ? value : THROW_CCE());
  };
  protoOf(JsonObjectSerializer).ah = function (decoder) {
    verify_0(decoder);
    return new JsonObject(MapSerializer(serializer(StringCompanionObject_instance), JsonElementSerializer_getInstance()).ah(decoder));
  };
  var JsonObjectSerializer_instance;
  function JsonObjectSerializer_getInstance() {
    if (JsonObjectSerializer_instance == null)
      new JsonObjectSerializer();
    return JsonObjectSerializer_instance;
  }
  function JsonArrayDescriptor() {
    JsonArrayDescriptor_instance = this;
    this.k1b_1 = ListSerializer(JsonElementSerializer_getInstance()).yg();
    this.l1b_1 = 'kotlinx.serialization.json.JsonArray';
  }
  protoOf(JsonArrayDescriptor).ci = function () {
    return this.l1b_1;
  };
  protoOf(JsonArrayDescriptor).hi = function (index) {
    return this.k1b_1.hi(index);
  };
  protoOf(JsonArrayDescriptor).ii = function (name) {
    return this.k1b_1.ii(name);
  };
  protoOf(JsonArrayDescriptor).ji = function (index) {
    return this.k1b_1.ji(index);
  };
  protoOf(JsonArrayDescriptor).ki = function (index) {
    return this.k1b_1.ki(index);
  };
  protoOf(JsonArrayDescriptor).li = function (index) {
    return this.k1b_1.li(index);
  };
  protoOf(JsonArrayDescriptor).di = function () {
    return this.k1b_1.di();
  };
  protoOf(JsonArrayDescriptor).yh = function () {
    return this.k1b_1.yh();
  };
  protoOf(JsonArrayDescriptor).ei = function () {
    return this.k1b_1.ei();
  };
  protoOf(JsonArrayDescriptor).fi = function () {
    return this.k1b_1.fi();
  };
  protoOf(JsonArrayDescriptor).gi = function () {
    return this.k1b_1.gi();
  };
  var JsonArrayDescriptor_instance;
  function JsonArrayDescriptor_getInstance() {
    if (JsonArrayDescriptor_instance == null)
      new JsonArrayDescriptor();
    return JsonArrayDescriptor_instance;
  }
  function JsonArraySerializer() {
    JsonArraySerializer_instance = this;
    this.e1b_1 = JsonArrayDescriptor_getInstance();
  }
  protoOf(JsonArraySerializer).yg = function () {
    return this.e1b_1;
  };
  protoOf(JsonArraySerializer).m1b = function (encoder, value) {
    verify(encoder);
    ListSerializer(JsonElementSerializer_getInstance()).zg(encoder, value);
  };
  protoOf(JsonArraySerializer).zg = function (encoder, value) {
    return this.m1b(encoder, value instanceof JsonArray ? value : THROW_CCE());
  };
  protoOf(JsonArraySerializer).ah = function (decoder) {
    verify_0(decoder);
    return new JsonArray(ListSerializer(JsonElementSerializer_getInstance()).ah(decoder));
  };
  var JsonArraySerializer_instance;
  function JsonArraySerializer_getInstance() {
    if (JsonArraySerializer_instance == null)
      new JsonArraySerializer();
    return JsonArraySerializer_instance;
  }
  function defer(deferred) {
    return new defer$1(deferred);
  }
  function JsonPrimitiveSerializer() {
    JsonPrimitiveSerializer_instance = this;
    this.a1b_1 = buildSerialDescriptor('kotlinx.serialization.json.JsonPrimitive', STRING_getInstance(), []);
  }
  protoOf(JsonPrimitiveSerializer).yg = function () {
    return this.a1b_1;
  };
  protoOf(JsonPrimitiveSerializer).n1b = function (encoder, value) {
    verify(encoder);
    var tmp;
    if (value instanceof JsonNull) {
      encoder.ql(JsonNullSerializer_getInstance(), JsonNull_getInstance());
      tmp = Unit_instance;
    } else {
      var tmp_0 = JsonLiteralSerializer_getInstance();
      encoder.ql(tmp_0, value instanceof JsonLiteral ? value : THROW_CCE());
      tmp = Unit_instance;
    }
    return tmp;
  };
  protoOf(JsonPrimitiveSerializer).zg = function (encoder, value) {
    return this.n1b(encoder, value instanceof JsonPrimitive ? value : THROW_CCE());
  };
  protoOf(JsonPrimitiveSerializer).ah = function (decoder) {
    var result = asJsonDecoder(decoder).r1a();
    if (!(result instanceof JsonPrimitive))
      throw JsonDecodingException_0(-1, 'Unexpected JSON element, expected JsonPrimitive, had ' + toString_0(getKClassFromExpression(result)), toString_0(result));
    return result;
  };
  var JsonPrimitiveSerializer_instance;
  function JsonPrimitiveSerializer_getInstance() {
    if (JsonPrimitiveSerializer_instance == null)
      new JsonPrimitiveSerializer();
    return JsonPrimitiveSerializer_instance;
  }
  function JsonNullSerializer() {
    JsonNullSerializer_instance = this;
    this.b1b_1 = buildSerialDescriptor('kotlinx.serialization.json.JsonNull', ENUM_getInstance(), []);
  }
  protoOf(JsonNullSerializer).yg = function () {
    return this.b1b_1;
  };
  protoOf(JsonNullSerializer).o1b = function (encoder, value) {
    verify(encoder);
    encoder.tk();
  };
  protoOf(JsonNullSerializer).zg = function (encoder, value) {
    return this.o1b(encoder, value instanceof JsonNull ? value : THROW_CCE());
  };
  protoOf(JsonNullSerializer).ah = function (decoder) {
    verify_0(decoder);
    if (decoder.kj()) {
      throw new JsonDecodingException("Expected 'null' literal");
    }
    decoder.lj();
    return JsonNull_getInstance();
  };
  var JsonNullSerializer_instance;
  function JsonNullSerializer_getInstance() {
    if (JsonNullSerializer_instance == null)
      new JsonNullSerializer();
    return JsonNullSerializer_instance;
  }
  function JsonLiteralSerializer() {
    JsonLiteralSerializer_instance = this;
    this.c1b_1 = PrimitiveSerialDescriptor('kotlinx.serialization.json.JsonLiteral', STRING_getInstance());
  }
  protoOf(JsonLiteralSerializer).yg = function () {
    return this.c1b_1;
  };
  protoOf(JsonLiteralSerializer).p1b = function (encoder, value) {
    verify(encoder);
    if (value.v1a_1) {
      return encoder.cl(value.x1a_1);
    }
    if (!(value.w1a_1 == null)) {
      return encoder.el(value.w1a_1).cl(value.x1a_1);
    }
    var tmp0_safe_receiver = toLongOrNull(value.x1a_1);
    if (tmp0_safe_receiver == null)
      null;
    else {
      // Inline function 'kotlin.let' call
      return encoder.yk(tmp0_safe_receiver);
    }
    var tmp1_safe_receiver = toULongOrNull(value.x1a_1);
    var tmp = tmp1_safe_receiver;
    if ((tmp == null ? null : new ULong(tmp)) == null)
      null;
    else {
      var tmp_0 = tmp1_safe_receiver;
      // Inline function 'kotlin.let' call
      var it = (tmp_0 == null ? null : new ULong(tmp_0)).ig_1;
      var tmp_1 = encoder.el(serializer_0(Companion_getInstance()).yg());
      // Inline function 'kotlin.ULong.toLong' call
      var tmp$ret$1 = _ULong___get_data__impl__fggpzb(it);
      tmp_1.yk(tmp$ret$1);
      return Unit_instance;
    }
    var tmp2_safe_receiver = toDoubleOrNull(value.x1a_1);
    if (tmp2_safe_receiver == null)
      null;
    else {
      // Inline function 'kotlin.let' call
      return encoder.al(tmp2_safe_receiver);
    }
    var tmp3_safe_receiver = toBooleanStrictOrNull(value.x1a_1);
    if (tmp3_safe_receiver == null)
      null;
    else {
      // Inline function 'kotlin.let' call
      return encoder.uk(tmp3_safe_receiver);
    }
    encoder.cl(value.x1a_1);
  };
  protoOf(JsonLiteralSerializer).zg = function (encoder, value) {
    return this.p1b(encoder, value instanceof JsonLiteral ? value : THROW_CCE());
  };
  protoOf(JsonLiteralSerializer).ah = function (decoder) {
    var result = asJsonDecoder(decoder).r1a();
    if (!(result instanceof JsonLiteral))
      throw JsonDecodingException_0(-1, 'Unexpected JSON element, expected JsonLiteral, had ' + toString_0(getKClassFromExpression(result)), toString_0(result));
    return result;
  };
  var JsonLiteralSerializer_instance;
  function JsonLiteralSerializer_getInstance() {
    if (JsonLiteralSerializer_instance == null)
      new JsonLiteralSerializer();
    return JsonLiteralSerializer_instance;
  }
  function verify(encoder) {
    asJsonEncoder(encoder);
  }
  function asJsonDecoder(_this__u8e3s4) {
    var tmp0_elvis_lhs = isInterface(_this__u8e3s4, JsonDecoder) ? _this__u8e3s4 : null;
    var tmp;
    if (tmp0_elvis_lhs == null) {
      throw IllegalStateException_init_$Create$('This serializer can be used only with Json format.' + ('Expected Decoder to be JsonDecoder, got ' + toString_0(getKClassFromExpression(_this__u8e3s4))));
    } else {
      tmp = tmp0_elvis_lhs;
    }
    return tmp;
  }
  function verify_0(decoder) {
    asJsonDecoder(decoder);
  }
  function asJsonEncoder(_this__u8e3s4) {
    var tmp0_elvis_lhs = isInterface(_this__u8e3s4, JsonEncoder) ? _this__u8e3s4 : null;
    var tmp;
    if (tmp0_elvis_lhs == null) {
      throw IllegalStateException_init_$Create$('This serializer can be used only with Json format.' + ('Expected Encoder to be JsonEncoder, got ' + toString_0(getKClassFromExpression(_this__u8e3s4))));
    } else {
      tmp = tmp0_elvis_lhs;
    }
    return tmp;
  }
  function _get_original__l7ku1m($this) {
    var tmp0 = $this.q1b_1;
    var tmp = KProperty1;
    // Inline function 'kotlin.getValue' call
    getPropertyCallableRef('original', 1, tmp, defer$o$_get_original_$ref_3cje7k(), null);
    return tmp0.n1();
  }
  function defer$o$_get_original_$ref_3cje7k() {
    return function (p0) {
      return _get_original__l7ku1m(p0);
    };
  }
  function defer$1($deferred) {
    this.q1b_1 = lazy($deferred);
  }
  protoOf(defer$1).ci = function () {
    return _get_original__l7ku1m(this).ci();
  };
  protoOf(defer$1).di = function () {
    return _get_original__l7ku1m(this).di();
  };
  protoOf(defer$1).fi = function () {
    return _get_original__l7ku1m(this).fi();
  };
  protoOf(defer$1).hi = function (index) {
    return _get_original__l7ku1m(this).hi(index);
  };
  protoOf(defer$1).ii = function (name) {
    return _get_original__l7ku1m(this).ii(name);
  };
  protoOf(defer$1).ji = function (index) {
    return _get_original__l7ku1m(this).ji(index);
  };
  protoOf(defer$1).ki = function (index) {
    return _get_original__l7ku1m(this).ki(index);
  };
  protoOf(defer$1).li = function (index) {
    return _get_original__l7ku1m(this).li(index);
  };
  function JsonEncoder() {
  }
  function Composer(writer) {
    this.r1b_1 = writer;
    this.s1b_1 = true;
  }
  protoOf(Composer).t1b = function () {
    this.s1b_1 = true;
  };
  protoOf(Composer).u1b = function () {
    return Unit_instance;
  };
  protoOf(Composer).v1b = function () {
    this.s1b_1 = false;
  };
  protoOf(Composer).w1b = function () {
    this.s1b_1 = false;
  };
  protoOf(Composer).x1b = function () {
    return Unit_instance;
  };
  protoOf(Composer).y1b = function (v) {
    return this.r1b_1.z1b(v);
  };
  protoOf(Composer).a1c = function (v) {
    return this.r1b_1.b1c(v);
  };
  protoOf(Composer).c1c = function (v) {
    return this.r1b_1.b1c(v.toString());
  };
  protoOf(Composer).d1c = function (v) {
    return this.r1b_1.b1c(v.toString());
  };
  protoOf(Composer).e1c = function (v) {
    return this.r1b_1.f1c(fromInt(v));
  };
  protoOf(Composer).g1c = function (v) {
    return this.r1b_1.f1c(fromInt(v));
  };
  protoOf(Composer).h1c = function (v) {
    return this.r1b_1.f1c(fromInt(v));
  };
  protoOf(Composer).i1c = function (v) {
    return this.r1b_1.f1c(v);
  };
  protoOf(Composer).j1c = function (v) {
    return this.r1b_1.b1c(v.toString());
  };
  protoOf(Composer).k1c = function (value) {
    return this.r1b_1.l1c(value);
  };
  function Composer_0(sb, json) {
    return json.f19_1.d1a_1 ? new ComposerWithPrettyPrint(sb, json) : new Composer(sb);
  }
  function ComposerForUnsignedNumbers(writer, forceQuoting) {
    Composer.call(this, writer);
    this.o1c_1 = forceQuoting;
  }
  protoOf(ComposerForUnsignedNumbers).h1c = function (v) {
    if (this.o1c_1) {
      // Inline function 'kotlin.toUInt' call
      var tmp$ret$0 = _UInt___init__impl__l7qpdl(v);
      this.k1c(UInt__toString_impl_dbgl21(tmp$ret$0));
    } else {
      // Inline function 'kotlin.toUInt' call
      var tmp$ret$1 = _UInt___init__impl__l7qpdl(v);
      this.a1c(UInt__toString_impl_dbgl21(tmp$ret$1));
    }
  };
  protoOf(ComposerForUnsignedNumbers).i1c = function (v) {
    if (this.o1c_1) {
      // Inline function 'kotlin.toULong' call
      var tmp$ret$0 = _ULong___init__impl__c78o9k(v);
      this.k1c(ULong__toString_impl_f9au7k(tmp$ret$0));
    } else {
      // Inline function 'kotlin.toULong' call
      var tmp$ret$1 = _ULong___init__impl__c78o9k(v);
      this.a1c(ULong__toString_impl_f9au7k(tmp$ret$1));
    }
  };
  protoOf(ComposerForUnsignedNumbers).e1c = function (v) {
    if (this.o1c_1) {
      // Inline function 'kotlin.toUByte' call
      var tmp$ret$0 = _UByte___init__impl__g9hnc4(v);
      this.k1c(UByte__toString_impl_v72jg(tmp$ret$0));
    } else {
      // Inline function 'kotlin.toUByte' call
      var tmp$ret$1 = _UByte___init__impl__g9hnc4(v);
      this.a1c(UByte__toString_impl_v72jg(tmp$ret$1));
    }
  };
  protoOf(ComposerForUnsignedNumbers).g1c = function (v) {
    if (this.o1c_1) {
      // Inline function 'kotlin.toUShort' call
      var tmp$ret$0 = _UShort___init__impl__jigrne(v);
      this.k1c(UShort__toString_impl_edaoee(tmp$ret$0));
    } else {
      // Inline function 'kotlin.toUShort' call
      var tmp$ret$1 = _UShort___init__impl__jigrne(v);
      this.a1c(UShort__toString_impl_edaoee(tmp$ret$1));
    }
  };
  function ComposerForUnquotedLiterals(writer, forceQuoting) {
    Composer.call(this, writer);
    this.r1c_1 = forceQuoting;
  }
  protoOf(ComposerForUnquotedLiterals).k1c = function (value) {
    if (this.r1c_1) {
      protoOf(Composer).k1c.call(this, value);
    } else {
      protoOf(Composer).a1c.call(this, value);
    }
  };
  function ComposerWithPrettyPrint(writer, json) {
    Composer.call(this, writer);
    this.u1c_1 = json;
    this.v1c_1 = 0;
  }
  protoOf(ComposerWithPrettyPrint).t1b = function () {
    this.s1b_1 = true;
    this.v1c_1 = this.v1c_1 + 1 | 0;
  };
  protoOf(ComposerWithPrettyPrint).u1b = function () {
    this.v1c_1 = this.v1c_1 - 1 | 0;
  };
  protoOf(ComposerWithPrettyPrint).v1b = function () {
    this.s1b_1 = false;
    this.a1c('\n');
    // Inline function 'kotlin.repeat' call
    var times = this.v1c_1;
    var inductionVariable = 0;
    if (inductionVariable < times)
      do {
        var index = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        this.a1c(this.u1c_1.f19_1.f1a_1);
      }
       while (inductionVariable < times);
  };
  protoOf(ComposerWithPrettyPrint).w1b = function () {
    if (this.s1b_1)
      this.s1b_1 = false;
    else {
      this.v1b();
    }
  };
  protoOf(ComposerWithPrettyPrint).x1b = function () {
    this.y1b(_Char___init__impl__6a9atx(32));
  };
  function readIfAbsent($this, descriptor, index) {
    $this.x1c_1 = (!descriptor.li(index) && descriptor.ki(index).yh());
    return $this.x1c_1;
  }
  function JsonElementMarker$readIfAbsent$ref(p0) {
    var l = function (_this__u8e3s4, p0_0) {
      var tmp0 = p0;
      return readIfAbsent(tmp0, _this__u8e3s4, p0_0);
    };
    l.callableName = 'readIfAbsent';
    return l;
  }
  function JsonElementMarker(descriptor) {
    var tmp = this;
    tmp.w1c_1 = new ElementMarker(descriptor, JsonElementMarker$readIfAbsent$ref(this));
    this.x1c_1 = false;
  }
  protoOf(JsonElementMarker).y1c = function (index) {
    this.w1c_1.eq(index);
  };
  protoOf(JsonElementMarker).z1c = function () {
    return this.w1c_1.fq();
  };
  function invalidTrailingComma(_this__u8e3s4, entity) {
    entity = entity === VOID ? 'object' : entity;
    _this__u8e3s4.a1d('Trailing comma before the end of JSON ' + entity, _this__u8e3s4.u19_1 - 1 | 0, "Trailing commas are non-complaint JSON and not allowed by default. Use 'allowTrailingComma = true' in 'Json {}' builder to support them.");
  }
  function throwInvalidFloatingPointDecoded(_this__u8e3s4, result) {
    _this__u8e3s4.b1d('Unexpected special floating-point value ' + toString_0(result) + '. By default, ' + 'non-finite floating point values are prohibited because they do not conform JSON specification', VOID, "It is possible to deserialize them using 'JsonBuilder.allowSpecialFloatingPointValues = true'");
  }
  function JsonEncodingException(message) {
    JsonException.call(this, message);
    captureStack(this, JsonEncodingException);
  }
  function InvalidKeyKindException(keyDescriptor) {
    return new JsonEncodingException("Value of type '" + keyDescriptor.ci() + "' can't be used in JSON as a key in the map. " + ("It should have either primitive or enum kind, but its kind is '" + keyDescriptor.di().toString() + "'.\n") + "Use 'allowStructuredMapKeys = true' in 'Json {}' builder to convert such maps to [key1, value1, key2, value2,...] arrays.");
  }
  function JsonDecodingException(message) {
    JsonException.call(this, message);
    captureStack(this, JsonDecodingException);
  }
  function JsonDecodingException_0(offset, message, input) {
    return JsonDecodingException_1(offset, message + '\nJSON input: ' + toString_0(minify(input, offset)));
  }
  function InvalidFloatingPointDecoded(value, key, output) {
    return JsonDecodingException_1(-1, unexpectedFpErrorMessage(value, key, output));
  }
  function JsonDecodingException_1(offset, message) {
    return new JsonDecodingException(offset >= 0 ? 'Unexpected JSON token at offset ' + offset + ': ' + message : message);
  }
  function minify(_this__u8e3s4, offset) {
    offset = offset === VOID ? -1 : offset;
    if (charSequenceLength(_this__u8e3s4) < 200)
      return _this__u8e3s4;
    if (offset === -1) {
      var start = charSequenceLength(_this__u8e3s4) - 60 | 0;
      if (start <= 0)
        return _this__u8e3s4;
      // Inline function 'kotlin.text.substring' call
      var endIndex = charSequenceLength(_this__u8e3s4);
      return '.....' + toString_0(charSequenceSubSequence(_this__u8e3s4, start, endIndex));
    }
    var start_0 = offset - 30 | 0;
    var end = offset + 30 | 0;
    var prefix = start_0 <= 0 ? '' : '.....';
    var suffix = end >= charSequenceLength(_this__u8e3s4) ? '' : '.....';
    var tmp2 = coerceAtLeast(start_0, 0);
    // Inline function 'kotlin.text.substring' call
    var endIndex_0 = coerceAtMost(end, charSequenceLength(_this__u8e3s4));
    return prefix + toString_0(charSequenceSubSequence(_this__u8e3s4, tmp2, endIndex_0)) + suffix;
  }
  function InvalidFloatingPointEncoded(value, output) {
    return new JsonEncodingException('Unexpected special floating-point value ' + toString_0(value) + '. By default, ' + "non-finite floating point values are prohibited because they do not conform JSON specification. It is possible to deserialize them using 'JsonBuilder.allowSpecialFloatingPointValues = true'\n" + ('Current output: ' + toString_0(minify(output))));
  }
  function JsonException(message) {
    SerializationException_init_$Init$(message, this);
    captureStack(this, JsonException);
  }
  function unexpectedFpErrorMessage(value, key, output) {
    return 'Unexpected special floating-point value ' + toString_0(value) + ' with key ' + key + '. By default, ' + "non-finite floating point values are prohibited because they do not conform JSON specification. It is possible to deserialize them using 'JsonBuilder.allowSpecialFloatingPointValues = true'\n" + ('Current output: ' + toString_0(minify(output)));
  }
  function get_JsonDeserializationNamesKey() {
    _init_properties_JsonNamesMap_kt__cbbp0k();
    return JsonDeserializationNamesKey;
  }
  var JsonDeserializationNamesKey;
  function get_JsonSerializationNamesKey() {
    _init_properties_JsonNamesMap_kt__cbbp0k();
    return JsonSerializationNamesKey;
  }
  var JsonSerializationNamesKey;
  function ignoreUnknownKeys(_this__u8e3s4, json) {
    _init_properties_JsonNamesMap_kt__cbbp0k();
    var tmp;
    if (json.f19_1.a1a_1) {
      tmp = true;
    } else {
      var tmp0 = _this__u8e3s4.gi();
      var tmp$ret$0;
      $l$block_0: {
        // Inline function 'kotlin.collections.any' call
        var tmp_0;
        if (isInterface(tmp0, Collection)) {
          tmp_0 = tmp0.q();
        } else {
          tmp_0 = false;
        }
        if (tmp_0) {
          tmp$ret$0 = false;
          break $l$block_0;
        }
        var _iterator__ex2g4s = tmp0.h();
        while (_iterator__ex2g4s.i()) {
          var element = _iterator__ex2g4s.j();
          if (element instanceof JsonIgnoreUnknownKeys) {
            tmp$ret$0 = true;
            break $l$block_0;
          }
        }
        tmp$ret$0 = false;
      }
      tmp = tmp$ret$0;
    }
    return tmp;
  }
  function getJsonNameIndex(_this__u8e3s4, json, name) {
    _init_properties_JsonNamesMap_kt__cbbp0k();
    if (decodeCaseInsensitive(json, _this__u8e3s4)) {
      // Inline function 'kotlin.text.lowercase' call
      // Inline function 'kotlin.js.asDynamic' call
      var tmp$ret$1 = name.toLowerCase();
      return getJsonNameIndexSlowPath(_this__u8e3s4, json, tmp$ret$1);
    }
    var strategy = namingStrategy(_this__u8e3s4, json);
    if (!(strategy == null))
      return getJsonNameIndexSlowPath(_this__u8e3s4, json, name);
    var index = _this__u8e3s4.ii(name);
    if (!(index === -3))
      return index;
    if (!json.f19_1.k1a_1)
      return index;
    return getJsonNameIndexSlowPath(_this__u8e3s4, json, name);
  }
  function getJsonNameIndexOrThrow(_this__u8e3s4, json, name, suffix) {
    suffix = suffix === VOID ? '' : suffix;
    _init_properties_JsonNamesMap_kt__cbbp0k();
    var index = getJsonNameIndex(_this__u8e3s4, json, name);
    if (index === -3)
      throw SerializationException_init_$Create$(_this__u8e3s4.ci() + " does not contain element with name '" + name + "'" + suffix);
    return index;
  }
  function getJsonElementName(_this__u8e3s4, json, index) {
    _init_properties_JsonNamesMap_kt__cbbp0k();
    var strategy = namingStrategy(_this__u8e3s4, json);
    return strategy == null ? _this__u8e3s4.hi(index) : serializationNamesIndices(_this__u8e3s4, json, strategy)[index];
  }
  function namingStrategy(_this__u8e3s4, json) {
    _init_properties_JsonNamesMap_kt__cbbp0k();
    return equals(_this__u8e3s4.di(), CLASS_getInstance()) ? json.f19_1.l1a_1 : null;
  }
  function deserializationNamesMap(_this__u8e3s4, descriptor) {
    _init_properties_JsonNamesMap_kt__cbbp0k();
    var tmp = get_schemaCache(_this__u8e3s4);
    var tmp_0 = get_JsonDeserializationNamesKey();
    return tmp.d1d(descriptor, tmp_0, deserializationNamesMap$lambda(descriptor, _this__u8e3s4));
  }
  function decodeCaseInsensitive(_this__u8e3s4, descriptor) {
    _init_properties_JsonNamesMap_kt__cbbp0k();
    return _this__u8e3s4.f19_1.m1a_1 && equals(descriptor.di(), ENUM_getInstance());
  }
  function getJsonNameIndexSlowPath(_this__u8e3s4, json, name) {
    _init_properties_JsonNamesMap_kt__cbbp0k();
    var tmp0_elvis_lhs = deserializationNamesMap(json, _this__u8e3s4).q1(name);
    return tmp0_elvis_lhs == null ? -3 : tmp0_elvis_lhs;
  }
  function serializationNamesIndices(_this__u8e3s4, json, strategy) {
    _init_properties_JsonNamesMap_kt__cbbp0k();
    var tmp = get_schemaCache(json);
    var tmp_0 = get_JsonSerializationNamesKey();
    return tmp.d1d(_this__u8e3s4, tmp_0, serializationNamesIndices$lambda(_this__u8e3s4, strategy));
  }
  function buildDeserializationNamesMap(_this__u8e3s4, json) {
    _init_properties_JsonNamesMap_kt__cbbp0k();
    // Inline function 'kotlin.collections.mutableMapOf' call
    var builder = LinkedHashMap_init_$Create$();
    var useLowercaseEnums = decodeCaseInsensitive(json, _this__u8e3s4);
    var strategyForClasses = namingStrategy(_this__u8e3s4, json);
    var inductionVariable = 0;
    var last = _this__u8e3s4.fi();
    if (inductionVariable < last)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        // Inline function 'kotlin.collections.filterIsInstance' call
        var tmp0 = _this__u8e3s4.ji(i);
        // Inline function 'kotlin.collections.filterIsInstanceTo' call
        var destination = ArrayList_init_$Create$();
        var _iterator__ex2g4s = tmp0.h();
        while (_iterator__ex2g4s.i()) {
          var element = _iterator__ex2g4s.j();
          if (element instanceof JsonNames) {
            destination.f(element);
          }
        }
        var tmp0_safe_receiver = singleOrNull(destination);
        var tmp1_safe_receiver = tmp0_safe_receiver == null ? null : tmp0_safe_receiver.e1d_1;
        if (tmp1_safe_receiver == null)
          null;
        else {
          // Inline function 'kotlin.collections.forEach' call
          var inductionVariable_0 = 0;
          var last_0 = tmp1_safe_receiver.length;
          while (inductionVariable_0 < last_0) {
            var element_0 = tmp1_safe_receiver[inductionVariable_0];
            inductionVariable_0 = inductionVariable_0 + 1 | 0;
            var tmp;
            if (useLowercaseEnums) {
              // Inline function 'kotlin.text.lowercase' call
              // Inline function 'kotlin.js.asDynamic' call
              tmp = element_0.toLowerCase();
            } else {
              tmp = element_0;
            }
            buildDeserializationNamesMap$putOrThrow(builder, _this__u8e3s4, tmp, i);
          }
        }
        var tmp_0;
        if (useLowercaseEnums) {
          // Inline function 'kotlin.text.lowercase' call
          // Inline function 'kotlin.js.asDynamic' call
          tmp_0 = _this__u8e3s4.hi(i).toLowerCase();
        } else if (!(strategyForClasses == null)) {
          tmp_0 = strategyForClasses.f1d(_this__u8e3s4, i, _this__u8e3s4.hi(i));
        } else {
          tmp_0 = null;
        }
        var nameToPut = tmp_0;
        if (nameToPut == null)
          null;
        else {
          // Inline function 'kotlin.let' call
          buildDeserializationNamesMap$putOrThrow(builder, _this__u8e3s4, nameToPut, i);
        }
      }
       while (inductionVariable < last);
    // Inline function 'kotlin.collections.ifEmpty' call
    var tmp_1;
    if (builder.q()) {
      tmp_1 = emptyMap();
    } else {
      tmp_1 = builder;
    }
    return tmp_1;
  }
  function buildDeserializationNamesMap$putOrThrow(_this__u8e3s4, $this_buildDeserializationNamesMap, name, index) {
    var entity = equals($this_buildDeserializationNamesMap.di(), ENUM_getInstance()) ? 'enum value' : 'property';
    // Inline function 'kotlin.collections.contains' call
    // Inline function 'kotlin.collections.containsKey' call
    if ((isInterface(_this__u8e3s4, KtMap) ? _this__u8e3s4 : THROW_CCE()).o1(name)) {
      throw new JsonException("The suggested name '" + name + "' for " + entity + ' ' + $this_buildDeserializationNamesMap.hi(index) + ' is already one of the names for ' + entity + ' ' + ($this_buildDeserializationNamesMap.hi(getValue(_this__u8e3s4, name)) + ' in ' + toString_0($this_buildDeserializationNamesMap)));
    }
    // Inline function 'kotlin.collections.set' call
    _this__u8e3s4.u1(name, index);
  }
  function deserializationNamesMap$lambda($descriptor, $this_deserializationNamesMap) {
    return function () {
      return buildDeserializationNamesMap($descriptor, $this_deserializationNamesMap);
    };
  }
  function serializationNamesIndices$lambda($this_serializationNamesIndices, $strategy) {
    return function () {
      var tmp = 0;
      var tmp_0 = $this_serializationNamesIndices.fi();
      // Inline function 'kotlin.arrayOfNulls' call
      var tmp_1 = Array(tmp_0);
      while (tmp < tmp_0) {
        var tmp_2 = tmp;
        var baseName = $this_serializationNamesIndices.hi(tmp_2);
        tmp_1[tmp_2] = $strategy.f1d($this_serializationNamesIndices, tmp_2, baseName);
        tmp = tmp + 1 | 0;
      }
      return tmp_1;
    };
  }
  var properties_initialized_JsonNamesMap_kt_ljpf42;
  function _init_properties_JsonNamesMap_kt__cbbp0k() {
    if (!properties_initialized_JsonNamesMap_kt_ljpf42) {
      properties_initialized_JsonNamesMap_kt_ljpf42 = true;
      JsonDeserializationNamesKey = new Key();
      JsonSerializationNamesKey = new Key();
    }
  }
  function Tombstone() {
  }
  var Tombstone_instance;
  function Tombstone_getInstance() {
    return Tombstone_instance;
  }
  function resize($this) {
    var newSize = imul($this.i1d_1, 2);
    $this.g1d_1 = copyOf($this.g1d_1, newSize);
    var tmp = 0;
    var tmp_0 = new Int32Array(newSize);
    while (tmp < newSize) {
      tmp_0[tmp] = -1;
      tmp = tmp + 1 | 0;
    }
    var newIndices = tmp_0;
    // Inline function 'kotlin.collections.copyInto' call
    var this_0 = $this.h1d_1;
    var endIndex = this_0.length;
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    var tmp_1 = this_0;
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    arrayCopy(tmp_1, newIndices, 0, 0, endIndex);
    $this.h1d_1 = newIndices;
  }
  function JsonPath() {
    var tmp = this;
    // Inline function 'kotlin.arrayOfNulls' call
    tmp.g1d_1 = Array(8);
    var tmp_0 = this;
    var tmp_1 = 0;
    var tmp_2 = new Int32Array(8);
    while (tmp_1 < 8) {
      tmp_2[tmp_1] = -1;
      tmp_1 = tmp_1 + 1 | 0;
    }
    tmp_0.h1d_1 = tmp_2;
    this.i1d_1 = -1;
  }
  protoOf(JsonPath).j1d = function (sd) {
    this.i1d_1 = this.i1d_1 + 1 | 0;
    var depth = this.i1d_1;
    if (depth === this.g1d_1.length) {
      resize(this);
    }
    this.g1d_1[depth] = sd;
  };
  protoOf(JsonPath).k1d = function (index) {
    this.h1d_1[this.i1d_1] = index;
  };
  protoOf(JsonPath).l1d = function (key) {
    var tmp;
    if (!(this.h1d_1[this.i1d_1] === -2)) {
      this.i1d_1 = this.i1d_1 + 1 | 0;
      tmp = this.i1d_1 === this.g1d_1.length;
    } else {
      tmp = false;
    }
    if (tmp) {
      resize(this);
    }
    this.g1d_1[this.i1d_1] = key;
    this.h1d_1[this.i1d_1] = -2;
  };
  protoOf(JsonPath).m1d = function () {
    if (this.h1d_1[this.i1d_1] === -2) {
      this.g1d_1[this.i1d_1] = Tombstone_instance;
    }
  };
  protoOf(JsonPath).n1d = function () {
    var depth = this.i1d_1;
    if (this.h1d_1[depth] === -2) {
      this.h1d_1[depth] = -1;
      this.i1d_1 = this.i1d_1 - 1 | 0;
    }
    if (!(this.i1d_1 === -1)) {
      this.i1d_1 = this.i1d_1 - 1 | 0;
    }
  };
  protoOf(JsonPath).o1d = function () {
    // Inline function 'kotlin.text.buildString' call
    // Inline function 'kotlin.apply' call
    var this_0 = StringBuilder_init_$Create$();
    this_0.x6('$');
    // Inline function 'kotlin.repeat' call
    var times = this.i1d_1 + 1 | 0;
    var inductionVariable = 0;
    if (inductionVariable < times)
      do {
        var index = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        var element = this.g1d_1[index];
        if (!(element == null) ? isInterface(element, SerialDescriptor) : false) {
          if (equals(element.di(), LIST_getInstance())) {
            if (!(this.h1d_1[index] === -1)) {
              this_0.x6('[');
              this_0.t9(this.h1d_1[index]);
              this_0.x6(']');
            }
          } else {
            var idx = this.h1d_1[index];
            if (idx >= 0) {
              this_0.x6('.');
              this_0.x6(element.hi(idx));
            }
          }
        } else {
          if (!(element === Tombstone_instance)) {
            this_0.x6('[');
            this_0.x6("'");
            this_0.w6(element);
            this_0.x6("'");
            this_0.x6(']');
          }
        }
      }
       while (inductionVariable < times);
    return this_0.toString();
  };
  protoOf(JsonPath).toString = function () {
    return this.o1d();
  };
  function encodeByWriter(json, writer, serializer, value) {
    var tmp = WriteMode_OBJ_getInstance();
    // Inline function 'kotlin.arrayOfNulls' call
    var size = get_entries().k();
    var tmp$ret$0 = Array(size);
    var encoder = StreamingJsonEncoder_init_$Create$(writer, json, tmp, tmp$ret$0);
    encoder.ql(serializer, value);
  }
  function readObject($this) {
    // Inline function 'kotlinx.serialization.json.internal.JsonTreeReader.readObjectImpl' call
    var lastToken = $this.y1d_1.c1e(6);
    if ($this.y1d_1.d1e() === 4) {
      $this.y1d_1.b1d('Unexpected leading comma');
    }
    // Inline function 'kotlin.collections.linkedMapOf' call
    var result = LinkedHashMap_init_$Create$();
    $l$loop: while ($this.y1d_1.e1e()) {
      var key = $this.z1d_1 ? $this.y1d_1.g1e() : $this.y1d_1.f1e();
      $this.y1d_1.c1e(5);
      var element = $this.h1e();
      // Inline function 'kotlin.collections.set' call
      result.u1(key, element);
      lastToken = $this.y1d_1.i1e();
      var tmp0_subject = lastToken;
      if (tmp0_subject !== 4)
        if (tmp0_subject === 7)
          break $l$loop;
        else {
          $this.y1d_1.b1d('Expected end of the object or comma');
        }
    }
    if (lastToken === 6) {
      $this.y1d_1.c1e(7);
    } else if (lastToken === 4) {
      if (!$this.a1e_1) {
        invalidTrailingComma($this.y1d_1);
      }
      $this.y1d_1.c1e(7);
    }
    return new JsonObject(result);
  }
  function readObject_0($this, _this__u8e3s4, $completion) {
    var tmp = new $readObjectCOROUTINE$($this, _this__u8e3s4, $completion);
    tmp.l7_1 = Unit_instance;
    tmp.m7_1 = null;
    return tmp.r7();
  }
  function readArray($this) {
    var lastToken = $this.y1d_1.i1e();
    if ($this.y1d_1.d1e() === 4) {
      $this.y1d_1.b1d('Unexpected leading comma');
    }
    // Inline function 'kotlin.collections.arrayListOf' call
    var result = ArrayList_init_$Create$();
    while ($this.y1d_1.e1e()) {
      var element = $this.h1e();
      result.f(element);
      lastToken = $this.y1d_1.i1e();
      if (!(lastToken === 4)) {
        var tmp0 = $this.y1d_1;
        // Inline function 'kotlinx.serialization.json.internal.AbstractJsonLexer.require' call
        var condition = lastToken === 9;
        var position = tmp0.u19_1;
        if (!condition) {
          var tmp$ret$1 = 'Expected end of the array or comma';
          tmp0.b1d(tmp$ret$1, position);
        }
      }
    }
    if (lastToken === 8) {
      $this.y1d_1.c1e(9);
    } else if (lastToken === 4) {
      if (!$this.a1e_1) {
        invalidTrailingComma($this.y1d_1, 'array');
      }
      $this.y1d_1.c1e(9);
    }
    return new JsonArray(result);
  }
  function readValue($this, isString) {
    var tmp;
    if ($this.z1d_1 || !isString) {
      tmp = $this.y1d_1.g1e();
    } else {
      tmp = $this.y1d_1.f1e();
    }
    var string = tmp;
    if (!isString && string === 'null')
      return JsonNull_getInstance();
    return new JsonLiteral(string, isString);
  }
  function readDeepRecursive($this) {
    return invoke(new DeepRecursiveFunction(JsonTreeReader$readDeepRecursive$slambda_0($this, null)), Unit_instance);
  }
  function JsonTreeReader$readDeepRecursive$slambda(this$0, resultContinuation) {
    this.f1f_1 = this$0;
    CoroutineImpl.call(this, resultContinuation);
  }
  protoOf(JsonTreeReader$readDeepRecursive$slambda).j1f = function ($this$DeepRecursiveFunction, it, $completion) {
    var tmp = this.k1f($this$DeepRecursiveFunction, it, $completion);
    tmp.l7_1 = Unit_instance;
    tmp.m7_1 = null;
    return tmp.r7();
  };
  protoOf(JsonTreeReader$readDeepRecursive$slambda).x7 = function (p1, p2, $completion) {
    var tmp = p1 instanceof DeepRecursiveScope ? p1 : THROW_CCE();
    return this.j1f(tmp, p2 instanceof Unit ? p2 : THROW_CCE(), $completion);
  };
  protoOf(JsonTreeReader$readDeepRecursive$slambda).r7 = function () {
    var suspendResult = this.l7_1;
    $sm: do
      try {
        var tmp = this.j7_1;
        switch (tmp) {
          case 0:
            this.k7_1 = 3;
            var tmp0_subject = this.f1f_1.y1d_1.d1e();
            if (tmp0_subject === 1) {
              this.i1f_1 = readValue(this.f1f_1, true);
              this.j7_1 = 2;
              continue $sm;
            } else {
              if (tmp0_subject === 0) {
                this.i1f_1 = readValue(this.f1f_1, false);
                this.j7_1 = 2;
                continue $sm;
              } else {
                if (tmp0_subject === 6) {
                  this.j7_1 = 1;
                  suspendResult = readObject_0(this.f1f_1, this.g1f_1, this);
                  if (suspendResult === get_COROUTINE_SUSPENDED()) {
                    return suspendResult;
                  }
                  continue $sm;
                } else {
                  if (tmp0_subject === 8) {
                    this.i1f_1 = readArray(this.f1f_1);
                    this.j7_1 = 2;
                    continue $sm;
                  } else {
                    var tmp_0 = this;
                    this.f1f_1.y1d_1.b1d("Can't begin reading element, unexpected token");
                  }
                }
              }
            }

            break;
          case 1:
            this.i1f_1 = suspendResult;
            this.j7_1 = 2;
            continue $sm;
          case 2:
            return this.i1f_1;
          case 3:
            throw this.m7_1;
        }
      } catch ($p) {
        var e = $p;
        if (this.k7_1 === 3) {
          throw e;
        } else {
          this.j7_1 = this.k7_1;
          this.m7_1 = e;
        }
      }
     while (true);
  };
  protoOf(JsonTreeReader$readDeepRecursive$slambda).k1f = function ($this$DeepRecursiveFunction, it, completion) {
    var i = new JsonTreeReader$readDeepRecursive$slambda(this.f1f_1, completion);
    i.g1f_1 = $this$DeepRecursiveFunction;
    i.h1f_1 = it;
    return i;
  };
  function JsonTreeReader$readDeepRecursive$slambda_0(this$0, resultContinuation) {
    var i = new JsonTreeReader$readDeepRecursive$slambda(this$0, resultContinuation);
    var l = function ($this$DeepRecursiveFunction, it, $completion) {
      return i.j1f($this$DeepRecursiveFunction, it, $completion);
    };
    l.$arity = 2;
    return l;
  }
  function $readObjectCOROUTINE$(_this__u8e3s4, _this__u8e3s4_0, resultContinuation) {
    CoroutineImpl.call(this, resultContinuation);
    this.r1e_1 = _this__u8e3s4;
    this.s1e_1 = _this__u8e3s4_0;
  }
  protoOf($readObjectCOROUTINE$).r7 = function () {
    var suspendResult = this.l7_1;
    $sm: do
      try {
        var tmp = this.j7_1;
        switch (tmp) {
          case 0:
            this.k7_1 = 5;
            this.u1e_1 = this.r1e_1;
            this.v1e_1 = this.u1e_1.y1d_1.c1e(6);
            if (this.u1e_1.y1d_1.d1e() === 4) {
              this.u1e_1.y1d_1.b1d('Unexpected leading comma');
            }

            var tmp_0 = this;
            tmp_0.t1e_1 = LinkedHashMap_init_$Create$();
            this.j7_1 = 1;
            continue $sm;
          case 1:
            if (!this.u1e_1.y1d_1.e1e()) {
              this.j7_1 = 4;
              continue $sm;
            }

            this.w1e_1 = this.u1e_1.z1d_1 ? this.u1e_1.y1d_1.g1e() : this.u1e_1.y1d_1.f1e();
            this.u1e_1.y1d_1.c1e(5);
            this.j7_1 = 2;
            suspendResult = this.s1e_1.pe(Unit_instance, this);
            if (suspendResult === get_COROUTINE_SUSPENDED()) {
              return suspendResult;
            }

            continue $sm;
          case 2:
            var element = suspendResult;
            var tmp0 = this.t1e_1;
            var key = this.w1e_1;
            tmp0.u1(key, element);
            this.v1e_1 = this.u1e_1.y1d_1.i1e();
            var tmp0_subject = this.v1e_1;
            if (tmp0_subject === 4) {
              this.j7_1 = 3;
              continue $sm;
            } else {
              if (tmp0_subject === 7) {
                this.j7_1 = 4;
                continue $sm;
              } else {
                this.u1e_1.y1d_1.b1d('Expected end of the object or comma');
              }
            }

            break;
          case 3:
            this.j7_1 = 1;
            continue $sm;
          case 4:
            if (this.v1e_1 === 6) {
              this.u1e_1.y1d_1.c1e(7);
            } else if (this.v1e_1 === 4) {
              if (!this.u1e_1.a1e_1) {
                invalidTrailingComma(this.u1e_1.y1d_1);
              }
              this.u1e_1.y1d_1.c1e(7);
            }

            return new JsonObject(this.t1e_1);
          case 5:
            throw this.m7_1;
        }
      } catch ($p) {
        var e = $p;
        if (this.k7_1 === 5) {
          throw e;
        } else {
          this.j7_1 = this.k7_1;
          this.m7_1 = e;
        }
      }
     while (true);
  };
  function JsonTreeReader(configuration, lexer) {
    this.y1d_1 = lexer;
    this.z1d_1 = configuration.b1a_1;
    this.a1e_1 = configuration.n1a_1;
    this.b1e_1 = 0;
  }
  protoOf(JsonTreeReader).h1e = function () {
    var token = this.y1d_1.d1e();
    var tmp;
    if (token === 1) {
      tmp = readValue(this, true);
    } else if (token === 0) {
      tmp = readValue(this, false);
    } else if (token === 6) {
      var tmp_0;
      this.b1e_1 = this.b1e_1 + 1 | 0;
      if (this.b1e_1 === 200) {
        tmp_0 = readDeepRecursive(this);
      } else {
        tmp_0 = readObject(this);
      }
      var result = tmp_0;
      this.b1e_1 = this.b1e_1 - 1 | 0;
      tmp = result;
    } else if (token === 8) {
      tmp = readArray(this);
    } else {
      this.y1d_1.b1d('Cannot read Json element because of unexpected ' + tokenDescription(token));
    }
    return tmp;
  };
  function classDiscriminator(_this__u8e3s4, json) {
    var _iterator__ex2g4s = _this__u8e3s4.gi().h();
    while (_iterator__ex2g4s.i()) {
      var annotation = _iterator__ex2g4s.j();
      if (annotation instanceof JsonClassDiscriminator)
        return annotation.l1f_1;
    }
    return json.f19_1.i1a_1;
  }
  function validateIfSealed(serializer, actualSerializer, classDiscriminator) {
    if (!(serializer instanceof SealedClassSerializer))
      return Unit_instance;
    if (jsonCachedSerialNames(actualSerializer.yg()).k1(classDiscriminator)) {
      var baseName = serializer.yg().ci();
      var actualName = actualSerializer.yg().ci();
      // Inline function 'kotlin.error' call
      var message = "Sealed class '" + actualName + "' cannot be serialized as base class '" + baseName + "' because" + (" it has property name that conflicts with JSON class discriminator '" + classDiscriminator + "'. ") + 'You can either change class discriminator in JsonConfiguration, rename property with @SerialName annotation or fall back to array polymorphism';
      throw IllegalStateException_init_$Create$(toString_0(message));
    }
  }
  function checkKind(kind) {
    if (kind instanceof ENUM) {
      // Inline function 'kotlin.error' call
      var message = "Enums cannot be serialized polymorphically with 'type' parameter. You can use 'JsonBuilder.useArrayPolymorphism' instead";
      throw IllegalStateException_init_$Create$(toString_0(message));
    }
    if (kind instanceof PrimitiveKind) {
      // Inline function 'kotlin.error' call
      var message_0 = "Primitives cannot be serialized polymorphically with 'type' parameter. You can use 'JsonBuilder.useArrayPolymorphism' instead";
      throw IllegalStateException_init_$Create$(toString_0(message_0));
    }
    if (kind instanceof PolymorphicKind) {
      // Inline function 'kotlin.error' call
      var message_1 = 'Actual serializer for polymorphic cannot be polymorphic itself';
      throw IllegalStateException_init_$Create$(toString_0(message_1));
    }
  }
  function access$validateIfSealed$tPolymorphicKt(serializer, actualSerializer, classDiscriminator) {
    return validateIfSealed(serializer, actualSerializer, classDiscriminator);
  }
  function Key() {
  }
  function DescriptorSchemaCache() {
    this.c1d_1 = createMapForCache(16);
  }
  protoOf(DescriptorSchemaCache).m1f = function (descriptor, key, value) {
    // Inline function 'kotlin.collections.getOrPut' call
    var this_0 = this.c1d_1;
    var value_0 = this_0.q1(descriptor);
    var tmp;
    if (value_0 == null) {
      var answer = createMapForCache(2);
      this_0.u1(descriptor, answer);
      tmp = answer;
    } else {
      tmp = value_0;
    }
    var tmp0 = tmp;
    var tmp2 = key instanceof Key ? key : THROW_CCE();
    // Inline function 'kotlin.collections.set' call
    var value_1 = !(value == null) ? value : THROW_CCE();
    tmp0.u1(tmp2, value_1);
  };
  protoOf(DescriptorSchemaCache).d1d = function (descriptor, key, defaultValue) {
    var tmp0_safe_receiver = this.n1f(descriptor, key);
    if (tmp0_safe_receiver == null)
      null;
    else {
      // Inline function 'kotlin.let' call
      return tmp0_safe_receiver;
    }
    var value = defaultValue();
    this.m1f(descriptor, key, value);
    return value;
  };
  protoOf(DescriptorSchemaCache).n1f = function (descriptor, key) {
    var tmp0_safe_receiver = this.c1d_1.q1(descriptor);
    var tmp;
    if (tmp0_safe_receiver == null) {
      tmp = null;
    } else {
      tmp = tmp0_safe_receiver.q1(key instanceof Key ? key : THROW_CCE());
    }
    var tmp_0 = tmp;
    return !(tmp_0 == null) ? tmp_0 : null;
  };
  function DiscriminatorHolder(discriminatorToSkip) {
    this.o1f_1 = discriminatorToSkip;
  }
  function trySkip($this, _this__u8e3s4, unknownKey) {
    if (_this__u8e3s4 == null)
      return false;
    if (_this__u8e3s4.o1f_1 === unknownKey) {
      _this__u8e3s4.o1f_1 = null;
      return true;
    }
    return false;
  }
  function skipLeftoverElements($this, descriptor) {
    while (!($this.pk(descriptor) === -1)) {
    }
  }
  function checkLeadingComma($this) {
    if ($this.o19_1.d1e() === 4) {
      $this.o19_1.b1d('Unexpected leading comma');
    }
  }
  function decodeMapIndex($this) {
    var hasComma = false;
    var decodingKey = !(($this.q19_1 % 2 | 0) === 0);
    if (decodingKey) {
      if (!($this.q19_1 === -1)) {
        hasComma = $this.o19_1.q1f();
      }
    } else {
      $this.o19_1.p1f(_Char___init__impl__6a9atx(58));
    }
    var tmp;
    if ($this.o19_1.e1e()) {
      if (decodingKey) {
        if ($this.q19_1 === -1) {
          var tmp0 = $this.o19_1;
          // Inline function 'kotlinx.serialization.json.internal.AbstractJsonLexer.require' call
          var condition = !hasComma;
          var position = tmp0.u19_1;
          if (!condition) {
            var tmp$ret$0 = 'Unexpected leading comma';
            tmp0.b1d(tmp$ret$0, position);
          }
        } else {
          var tmp0_0 = $this.o19_1;
          // Inline function 'kotlinx.serialization.json.internal.AbstractJsonLexer.require' call
          var condition_0 = hasComma;
          var position_0 = tmp0_0.u19_1;
          if (!condition_0) {
            var tmp$ret$2 = 'Expected comma after the key-value pair';
            tmp0_0.b1d(tmp$ret$2, position_0);
          }
        }
      }
      $this.q19_1 = $this.q19_1 + 1 | 0;
      tmp = $this.q19_1;
    } else {
      if (hasComma && !$this.m19_1.f19_1.n1a_1) {
        invalidTrailingComma($this.o19_1);
      }
      tmp = -1;
    }
    return tmp;
  }
  function coerceInputValue($this, descriptor, index) {
    var tmp0 = $this.m19_1;
    var tmp$ret$1;
    $l$block_2: {
      // Inline function 'kotlinx.serialization.json.internal.tryCoerceValue' call
      var isOptional = descriptor.li(index);
      var elementDescriptor = descriptor.ki(index);
      var tmp;
      if (isOptional && !elementDescriptor.yh()) {
        tmp = $this.o19_1.r1f(true);
      } else {
        tmp = false;
      }
      if (tmp) {
        tmp$ret$1 = true;
        break $l$block_2;
      }
      if (equals(elementDescriptor.di(), ENUM_getInstance())) {
        var tmp_0;
        if (elementDescriptor.yh()) {
          tmp_0 = $this.o19_1.r1f(false);
        } else {
          tmp_0 = false;
        }
        if (tmp_0) {
          tmp$ret$1 = false;
          break $l$block_2;
        }
        var tmp0_elvis_lhs = $this.o19_1.s1f($this.s19_1.b1a_1);
        var tmp_1;
        if (tmp0_elvis_lhs == null) {
          tmp$ret$1 = false;
          break $l$block_2;
        } else {
          tmp_1 = tmp0_elvis_lhs;
        }
        var enumValue = tmp_1;
        var enumIndex = getJsonNameIndex(elementDescriptor, tmp0, enumValue);
        var coerceToNull = !tmp0.f19_1.e1a_1 && elementDescriptor.yh();
        if (enumIndex === -3 && (isOptional || coerceToNull)) {
          $this.o19_1.f1e();
          tmp$ret$1 = true;
          break $l$block_2;
        }
      }
      tmp$ret$1 = false;
    }
    return tmp$ret$1;
  }
  function decodeObjectIndex($this, descriptor) {
    var hasComma = $this.o19_1.q1f();
    while ($this.o19_1.e1e()) {
      hasComma = false;
      var key = decodeStringKey($this);
      $this.o19_1.p1f(_Char___init__impl__6a9atx(58));
      var index = getJsonNameIndex(descriptor, $this.m19_1, key);
      var tmp;
      if (!(index === -3)) {
        var tmp_0;
        if ($this.s19_1.g1a_1 && coerceInputValue($this, descriptor, index)) {
          hasComma = $this.o19_1.q1f();
          tmp_0 = false;
        } else {
          var tmp0_safe_receiver = $this.t19_1;
          if (tmp0_safe_receiver == null)
            null;
          else {
            tmp0_safe_receiver.y1c(index);
          }
          return index;
        }
        tmp = tmp_0;
      } else {
        tmp = true;
      }
      var isUnknown = tmp;
      if (isUnknown) {
        hasComma = handleUnknown($this, descriptor, key);
      }
    }
    if (hasComma && !$this.m19_1.f19_1.n1a_1) {
      invalidTrailingComma($this.o19_1);
    }
    var tmp1_safe_receiver = $this.t19_1;
    var tmp2_elvis_lhs = tmp1_safe_receiver == null ? null : tmp1_safe_receiver.z1c();
    return tmp2_elvis_lhs == null ? -1 : tmp2_elvis_lhs;
  }
  function handleUnknown($this, descriptor, key) {
    if (ignoreUnknownKeys(descriptor, $this.m19_1) || trySkip($this, $this.r19_1, key)) {
      $this.o19_1.u1f($this.s19_1.b1a_1);
    } else {
      $this.o19_1.v19_1.n1d();
      $this.o19_1.t1f(key);
    }
    return $this.o19_1.q1f();
  }
  function decodeListIndex($this) {
    var hasComma = $this.o19_1.q1f();
    var tmp;
    if ($this.o19_1.e1e()) {
      if (!($this.q19_1 === -1) && !hasComma) {
        $this.o19_1.b1d('Expected end of the array or comma');
      }
      $this.q19_1 = $this.q19_1 + 1 | 0;
      tmp = $this.q19_1;
    } else {
      if (hasComma && !$this.m19_1.f19_1.n1a_1) {
        invalidTrailingComma($this.o19_1, 'array');
      }
      tmp = -1;
    }
    return tmp;
  }
  function decodeStringKey($this) {
    var tmp;
    if ($this.s19_1.b1a_1) {
      tmp = $this.o19_1.w1f();
    } else {
      tmp = $this.o19_1.v1f();
    }
    return tmp;
  }
  function StreamingJsonDecoder(json, mode, lexer, descriptor, discriminatorHolder) {
    AbstractDecoder.call(this);
    this.m19_1 = json;
    this.n19_1 = mode;
    this.o19_1 = lexer;
    this.p19_1 = this.m19_1.nk();
    this.q19_1 = -1;
    this.r19_1 = discriminatorHolder;
    this.s19_1 = this.m19_1.f19_1;
    this.t19_1 = this.s19_1.e1a_1 ? null : new JsonElementMarker(descriptor);
  }
  protoOf(StreamingJsonDecoder).q1a = function () {
    return this.m19_1;
  };
  protoOf(StreamingJsonDecoder).nk = function () {
    return this.p19_1;
  };
  protoOf(StreamingJsonDecoder).r1a = function () {
    return (new JsonTreeReader(this.m19_1.f19_1, this.o19_1)).h1e();
  };
  protoOf(StreamingJsonDecoder).yj = function (deserializer) {
    try {
      var tmp;
      if (!(deserializer instanceof AbstractPolymorphicSerializer)) {
        tmp = true;
      } else {
        tmp = this.m19_1.f19_1.h1a_1;
      }
      if (tmp) {
        return deserializer.ah(this);
      }
      var discriminator = classDiscriminator(deserializer.yg(), this.m19_1);
      var tmp0_elvis_lhs = this.o19_1.x1f(discriminator, this.s19_1.b1a_1);
      var tmp_0;
      if (tmp0_elvis_lhs == null) {
        var tmp2 = isInterface(deserializer, DeserializationStrategy) ? deserializer : THROW_CCE();
        var tmp$ret$0;
        $l$block: {
          // Inline function 'kotlinx.serialization.json.internal.decodeSerializableValuePolymorphic' call
          var tmp_1;
          if (!(tmp2 instanceof AbstractPolymorphicSerializer)) {
            tmp_1 = true;
          } else {
            tmp_1 = this.q1a().f19_1.h1a_1;
          }
          if (tmp_1) {
            tmp$ret$0 = tmp2.ah(this);
            break $l$block;
          }
          var discriminator_0 = classDiscriminator(tmp2.yg(), this.q1a());
          var tmp0 = this.r1a();
          // Inline function 'kotlinx.serialization.json.internal.cast' call
          var serialName = tmp2.yg().ci();
          if (!(tmp0 instanceof JsonObject)) {
            var tmp_2 = getKClass(JsonObject).h8();
            var tmp_3 = getKClassFromExpression(tmp0).h8();
            var tmp$ret$1 = this.o19_1.v19_1.o1d();
            throw JsonDecodingException_0(-1, 'Expected ' + tmp_2 + ', but had ' + tmp_3 + ' as the serialized body of ' + serialName + ' at element: ' + tmp$ret$1, toString_0(tmp0));
          }
          var jsonTree = tmp0;
          var tmp0_safe_receiver = jsonTree.u12(discriminator_0);
          var tmp1_safe_receiver = tmp0_safe_receiver == null ? null : get_jsonPrimitive(tmp0_safe_receiver);
          var type = tmp1_safe_receiver == null ? null : get_contentOrNull(tmp1_safe_receiver);
          var tmp_4;
          try {
            tmp_4 = findPolymorphicSerializer(tmp2, this, type);
          } catch ($p) {
            var tmp_5;
            if ($p instanceof SerializationException) {
              var it = $p;
              throw JsonDecodingException_0(-1, ensureNotNull(it.message), jsonTree.toString());
            } else {
              throw $p;
            }
          }
          var tmp_6 = tmp_4;
          var actualSerializer = isInterface(tmp_6, DeserializationStrategy) ? tmp_6 : THROW_CCE();
          tmp$ret$0 = readPolymorphicJson(this.q1a(), discriminator_0, jsonTree, actualSerializer);
        }
        return tmp$ret$0;
      } else {
        tmp_0 = tmp0_elvis_lhs;
      }
      var type_0 = tmp_0;
      var tmp_7;
      try {
        tmp_7 = findPolymorphicSerializer(deserializer, this, type_0);
      } catch ($p) {
        var tmp_8;
        if ($p instanceof SerializationException) {
          var it_0 = $p;
          var message = removeSuffix(substringBefore(ensureNotNull(it_0.message), _Char___init__impl__6a9atx(10)), '.');
          var hint = substringAfter(ensureNotNull(it_0.message), _Char___init__impl__6a9atx(10), '');
          this.o19_1.b1d(message, VOID, hint);
        } else {
          throw $p;
        }
        tmp_7 = tmp_8;
      }
      var tmp_9 = tmp_7;
      var actualSerializer_0 = isInterface(tmp_9, DeserializationStrategy) ? tmp_9 : THROW_CCE();
      this.r19_1 = new DiscriminatorHolder(discriminator);
      return actualSerializer_0.ah(this);
    } catch ($p) {
      if ($p instanceof MissingFieldException) {
        var e = $p;
        if (contains(ensureNotNull(e.message), 'at path'))
          throw e;
        throw new MissingFieldException(e.sh_1, plus(e.message, ' at path: ') + this.o19_1.v19_1.o1d(), e);
      } else {
        throw $p;
      }
    }
  };
  protoOf(StreamingJsonDecoder).zj = function (descriptor) {
    var newMode = switchMode(this.m19_1, descriptor);
    this.o19_1.v19_1.j1d(descriptor);
    this.o19_1.p1f(newMode.a1g_1);
    checkLeadingComma(this);
    var tmp;
    switch (newMode.b2_1) {
      case 1:
      case 2:
      case 3:
        tmp = new StreamingJsonDecoder(this.m19_1, newMode, this.o19_1, descriptor, this.r19_1);
        break;
      default:
        var tmp_0;
        if (this.n19_1.equals(newMode) && this.m19_1.f19_1.e1a_1) {
          tmp_0 = this;
        } else {
          tmp_0 = new StreamingJsonDecoder(this.m19_1, newMode, this.o19_1, descriptor, this.r19_1);
        }

        tmp = tmp_0;
        break;
    }
    return tmp;
  };
  protoOf(StreamingJsonDecoder).ak = function (descriptor) {
    if (descriptor.fi() === 0 && ignoreUnknownKeys(descriptor, this.m19_1)) {
      skipLeftoverElements(this, descriptor);
    }
    if (this.o19_1.q1f() && !this.m19_1.f19_1.n1a_1) {
      invalidTrailingComma(this.o19_1, '');
    }
    this.o19_1.p1f(this.n19_1.b1g_1);
    this.o19_1.v19_1.n1d();
  };
  protoOf(StreamingJsonDecoder).kj = function () {
    var tmp;
    var tmp0_safe_receiver = this.t19_1;
    var tmp1_elvis_lhs = tmp0_safe_receiver == null ? null : tmp0_safe_receiver.x1c_1;
    if (!(tmp1_elvis_lhs == null ? false : tmp1_elvis_lhs)) {
      tmp = !this.o19_1.c1g();
    } else {
      tmp = false;
    }
    return tmp;
  };
  protoOf(StreamingJsonDecoder).lj = function () {
    return null;
  };
  protoOf(StreamingJsonDecoder).lk = function (descriptor, index, deserializer, previousValue) {
    var isMapKey = this.n19_1.equals(WriteMode_MAP_getInstance()) && (index & 1) === 0;
    if (isMapKey) {
      this.o19_1.v19_1.m1d();
    }
    var value = protoOf(AbstractDecoder).lk.call(this, descriptor, index, deserializer, previousValue);
    if (isMapKey) {
      this.o19_1.v19_1.l1d(value);
    }
    return value;
  };
  protoOf(StreamingJsonDecoder).pk = function (descriptor) {
    var index;
    switch (this.n19_1.b2_1) {
      case 0:
        index = decodeObjectIndex(this, descriptor);
        break;
      case 2:
        index = decodeMapIndex(this);
        break;
      default:
        index = decodeListIndex(this);
        break;
    }
    if (!this.n19_1.equals(WriteMode_MAP_getInstance())) {
      this.o19_1.v19_1.k1d(index);
    }
    return index;
  };
  protoOf(StreamingJsonDecoder).mj = function () {
    return this.o19_1.d1g();
  };
  protoOf(StreamingJsonDecoder).nj = function () {
    var value = this.o19_1.e1g();
    if (!equalsLong(value, fromInt(convertToByte(value)))) {
      this.o19_1.b1d("Failed to parse byte for input '" + value.toString() + "'");
    }
    return convertToByte(value);
  };
  protoOf(StreamingJsonDecoder).oj = function () {
    var value = this.o19_1.e1g();
    if (!equalsLong(value, fromInt(convertToShort(value)))) {
      this.o19_1.b1d("Failed to parse short for input '" + value.toString() + "'");
    }
    return convertToShort(value);
  };
  protoOf(StreamingJsonDecoder).pj = function () {
    var value = this.o19_1.e1g();
    if (!equalsLong(value, fromInt(convertToInt(value)))) {
      this.o19_1.b1d("Failed to parse int for input '" + value.toString() + "'");
    }
    return convertToInt(value);
  };
  protoOf(StreamingJsonDecoder).qj = function () {
    return this.o19_1.e1g();
  };
  protoOf(StreamingJsonDecoder).rj = function () {
    var tmp0 = this.o19_1;
    var tmp$ret$4;
    $l$block: {
      // Inline function 'kotlinx.serialization.json.internal.parseString' call
      var input = tmp0.g1e();
      try {
        // Inline function 'kotlin.text.toFloat' call
        // Inline function 'kotlin.js.unsafeCast' call
        // Inline function 'kotlin.js.asDynamic' call
        tmp$ret$4 = toDouble(input);
        break $l$block;
      } catch ($p) {
        if ($p instanceof IllegalArgumentException) {
          var e = $p;
          tmp0.b1d("Failed to parse type '" + 'float' + "' for input '" + input + "'");
        } else {
          throw $p;
        }
      }
    }
    var result = tmp$ret$4;
    var specialFp = this.m19_1.f19_1.j1a_1;
    if (specialFp || isFinite(result))
      return result;
    throwInvalidFloatingPointDecoded(this.o19_1, result);
  };
  protoOf(StreamingJsonDecoder).sj = function () {
    var tmp0 = this.o19_1;
    var tmp$ret$1;
    $l$block: {
      // Inline function 'kotlinx.serialization.json.internal.parseString' call
      var input = tmp0.g1e();
      try {
        tmp$ret$1 = toDouble(input);
        break $l$block;
      } catch ($p) {
        if ($p instanceof IllegalArgumentException) {
          var e = $p;
          tmp0.b1d("Failed to parse type '" + 'double' + "' for input '" + input + "'");
        } else {
          throw $p;
        }
      }
    }
    var result = tmp$ret$1;
    var specialFp = this.m19_1.f19_1.j1a_1;
    if (specialFp || isFinite_0(result))
      return result;
    throwInvalidFloatingPointDecoded(this.o19_1, result);
  };
  protoOf(StreamingJsonDecoder).tj = function () {
    var string = this.o19_1.g1e();
    if (!(string.length === 1)) {
      this.o19_1.b1d("Expected single char, but got '" + string + "'");
    }
    return charCodeAt(string, 0);
  };
  protoOf(StreamingJsonDecoder).uj = function () {
    var tmp;
    if (this.s19_1.b1a_1) {
      tmp = this.o19_1.w1f();
    } else {
      tmp = this.o19_1.f1e();
    }
    return tmp;
  };
  protoOf(StreamingJsonDecoder).wj = function (descriptor) {
    return get_isUnsignedNumber(descriptor) ? new JsonDecoderForUnsignedTypes(this.o19_1, this.m19_1) : protoOf(AbstractDecoder).wj.call(this, descriptor);
  };
  protoOf(StreamingJsonDecoder).vj = function (enumDescriptor) {
    return getJsonNameIndexOrThrow(enumDescriptor, this.m19_1, this.uj(), ' at path ' + this.o19_1.v19_1.o1d());
  };
  function JsonDecoderForUnsignedTypes(lexer, json) {
    AbstractDecoder.call(this);
    this.f1g_1 = lexer;
    this.g1g_1 = json.nk();
  }
  protoOf(JsonDecoderForUnsignedTypes).nk = function () {
    return this.g1g_1;
  };
  protoOf(JsonDecoderForUnsignedTypes).pk = function (descriptor) {
    var message = 'unsupported';
    throw IllegalStateException_init_$Create$(toString_0(message));
  };
  protoOf(JsonDecoderForUnsignedTypes).pj = function () {
    var tmp0 = this.f1g_1;
    var tmp$ret$2;
    $l$block: {
      // Inline function 'kotlinx.serialization.json.internal.parseString' call
      var input = tmp0.g1e();
      try {
        // Inline function 'kotlin.UInt.toInt' call
        var this_0 = toUInt(input);
        tmp$ret$2 = _UInt___get_data__impl__f0vqqw(this_0);
        break $l$block;
      } catch ($p) {
        if ($p instanceof IllegalArgumentException) {
          var e = $p;
          tmp0.b1d("Failed to parse type '" + 'UInt' + "' for input '" + input + "'");
        } else {
          throw $p;
        }
      }
    }
    return tmp$ret$2;
  };
  protoOf(JsonDecoderForUnsignedTypes).qj = function () {
    var tmp0 = this.f1g_1;
    var tmp$ret$2;
    $l$block: {
      // Inline function 'kotlinx.serialization.json.internal.parseString' call
      var input = tmp0.g1e();
      try {
        // Inline function 'kotlin.ULong.toLong' call
        var this_0 = toULong(input);
        tmp$ret$2 = _ULong___get_data__impl__fggpzb(this_0);
        break $l$block;
      } catch ($p) {
        if ($p instanceof IllegalArgumentException) {
          var e = $p;
          tmp0.b1d("Failed to parse type '" + 'ULong' + "' for input '" + input + "'");
        } else {
          throw $p;
        }
      }
    }
    return tmp$ret$2;
  };
  protoOf(JsonDecoderForUnsignedTypes).nj = function () {
    var tmp0 = this.f1g_1;
    var tmp$ret$2;
    $l$block: {
      // Inline function 'kotlinx.serialization.json.internal.parseString' call
      var input = tmp0.g1e();
      try {
        // Inline function 'kotlin.UByte.toByte' call
        var this_0 = toUByte(input);
        tmp$ret$2 = _UByte___get_data__impl__jof9qr(this_0);
        break $l$block;
      } catch ($p) {
        if ($p instanceof IllegalArgumentException) {
          var e = $p;
          tmp0.b1d("Failed to parse type '" + 'UByte' + "' for input '" + input + "'");
        } else {
          throw $p;
        }
      }
    }
    return tmp$ret$2;
  };
  protoOf(JsonDecoderForUnsignedTypes).oj = function () {
    var tmp0 = this.f1g_1;
    var tmp$ret$2;
    $l$block: {
      // Inline function 'kotlinx.serialization.json.internal.parseString' call
      var input = tmp0.g1e();
      try {
        // Inline function 'kotlin.UShort.toShort' call
        var this_0 = toUShort(input);
        tmp$ret$2 = _UShort___get_data__impl__g0245(this_0);
        break $l$block;
      } catch ($p) {
        if ($p instanceof IllegalArgumentException) {
          var e = $p;
          tmp0.b1d("Failed to parse type '" + 'UShort' + "' for input '" + input + "'");
        } else {
          throw $p;
        }
      }
    }
    return tmp$ret$2;
  };
  function get_unsignedNumberDescriptors() {
    _init_properties_StreamingJsonEncoder_kt__pn1bsi();
    return unsignedNumberDescriptors;
  }
  var unsignedNumberDescriptors;
  function StreamingJsonEncoder_init_$Init$(output, json, mode, modeReuseCache, $this) {
    StreamingJsonEncoder.call($this, Composer_0(output, json), json, mode, modeReuseCache);
    return $this;
  }
  function StreamingJsonEncoder_init_$Create$(output, json, mode, modeReuseCache) {
    return StreamingJsonEncoder_init_$Init$(output, json, mode, modeReuseCache, objectCreate(protoOf(StreamingJsonEncoder)));
  }
  function encodeTypeInfo($this, discriminator, serialName) {
    $this.p1d_1.v1b();
    $this.cl(discriminator);
    $this.p1d_1.y1b(_Char___init__impl__6a9atx(58));
    $this.p1d_1.x1b();
    $this.cl(serialName);
  }
  function StreamingJsonEncoder(composer, json, mode, modeReuseCache) {
    AbstractEncoder.call(this);
    this.p1d_1 = composer;
    this.q1d_1 = json;
    this.r1d_1 = mode;
    this.s1d_1 = modeReuseCache;
    this.t1d_1 = this.q1d_1.nk();
    this.u1d_1 = this.q1d_1.f19_1;
    this.v1d_1 = false;
    this.w1d_1 = null;
    this.x1d_1 = null;
    var i = this.r1d_1.b2_1;
    if (!(this.s1d_1 == null)) {
      if (!(this.s1d_1[i] === null) || !(this.s1d_1[i] === this)) {
        this.s1d_1[i] = this;
      }
    }
  }
  protoOf(StreamingJsonEncoder).q1a = function () {
    return this.q1d_1;
  };
  protoOf(StreamingJsonEncoder).nk = function () {
    return this.t1d_1;
  };
  protoOf(StreamingJsonEncoder).tl = function (descriptor, index) {
    return this.u1d_1.z19_1;
  };
  protoOf(StreamingJsonEncoder).ql = function (serializer, value) {
    $l$block: {
      // Inline function 'kotlinx.serialization.json.internal.encodePolymorphically' call
      if (this.q1a().f19_1.h1a_1) {
        serializer.zg(this, value);
        break $l$block;
      }
      var isPolymorphicSerializer = serializer instanceof AbstractPolymorphicSerializer;
      var tmp;
      if (isPolymorphicSerializer) {
        tmp = !this.q1a().f19_1.p1a_1.equals(ClassDiscriminatorMode_NONE_getInstance());
      } else {
        var tmp_0;
        switch (this.q1a().f19_1.p1a_1.b2_1) {
          case 0:
          case 2:
            tmp_0 = false;
            break;
          case 1:
            // Inline function 'kotlin.let' call

            var it = serializer.yg().di();
            tmp_0 = equals(it, CLASS_getInstance()) || equals(it, OBJECT_getInstance());
            break;
          default:
            noWhenBranchMatchedException();
            break;
        }
        tmp = tmp_0;
      }
      var needDiscriminator = tmp;
      var baseClassDiscriminator = needDiscriminator ? classDiscriminator(serializer.yg(), this.q1a()) : null;
      var tmp_1;
      if (isPolymorphicSerializer) {
        var casted = serializer instanceof AbstractPolymorphicSerializer ? serializer : THROW_CCE();
        $l$block_0: {
          // Inline function 'kotlin.requireNotNull' call
          if (value == null) {
            var message = 'Value for serializer ' + toString_0(serializer.yg()) + ' should always be non-null. Please report issue to the kotlinx.serialization tracker.';
            throw IllegalArgumentException_init_$Create$(toString_0(message));
          } else {
            break $l$block_0;
          }
        }
        var actual = findPolymorphicSerializer_0(casted, this, value);
        if (!(baseClassDiscriminator == null)) {
          access$validateIfSealed$tPolymorphicKt(serializer, actual, baseClassDiscriminator);
          checkKind(actual.yg().di());
        }
        tmp_1 = isInterface(actual, SerializationStrategy) ? actual : THROW_CCE();
      } else {
        tmp_1 = serializer;
      }
      var actualSerializer = tmp_1;
      if (!(baseClassDiscriminator == null)) {
        var serialName = actualSerializer.yg().ci();
        this.w1d_1 = baseClassDiscriminator;
        this.x1d_1 = serialName;
      }
      actualSerializer.zg(this, value);
    }
  };
  protoOf(StreamingJsonEncoder).zj = function (descriptor) {
    var newMode = switchMode(this.q1d_1, descriptor);
    if (!(newMode.a1g_1 === _Char___init__impl__6a9atx(0))) {
      this.p1d_1.y1b(newMode.a1g_1);
      this.p1d_1.t1b();
    }
    var discriminator = this.w1d_1;
    if (!(discriminator == null)) {
      var tmp0_elvis_lhs = this.x1d_1;
      encodeTypeInfo(this, discriminator, tmp0_elvis_lhs == null ? descriptor.ci() : tmp0_elvis_lhs);
      this.w1d_1 = null;
      this.x1d_1 = null;
    }
    if (this.r1d_1.equals(newMode)) {
      return this;
    }
    var tmp1_safe_receiver = this.s1d_1;
    var tmp2_elvis_lhs = tmp1_safe_receiver == null ? null : tmp1_safe_receiver[newMode.b2_1];
    return tmp2_elvis_lhs == null ? new StreamingJsonEncoder(this.p1d_1, this.q1d_1, newMode, this.s1d_1) : tmp2_elvis_lhs;
  };
  protoOf(StreamingJsonEncoder).ak = function (descriptor) {
    if (!(this.r1d_1.b1g_1 === _Char___init__impl__6a9atx(0))) {
      this.p1d_1.u1b();
      this.p1d_1.w1b();
      this.p1d_1.y1b(this.r1d_1.b1g_1);
    }
  };
  protoOf(StreamingJsonEncoder).rk = function (descriptor, index) {
    switch (this.r1d_1.b2_1) {
      case 1:
        if (!this.p1d_1.s1b_1) {
          this.p1d_1.y1b(_Char___init__impl__6a9atx(44));
        }

        this.p1d_1.v1b();
        break;
      case 2:
        if (!this.p1d_1.s1b_1) {
          var tmp = this;
          var tmp_0;
          if ((index % 2 | 0) === 0) {
            this.p1d_1.y1b(_Char___init__impl__6a9atx(44));
            this.p1d_1.v1b();
            tmp_0 = true;
          } else {
            this.p1d_1.y1b(_Char___init__impl__6a9atx(58));
            this.p1d_1.x1b();
            tmp_0 = false;
          }
          tmp.v1d_1 = tmp_0;
        } else {
          this.v1d_1 = true;
          this.p1d_1.v1b();
        }

        break;
      case 3:
        if (index === 0)
          this.v1d_1 = true;
        if (index === 1) {
          this.p1d_1.y1b(_Char___init__impl__6a9atx(44));
          this.p1d_1.x1b();
          this.v1d_1 = false;
        }

        break;
      default:
        if (!this.p1d_1.s1b_1) {
          this.p1d_1.y1b(_Char___init__impl__6a9atx(44));
        }

        this.p1d_1.v1b();
        this.cl(getJsonElementName(descriptor, this.q1d_1, index));
        this.p1d_1.y1b(_Char___init__impl__6a9atx(58));
        this.p1d_1.x1b();
        break;
    }
    return true;
  };
  protoOf(StreamingJsonEncoder).el = function (descriptor) {
    var tmp;
    if (get_isUnsignedNumber(descriptor)) {
      // Inline function 'kotlinx.serialization.json.internal.StreamingJsonEncoder.composerAs' call
      var tmp_0;
      var tmp_1 = this.p1d_1;
      if (tmp_1 instanceof ComposerForUnsignedNumbers) {
        tmp_0 = this.p1d_1;
      } else {
        var tmp0 = this.p1d_1.r1b_1;
        var p1 = this.v1d_1;
        tmp_0 = new ComposerForUnsignedNumbers(tmp0, p1);
      }
      var tmp$ret$1 = tmp_0;
      tmp = new StreamingJsonEncoder(tmp$ret$1, this.q1d_1, this.r1d_1, null);
    } else if (get_isUnquotedLiteral(descriptor)) {
      // Inline function 'kotlinx.serialization.json.internal.StreamingJsonEncoder.composerAs' call
      var tmp_2;
      var tmp_3 = this.p1d_1;
      if (tmp_3 instanceof ComposerForUnquotedLiterals) {
        tmp_2 = this.p1d_1;
      } else {
        var tmp0_0 = this.p1d_1.r1b_1;
        var p1_0 = this.v1d_1;
        tmp_2 = new ComposerForUnquotedLiterals(tmp0_0, p1_0);
      }
      var tmp$ret$3 = tmp_2;
      tmp = new StreamingJsonEncoder(tmp$ret$3, this.q1d_1, this.r1d_1, null);
    } else if (!(this.w1d_1 == null)) {
      // Inline function 'kotlin.apply' call
      this.x1d_1 = descriptor.ci();
      tmp = this;
    } else {
      tmp = protoOf(AbstractEncoder).el.call(this, descriptor);
    }
    return tmp;
  };
  protoOf(StreamingJsonEncoder).tk = function () {
    this.p1d_1.a1c('null');
  };
  protoOf(StreamingJsonEncoder).uk = function (value) {
    if (this.v1d_1) {
      this.cl(value.toString());
    } else {
      this.p1d_1.j1c(value);
    }
  };
  protoOf(StreamingJsonEncoder).vk = function (value) {
    if (this.v1d_1) {
      this.cl(value.toString());
    } else {
      this.p1d_1.e1c(value);
    }
  };
  protoOf(StreamingJsonEncoder).wk = function (value) {
    if (this.v1d_1) {
      this.cl(value.toString());
    } else {
      this.p1d_1.g1c(value);
    }
  };
  protoOf(StreamingJsonEncoder).xk = function (value) {
    if (this.v1d_1) {
      this.cl(value.toString());
    } else {
      this.p1d_1.h1c(value);
    }
  };
  protoOf(StreamingJsonEncoder).yk = function (value) {
    if (this.v1d_1) {
      this.cl(value.toString());
    } else {
      this.p1d_1.i1c(value);
    }
  };
  protoOf(StreamingJsonEncoder).zk = function (value) {
    if (this.v1d_1) {
      this.cl(value.toString());
    } else {
      this.p1d_1.c1c(value);
    }
    if (!this.u1d_1.j1a_1 && !isFinite(value)) {
      throw InvalidFloatingPointEncoded(value, toString_0(this.p1d_1.r1b_1));
    }
  };
  protoOf(StreamingJsonEncoder).al = function (value) {
    if (this.v1d_1) {
      this.cl(value.toString());
    } else {
      this.p1d_1.d1c(value);
    }
    if (!this.u1d_1.j1a_1 && !isFinite_0(value)) {
      throw InvalidFloatingPointEncoded(value, toString_0(this.p1d_1.r1b_1));
    }
  };
  protoOf(StreamingJsonEncoder).bl = function (value) {
    this.cl(toString_1(value));
  };
  protoOf(StreamingJsonEncoder).cl = function (value) {
    return this.p1d_1.k1c(value);
  };
  protoOf(StreamingJsonEncoder).dl = function (enumDescriptor, index) {
    this.cl(enumDescriptor.hi(index));
  };
  function get_isUnsignedNumber(_this__u8e3s4) {
    _init_properties_StreamingJsonEncoder_kt__pn1bsi();
    return _this__u8e3s4.ei() && get_unsignedNumberDescriptors().k1(_this__u8e3s4);
  }
  function get_isUnquotedLiteral(_this__u8e3s4) {
    _init_properties_StreamingJsonEncoder_kt__pn1bsi();
    return _this__u8e3s4.ei() && equals(_this__u8e3s4, get_jsonUnquotedLiteralDescriptor());
  }
  var properties_initialized_StreamingJsonEncoder_kt_6ifwwk;
  function _init_properties_StreamingJsonEncoder_kt__pn1bsi() {
    if (!properties_initialized_StreamingJsonEncoder_kt_6ifwwk) {
      properties_initialized_StreamingJsonEncoder_kt_6ifwwk = true;
      unsignedNumberDescriptors = setOf([serializer_1(Companion_getInstance_0()).yg(), serializer_0(Companion_getInstance()).yg(), serializer_2(Companion_getInstance_1()).yg(), serializer_3(Companion_getInstance_2()).yg()]);
    }
  }
  function get_ESCAPE_STRINGS() {
    _init_properties_StringOps_kt__fcy1db();
    return ESCAPE_STRINGS;
  }
  var ESCAPE_STRINGS;
  var ESCAPE_MARKERS;
  function toHexChar(i) {
    _init_properties_StringOps_kt__fcy1db();
    var d = i & 15;
    var tmp;
    if (d < 10) {
      // Inline function 'kotlin.code' call
      var this_0 = _Char___init__impl__6a9atx(48);
      var tmp$ret$0 = Char__toInt_impl_vasixd(this_0);
      tmp = numberToChar(d + tmp$ret$0 | 0);
    } else {
      var tmp_0 = d - 10 | 0;
      // Inline function 'kotlin.code' call
      var this_1 = _Char___init__impl__6a9atx(97);
      var tmp$ret$1 = Char__toInt_impl_vasixd(this_1);
      tmp = numberToChar(tmp_0 + tmp$ret$1 | 0);
    }
    return tmp;
  }
  function printQuoted(_this__u8e3s4, value) {
    _init_properties_StringOps_kt__fcy1db();
    _this__u8e3s4.y6(_Char___init__impl__6a9atx(34));
    var lastPos = 0;
    var inductionVariable = 0;
    var last = charSequenceLength(value) - 1 | 0;
    if (inductionVariable <= last)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        // Inline function 'kotlin.code' call
        var this_0 = charCodeAt(value, i);
        var c = Char__toInt_impl_vasixd(this_0);
        if (c < get_ESCAPE_STRINGS().length && !(get_ESCAPE_STRINGS()[c] == null)) {
          _this__u8e3s4.q9(value, lastPos, i);
          _this__u8e3s4.x6(get_ESCAPE_STRINGS()[c]);
          lastPos = i + 1 | 0;
        }
      }
       while (inductionVariable <= last);
    if (!(lastPos === 0))
      _this__u8e3s4.q9(value, lastPos, value.length);
    else
      _this__u8e3s4.x6(value);
    _this__u8e3s4.y6(_Char___init__impl__6a9atx(34));
  }
  function toBooleanStrictOrNull_0(_this__u8e3s4) {
    _init_properties_StringOps_kt__fcy1db();
    return equals_0(_this__u8e3s4, 'true', true) ? true : equals_0(_this__u8e3s4, 'false', true) ? false : null;
  }
  var properties_initialized_StringOps_kt_wzaea7;
  function _init_properties_StringOps_kt__fcy1db() {
    if (!properties_initialized_StringOps_kt_wzaea7) {
      properties_initialized_StringOps_kt_wzaea7 = true;
      // Inline function 'kotlin.arrayOfNulls' call
      // Inline function 'kotlin.apply' call
      var this_0 = Array(93);
      var inductionVariable = 0;
      if (inductionVariable <= 31)
        do {
          var c = inductionVariable;
          inductionVariable = inductionVariable + 1 | 0;
          var c1 = toHexChar(c >> 12);
          var c2 = toHexChar(c >> 8);
          var c3 = toHexChar(c >> 4);
          var c4 = toHexChar(c);
          this_0[c] = '\\u' + toString_1(c1) + toString_1(c2) + toString_1(c3) + toString_1(c4);
        }
         while (inductionVariable <= 31);
      // Inline function 'kotlin.code' call
      var this_1 = _Char___init__impl__6a9atx(34);
      this_0[Char__toInt_impl_vasixd(this_1)] = '\\"';
      // Inline function 'kotlin.code' call
      var this_2 = _Char___init__impl__6a9atx(92);
      this_0[Char__toInt_impl_vasixd(this_2)] = '\\\\';
      // Inline function 'kotlin.code' call
      var this_3 = _Char___init__impl__6a9atx(9);
      this_0[Char__toInt_impl_vasixd(this_3)] = '\\t';
      // Inline function 'kotlin.code' call
      var this_4 = _Char___init__impl__6a9atx(8);
      this_0[Char__toInt_impl_vasixd(this_4)] = '\\b';
      // Inline function 'kotlin.code' call
      var this_5 = _Char___init__impl__6a9atx(10);
      this_0[Char__toInt_impl_vasixd(this_5)] = '\\n';
      // Inline function 'kotlin.code' call
      var this_6 = _Char___init__impl__6a9atx(13);
      this_0[Char__toInt_impl_vasixd(this_6)] = '\\r';
      this_0[12] = '\\f';
      ESCAPE_STRINGS = this_0;
      // Inline function 'kotlin.apply' call
      var this_7 = new Int8Array(93);
      var inductionVariable_0 = 0;
      if (inductionVariable_0 <= 31)
        do {
          var c_0 = inductionVariable_0;
          inductionVariable_0 = inductionVariable_0 + 1 | 0;
          this_7[c_0] = 1;
        }
         while (inductionVariable_0 <= 31);
      // Inline function 'kotlin.code' call
      var this_8 = _Char___init__impl__6a9atx(34);
      var tmp = Char__toInt_impl_vasixd(this_8);
      // Inline function 'kotlin.code' call
      var this_9 = _Char___init__impl__6a9atx(34);
      var tmp$ret$1 = Char__toInt_impl_vasixd(this_9);
      this_7[tmp] = toByte(tmp$ret$1);
      // Inline function 'kotlin.code' call
      var this_10 = _Char___init__impl__6a9atx(92);
      var tmp_0 = Char__toInt_impl_vasixd(this_10);
      // Inline function 'kotlin.code' call
      var this_11 = _Char___init__impl__6a9atx(92);
      var tmp$ret$3 = Char__toInt_impl_vasixd(this_11);
      this_7[tmp_0] = toByte(tmp$ret$3);
      // Inline function 'kotlin.code' call
      var this_12 = _Char___init__impl__6a9atx(9);
      var tmp_1 = Char__toInt_impl_vasixd(this_12);
      // Inline function 'kotlin.code' call
      var this_13 = _Char___init__impl__6a9atx(116);
      var tmp$ret$5 = Char__toInt_impl_vasixd(this_13);
      this_7[tmp_1] = toByte(tmp$ret$5);
      // Inline function 'kotlin.code' call
      var this_14 = _Char___init__impl__6a9atx(8);
      var tmp_2 = Char__toInt_impl_vasixd(this_14);
      // Inline function 'kotlin.code' call
      var this_15 = _Char___init__impl__6a9atx(98);
      var tmp$ret$7 = Char__toInt_impl_vasixd(this_15);
      this_7[tmp_2] = toByte(tmp$ret$7);
      // Inline function 'kotlin.code' call
      var this_16 = _Char___init__impl__6a9atx(10);
      var tmp_3 = Char__toInt_impl_vasixd(this_16);
      // Inline function 'kotlin.code' call
      var this_17 = _Char___init__impl__6a9atx(110);
      var tmp$ret$9 = Char__toInt_impl_vasixd(this_17);
      this_7[tmp_3] = toByte(tmp$ret$9);
      // Inline function 'kotlin.code' call
      var this_18 = _Char___init__impl__6a9atx(13);
      var tmp_4 = Char__toInt_impl_vasixd(this_18);
      // Inline function 'kotlin.code' call
      var this_19 = _Char___init__impl__6a9atx(114);
      var tmp$ret$11 = Char__toInt_impl_vasixd(this_19);
      this_7[tmp_4] = toByte(tmp$ret$11);
      // Inline function 'kotlin.code' call
      var this_20 = _Char___init__impl__6a9atx(102);
      var tmp$ret$12 = Char__toInt_impl_vasixd(this_20);
      this_7[12] = toByte(tmp$ret$12);
      ESCAPE_MARKERS = this_7;
    }
  }
  function unparsedPrimitive($this, literal, primitive, tag) {
    var type = startsWith(primitive, 'i') ? 'an ' + primitive : 'a ' + primitive;
    throw JsonDecodingException_0(-1, "Failed to parse literal '" + literal.toString() + "' as " + type + ' value at element: ' + $this.n1g(tag), toString_0($this.o1g()));
  }
  function AbstractJsonTreeDecoder(json, value, polymorphicDiscriminator) {
    polymorphicDiscriminator = polymorphicDiscriminator === VOID ? null : polymorphicDiscriminator;
    NamedValueDecoder.call(this);
    this.j1g_1 = json;
    this.k1g_1 = value;
    this.l1g_1 = polymorphicDiscriminator;
    this.m1g_1 = this.q1a().f19_1;
  }
  protoOf(AbstractJsonTreeDecoder).q1a = function () {
    return this.j1g_1;
  };
  protoOf(AbstractJsonTreeDecoder).n1 = function () {
    return this.k1g_1;
  };
  protoOf(AbstractJsonTreeDecoder).nk = function () {
    return this.q1a().nk();
  };
  protoOf(AbstractJsonTreeDecoder).o1g = function () {
    var tmp0_safe_receiver = this.gy();
    var tmp;
    if (tmp0_safe_receiver == null) {
      tmp = null;
    } else {
      // Inline function 'kotlin.let' call
      tmp = this.p1g(tmp0_safe_receiver);
    }
    var tmp1_elvis_lhs = tmp;
    return tmp1_elvis_lhs == null ? this.n1() : tmp1_elvis_lhs;
  };
  protoOf(AbstractJsonTreeDecoder).n1g = function (currentTag) {
    return this.iy() + ('.' + currentTag);
  };
  protoOf(AbstractJsonTreeDecoder).r1a = function () {
    return this.o1g();
  };
  protoOf(AbstractJsonTreeDecoder).yj = function (deserializer) {
    var tmp$ret$0;
    $l$block: {
      // Inline function 'kotlinx.serialization.json.internal.decodeSerializableValuePolymorphic' call
      var tmp;
      if (!(deserializer instanceof AbstractPolymorphicSerializer)) {
        tmp = true;
      } else {
        tmp = this.q1a().f19_1.h1a_1;
      }
      if (tmp) {
        tmp$ret$0 = deserializer.ah(this);
        break $l$block;
      }
      var discriminator = classDiscriminator(deserializer.yg(), this.q1a());
      var tmp0 = this.r1a();
      // Inline function 'kotlinx.serialization.json.internal.cast' call
      var serialName = deserializer.yg().ci();
      if (!(tmp0 instanceof JsonObject)) {
        var tmp_0 = getKClass(JsonObject).h8();
        var tmp_1 = getKClassFromExpression(tmp0).h8();
        var tmp$ret$1 = this.iy();
        throw JsonDecodingException_0(-1, 'Expected ' + tmp_0 + ', but had ' + tmp_1 + ' as the serialized body of ' + serialName + ' at element: ' + tmp$ret$1, toString_0(tmp0));
      }
      var jsonTree = tmp0;
      var tmp0_safe_receiver = jsonTree.u12(discriminator);
      var tmp1_safe_receiver = tmp0_safe_receiver == null ? null : get_jsonPrimitive(tmp0_safe_receiver);
      var type = tmp1_safe_receiver == null ? null : get_contentOrNull(tmp1_safe_receiver);
      var tmp_2;
      try {
        tmp_2 = findPolymorphicSerializer(deserializer, this, type);
      } catch ($p) {
        var tmp_3;
        if ($p instanceof SerializationException) {
          var it = $p;
          throw JsonDecodingException_0(-1, ensureNotNull(it.message), jsonTree.toString());
        } else {
          throw $p;
        }
      }
      var tmp_4 = tmp_2;
      var actualSerializer = isInterface(tmp_4, DeserializationStrategy) ? tmp_4 : THROW_CCE();
      tmp$ret$0 = readPolymorphicJson(this.q1a(), discriminator, jsonTree, actualSerializer);
    }
    return tmp$ret$0;
  };
  protoOf(AbstractJsonTreeDecoder).hy = function (parentName, childName) {
    return childName;
  };
  protoOf(AbstractJsonTreeDecoder).zj = function (descriptor) {
    var currentObject = this.o1g();
    var tmp0_subject = descriptor.di();
    var tmp;
    var tmp_0;
    if (equals(tmp0_subject, LIST_getInstance())) {
      tmp_0 = true;
    } else {
      tmp_0 = tmp0_subject instanceof PolymorphicKind;
    }
    if (tmp_0) {
      var tmp_1 = this.q1a();
      // Inline function 'kotlinx.serialization.json.internal.AbstractJsonTreeDecoder.cast' call
      // Inline function 'kotlinx.serialization.json.internal.cast' call
      var serialName = descriptor.ci();
      if (!(currentObject instanceof JsonArray)) {
        var tmp_2 = getKClass(JsonArray).h8();
        var tmp_3 = getKClassFromExpression(currentObject).h8();
        var tmp$ret$0 = this.iy();
        throw JsonDecodingException_0(-1, 'Expected ' + tmp_2 + ', but had ' + tmp_3 + ' as the serialized body of ' + serialName + ' at element: ' + tmp$ret$0, toString_0(currentObject));
      }
      tmp = new JsonTreeListDecoder(tmp_1, currentObject);
    } else {
      if (equals(tmp0_subject, MAP_getInstance())) {
        // Inline function 'kotlinx.serialization.json.internal.selectMapMode' call
        var this_0 = this.q1a();
        var keyDescriptor = carrierDescriptor(descriptor.ki(0), this_0.nk());
        var keyKind = keyDescriptor.di();
        var tmp_4;
        var tmp_5;
        if (keyKind instanceof PrimitiveKind) {
          tmp_5 = true;
        } else {
          tmp_5 = equals(keyKind, ENUM_getInstance());
        }
        if (tmp_5) {
          var tmp_6 = this.q1a();
          // Inline function 'kotlinx.serialization.json.internal.AbstractJsonTreeDecoder.cast' call
          // Inline function 'kotlinx.serialization.json.internal.cast' call
          var serialName_0 = descriptor.ci();
          if (!(currentObject instanceof JsonObject)) {
            var tmp_7 = getKClass(JsonObject).h8();
            var tmp_8 = getKClassFromExpression(currentObject).h8();
            var tmp$ret$3 = this.iy();
            throw JsonDecodingException_0(-1, 'Expected ' + tmp_7 + ', but had ' + tmp_8 + ' as the serialized body of ' + serialName_0 + ' at element: ' + tmp$ret$3, toString_0(currentObject));
          }
          tmp_4 = new JsonTreeMapDecoder(tmp_6, currentObject);
        } else {
          if (this_0.f19_1.c1a_1) {
            var tmp_9 = this.q1a();
            // Inline function 'kotlinx.serialization.json.internal.AbstractJsonTreeDecoder.cast' call
            // Inline function 'kotlinx.serialization.json.internal.cast' call
            var serialName_1 = descriptor.ci();
            if (!(currentObject instanceof JsonArray)) {
              var tmp_10 = getKClass(JsonArray).h8();
              var tmp_11 = getKClassFromExpression(currentObject).h8();
              var tmp$ret$7 = this.iy();
              throw JsonDecodingException_0(-1, 'Expected ' + tmp_10 + ', but had ' + tmp_11 + ' as the serialized body of ' + serialName_1 + ' at element: ' + tmp$ret$7, toString_0(currentObject));
            }
            tmp_4 = new JsonTreeListDecoder(tmp_9, currentObject);
          } else {
            throw InvalidKeyKindException(keyDescriptor);
          }
        }
        tmp = tmp_4;
      } else {
        var tmp_12 = this.q1a();
        // Inline function 'kotlinx.serialization.json.internal.AbstractJsonTreeDecoder.cast' call
        // Inline function 'kotlinx.serialization.json.internal.cast' call
        var serialName_2 = descriptor.ci();
        if (!(currentObject instanceof JsonObject)) {
          var tmp_13 = getKClass(JsonObject).h8();
          var tmp_14 = getKClassFromExpression(currentObject).h8();
          var tmp$ret$12 = this.iy();
          throw JsonDecodingException_0(-1, 'Expected ' + tmp_13 + ', but had ' + tmp_14 + ' as the serialized body of ' + serialName_2 + ' at element: ' + tmp$ret$12, toString_0(currentObject));
        }
        tmp = new JsonTreeDecoder(tmp_12, currentObject, this.l1g_1);
      }
    }
    return tmp;
  };
  protoOf(AbstractJsonTreeDecoder).ak = function (descriptor) {
  };
  protoOf(AbstractJsonTreeDecoder).kj = function () {
    var tmp = this.o1g();
    return !(tmp instanceof JsonNull);
  };
  protoOf(AbstractJsonTreeDecoder).q1g = function (tag, enumDescriptor) {
    var tmp = this.q1a();
    // Inline function 'kotlinx.serialization.json.internal.AbstractJsonTreeDecoder.getPrimitiveValue' call
    var tmp2 = this.p1g(tag);
    // Inline function 'kotlinx.serialization.json.internal.AbstractJsonTreeDecoder.cast' call
    // Inline function 'kotlinx.serialization.json.internal.cast' call
    var serialName = enumDescriptor.ci();
    if (!(tmp2 instanceof JsonPrimitive)) {
      var tmp_0 = getKClass(JsonPrimitive).h8();
      var tmp_1 = getKClassFromExpression(tmp2).h8();
      var tmp$ret$0 = this.n1g(tag);
      throw JsonDecodingException_0(-1, 'Expected ' + tmp_0 + ', but had ' + tmp_1 + ' as the serialized body of ' + serialName + ' at element: ' + tmp$ret$0, toString_0(tmp2));
    }
    return getJsonNameIndexOrThrow(enumDescriptor, tmp, tmp2.u1a());
  };
  protoOf(AbstractJsonTreeDecoder).uy = function (tag, enumDescriptor) {
    return this.q1g((!(tag == null) ? typeof tag === 'string' : false) ? tag : THROW_CCE(), enumDescriptor);
  };
  protoOf(AbstractJsonTreeDecoder).r1g = function (tag) {
    return !(this.p1g(tag) === JsonNull_getInstance());
  };
  protoOf(AbstractJsonTreeDecoder).ky = function (tag) {
    return this.r1g((!(tag == null) ? typeof tag === 'string' : false) ? tag : THROW_CCE());
  };
  protoOf(AbstractJsonTreeDecoder).s1g = function (tag) {
    var tmp$ret$4;
    $l$block: {
      // Inline function 'kotlinx.serialization.json.internal.AbstractJsonTreeDecoder.getPrimitiveValue' call
      // Inline function 'kotlinx.serialization.json.internal.AbstractJsonTreeDecoder.cast' call
      // Inline function 'kotlinx.serialization.json.internal.cast' call
      var value = this.p1g(tag);
      if (!(value instanceof JsonPrimitive)) {
        var tmp = getKClass(JsonPrimitive).h8();
        var tmp_0 = getKClassFromExpression(value).h8();
        var tmp$ret$0 = this.n1g(tag);
        throw JsonDecodingException_0(-1, 'Expected ' + tmp + ', but had ' + tmp_0 + ' as the serialized body of ' + 'boolean' + ' at element: ' + tmp$ret$0, toString_0(value));
      }
      var literal = value;
      try {
        var tmp0_elvis_lhs = get_booleanOrNull(literal);
        var tmp_1;
        if (tmp0_elvis_lhs == null) {
          unparsedPrimitive(this, literal, 'boolean', tag);
        } else {
          tmp_1 = tmp0_elvis_lhs;
        }
        tmp$ret$4 = tmp_1;
        break $l$block;
      } catch ($p) {
        if ($p instanceof IllegalArgumentException) {
          var e = $p;
          unparsedPrimitive(this, literal, 'boolean', tag);
        } else {
          throw $p;
        }
      }
    }
    return tmp$ret$4;
  };
  protoOf(AbstractJsonTreeDecoder).ly = function (tag) {
    return this.s1g((!(tag == null) ? typeof tag === 'string' : false) ? tag : THROW_CCE());
  };
  protoOf(AbstractJsonTreeDecoder).t1g = function (tag) {
    var tmp$ret$5;
    $l$block: {
      // Inline function 'kotlinx.serialization.json.internal.AbstractJsonTreeDecoder.getPrimitiveValue' call
      // Inline function 'kotlinx.serialization.json.internal.AbstractJsonTreeDecoder.cast' call
      // Inline function 'kotlinx.serialization.json.internal.cast' call
      var value = this.p1g(tag);
      if (!(value instanceof JsonPrimitive)) {
        var tmp = getKClass(JsonPrimitive).h8();
        var tmp_0 = getKClassFromExpression(value).h8();
        var tmp$ret$0 = this.n1g(tag);
        throw JsonDecodingException_0(-1, 'Expected ' + tmp + ', but had ' + tmp_0 + ' as the serialized body of ' + 'byte' + ' at element: ' + tmp$ret$0, toString_0(value));
      }
      var literal = value;
      try {
        var result = parseLongImpl(literal);
        var tmp_1;
        // Inline function 'kotlin.ranges.contains' call
        var this_0 = numberRangeToNumber(-128, 127);
        if (contains_0(isInterface(this_0, ClosedRange) ? this_0 : THROW_CCE(), result)) {
          tmp_1 = convertToByte(result);
        } else {
          tmp_1 = null;
        }
        var tmp0_elvis_lhs = tmp_1;
        var tmp_2;
        if (tmp0_elvis_lhs == null) {
          unparsedPrimitive(this, literal, 'byte', tag);
        } else {
          tmp_2 = tmp0_elvis_lhs;
        }
        tmp$ret$5 = tmp_2;
        break $l$block;
      } catch ($p) {
        if ($p instanceof IllegalArgumentException) {
          var e = $p;
          unparsedPrimitive(this, literal, 'byte', tag);
        } else {
          throw $p;
        }
      }
    }
    return tmp$ret$5;
  };
  protoOf(AbstractJsonTreeDecoder).my = function (tag) {
    return this.t1g((!(tag == null) ? typeof tag === 'string' : false) ? tag : THROW_CCE());
  };
  protoOf(AbstractJsonTreeDecoder).u1g = function (tag) {
    var tmp$ret$5;
    $l$block: {
      // Inline function 'kotlinx.serialization.json.internal.AbstractJsonTreeDecoder.getPrimitiveValue' call
      // Inline function 'kotlinx.serialization.json.internal.AbstractJsonTreeDecoder.cast' call
      // Inline function 'kotlinx.serialization.json.internal.cast' call
      var value = this.p1g(tag);
      if (!(value instanceof JsonPrimitive)) {
        var tmp = getKClass(JsonPrimitive).h8();
        var tmp_0 = getKClassFromExpression(value).h8();
        var tmp$ret$0 = this.n1g(tag);
        throw JsonDecodingException_0(-1, 'Expected ' + tmp + ', but had ' + tmp_0 + ' as the serialized body of ' + 'short' + ' at element: ' + tmp$ret$0, toString_0(value));
      }
      var literal = value;
      try {
        var result = parseLongImpl(literal);
        var tmp_1;
        // Inline function 'kotlin.ranges.contains' call
        var this_0 = numberRangeToNumber(-32768, 32767);
        if (contains_0(isInterface(this_0, ClosedRange) ? this_0 : THROW_CCE(), result)) {
          tmp_1 = convertToShort(result);
        } else {
          tmp_1 = null;
        }
        var tmp0_elvis_lhs = tmp_1;
        var tmp_2;
        if (tmp0_elvis_lhs == null) {
          unparsedPrimitive(this, literal, 'short', tag);
        } else {
          tmp_2 = tmp0_elvis_lhs;
        }
        tmp$ret$5 = tmp_2;
        break $l$block;
      } catch ($p) {
        if ($p instanceof IllegalArgumentException) {
          var e = $p;
          unparsedPrimitive(this, literal, 'short', tag);
        } else {
          throw $p;
        }
      }
    }
    return tmp$ret$5;
  };
  protoOf(AbstractJsonTreeDecoder).ny = function (tag) {
    return this.u1g((!(tag == null) ? typeof tag === 'string' : false) ? tag : THROW_CCE());
  };
  protoOf(AbstractJsonTreeDecoder).v1g = function (tag) {
    var tmp$ret$5;
    $l$block: {
      // Inline function 'kotlinx.serialization.json.internal.AbstractJsonTreeDecoder.getPrimitiveValue' call
      // Inline function 'kotlinx.serialization.json.internal.AbstractJsonTreeDecoder.cast' call
      // Inline function 'kotlinx.serialization.json.internal.cast' call
      var value = this.p1g(tag);
      if (!(value instanceof JsonPrimitive)) {
        var tmp = getKClass(JsonPrimitive).h8();
        var tmp_0 = getKClassFromExpression(value).h8();
        var tmp$ret$0 = this.n1g(tag);
        throw JsonDecodingException_0(-1, 'Expected ' + tmp + ', but had ' + tmp_0 + ' as the serialized body of ' + 'int' + ' at element: ' + tmp$ret$0, toString_0(value));
      }
      var literal = value;
      try {
        var result = parseLongImpl(literal);
        var tmp_1;
        // Inline function 'kotlin.ranges.contains' call
        var this_0 = numberRangeToNumber(-2147483648, 2147483647);
        if (contains_0(isInterface(this_0, ClosedRange) ? this_0 : THROW_CCE(), result)) {
          tmp_1 = convertToInt(result);
        } else {
          tmp_1 = null;
        }
        var tmp0_elvis_lhs = tmp_1;
        var tmp_2;
        if (tmp0_elvis_lhs == null) {
          unparsedPrimitive(this, literal, 'int', tag);
        } else {
          tmp_2 = tmp0_elvis_lhs;
        }
        tmp$ret$5 = tmp_2;
        break $l$block;
      } catch ($p) {
        if ($p instanceof IllegalArgumentException) {
          var e = $p;
          unparsedPrimitive(this, literal, 'int', tag);
        } else {
          throw $p;
        }
      }
    }
    return tmp$ret$5;
  };
  protoOf(AbstractJsonTreeDecoder).oy = function (tag) {
    return this.v1g((!(tag == null) ? typeof tag === 'string' : false) ? tag : THROW_CCE());
  };
  protoOf(AbstractJsonTreeDecoder).w1g = function (tag) {
    var tmp$ret$4;
    $l$block: {
      // Inline function 'kotlinx.serialization.json.internal.AbstractJsonTreeDecoder.getPrimitiveValue' call
      // Inline function 'kotlinx.serialization.json.internal.AbstractJsonTreeDecoder.cast' call
      // Inline function 'kotlinx.serialization.json.internal.cast' call
      var value = this.p1g(tag);
      if (!(value instanceof JsonPrimitive)) {
        var tmp = getKClass(JsonPrimitive).h8();
        var tmp_0 = getKClassFromExpression(value).h8();
        var tmp$ret$0 = this.n1g(tag);
        throw JsonDecodingException_0(-1, 'Expected ' + tmp + ', but had ' + tmp_0 + ' as the serialized body of ' + 'long' + ' at element: ' + tmp$ret$0, toString_0(value));
      }
      var literal = value;
      try {
        var tmp0_elvis_lhs = parseLongImpl(literal);
        var tmp_1;
        if (tmp0_elvis_lhs == null) {
          unparsedPrimitive(this, literal, 'long', tag);
        } else {
          tmp_1 = tmp0_elvis_lhs;
        }
        tmp$ret$4 = tmp_1;
        break $l$block;
      } catch ($p) {
        if ($p instanceof IllegalArgumentException) {
          var e = $p;
          unparsedPrimitive(this, literal, 'long', tag);
        } else {
          throw $p;
        }
      }
    }
    return tmp$ret$4;
  };
  protoOf(AbstractJsonTreeDecoder).py = function (tag) {
    return this.w1g((!(tag == null) ? typeof tag === 'string' : false) ? tag : THROW_CCE());
  };
  protoOf(AbstractJsonTreeDecoder).x1g = function (tag) {
    var tmp$ret$4;
    $l$block: {
      // Inline function 'kotlinx.serialization.json.internal.AbstractJsonTreeDecoder.getPrimitiveValue' call
      // Inline function 'kotlinx.serialization.json.internal.AbstractJsonTreeDecoder.cast' call
      // Inline function 'kotlinx.serialization.json.internal.cast' call
      var value = this.p1g(tag);
      if (!(value instanceof JsonPrimitive)) {
        var tmp = getKClass(JsonPrimitive).h8();
        var tmp_0 = getKClassFromExpression(value).h8();
        var tmp$ret$0 = this.n1g(tag);
        throw JsonDecodingException_0(-1, 'Expected ' + tmp + ', but had ' + tmp_0 + ' as the serialized body of ' + 'float' + ' at element: ' + tmp$ret$0, toString_0(value));
      }
      var literal = value;
      try {
        var tmp0_elvis_lhs = get_float(literal);
        var tmp_1;
        if (tmp0_elvis_lhs == null) {
          unparsedPrimitive(this, literal, 'float', tag);
        } else {
          tmp_1 = tmp0_elvis_lhs;
        }
        tmp$ret$4 = tmp_1;
        break $l$block;
      } catch ($p) {
        if ($p instanceof IllegalArgumentException) {
          var e = $p;
          unparsedPrimitive(this, literal, 'float', tag);
        } else {
          throw $p;
        }
      }
    }
    var result = tmp$ret$4;
    var specialFp = this.q1a().f19_1.j1a_1;
    if (specialFp || isFinite(result))
      return result;
    throw InvalidFloatingPointDecoded(result, tag, toString_0(this.o1g()));
  };
  protoOf(AbstractJsonTreeDecoder).qy = function (tag) {
    return this.x1g((!(tag == null) ? typeof tag === 'string' : false) ? tag : THROW_CCE());
  };
  protoOf(AbstractJsonTreeDecoder).y1g = function (tag) {
    var tmp$ret$4;
    $l$block: {
      // Inline function 'kotlinx.serialization.json.internal.AbstractJsonTreeDecoder.getPrimitiveValue' call
      // Inline function 'kotlinx.serialization.json.internal.AbstractJsonTreeDecoder.cast' call
      // Inline function 'kotlinx.serialization.json.internal.cast' call
      var value = this.p1g(tag);
      if (!(value instanceof JsonPrimitive)) {
        var tmp = getKClass(JsonPrimitive).h8();
        var tmp_0 = getKClassFromExpression(value).h8();
        var tmp$ret$0 = this.n1g(tag);
        throw JsonDecodingException_0(-1, 'Expected ' + tmp + ', but had ' + tmp_0 + ' as the serialized body of ' + 'double' + ' at element: ' + tmp$ret$0, toString_0(value));
      }
      var literal = value;
      try {
        var tmp0_elvis_lhs = get_double(literal);
        var tmp_1;
        if (tmp0_elvis_lhs == null) {
          unparsedPrimitive(this, literal, 'double', tag);
        } else {
          tmp_1 = tmp0_elvis_lhs;
        }
        tmp$ret$4 = tmp_1;
        break $l$block;
      } catch ($p) {
        if ($p instanceof IllegalArgumentException) {
          var e = $p;
          unparsedPrimitive(this, literal, 'double', tag);
        } else {
          throw $p;
        }
      }
    }
    var result = tmp$ret$4;
    var specialFp = this.q1a().f19_1.j1a_1;
    if (specialFp || isFinite_0(result))
      return result;
    throw InvalidFloatingPointDecoded(result, tag, toString_0(this.o1g()));
  };
  protoOf(AbstractJsonTreeDecoder).ry = function (tag) {
    return this.y1g((!(tag == null) ? typeof tag === 'string' : false) ? tag : THROW_CCE());
  };
  protoOf(AbstractJsonTreeDecoder).z1g = function (tag) {
    var tmp$ret$4;
    $l$block: {
      // Inline function 'kotlinx.serialization.json.internal.AbstractJsonTreeDecoder.getPrimitiveValue' call
      // Inline function 'kotlinx.serialization.json.internal.AbstractJsonTreeDecoder.cast' call
      // Inline function 'kotlinx.serialization.json.internal.cast' call
      var value = this.p1g(tag);
      if (!(value instanceof JsonPrimitive)) {
        var tmp = getKClass(JsonPrimitive).h8();
        var tmp_0 = getKClassFromExpression(value).h8();
        var tmp$ret$0 = this.n1g(tag);
        throw JsonDecodingException_0(-1, 'Expected ' + tmp + ', but had ' + tmp_0 + ' as the serialized body of ' + 'char' + ' at element: ' + tmp$ret$0, toString_0(value));
      }
      var literal = value;
      try {
        var tmp0_elvis_lhs = new Char(single(literal.u1a()));
        var tmp_1;
        if (tmp0_elvis_lhs == null) {
          unparsedPrimitive(this, literal, 'char', tag);
        } else {
          tmp_1 = tmp0_elvis_lhs;
        }
        tmp$ret$4 = tmp_1.x_1;
        break $l$block;
      } catch ($p) {
        if ($p instanceof IllegalArgumentException) {
          var e = $p;
          unparsedPrimitive(this, literal, 'char', tag);
        } else {
          throw $p;
        }
      }
    }
    return tmp$ret$4;
  };
  protoOf(AbstractJsonTreeDecoder).sy = function (tag) {
    return this.z1g((!(tag == null) ? typeof tag === 'string' : false) ? tag : THROW_CCE());
  };
  protoOf(AbstractJsonTreeDecoder).a1h = function (tag) {
    // Inline function 'kotlinx.serialization.json.internal.AbstractJsonTreeDecoder.cast' call
    // Inline function 'kotlinx.serialization.json.internal.cast' call
    var value = this.p1g(tag);
    if (!(value instanceof JsonPrimitive)) {
      var tmp = getKClass(JsonPrimitive).h8();
      var tmp_0 = getKClassFromExpression(value).h8();
      var tmp$ret$0 = this.n1g(tag);
      throw JsonDecodingException_0(-1, 'Expected ' + tmp + ', but had ' + tmp_0 + ' as the serialized body of ' + 'string' + ' at element: ' + tmp$ret$0, toString_0(value));
    }
    var value_0 = value;
    if (!(value_0 instanceof JsonLiteral))
      throw JsonDecodingException_0(-1, "Expected string value for a non-null key '" + tag + "', got null literal instead at element: " + this.n1g(tag), toString_0(this.o1g()));
    if (!value_0.v1a_1 && !this.q1a().f19_1.b1a_1) {
      throw JsonDecodingException_0(-1, "String literal for key '" + tag + "' should be quoted at element: " + this.n1g(tag) + ".\nUse 'isLenient = true' in 'Json {}' builder to accept non-compliant JSON.", toString_0(this.o1g()));
    }
    return value_0.x1a_1;
  };
  protoOf(AbstractJsonTreeDecoder).ty = function (tag) {
    return this.a1h((!(tag == null) ? typeof tag === 'string' : false) ? tag : THROW_CCE());
  };
  protoOf(AbstractJsonTreeDecoder).b1h = function (tag, inlineDescriptor) {
    var tmp;
    if (get_isUnsignedNumber(inlineDescriptor)) {
      var tmp_0 = this.q1a();
      // Inline function 'kotlinx.serialization.json.internal.AbstractJsonTreeDecoder.getPrimitiveValue' call
      var tmp2 = this.p1g(tag);
      // Inline function 'kotlinx.serialization.json.internal.AbstractJsonTreeDecoder.cast' call
      // Inline function 'kotlinx.serialization.json.internal.cast' call
      var serialName = inlineDescriptor.ci();
      if (!(tmp2 instanceof JsonPrimitive)) {
        var tmp_1 = getKClass(JsonPrimitive).h8();
        var tmp_2 = getKClassFromExpression(tmp2).h8();
        var tmp$ret$0 = this.n1g(tag);
        throw JsonDecodingException_0(-1, 'Expected ' + tmp_1 + ', but had ' + tmp_2 + ' as the serialized body of ' + serialName + ' at element: ' + tmp$ret$0, toString_0(tmp2));
      }
      var lexer = StringJsonLexer_0(tmp_0, tmp2.u1a());
      tmp = new JsonDecoderForUnsignedTypes(lexer, this.q1a());
    } else {
      tmp = protoOf(NamedValueDecoder).vy.call(this, tag, inlineDescriptor);
    }
    return tmp;
  };
  protoOf(AbstractJsonTreeDecoder).vy = function (tag, inlineDescriptor) {
    return this.b1h((!(tag == null) ? typeof tag === 'string' : false) ? tag : THROW_CCE(), inlineDescriptor);
  };
  protoOf(AbstractJsonTreeDecoder).wj = function (descriptor) {
    return !(this.gy() == null) ? protoOf(NamedValueDecoder).wj.call(this, descriptor) : (new JsonPrimitiveDecoder(this.q1a(), this.n1(), this.l1g_1)).wj(descriptor);
  };
  function setForceNull($this, descriptor, index) {
    $this.l1h_1 = (!$this.q1a().f19_1.e1a_1 && !descriptor.li(index) && descriptor.ki(index).yh());
    return $this.l1h_1;
  }
  function JsonTreeDecoder(json, value, polymorphicDiscriminator, polyDescriptor) {
    polymorphicDiscriminator = polymorphicDiscriminator === VOID ? null : polymorphicDiscriminator;
    polyDescriptor = polyDescriptor === VOID ? null : polyDescriptor;
    AbstractJsonTreeDecoder.call(this, json, value, polymorphicDiscriminator);
    this.i1h_1 = value;
    this.j1h_1 = polyDescriptor;
    this.k1h_1 = 0;
    this.l1h_1 = false;
  }
  protoOf(JsonTreeDecoder).n1 = function () {
    return this.i1h_1;
  };
  protoOf(JsonTreeDecoder).pk = function (descriptor) {
    $l$loop: while (this.k1h_1 < descriptor.fi()) {
      var _unary__edvuaz = this.k1h_1;
      this.k1h_1 = _unary__edvuaz + 1 | 0;
      var name = this.by(descriptor, _unary__edvuaz);
      var index = this.k1h_1 - 1 | 0;
      this.l1h_1 = false;
      var tmp;
      // Inline function 'kotlin.collections.contains' call
      // Inline function 'kotlin.collections.containsKey' call
      var this_0 = this.n1();
      if ((isInterface(this_0, KtMap) ? this_0 : THROW_CCE()).o1(name)) {
        tmp = true;
      } else {
        tmp = setForceNull(this, descriptor, index);
      }
      if (tmp) {
        if (!this.m1g_1.g1a_1)
          return index;
        var tmp0 = this.q1a();
        var tmp$ret$3;
        $l$block_2: {
          // Inline function 'kotlinx.serialization.json.internal.tryCoerceValue' call
          var isOptional = descriptor.li(index);
          var elementDescriptor = descriptor.ki(index);
          var tmp_0;
          if (isOptional && !elementDescriptor.yh()) {
            var tmp_1 = this.m1h(name);
            tmp_0 = tmp_1 instanceof JsonNull;
          } else {
            tmp_0 = false;
          }
          if (tmp_0) {
            tmp$ret$3 = true;
            break $l$block_2;
          }
          if (equals(elementDescriptor.di(), ENUM_getInstance())) {
            var tmp_2;
            if (elementDescriptor.yh()) {
              var tmp_3 = this.m1h(name);
              tmp_2 = tmp_3 instanceof JsonNull;
            } else {
              tmp_2 = false;
            }
            if (tmp_2) {
              tmp$ret$3 = false;
              break $l$block_2;
            }
            var tmp_4 = this.m1h(name);
            var tmp0_safe_receiver = tmp_4 instanceof JsonPrimitive ? tmp_4 : null;
            var tmp0_elvis_lhs = tmp0_safe_receiver == null ? null : get_contentOrNull(tmp0_safe_receiver);
            var tmp_5;
            if (tmp0_elvis_lhs == null) {
              tmp$ret$3 = false;
              break $l$block_2;
            } else {
              tmp_5 = tmp0_elvis_lhs;
            }
            var enumValue = tmp_5;
            var enumIndex = getJsonNameIndex(elementDescriptor, tmp0, enumValue);
            var coerceToNull = !tmp0.f19_1.e1a_1 && elementDescriptor.yh();
            if (enumIndex === -3 && (isOptional || coerceToNull)) {
              if (setForceNull(this, descriptor, index))
                return index;
              tmp$ret$3 = true;
              break $l$block_2;
            }
          }
          tmp$ret$3 = false;
        }
        if (tmp$ret$3)
          continue $l$loop;
        return index;
      }
    }
    return -1;
  };
  protoOf(JsonTreeDecoder).kj = function () {
    return !this.l1h_1 && protoOf(AbstractJsonTreeDecoder).kj.call(this);
  };
  protoOf(JsonTreeDecoder).cy = function (descriptor, index) {
    var strategy = namingStrategy(descriptor, this.q1a());
    var baseName = descriptor.hi(index);
    if (strategy == null) {
      if (!this.m1g_1.k1a_1)
        return baseName;
      if (this.n1().r1().k1(baseName))
        return baseName;
    }
    var deserializationNamesMap_0 = deserializationNamesMap(this.q1a(), descriptor);
    // Inline function 'kotlin.collections.find' call
    var tmp0 = this.n1().r1();
    var tmp$ret$1;
    $l$block: {
      // Inline function 'kotlin.collections.firstOrNull' call
      var _iterator__ex2g4s = tmp0.h();
      while (_iterator__ex2g4s.i()) {
        var element = _iterator__ex2g4s.j();
        if (deserializationNamesMap_0.q1(element) === index) {
          tmp$ret$1 = element;
          break $l$block;
        }
      }
      tmp$ret$1 = null;
    }
    var tmp0_safe_receiver = tmp$ret$1;
    if (tmp0_safe_receiver == null)
      null;
    else {
      // Inline function 'kotlin.let' call
      return tmp0_safe_receiver;
    }
    var fallbackName = strategy == null ? null : strategy.f1d(descriptor, index, baseName);
    return fallbackName == null ? baseName : fallbackName;
  };
  protoOf(JsonTreeDecoder).p1g = function (tag) {
    return getValue(this.n1(), tag);
  };
  protoOf(JsonTreeDecoder).m1h = function (tag) {
    return this.n1().u12(tag);
  };
  protoOf(JsonTreeDecoder).zj = function (descriptor) {
    if (descriptor === this.j1h_1) {
      var tmp = this.q1a();
      var tmp2 = this.o1g();
      // Inline function 'kotlinx.serialization.json.internal.AbstractJsonTreeDecoder.cast' call
      // Inline function 'kotlinx.serialization.json.internal.cast' call
      var serialName = this.j1h_1.ci();
      if (!(tmp2 instanceof JsonObject)) {
        var tmp_0 = getKClass(JsonObject).h8();
        var tmp_1 = getKClassFromExpression(tmp2).h8();
        var tmp$ret$0 = this.iy();
        throw JsonDecodingException_0(-1, 'Expected ' + tmp_0 + ', but had ' + tmp_1 + ' as the serialized body of ' + serialName + ' at element: ' + tmp$ret$0, toString_0(tmp2));
      }
      return new JsonTreeDecoder(tmp, tmp2, this.l1g_1, this.j1h_1);
    }
    return protoOf(AbstractJsonTreeDecoder).zj.call(this, descriptor);
  };
  protoOf(JsonTreeDecoder).ak = function (descriptor) {
    var tmp;
    if (ignoreUnknownKeys(descriptor, this.q1a())) {
      tmp = true;
    } else {
      var tmp_0 = descriptor.di();
      tmp = tmp_0 instanceof PolymorphicKind;
    }
    if (tmp)
      return Unit_instance;
    var strategy = namingStrategy(descriptor, this.q1a());
    var tmp_1;
    if (strategy == null && !this.m1g_1.k1a_1) {
      tmp_1 = jsonCachedSerialNames(descriptor);
    } else if (!(strategy == null)) {
      tmp_1 = deserializationNamesMap(this.q1a(), descriptor).r1();
    } else {
      var tmp_2 = jsonCachedSerialNames(descriptor);
      var tmp0_safe_receiver = get_schemaCache(this.q1a()).n1f(descriptor, get_JsonDeserializationNamesKey());
      // Inline function 'kotlin.collections.orEmpty' call
      var tmp0_elvis_lhs = tmp0_safe_receiver == null ? null : tmp0_safe_receiver.r1();
      var tmp$ret$0 = tmp0_elvis_lhs == null ? emptySet() : tmp0_elvis_lhs;
      tmp_1 = plus_0(tmp_2, tmp$ret$0);
    }
    var names = tmp_1;
    var _iterator__ex2g4s = this.n1().r1().h();
    while (_iterator__ex2g4s.i()) {
      var key = _iterator__ex2g4s.j();
      if (!names.k1(key) && !(key === this.l1g_1)) {
        throw JsonDecodingException_1(-1, "Encountered an unknown key '" + key + "' at element: " + this.iy() + '\n' + "Use 'ignoreUnknownKeys = true' in 'Json {}' builder or '@JsonIgnoreUnknownKeys' annotation to ignore unknown keys.\n" + ('JSON input: ' + toString_0(minify(this.n1().toString()))));
      }
    }
  };
  function JsonTreeListDecoder(json, value) {
    AbstractJsonTreeDecoder.call(this, json, value);
    this.t1h_1 = value;
    this.u1h_1 = this.t1h_1.k();
    this.v1h_1 = -1;
  }
  protoOf(JsonTreeListDecoder).n1 = function () {
    return this.t1h_1;
  };
  protoOf(JsonTreeListDecoder).cy = function (descriptor, index) {
    return index.toString();
  };
  protoOf(JsonTreeListDecoder).p1g = function (tag) {
    return this.t1h_1.l(toInt(tag));
  };
  protoOf(JsonTreeListDecoder).pk = function (descriptor) {
    while (this.v1h_1 < (this.u1h_1 - 1 | 0)) {
      this.v1h_1 = this.v1h_1 + 1 | 0;
      return this.v1h_1;
    }
    return -1;
  };
  function JsonPrimitiveDecoder(json, value, polymorphicDiscriminator) {
    polymorphicDiscriminator = polymorphicDiscriminator === VOID ? null : polymorphicDiscriminator;
    AbstractJsonTreeDecoder.call(this, json, value, polymorphicDiscriminator);
    this.c1i_1 = value;
    this.wy('primitive');
  }
  protoOf(JsonPrimitiveDecoder).n1 = function () {
    return this.c1i_1;
  };
  protoOf(JsonPrimitiveDecoder).pk = function (descriptor) {
    return 0;
  };
  protoOf(JsonPrimitiveDecoder).p1g = function (tag) {
    // Inline function 'kotlin.require' call
    if (!(tag === 'primitive')) {
      var message = "This input can only handle primitives with 'primitive' tag";
      throw IllegalArgumentException_init_$Create$(toString_0(message));
    }
    return this.c1i_1;
  };
  function JsonTreeMapDecoder(json, value) {
    JsonTreeDecoder.call(this, json, value);
    this.n1i_1 = value;
    this.o1i_1 = toList(this.n1i_1.r1());
    this.p1i_1 = imul(this.o1i_1.k(), 2);
    this.q1i_1 = -1;
  }
  protoOf(JsonTreeMapDecoder).n1 = function () {
    return this.n1i_1;
  };
  protoOf(JsonTreeMapDecoder).cy = function (descriptor, index) {
    var i = index / 2 | 0;
    return this.o1i_1.l(i);
  };
  protoOf(JsonTreeMapDecoder).pk = function (descriptor) {
    while (this.q1i_1 < (this.p1i_1 - 1 | 0)) {
      this.q1i_1 = this.q1i_1 + 1 | 0;
      return this.q1i_1;
    }
    return -1;
  };
  protoOf(JsonTreeMapDecoder).p1g = function (tag) {
    return (this.q1i_1 % 2 | 0) === 0 ? JsonPrimitive_0(tag) : getValue(this.n1i_1, tag);
  };
  protoOf(JsonTreeMapDecoder).ak = function (descriptor) {
  };
  function readPolymorphicJson(_this__u8e3s4, discriminator, element, deserializer) {
    return (new JsonTreeDecoder(_this__u8e3s4, element, discriminator, deserializer.yg())).yj(deserializer);
  }
  var WriteMode_OBJ_instance;
  var WriteMode_LIST_instance;
  var WriteMode_MAP_instance;
  var WriteMode_POLY_OBJ_instance;
  function values() {
    return [WriteMode_OBJ_getInstance(), WriteMode_LIST_getInstance(), WriteMode_MAP_getInstance(), WriteMode_POLY_OBJ_getInstance()];
  }
  function get_entries() {
    if ($ENTRIES == null)
      $ENTRIES = enumEntries(values());
    return $ENTRIES;
  }
  var WriteMode_entriesInitialized;
  function WriteMode_initEntries() {
    if (WriteMode_entriesInitialized)
      return Unit_instance;
    WriteMode_entriesInitialized = true;
    WriteMode_OBJ_instance = new WriteMode('OBJ', 0, _Char___init__impl__6a9atx(123), _Char___init__impl__6a9atx(125));
    WriteMode_LIST_instance = new WriteMode('LIST', 1, _Char___init__impl__6a9atx(91), _Char___init__impl__6a9atx(93));
    WriteMode_MAP_instance = new WriteMode('MAP', 2, _Char___init__impl__6a9atx(123), _Char___init__impl__6a9atx(125));
    WriteMode_POLY_OBJ_instance = new WriteMode('POLY_OBJ', 3, _Char___init__impl__6a9atx(91), _Char___init__impl__6a9atx(93));
  }
  var $ENTRIES;
  function WriteMode(name, ordinal, begin, end) {
    Enum.call(this, name, ordinal);
    this.a1g_1 = begin;
    this.b1g_1 = end;
  }
  function switchMode(_this__u8e3s4, desc) {
    var tmp0_subject = desc.di();
    var tmp;
    if (tmp0_subject instanceof PolymorphicKind) {
      tmp = WriteMode_POLY_OBJ_getInstance();
    } else {
      if (equals(tmp0_subject, LIST_getInstance())) {
        tmp = WriteMode_LIST_getInstance();
      } else {
        if (equals(tmp0_subject, MAP_getInstance())) {
          // Inline function 'kotlinx.serialization.json.internal.selectMapMode' call
          var keyDescriptor = carrierDescriptor(desc.ki(0), _this__u8e3s4.nk());
          var keyKind = keyDescriptor.di();
          var tmp_0;
          var tmp_1;
          if (keyKind instanceof PrimitiveKind) {
            tmp_1 = true;
          } else {
            tmp_1 = equals(keyKind, ENUM_getInstance());
          }
          if (tmp_1) {
            tmp_0 = WriteMode_MAP_getInstance();
          } else {
            if (_this__u8e3s4.f19_1.c1a_1) {
              tmp_0 = WriteMode_LIST_getInstance();
            } else {
              throw InvalidKeyKindException(keyDescriptor);
            }
          }
          tmp = tmp_0;
        } else {
          tmp = WriteMode_OBJ_getInstance();
        }
      }
    }
    return tmp;
  }
  function carrierDescriptor(_this__u8e3s4, module_0) {
    var tmp;
    if (equals(_this__u8e3s4.di(), CONTEXTUAL_getInstance())) {
      var tmp0_safe_receiver = getContextualDescriptor(module_0, _this__u8e3s4);
      var tmp1_elvis_lhs = tmp0_safe_receiver == null ? null : carrierDescriptor(tmp0_safe_receiver, module_0);
      tmp = tmp1_elvis_lhs == null ? _this__u8e3s4 : tmp1_elvis_lhs;
    } else if (_this__u8e3s4.ei()) {
      tmp = carrierDescriptor(_this__u8e3s4.ki(0), module_0);
    } else {
      tmp = _this__u8e3s4;
    }
    return tmp;
  }
  function WriteMode_OBJ_getInstance() {
    WriteMode_initEntries();
    return WriteMode_OBJ_instance;
  }
  function WriteMode_LIST_getInstance() {
    WriteMode_initEntries();
    return WriteMode_LIST_instance;
  }
  function WriteMode_MAP_getInstance() {
    WriteMode_initEntries();
    return WriteMode_MAP_instance;
  }
  function WriteMode_POLY_OBJ_getInstance() {
    WriteMode_initEntries();
    return WriteMode_POLY_OBJ_instance;
  }
  function appendEscape($this, lastPosition, current) {
    $this.r1i(lastPosition, current);
    return appendEsc($this, current + 1 | 0);
  }
  function decodedString($this, lastPosition, currentPosition) {
    $this.r1i(lastPosition, currentPosition);
    var result = $this.x19_1.toString();
    $this.x19_1.w9(0);
    return result;
  }
  function takePeeked($this) {
    // Inline function 'kotlin.also' call
    var this_0 = ensureNotNull($this.w19_1);
    $this.w19_1 = null;
    return this_0;
  }
  function wasUnquotedString($this) {
    return !(charSequenceGet($this.s1i(), $this.u19_1 - 1 | 0) === _Char___init__impl__6a9atx(34));
  }
  function appendEsc($this, startPosition) {
    var currentPosition = startPosition;
    currentPosition = $this.t1i(currentPosition);
    if (currentPosition === -1) {
      $this.b1d('Expected escape sequence to continue, got EOF');
    }
    var tmp = $this.s1i();
    var _unary__edvuaz = currentPosition;
    currentPosition = _unary__edvuaz + 1 | 0;
    var currentChar = charSequenceGet(tmp, _unary__edvuaz);
    if (currentChar === _Char___init__impl__6a9atx(117)) {
      return appendHex($this, $this.s1i(), currentPosition);
    }
    // Inline function 'kotlin.code' call
    var tmp$ret$0 = Char__toInt_impl_vasixd(currentChar);
    var c = escapeToChar(tmp$ret$0);
    if (c === _Char___init__impl__6a9atx(0)) {
      $this.b1d("Invalid escaped char '" + toString_1(currentChar) + "'");
    }
    $this.x19_1.y6(c);
    return currentPosition;
  }
  function appendHex($this, source, startPos) {
    if ((startPos + 4 | 0) >= charSequenceLength(source)) {
      $this.u19_1 = startPos;
      $this.u1i();
      if (($this.u19_1 + 4 | 0) >= charSequenceLength(source)) {
        $this.b1d('Unexpected EOF during unicode escape');
      }
      return appendHex($this, source, $this.u19_1);
    }
    $this.x19_1.y6(numberToChar((((fromHexChar($this, source, startPos) << 12) + (fromHexChar($this, source, startPos + 1 | 0) << 8) | 0) + (fromHexChar($this, source, startPos + 2 | 0) << 4) | 0) + fromHexChar($this, source, startPos + 3 | 0) | 0));
    return startPos + 4 | 0;
  }
  function fromHexChar($this, source, currentPosition) {
    var character = charSequenceGet(source, currentPosition);
    var tmp;
    if (_Char___init__impl__6a9atx(48) <= character ? character <= _Char___init__impl__6a9atx(57) : false) {
      // Inline function 'kotlin.code' call
      var tmp_0 = Char__toInt_impl_vasixd(character);
      // Inline function 'kotlin.code' call
      var this_0 = _Char___init__impl__6a9atx(48);
      tmp = tmp_0 - Char__toInt_impl_vasixd(this_0) | 0;
    } else if (_Char___init__impl__6a9atx(97) <= character ? character <= _Char___init__impl__6a9atx(102) : false) {
      // Inline function 'kotlin.code' call
      var tmp_1 = Char__toInt_impl_vasixd(character);
      // Inline function 'kotlin.code' call
      var this_1 = _Char___init__impl__6a9atx(97);
      tmp = (tmp_1 - Char__toInt_impl_vasixd(this_1) | 0) + 10 | 0;
    } else if (_Char___init__impl__6a9atx(65) <= character ? character <= _Char___init__impl__6a9atx(70) : false) {
      // Inline function 'kotlin.code' call
      var tmp_2 = Char__toInt_impl_vasixd(character);
      // Inline function 'kotlin.code' call
      var this_2 = _Char___init__impl__6a9atx(65);
      tmp = (tmp_2 - Char__toInt_impl_vasixd(this_2) | 0) + 10 | 0;
    } else {
      $this.b1d("Invalid toHexChar char '" + toString_1(character) + "' in unicode escape");
    }
    return tmp;
  }
  function consumeBoolean2($this, start) {
    var current = $this.t1i(start);
    if (current >= charSequenceLength($this.s1i()) || current === -1) {
      $this.b1d('EOF');
    }
    var tmp = $this.s1i();
    var _unary__edvuaz = current;
    current = _unary__edvuaz + 1 | 0;
    // Inline function 'kotlin.code' call
    var this_0 = charSequenceGet(tmp, _unary__edvuaz);
    var tmp0_subject = Char__toInt_impl_vasixd(this_0) | 32;
    var tmp_0;
    // Inline function 'kotlin.code' call
    var this_1 = _Char___init__impl__6a9atx(116);
    if (tmp0_subject === Char__toInt_impl_vasixd(this_1)) {
      consumeBooleanLiteral($this, 'rue', current);
      tmp_0 = true;
    } else {
      // Inline function 'kotlin.code' call
      var this_2 = _Char___init__impl__6a9atx(102);
      if (tmp0_subject === Char__toInt_impl_vasixd(this_2)) {
        consumeBooleanLiteral($this, 'alse', current);
        tmp_0 = false;
      } else {
        $this.b1d("Expected valid boolean literal prefix, but had '" + $this.g1e() + "'");
      }
    }
    return tmp_0;
  }
  function consumeBooleanLiteral($this, literalSuffix, current) {
    if ((charSequenceLength($this.s1i()) - current | 0) < literalSuffix.length) {
      $this.b1d('Unexpected end of boolean literal');
    }
    var inductionVariable = 0;
    var last = charSequenceLength(literalSuffix) - 1 | 0;
    if (inductionVariable <= last)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        var expected = charCodeAt(literalSuffix, i);
        var actual = charSequenceGet($this.s1i(), current + i | 0);
        // Inline function 'kotlin.code' call
        var tmp = Char__toInt_impl_vasixd(expected);
        // Inline function 'kotlin.code' call
        if (!(tmp === (Char__toInt_impl_vasixd(actual) | 32))) {
          $this.b1d("Expected valid boolean literal prefix, but had '" + $this.g1e() + "'");
        }
      }
       while (inductionVariable <= last);
    $this.u19_1 = current + literalSuffix.length | 0;
  }
  function consumeNumericLiteral$calculateExponent(exponentAccumulator, isExponentPositive) {
    var tmp;
    switch (isExponentPositive) {
      case false:
        // Inline function 'kotlin.math.pow' call

        var x = -toNumber(exponentAccumulator);
        tmp = Math.pow(10.0, x);
        break;
      case true:
        // Inline function 'kotlin.math.pow' call

        var x_0 = toNumber(exponentAccumulator);
        tmp = Math.pow(10.0, x_0);
        break;
      default:
        noWhenBranchMatchedException();
        break;
    }
    return tmp;
  }
  function AbstractJsonLexer() {
    this.u19_1 = 0;
    this.v19_1 = new JsonPath();
    this.w19_1 = null;
    this.x19_1 = StringBuilder_init_$Create$();
  }
  protoOf(AbstractJsonLexer).u1i = function () {
  };
  protoOf(AbstractJsonLexer).q1f = function () {
    var current = this.v1i();
    var source = this.s1i();
    if (current >= charSequenceLength(source) || current === -1)
      return false;
    if (charSequenceGet(source, current) === _Char___init__impl__6a9atx(44)) {
      this.u19_1 = this.u19_1 + 1 | 0;
      return true;
    }
    return false;
  };
  protoOf(AbstractJsonLexer).w1i = function (c) {
    return c === _Char___init__impl__6a9atx(125) || c === _Char___init__impl__6a9atx(93) || (c === _Char___init__impl__6a9atx(58) || c === _Char___init__impl__6a9atx(44)) ? false : true;
  };
  protoOf(AbstractJsonLexer).y19 = function () {
    var nextToken = this.i1e();
    if (!(nextToken === 10)) {
      this.b1d('Expected EOF after parsing, but had ' + toString_1(charSequenceGet(this.s1i(), this.u19_1 - 1 | 0)) + ' instead');
    }
  };
  protoOf(AbstractJsonLexer).c1e = function (expected) {
    var token = this.i1e();
    if (!(token === expected)) {
      // Inline function 'kotlinx.serialization.json.internal.AbstractJsonLexer.fail' call
      var expected_0 = tokenDescription(expected);
      var position = true ? this.u19_1 - 1 | 0 : this.u19_1;
      var s = this.u19_1 === charSequenceLength(this.s1i()) || position < 0 ? 'EOF' : toString_1(charSequenceGet(this.s1i(), position));
      var tmp$ret$0 = 'Expected ' + expected_0 + ", but had '" + s + "' instead";
      this.b1d(tmp$ret$0, position);
    }
    return token;
  };
  protoOf(AbstractJsonLexer).x1i = function (expected) {
    if (this.u19_1 > 0 && expected === _Char___init__impl__6a9atx(34)) {
      var tmp$ret$1;
      $l$block: {
        // Inline function 'kotlinx.serialization.json.internal.AbstractJsonLexer.withPositionRollback' call
        var snapshot = this.u19_1;
        try {
          this.u19_1 = this.u19_1 - 1 | 0;
          tmp$ret$1 = this.g1e();
          break $l$block;
        }finally {
          this.u19_1 = snapshot;
        }
      }
      var inputLiteral = tmp$ret$1;
      if (inputLiteral === 'null') {
        this.a1d("Expected string literal but 'null' literal was found", this.u19_1 - 1 | 0, "Use 'coerceInputValues = true' in 'Json {}' builder to coerce nulls if property has a default value.");
      }
    }
    // Inline function 'kotlinx.serialization.json.internal.AbstractJsonLexer.fail' call
    var expectedToken = charToTokenClass(expected);
    var expected_0 = tokenDescription(expectedToken);
    var position = true ? this.u19_1 - 1 | 0 : this.u19_1;
    var s = this.u19_1 === charSequenceLength(this.s1i()) || position < 0 ? 'EOF' : toString_1(charSequenceGet(this.s1i(), position));
    var tmp$ret$2 = 'Expected ' + expected_0 + ", but had '" + s + "' instead";
    this.b1d(tmp$ret$2, position);
  };
  protoOf(AbstractJsonLexer).d1e = function () {
    var source = this.s1i();
    var cpos = this.u19_1;
    $l$loop_0: while (true) {
      cpos = this.t1i(cpos);
      if (cpos === -1)
        break $l$loop_0;
      var ch = charSequenceGet(source, cpos);
      if (ch === _Char___init__impl__6a9atx(32) || ch === _Char___init__impl__6a9atx(10) || ch === _Char___init__impl__6a9atx(13) || ch === _Char___init__impl__6a9atx(9)) {
        cpos = cpos + 1 | 0;
        continue $l$loop_0;
      }
      this.u19_1 = cpos;
      return charToTokenClass(ch);
    }
    this.u19_1 = cpos;
    return 10;
  };
  protoOf(AbstractJsonLexer).r1f = function (doConsume) {
    var current = this.v1i();
    current = this.t1i(current);
    var len = charSequenceLength(this.s1i()) - current | 0;
    if (len < 4 || current === -1)
      return false;
    var inductionVariable = 0;
    if (inductionVariable <= 3)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        if (!(charCodeAt('null', i) === charSequenceGet(this.s1i(), current + i | 0)))
          return false;
      }
       while (inductionVariable <= 3);
    if (len > 4 && charToTokenClass(charSequenceGet(this.s1i(), current + 4 | 0)) === 0)
      return false;
    if (doConsume) {
      this.u19_1 = current + 4 | 0;
    }
    return true;
  };
  protoOf(AbstractJsonLexer).c1g = function (doConsume, $super) {
    doConsume = doConsume === VOID ? true : doConsume;
    return $super === VOID ? this.r1f(doConsume) : $super.r1f.call(this, doConsume);
  };
  protoOf(AbstractJsonLexer).s1f = function (isLenient) {
    var token = this.d1e();
    var tmp;
    if (isLenient) {
      if (!(token === 1) && !(token === 0))
        return null;
      tmp = this.g1e();
    } else {
      if (!(token === 1))
        return null;
      tmp = this.f1e();
    }
    var string = tmp;
    this.w19_1 = string;
    return string;
  };
  protoOf(AbstractJsonLexer).y1i = function () {
    this.w19_1 = null;
  };
  protoOf(AbstractJsonLexer).z1i = function (startPos, endPos) {
    // Inline function 'kotlin.text.substring' call
    var this_0 = this.s1i();
    return toString_0(charSequenceSubSequence(this_0, startPos, endPos));
  };
  protoOf(AbstractJsonLexer).f1e = function () {
    if (!(this.w19_1 == null)) {
      return takePeeked(this);
    }
    return this.v1f();
  };
  protoOf(AbstractJsonLexer).consumeString2 = function (source, startPosition, current) {
    var currentPosition = current;
    var lastPosition = startPosition;
    var char = charSequenceGet(source, currentPosition);
    var usedAppend = false;
    while (!(char === _Char___init__impl__6a9atx(34))) {
      if (char === _Char___init__impl__6a9atx(92)) {
        usedAppend = true;
        currentPosition = this.t1i(appendEscape(this, lastPosition, currentPosition));
        if (currentPosition === -1) {
          this.b1d('Unexpected EOF', currentPosition);
        }
        lastPosition = currentPosition;
      } else {
        currentPosition = currentPosition + 1 | 0;
        if (currentPosition >= charSequenceLength(source)) {
          usedAppend = true;
          this.r1i(lastPosition, currentPosition);
          currentPosition = this.t1i(currentPosition);
          if (currentPosition === -1) {
            this.b1d('Unexpected EOF', currentPosition);
          }
          lastPosition = currentPosition;
        }
      }
      char = charSequenceGet(source, currentPosition);
    }
    var tmp;
    if (!usedAppend) {
      tmp = this.z1i(lastPosition, currentPosition);
    } else {
      tmp = decodedString(this, lastPosition, currentPosition);
    }
    var string = tmp;
    this.u19_1 = currentPosition + 1 | 0;
    return string;
  };
  protoOf(AbstractJsonLexer).w1f = function () {
    var result = this.g1e();
    if (result === 'null' && wasUnquotedString(this)) {
      this.b1d("Unexpected 'null' value instead of string literal");
    }
    return result;
  };
  protoOf(AbstractJsonLexer).g1e = function () {
    if (!(this.w19_1 == null)) {
      return takePeeked(this);
    }
    var current = this.v1i();
    if (current >= charSequenceLength(this.s1i()) || current === -1) {
      this.b1d('EOF', current);
    }
    var token = charToTokenClass(charSequenceGet(this.s1i(), current));
    if (token === 1) {
      return this.f1e();
    }
    if (!(token === 0)) {
      this.b1d('Expected beginning of the string, but got ' + toString_1(charSequenceGet(this.s1i(), current)));
    }
    var usedAppend = false;
    while (charToTokenClass(charSequenceGet(this.s1i(), current)) === 0) {
      current = current + 1 | 0;
      if (current >= charSequenceLength(this.s1i())) {
        usedAppend = true;
        this.r1i(this.u19_1, current);
        var eof = this.t1i(current);
        if (eof === -1) {
          this.u19_1 = current;
          return decodedString(this, 0, 0);
        } else {
          current = eof;
        }
      }
    }
    var tmp;
    if (!usedAppend) {
      tmp = this.z1i(this.u19_1, current);
    } else {
      tmp = decodedString(this, this.u19_1, current);
    }
    var result = tmp;
    this.u19_1 = current;
    return result;
  };
  protoOf(AbstractJsonLexer).r1i = function (fromIndex, toIndex) {
    this.x19_1.q9(this.s1i(), fromIndex, toIndex);
  };
  protoOf(AbstractJsonLexer).u1f = function (allowLenientStrings) {
    // Inline function 'kotlin.collections.mutableListOf' call
    var tokenStack = ArrayList_init_$Create$();
    var lastToken = this.d1e();
    if (!(lastToken === 8) && !(lastToken === 6)) {
      this.g1e();
      return Unit_instance;
    }
    $l$loop: while (true) {
      lastToken = this.d1e();
      if (lastToken === 1) {
        if (allowLenientStrings)
          this.g1e();
        else
          this.v1f();
        continue $l$loop;
      }
      var tmp0_subject = lastToken;
      if (tmp0_subject === 8 || tmp0_subject === 6) {
        tokenStack.f(lastToken);
      } else if (tmp0_subject === 9) {
        if (!(last(tokenStack) === 8))
          throw JsonDecodingException_0(this.u19_1, 'found ] instead of } at path: ' + this.v19_1.toString(), this.s1i());
        removeLast(tokenStack);
      } else if (tmp0_subject === 7) {
        if (!(last(tokenStack) === 6))
          throw JsonDecodingException_0(this.u19_1, 'found } instead of ] at path: ' + this.v19_1.toString(), this.s1i());
        removeLast(tokenStack);
      } else if (tmp0_subject === 10) {
        this.b1d('Unexpected end of input due to malformed JSON during ignoring unknown keys');
      }
      this.i1e();
      if (tokenStack.k() === 0)
        return Unit_instance;
    }
  };
  protoOf(AbstractJsonLexer).toString = function () {
    return "JsonReader(source='" + toString_0(this.s1i()) + "', currentPosition=" + this.u19_1 + ')';
  };
  protoOf(AbstractJsonLexer).t1f = function (key) {
    var processed = this.z1i(0, this.u19_1);
    var lastIndexOf_0 = lastIndexOf(processed, key);
    throw new JsonDecodingException("Encountered an unknown key '" + key + "' at offset " + lastIndexOf_0 + ' at path: ' + this.v19_1.o1d() + "\nUse 'ignoreUnknownKeys = true' in 'Json {}' builder or '@JsonIgnoreUnknownKeys' annotation to ignore unknown keys.\n" + ('JSON input: ' + toString_0(minify(this.s1i(), lastIndexOf_0))));
  };
  protoOf(AbstractJsonLexer).a1d = function (message, position, hint) {
    var tmp;
    // Inline function 'kotlin.text.isEmpty' call
    if (charSequenceLength(hint) === 0) {
      tmp = '';
    } else {
      tmp = '\n' + hint;
    }
    var hintMessage = tmp;
    throw JsonDecodingException_0(position, message + ' at path: ' + this.v19_1.o1d() + hintMessage, this.s1i());
  };
  protoOf(AbstractJsonLexer).b1d = function (message, position, hint, $super) {
    position = position === VOID ? this.u19_1 : position;
    hint = hint === VOID ? '' : hint;
    return $super === VOID ? this.a1d(message, position, hint) : $super.a1d.call(this, message, position, hint);
  };
  protoOf(AbstractJsonLexer).e1g = function () {
    var current = this.v1i();
    current = this.t1i(current);
    if (current >= charSequenceLength(this.s1i()) || current === -1) {
      this.b1d('EOF');
    }
    var tmp;
    if (charSequenceGet(this.s1i(), current) === _Char___init__impl__6a9atx(34)) {
      current = current + 1 | 0;
      if (current === charSequenceLength(this.s1i())) {
        this.b1d('EOF');
      }
      tmp = true;
    } else {
      tmp = false;
    }
    var hasQuotation = tmp;
    var accumulator = new Long(0, 0);
    var exponentAccumulator = new Long(0, 0);
    var isNegative = false;
    var isExponentPositive = false;
    var hasExponent = false;
    var start = current;
    $l$loop_4: while (!(current === charSequenceLength(this.s1i()))) {
      var ch = charSequenceGet(this.s1i(), current);
      if ((ch === _Char___init__impl__6a9atx(101) || ch === _Char___init__impl__6a9atx(69)) && !hasExponent) {
        if (current === start) {
          this.b1d('Unexpected symbol ' + toString_1(ch) + ' in numeric literal');
        }
        isExponentPositive = true;
        hasExponent = true;
        current = current + 1 | 0;
        continue $l$loop_4;
      }
      if (ch === _Char___init__impl__6a9atx(45) && hasExponent) {
        if (current === start) {
          this.b1d("Unexpected symbol '-' in numeric literal");
        }
        isExponentPositive = false;
        current = current + 1 | 0;
        continue $l$loop_4;
      }
      if (ch === _Char___init__impl__6a9atx(43) && hasExponent) {
        if (current === start) {
          this.b1d("Unexpected symbol '+' in numeric literal");
        }
        isExponentPositive = true;
        current = current + 1 | 0;
        continue $l$loop_4;
      }
      if (ch === _Char___init__impl__6a9atx(45)) {
        if (!(current === start)) {
          this.b1d("Unexpected symbol '-' in numeric literal");
        }
        isNegative = true;
        current = current + 1 | 0;
        continue $l$loop_4;
      }
      var token = charToTokenClass(ch);
      if (!(token === 0))
        break $l$loop_4;
      current = current + 1 | 0;
      var digit = Char__minus_impl_a2frrh(ch, _Char___init__impl__6a9atx(48));
      if (!(0 <= digit ? digit <= 9 : false)) {
        this.b1d("Unexpected symbol '" + toString_1(ch) + "' in numeric literal");
      }
      if (hasExponent) {
        // Inline function 'kotlin.Long.times' call
        var this_0 = exponentAccumulator;
        // Inline function 'kotlin.Long.plus' call
        var this_1 = multiply(this_0, fromInt(10));
        exponentAccumulator = add(this_1, fromInt(digit));
        continue $l$loop_4;
      }
      // Inline function 'kotlin.Long.times' call
      var this_2 = accumulator;
      // Inline function 'kotlin.Long.minus' call
      var this_3 = multiply(this_2, fromInt(10));
      accumulator = subtract(this_3, fromInt(digit));
      if (compare(accumulator, new Long(0, 0)) > 0) {
        this.b1d('Numeric value overflow');
      }
    }
    var hasChars = !(current === start);
    if (start === current || (isNegative && start === (current - 1 | 0))) {
      this.b1d('Expected numeric literal');
    }
    if (hasQuotation) {
      if (!hasChars) {
        this.b1d('EOF');
      }
      if (!(charSequenceGet(this.s1i(), current) === _Char___init__impl__6a9atx(34))) {
        this.b1d('Expected closing quotation mark');
      }
      current = current + 1 | 0;
    }
    this.u19_1 = current;
    if (hasExponent) {
      var doubleAccumulator = toNumber(accumulator) * consumeNumericLiteral$calculateExponent(exponentAccumulator, isExponentPositive);
      if (doubleAccumulator > toNumber(new Long(-1, 2147483647)) || doubleAccumulator < toNumber(new Long(0, -2147483648))) {
        this.b1d('Numeric value overflow');
      }
      // Inline function 'kotlin.math.floor' call
      if (!(Math.floor(doubleAccumulator) === doubleAccumulator)) {
        this.b1d("Can't convert " + doubleAccumulator + ' to Long');
      }
      accumulator = numberToLong(doubleAccumulator);
    }
    var tmp_0;
    if (isNegative) {
      tmp_0 = accumulator;
    } else if (!equalsLong(accumulator, new Long(0, -2147483648))) {
      tmp_0 = negate(accumulator);
    } else {
      this.b1d('Numeric value overflow');
    }
    return tmp_0;
  };
  protoOf(AbstractJsonLexer).z1a = function () {
    var result = this.e1g();
    var next = this.i1e();
    if (!(next === 10)) {
      // Inline function 'kotlinx.serialization.json.internal.AbstractJsonLexer.fail' call
      var expected = tokenDescription(10);
      var position = true ? this.u19_1 - 1 | 0 : this.u19_1;
      var s = this.u19_1 === charSequenceLength(this.s1i()) || position < 0 ? 'EOF' : toString_1(charSequenceGet(this.s1i(), position));
      var tmp$ret$0 = "Expected input to contain a single valid number, but got '" + s + "' after it";
      this.b1d(tmp$ret$0, position);
    }
    return result;
  };
  protoOf(AbstractJsonLexer).d1g = function () {
    var current = this.v1i();
    if (current === charSequenceLength(this.s1i())) {
      this.b1d('EOF');
    }
    var tmp;
    if (charSequenceGet(this.s1i(), current) === _Char___init__impl__6a9atx(34)) {
      current = current + 1 | 0;
      tmp = true;
    } else {
      tmp = false;
    }
    var hasQuotation = tmp;
    var result = consumeBoolean2(this, current);
    if (hasQuotation) {
      if (this.u19_1 === charSequenceLength(this.s1i())) {
        this.b1d('EOF');
      }
      if (!(charSequenceGet(this.s1i(), this.u19_1) === _Char___init__impl__6a9atx(34))) {
        this.b1d('Expected closing quotation mark');
      }
      this.u19_1 = this.u19_1 + 1 | 0;
    }
    return result;
  };
  function charToTokenClass(c) {
    var tmp;
    // Inline function 'kotlin.code' call
    if (Char__toInt_impl_vasixd(c) < 126) {
      var tmp_0 = CharMappings_getInstance().b1j_1;
      // Inline function 'kotlin.code' call
      tmp = tmp_0[Char__toInt_impl_vasixd(c)];
    } else {
      tmp = 0;
    }
    return tmp;
  }
  function tokenDescription(token) {
    return token === 1 ? "quotation mark '\"'" : token === 2 ? "string escape sequence '\\'" : token === 4 ? "comma ','" : token === 5 ? "colon ':'" : token === 6 ? "start of the object '{'" : token === 7 ? "end of the object '}'" : token === 8 ? "start of the array '['" : token === 9 ? "end of the array ']'" : token === 10 ? 'end of the input' : token === 127 ? 'invalid token' : 'valid token';
  }
  function escapeToChar(c) {
    return c < 117 ? CharMappings_getInstance().a1j_1[c] : _Char___init__impl__6a9atx(0);
  }
  function initEscape($this) {
    var inductionVariable = 0;
    if (inductionVariable <= 31)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        initC2ESC($this, i, _Char___init__impl__6a9atx(117));
      }
       while (inductionVariable <= 31);
    initC2ESC($this, 8, _Char___init__impl__6a9atx(98));
    initC2ESC($this, 9, _Char___init__impl__6a9atx(116));
    initC2ESC($this, 10, _Char___init__impl__6a9atx(110));
    initC2ESC($this, 12, _Char___init__impl__6a9atx(102));
    initC2ESC($this, 13, _Char___init__impl__6a9atx(114));
    initC2ESC_0($this, _Char___init__impl__6a9atx(47), _Char___init__impl__6a9atx(47));
    initC2ESC_0($this, _Char___init__impl__6a9atx(34), _Char___init__impl__6a9atx(34));
    initC2ESC_0($this, _Char___init__impl__6a9atx(92), _Char___init__impl__6a9atx(92));
  }
  function initCharToToken($this) {
    var inductionVariable = 0;
    if (inductionVariable <= 32)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        initC2TC($this, i, 127);
      }
       while (inductionVariable <= 32);
    initC2TC($this, 9, 3);
    initC2TC($this, 10, 3);
    initC2TC($this, 13, 3);
    initC2TC($this, 32, 3);
    initC2TC_0($this, _Char___init__impl__6a9atx(44), 4);
    initC2TC_0($this, _Char___init__impl__6a9atx(58), 5);
    initC2TC_0($this, _Char___init__impl__6a9atx(123), 6);
    initC2TC_0($this, _Char___init__impl__6a9atx(125), 7);
    initC2TC_0($this, _Char___init__impl__6a9atx(91), 8);
    initC2TC_0($this, _Char___init__impl__6a9atx(93), 9);
    initC2TC_0($this, _Char___init__impl__6a9atx(34), 1);
    initC2TC_0($this, _Char___init__impl__6a9atx(92), 2);
  }
  function initC2ESC($this, c, esc) {
    if (!(esc === _Char___init__impl__6a9atx(117))) {
      // Inline function 'kotlin.code' call
      var tmp$ret$0 = Char__toInt_impl_vasixd(esc);
      $this.a1j_1[tmp$ret$0] = numberToChar(c);
    }
  }
  function initC2ESC_0($this, c, esc) {
    // Inline function 'kotlin.code' call
    var tmp$ret$0 = Char__toInt_impl_vasixd(c);
    return initC2ESC($this, tmp$ret$0, esc);
  }
  function initC2TC($this, c, cl) {
    $this.b1j_1[c] = cl;
  }
  function initC2TC_0($this, c, cl) {
    // Inline function 'kotlin.code' call
    var tmp$ret$0 = Char__toInt_impl_vasixd(c);
    return initC2TC($this, tmp$ret$0, cl);
  }
  function CharMappings() {
    CharMappings_instance = this;
    this.a1j_1 = charArray(117);
    this.b1j_1 = new Int8Array(126);
    initEscape(this);
    initCharToToken(this);
  }
  var CharMappings_instance;
  function CharMappings_getInstance() {
    if (CharMappings_instance == null)
      new CharMappings();
    return CharMappings_instance;
  }
  function StringJsonLexerWithComments(source) {
    StringJsonLexer.call(this, source);
  }
  protoOf(StringJsonLexerWithComments).i1e = function () {
    var source = this.s1i();
    var cpos = this.v1i();
    if (cpos >= source.length || cpos === -1)
      return 10;
    this.u19_1 = cpos + 1 | 0;
    return charToTokenClass(charCodeAt(source, cpos));
  };
  protoOf(StringJsonLexerWithComments).e1e = function () {
    var current = this.v1i();
    if (current >= this.s1i().length || current === -1)
      return false;
    return this.w1i(charCodeAt(this.s1i(), current));
  };
  protoOf(StringJsonLexerWithComments).p1f = function (expected) {
    var source = this.s1i();
    var current = this.v1i();
    if (current >= source.length || current === -1) {
      this.u19_1 = -1;
      this.x1i(expected);
    }
    var c = charCodeAt(source, current);
    this.u19_1 = current + 1 | 0;
    if (c === expected)
      return Unit_instance;
    else {
      this.x1i(expected);
    }
  };
  protoOf(StringJsonLexerWithComments).d1e = function () {
    var source = this.s1i();
    var cpos = this.v1i();
    if (cpos >= source.length || cpos === -1)
      return 10;
    this.u19_1 = cpos;
    return charToTokenClass(charCodeAt(source, cpos));
  };
  protoOf(StringJsonLexerWithComments).v1i = function () {
    var current = this.u19_1;
    if (current === -1)
      return current;
    var source = this.s1i();
    $l$loop_1: while (current < source.length) {
      var c = charCodeAt(source, current);
      // Inline function 'kotlinx.serialization.json.internal.AbstractJsonLexer.isWs' call
      if (c === _Char___init__impl__6a9atx(32) || c === _Char___init__impl__6a9atx(10) || c === _Char___init__impl__6a9atx(13) || c === _Char___init__impl__6a9atx(9)) {
        current = current + 1 | 0;
        continue $l$loop_1;
      }
      if (c === _Char___init__impl__6a9atx(47) && (current + 1 | 0) < source.length) {
        var tmp0_subject = charCodeAt(source, current + 1 | 0);
        if (tmp0_subject === _Char___init__impl__6a9atx(47)) {
          current = indexOf_0(source, _Char___init__impl__6a9atx(10), current + 2 | 0);
          if (current === -1) {
            current = source.length;
          } else {
            current = current + 1 | 0;
          }
          continue $l$loop_1;
        } else if (tmp0_subject === _Char___init__impl__6a9atx(42)) {
          current = indexOf(source, '*/', current + 2 | 0);
          if (current === -1) {
            this.u19_1 = source.length;
            this.b1d('Expected end of the block comment: "*/", but had EOF instead');
          } else {
            current = current + 2 | 0;
          }
          continue $l$loop_1;
        }
      }
      break $l$loop_1;
    }
    this.u19_1 = current;
    return current;
  };
  function StringJsonLexer(source) {
    AbstractJsonLexer.call(this);
    this.l1j_1 = source;
  }
  protoOf(StringJsonLexer).s1i = function () {
    return this.l1j_1;
  };
  protoOf(StringJsonLexer).t1i = function (position) {
    return position < this.s1i().length ? position : -1;
  };
  protoOf(StringJsonLexer).i1e = function () {
    var source = this.s1i();
    var cpos = this.u19_1;
    $l$loop: while (!(cpos === -1) && cpos < source.length) {
      var _unary__edvuaz = cpos;
      cpos = _unary__edvuaz + 1 | 0;
      var c = charCodeAt(source, _unary__edvuaz);
      // Inline function 'kotlinx.serialization.json.internal.AbstractJsonLexer.isWs' call
      if (c === _Char___init__impl__6a9atx(32) || c === _Char___init__impl__6a9atx(10) || c === _Char___init__impl__6a9atx(13) || c === _Char___init__impl__6a9atx(9))
        continue $l$loop;
      this.u19_1 = cpos;
      return charToTokenClass(c);
    }
    this.u19_1 = source.length;
    return 10;
  };
  protoOf(StringJsonLexer).e1e = function () {
    var current = this.u19_1;
    if (current === -1)
      return false;
    var source = this.s1i();
    $l$loop: while (current < source.length) {
      var c = charCodeAt(source, current);
      // Inline function 'kotlinx.serialization.json.internal.AbstractJsonLexer.isWs' call
      if (c === _Char___init__impl__6a9atx(32) || c === _Char___init__impl__6a9atx(10) || c === _Char___init__impl__6a9atx(13) || c === _Char___init__impl__6a9atx(9)) {
        current = current + 1 | 0;
        continue $l$loop;
      }
      this.u19_1 = current;
      return this.w1i(c);
    }
    this.u19_1 = current;
    return false;
  };
  protoOf(StringJsonLexer).v1i = function () {
    var current = this.u19_1;
    if (current === -1)
      return current;
    var source = this.s1i();
    $l$loop: while (current < source.length) {
      var c = charCodeAt(source, current);
      // Inline function 'kotlinx.serialization.json.internal.AbstractJsonLexer.isWs' call
      if (c === _Char___init__impl__6a9atx(32) || c === _Char___init__impl__6a9atx(10) || c === _Char___init__impl__6a9atx(13) || c === _Char___init__impl__6a9atx(9)) {
        current = current + 1 | 0;
      } else {
        break $l$loop;
      }
    }
    this.u19_1 = current;
    return current;
  };
  protoOf(StringJsonLexer).p1f = function (expected) {
    if (this.u19_1 === -1) {
      this.x1i(expected);
    }
    var source = this.s1i();
    var cpos = this.u19_1;
    $l$loop: while (cpos < source.length) {
      var _unary__edvuaz = cpos;
      cpos = _unary__edvuaz + 1 | 0;
      var c = charCodeAt(source, _unary__edvuaz);
      // Inline function 'kotlinx.serialization.json.internal.AbstractJsonLexer.isWs' call
      if (c === _Char___init__impl__6a9atx(32) || c === _Char___init__impl__6a9atx(10) || c === _Char___init__impl__6a9atx(13) || c === _Char___init__impl__6a9atx(9))
        continue $l$loop;
      this.u19_1 = cpos;
      if (c === expected)
        return Unit_instance;
      this.x1i(expected);
    }
    this.u19_1 = -1;
    this.x1i(expected);
  };
  protoOf(StringJsonLexer).v1f = function () {
    this.p1f(_Char___init__impl__6a9atx(34));
    var current = this.u19_1;
    var closingQuote = indexOf_0(this.s1i(), _Char___init__impl__6a9atx(34), current);
    if (closingQuote === -1) {
      this.g1e();
      // Inline function 'kotlinx.serialization.json.internal.AbstractJsonLexer.fail' call
      var expected = tokenDescription(1);
      var position = false ? this.u19_1 - 1 | 0 : this.u19_1;
      var s = this.u19_1 === charSequenceLength(this.s1i()) || position < 0 ? 'EOF' : toString_1(charSequenceGet(this.s1i(), position));
      var tmp$ret$0 = 'Expected ' + expected + ", but had '" + s + "' instead";
      this.b1d(tmp$ret$0, position);
    }
    var inductionVariable = current;
    if (inductionVariable < closingQuote)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        if (charCodeAt(this.s1i(), i) === _Char___init__impl__6a9atx(92)) {
          return this.consumeString2(this.s1i(), this.u19_1, i);
        }
      }
       while (inductionVariable < closingQuote);
    this.u19_1 = closingQuote + 1 | 0;
    return substring(this.s1i(), current, closingQuote);
  };
  protoOf(StringJsonLexer).x1f = function (keyToMatch, isLenient) {
    var positionSnapshot = this.u19_1;
    try {
      if (!(this.i1e() === 6))
        return null;
      var firstKey = this.s1f(isLenient);
      if (!(firstKey === keyToMatch))
        return null;
      this.y1i();
      if (!(this.i1e() === 5))
        return null;
      return this.s1f(isLenient);
    }finally {
      this.u19_1 = positionSnapshot;
      this.y1i();
    }
  };
  function StringJsonLexer_0(json, source) {
    return !json.f19_1.o1a_1 ? new StringJsonLexer(source) : new StringJsonLexerWithComments(source);
  }
  function get_schemaCache(_this__u8e3s4) {
    return _this__u8e3s4.h19_1;
  }
  function JsonToStringWriter() {
    this.k19_1 = StringBuilder_init_$Create$_0(128);
  }
  protoOf(JsonToStringWriter).f1c = function (value) {
    this.k19_1.u9(value);
  };
  protoOf(JsonToStringWriter).z1b = function (char) {
    this.k19_1.y6(char);
  };
  protoOf(JsonToStringWriter).b1c = function (text) {
    this.k19_1.x6(text);
  };
  protoOf(JsonToStringWriter).l1c = function (text) {
    printQuoted(this.k19_1, text);
  };
  protoOf(JsonToStringWriter).l19 = function () {
    this.k19_1.x9();
  };
  protoOf(JsonToStringWriter).toString = function () {
    return this.k19_1.toString();
  };
  function createMapForCache(initialCapacity) {
    return HashMap_init_$Create$(initialCapacity);
  }
  //region block: post-declaration
  protoOf(defer$1).yh = get_isNullable;
  protoOf(defer$1).ei = get_isInline;
  protoOf(defer$1).gi = get_annotations;
  //endregion
  //region block: init
  Companion_instance = new Companion();
  Companion_instance_0 = new Companion_0();
  Companion_instance_1 = new Companion_1();
  Companion_instance_2 = new Companion_2();
  Tombstone_instance = new Tombstone();
  //endregion
  //region block: exports
  _.$_$ = _.$_$ || {};
  _.$_$.a = Default_getInstance;
  //endregion
  return _;
}));

//# sourceMappingURL=kotlinx-serialization-kotlinx-serialization-json.js.map
