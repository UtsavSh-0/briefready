(function (factory) {
  if (typeof define === 'function' && define.amd)
    define(['exports', './kotlin-kotlin-stdlib.js'], factory);
  else if (typeof exports === 'object')
    factory(module.exports, require('./kotlin-kotlin-stdlib.js'));
  else {
    if (typeof globalThis['kotlin-kotlin-stdlib'] === 'undefined') {
      throw new Error("Error loading module 'kotlinx-serialization-kotlinx-serialization-core'. Its dependency 'kotlin-kotlin-stdlib' was not found. Please, check whether 'kotlin-kotlin-stdlib' is loaded prior to 'kotlinx-serialization-kotlinx-serialization-core'.");
    }
    globalThis['kotlinx-serialization-kotlinx-serialization-core'] = factory(typeof globalThis['kotlinx-serialization-kotlinx-serialization-core'] === 'undefined' ? {} : globalThis['kotlinx-serialization-kotlinx-serialization-core'], globalThis['kotlin-kotlin-stdlib']);
  }
}(function (_, kotlin_kotlin) {
  'use strict';
  //region block: imports
  var imul = Math.imul;
  var protoOf = kotlin_kotlin.$_$.y7;
  var initMetadataForInterface = kotlin_kotlin.$_$.f7;
  var VOID = kotlin_kotlin.$_$.b;
  var StringCompanionObject_instance = kotlin_kotlin.$_$.b3;
  var Unit_instance = kotlin_kotlin.$_$.n3;
  var emptyList = kotlin_kotlin.$_$.t4;
  var LazyThreadSafetyMode_PUBLICATION_getInstance = kotlin_kotlin.$_$.d;
  var lazy = kotlin_kotlin.$_$.sa;
  var KProperty1 = kotlin_kotlin.$_$.l8;
  var getPropertyCallableRef = kotlin_kotlin.$_$.z6;
  var toString = kotlin_kotlin.$_$.a8;
  var initMetadataForClass = kotlin_kotlin.$_$.c7;
  var getKClassFromExpression = kotlin_kotlin.$_$.i8;
  var IllegalArgumentException_init_$Init$ = kotlin_kotlin.$_$.w;
  var objectCreate = kotlin_kotlin.$_$.x7;
  var captureStack = kotlin_kotlin.$_$.r6;
  var IllegalArgumentException_init_$Init$_0 = kotlin_kotlin.$_$.x;
  var IllegalArgumentException_init_$Init$_1 = kotlin_kotlin.$_$.z;
  var IllegalArgumentException = kotlin_kotlin.$_$.v9;
  var collectionSizeOrDefault = kotlin_kotlin.$_$.f4;
  var ArrayList_init_$Create$ = kotlin_kotlin.$_$.e;
  var THROW_CCE = kotlin_kotlin.$_$.z9;
  var KClass = kotlin_kotlin.$_$.k8;
  var isInterface = kotlin_kotlin.$_$.q7;
  var Triple = kotlin_kotlin.$_$.ba;
  var getKClass = kotlin_kotlin.$_$.j8;
  var Pair = kotlin_kotlin.$_$.x9;
  var Entry = kotlin_kotlin.$_$.v3;
  var KtMap = kotlin_kotlin.$_$.w3;
  var KtMutableMap = kotlin_kotlin.$_$.y3;
  var LinkedHashMap = kotlin_kotlin.$_$.s3;
  var HashMap = kotlin_kotlin.$_$.q3;
  var KtSet = kotlin_kotlin.$_$.a4;
  var KtMutableSet = kotlin_kotlin.$_$.z3;
  var LinkedHashSet = kotlin_kotlin.$_$.t3;
  var HashSet = kotlin_kotlin.$_$.r3;
  var Collection = kotlin_kotlin.$_$.p3;
  var KtList = kotlin_kotlin.$_$.u3;
  var KtMutableList = kotlin_kotlin.$_$.x3;
  var ArrayList = kotlin_kotlin.$_$.o3;
  var copyToArray = kotlin_kotlin.$_$.s4;
  var _Result___get_value__impl__bjfvqg = kotlin_kotlin.$_$.k1;
  var _Result___get_isFailure__impl__jpiriv = kotlin_kotlin.$_$.j1;
  var Result = kotlin_kotlin.$_$.y9;
  var ensureNotNull = kotlin_kotlin.$_$.oa;
  var equals = kotlin_kotlin.$_$.x6;
  var getStringHashCode = kotlin_kotlin.$_$.a7;
  var isBlank = kotlin_kotlin.$_$.r8;
  var IllegalArgumentException_init_$Create$ = kotlin_kotlin.$_$.y;
  var toList = kotlin_kotlin.$_$.t5;
  var ArrayList_init_$Create$_0 = kotlin_kotlin.$_$.f;
  var HashSet_init_$Create$ = kotlin_kotlin.$_$.l;
  var toHashSet = kotlin_kotlin.$_$.r5;
  var toBooleanArray = kotlin_kotlin.$_$.q5;
  var withIndex = kotlin_kotlin.$_$.v5;
  var to = kotlin_kotlin.$_$.xa;
  var toMap = kotlin_kotlin.$_$.u5;
  var lazy_0 = kotlin_kotlin.$_$.ta;
  var contentEquals = kotlin_kotlin.$_$.g4;
  var initMetadataForObject = kotlin_kotlin.$_$.h7;
  var Long = kotlin_kotlin.$_$.w9;
  var Char = kotlin_kotlin.$_$.q9;
  var Duration__toIsoString_impl_9h6wsm = kotlin_kotlin.$_$.d1;
  var Duration = kotlin_kotlin.$_$.n9;
  var Companion_getInstance = kotlin_kotlin.$_$.d3;
  var Instant = kotlin_kotlin.$_$.o9;
  var Companion_getInstance_0 = kotlin_kotlin.$_$.e3;
  var Uuid = kotlin_kotlin.$_$.p9;
  var Companion_getInstance_1 = kotlin_kotlin.$_$.f3;
  var toIntOrNull = kotlin_kotlin.$_$.d9;
  var hashCode = kotlin_kotlin.$_$.b7;
  var IllegalStateException_init_$Create$ = kotlin_kotlin.$_$.a1;
  var ArrayList_init_$Create$_1 = kotlin_kotlin.$_$.g;
  var HashSet_init_$Create$_0 = kotlin_kotlin.$_$.m;
  var LinkedHashSet_init_$Create$ = kotlin_kotlin.$_$.q;
  var LinkedHashSet_init_$Create$_0 = kotlin_kotlin.$_$.r;
  var HashMap_init_$Create$ = kotlin_kotlin.$_$.i;
  var HashMap_init_$Create$_0 = kotlin_kotlin.$_$.j;
  var LinkedHashMap_init_$Create$ = kotlin_kotlin.$_$.o;
  var LinkedHashMap_init_$Create$_0 = kotlin_kotlin.$_$.p;
  var isArray = kotlin_kotlin.$_$.i7;
  var arrayIterator = kotlin_kotlin.$_$.p6;
  var asList = kotlin_kotlin.$_$.c4;
  var until = kotlin_kotlin.$_$.g8;
  var step = kotlin_kotlin.$_$.f8;
  var getValue = kotlin_kotlin.$_$.w4;
  var longArray = kotlin_kotlin.$_$.u7;
  var initMetadataForCompanion = kotlin_kotlin.$_$.d7;
  var get_lastIndex = kotlin_kotlin.$_$.b5;
  var shiftLeft = kotlin_kotlin.$_$.m6;
  var bitwiseOr = kotlin_kotlin.$_$.b6;
  var equalsLong = kotlin_kotlin.$_$.g6;
  var invert = kotlin_kotlin.$_$.i6;
  var countTrailingZeroBits = kotlin_kotlin.$_$.ma;
  var indexOf = kotlin_kotlin.$_$.x4;
  var contentToString = kotlin_kotlin.$_$.i4;
  var Enum = kotlin_kotlin.$_$.t9;
  var joinToString = kotlin_kotlin.$_$.a5;
  var HashSet_init_$Create$_1 = kotlin_kotlin.$_$.k;
  var toString_0 = kotlin_kotlin.$_$.wa;
  var KTypeParameter = kotlin_kotlin.$_$.m8;
  var booleanArray = kotlin_kotlin.$_$.q6;
  var emptyMap = kotlin_kotlin.$_$.u4;
  var contentHashCode = kotlin_kotlin.$_$.h4;
  var Companion_getInstance_2 = kotlin_kotlin.$_$.g3;
  var isCharArray = kotlin_kotlin.$_$.l7;
  var charArray = kotlin_kotlin.$_$.s6;
  var DoubleCompanionObject_instance = kotlin_kotlin.$_$.x2;
  var isDoubleArray = kotlin_kotlin.$_$.n7;
  var FloatCompanionObject_instance = kotlin_kotlin.$_$.y2;
  var isFloatArray = kotlin_kotlin.$_$.o7;
  var Companion_getInstance_3 = kotlin_kotlin.$_$.h3;
  var isLongArray = kotlin_kotlin.$_$.r7;
  var Companion_getInstance_4 = kotlin_kotlin.$_$.l3;
  var _ULongArray___get_size__impl__ju6dtr = kotlin_kotlin.$_$.k2;
  var ULongArray = kotlin_kotlin.$_$.ga;
  var _ULongArray___init__impl__twm1l3 = kotlin_kotlin.$_$.g2;
  var _ULong___init__impl__c78o9k = kotlin_kotlin.$_$.d2;
  var ULongArray__get_impl_pr71q9 = kotlin_kotlin.$_$.i2;
  var _ULong___get_data__impl__fggpzb = kotlin_kotlin.$_$.e2;
  var IntCompanionObject_instance = kotlin_kotlin.$_$.z2;
  var isIntArray = kotlin_kotlin.$_$.p7;
  var Companion_getInstance_5 = kotlin_kotlin.$_$.k3;
  var _UIntArray___get_size__impl__r6l8ci = kotlin_kotlin.$_$.b2;
  var UIntArray = kotlin_kotlin.$_$.ea;
  var _UIntArray___init__impl__ghjpc6 = kotlin_kotlin.$_$.x1;
  var _UInt___init__impl__l7qpdl = kotlin_kotlin.$_$.u1;
  var UIntArray__get_impl_gp5kza = kotlin_kotlin.$_$.z1;
  var _UInt___get_data__impl__f0vqqw = kotlin_kotlin.$_$.v1;
  var ShortCompanionObject_instance = kotlin_kotlin.$_$.a3;
  var isShortArray = kotlin_kotlin.$_$.s7;
  var Companion_getInstance_6 = kotlin_kotlin.$_$.m3;
  var _UShortArray___get_size__impl__jqto1b = kotlin_kotlin.$_$.t2;
  var UShortArray = kotlin_kotlin.$_$.ia;
  var _UShortArray___init__impl__9b26ef = kotlin_kotlin.$_$.p2;
  var _UShort___init__impl__jigrne = kotlin_kotlin.$_$.m2;
  var UShortArray__get_impl_fnbhmx = kotlin_kotlin.$_$.r2;
  var _UShort___get_data__impl__g0245 = kotlin_kotlin.$_$.n2;
  var ByteCompanionObject_instance = kotlin_kotlin.$_$.w2;
  var isByteArray = kotlin_kotlin.$_$.k7;
  var Companion_getInstance_7 = kotlin_kotlin.$_$.j3;
  var _UByteArray___get_size__impl__h6pkdv = kotlin_kotlin.$_$.s1;
  var UByteArray = kotlin_kotlin.$_$.ca;
  var _UByteArray___init__impl__ip4y9n = kotlin_kotlin.$_$.p1;
  var _UByte___init__impl__g9hnc4 = kotlin_kotlin.$_$.l1;
  var UByteArray__get_impl_t5f3hv = kotlin_kotlin.$_$.q1;
  var _UByte___get_data__impl__jof9qr = kotlin_kotlin.$_$.m1;
  var BooleanCompanionObject_instance = kotlin_kotlin.$_$.v2;
  var isBooleanArray = kotlin_kotlin.$_$.j7;
  var coerceAtLeast = kotlin_kotlin.$_$.c8;
  var copyOf = kotlin_kotlin.$_$.m4;
  var copyOf_0 = kotlin_kotlin.$_$.o4;
  var copyOf_1 = kotlin_kotlin.$_$.p4;
  var copyOf_2 = kotlin_kotlin.$_$.k4;
  var _ULongArray___get_storage__impl__28e64j = kotlin_kotlin.$_$.l2;
  var _ULongArray___init__impl__twm1l3_0 = kotlin_kotlin.$_$.h2;
  var ULongArray__set_impl_z19mvh = kotlin_kotlin.$_$.j2;
  var copyOf_3 = kotlin_kotlin.$_$.r4;
  var _UIntArray___get_storage__impl__92a0v0 = kotlin_kotlin.$_$.c2;
  var _UIntArray___init__impl__ghjpc6_0 = kotlin_kotlin.$_$.y1;
  var UIntArray__set_impl_7f2zu2 = kotlin_kotlin.$_$.a2;
  var copyOf_4 = kotlin_kotlin.$_$.j4;
  var _UShortArray___get_storage__impl__t2jpv5 = kotlin_kotlin.$_$.u2;
  var _UShortArray___init__impl__9b26ef_0 = kotlin_kotlin.$_$.q2;
  var UShortArray__set_impl_6d8whp = kotlin_kotlin.$_$.s2;
  var copyOf_5 = kotlin_kotlin.$_$.n4;
  var _UByteArray___get_storage__impl__d4kctt = kotlin_kotlin.$_$.t1;
  var _UByteArray___init__impl__ip4y9n_0 = kotlin_kotlin.$_$.o1;
  var UByteArray__set_impl_jvcicn = kotlin_kotlin.$_$.r1;
  var copyOf_6 = kotlin_kotlin.$_$.l4;
  var Unit = kotlin_kotlin.$_$.ka;
  var trimIndent = kotlin_kotlin.$_$.l9;
  var charSequenceLength = kotlin_kotlin.$_$.v6;
  var lastOrNull = kotlin_kotlin.$_$.d5;
  var get_lastIndex_0 = kotlin_kotlin.$_$.c5;
  var UInt = kotlin_kotlin.$_$.fa;
  var ULong = kotlin_kotlin.$_$.ha;
  var UByte = kotlin_kotlin.$_$.da;
  var UShort = kotlin_kotlin.$_$.ja;
  var get_indices = kotlin_kotlin.$_$.z4;
  var IndexOutOfBoundsException_init_$Create$ = kotlin_kotlin.$_$.b1;
  var get_indices_0 = kotlin_kotlin.$_$.y4;
  var PrimitiveClasses_getInstance = kotlin_kotlin.$_$.c3;
  var mapOf = kotlin_kotlin.$_$.h5;
  var get_js = kotlin_kotlin.$_$.t7;
  var findAssociatedObject = kotlin_kotlin.$_$.a;
  var Companion_instance = kotlin_kotlin.$_$.i3;
  var _Result___init__impl__xyqfz8 = kotlin_kotlin.$_$.i1;
  var createFailure = kotlin_kotlin.$_$.na;
  //endregion
  //region block: pre-declaration
  initMetadataForInterface(SerializationStrategy, 'SerializationStrategy');
  initMetadataForInterface(DeserializationStrategy, 'DeserializationStrategy');
  initMetadataForInterface(KSerializer, 'KSerializer', VOID, VOID, [SerializationStrategy, DeserializationStrategy]);
  initMetadataForClass(AbstractPolymorphicSerializer, 'AbstractPolymorphicSerializer', VOID, VOID, [KSerializer]);
  initMetadataForClass(PolymorphicSerializer, 'PolymorphicSerializer', VOID, AbstractPolymorphicSerializer);
  initMetadataForClass(SealedClassSerializer, 'SealedClassSerializer', VOID, AbstractPolymorphicSerializer);
  initMetadataForClass(SerializationException, 'SerializationException', SerializationException_init_$Create$, IllegalArgumentException);
  initMetadataForClass(UnknownFieldException, 'UnknownFieldException', VOID, SerializationException);
  initMetadataForClass(MissingFieldException, 'MissingFieldException', VOID, SerializationException);
  function get_isNullable() {
    return false;
  }
  function get_isInline() {
    return false;
  }
  function get_annotations() {
    return emptyList();
  }
  initMetadataForInterface(SerialDescriptor, 'SerialDescriptor');
  initMetadataForClass(ContextDescriptor, 'ContextDescriptor', VOID, VOID, [SerialDescriptor]);
  initMetadataForClass(elementDescriptors$1);
  initMetadataForClass(elementDescriptors$$inlined$Iterable$1);
  initMetadataForClass(elementNames$1);
  initMetadataForClass(elementNames$$inlined$Iterable$1);
  initMetadataForClass(ClassSerialDescriptorBuilder, 'ClassSerialDescriptorBuilder');
  initMetadataForInterface(CachedNames, 'CachedNames');
  initMetadataForClass(SerialDescriptorImpl, 'SerialDescriptorImpl', VOID, VOID, [SerialDescriptor, CachedNames]);
  initMetadataForClass(SerialKind, 'SerialKind');
  initMetadataForObject(ENUM, 'ENUM', VOID, SerialKind);
  initMetadataForObject(CONTEXTUAL, 'CONTEXTUAL', VOID, SerialKind);
  initMetadataForClass(StructureKind, 'StructureKind', VOID, SerialKind);
  initMetadataForObject(CLASS, 'CLASS', VOID, StructureKind);
  initMetadataForObject(LIST, 'LIST', VOID, StructureKind);
  initMetadataForObject(MAP, 'MAP', VOID, StructureKind);
  initMetadataForObject(OBJECT, 'OBJECT', VOID, StructureKind);
  initMetadataForClass(PrimitiveKind, 'PrimitiveKind', VOID, SerialKind);
  initMetadataForObject(BOOLEAN, 'BOOLEAN', VOID, PrimitiveKind);
  initMetadataForObject(BYTE, 'BYTE', VOID, PrimitiveKind);
  initMetadataForObject(CHAR, 'CHAR', VOID, PrimitiveKind);
  initMetadataForObject(SHORT, 'SHORT', VOID, PrimitiveKind);
  initMetadataForObject(INT, 'INT', VOID, PrimitiveKind);
  initMetadataForObject(LONG, 'LONG', VOID, PrimitiveKind);
  initMetadataForObject(FLOAT, 'FLOAT', VOID, PrimitiveKind);
  initMetadataForObject(DOUBLE, 'DOUBLE', VOID, PrimitiveKind);
  initMetadataForObject(STRING, 'STRING', VOID, PrimitiveKind);
  initMetadataForClass(PolymorphicKind, 'PolymorphicKind', VOID, SerialKind);
  initMetadataForObject(SEALED, 'SEALED', VOID, PolymorphicKind);
  initMetadataForObject(OPEN, 'OPEN', VOID, PolymorphicKind);
  function decodeSerializableValue(deserializer) {
    return deserializer.ah(this);
  }
  initMetadataForInterface(Decoder, 'Decoder');
  function decodeSequentially() {
    return false;
  }
  function decodeCollectionSize(descriptor) {
    return -1;
  }
  function decodeSerializableElement$default(descriptor, index, deserializer, previousValue, $super) {
    previousValue = previousValue === VOID ? null : previousValue;
    return $super === VOID ? this.lk(descriptor, index, deserializer, previousValue) : $super.lk.call(this, descriptor, index, deserializer, previousValue);
  }
  initMetadataForInterface(CompositeDecoder, 'CompositeDecoder');
  initMetadataForClass(AbstractDecoder, 'AbstractDecoder', VOID, VOID, [Decoder, CompositeDecoder]);
  function encodeNotNullMark() {
  }
  function beginCollection(descriptor, collectionSize) {
    return this.zj(descriptor);
  }
  function encodeSerializableValue(serializer, value) {
    serializer.zg(this, value);
  }
  initMetadataForInterface(Encoder, 'Encoder');
  function shouldEncodeElementDefault(descriptor, index) {
    return true;
  }
  initMetadataForInterface(CompositeEncoder, 'CompositeEncoder');
  initMetadataForClass(AbstractEncoder, 'AbstractEncoder', VOID, VOID, [Encoder, CompositeEncoder]);
  initMetadataForObject(NothingSerializer_0, 'NothingSerializer', VOID, VOID, [KSerializer]);
  initMetadataForObject(DurationSerializer, 'DurationSerializer', VOID, VOID, [KSerializer]);
  initMetadataForObject(InstantSerializer, 'InstantSerializer', VOID, VOID, [KSerializer]);
  initMetadataForObject(UuidSerializer, 'UuidSerializer', VOID, VOID, [KSerializer]);
  initMetadataForClass(ListLikeDescriptor, 'ListLikeDescriptor', VOID, VOID, [SerialDescriptor]);
  initMetadataForClass(ArrayListClassDesc, 'ArrayListClassDesc', VOID, ListLikeDescriptor);
  initMetadataForClass(HashSetClassDesc, 'HashSetClassDesc', VOID, ListLikeDescriptor);
  initMetadataForClass(LinkedHashSetClassDesc, 'LinkedHashSetClassDesc', VOID, ListLikeDescriptor);
  initMetadataForClass(MapLikeDescriptor, 'MapLikeDescriptor', VOID, VOID, [SerialDescriptor]);
  initMetadataForClass(HashMapClassDesc, 'HashMapClassDesc', VOID, MapLikeDescriptor);
  initMetadataForClass(LinkedHashMapClassDesc, 'LinkedHashMapClassDesc', VOID, MapLikeDescriptor);
  initMetadataForClass(ArrayClassDesc, 'ArrayClassDesc', VOID, ListLikeDescriptor);
  initMetadataForClass(PrimitiveArrayDescriptor, 'PrimitiveArrayDescriptor', VOID, ListLikeDescriptor);
  initMetadataForClass(AbstractCollectionSerializer, 'AbstractCollectionSerializer', VOID, VOID, [KSerializer]);
  initMetadataForClass(CollectionLikeSerializer, 'CollectionLikeSerializer', VOID, AbstractCollectionSerializer);
  initMetadataForClass(CollectionSerializer, 'CollectionSerializer', VOID, CollectionLikeSerializer);
  initMetadataForClass(ArrayListSerializer, 'ArrayListSerializer', VOID, CollectionSerializer);
  initMetadataForClass(HashSetSerializer, 'HashSetSerializer', VOID, CollectionSerializer);
  initMetadataForClass(LinkedHashSetSerializer, 'LinkedHashSetSerializer', VOID, CollectionSerializer);
  initMetadataForClass(MapLikeSerializer, 'MapLikeSerializer', VOID, AbstractCollectionSerializer);
  initMetadataForClass(HashMapSerializer, 'HashMapSerializer', VOID, MapLikeSerializer);
  initMetadataForClass(LinkedHashMapSerializer, 'LinkedHashMapSerializer', VOID, MapLikeSerializer);
  initMetadataForClass(ReferenceArraySerializer, 'ReferenceArraySerializer', VOID, CollectionLikeSerializer);
  initMetadataForClass(PrimitiveArraySerializer, 'PrimitiveArraySerializer', VOID, CollectionLikeSerializer);
  initMetadataForClass(PrimitiveArrayBuilder, 'PrimitiveArrayBuilder');
  initMetadataForCompanion(Companion);
  initMetadataForClass(ElementMarker, 'ElementMarker');
  initMetadataForClass(EnumSerializer, 'EnumSerializer', VOID, VOID, [KSerializer]);
  initMetadataForClass(PluginGeneratedSerialDescriptor, 'PluginGeneratedSerialDescriptor', VOID, VOID, [SerialDescriptor, CachedNames]);
  initMetadataForClass(EnumDescriptor, 'EnumDescriptor', VOID, PluginGeneratedSerialDescriptor);
  initMetadataForClass(InlineClassDescriptor, 'InlineClassDescriptor', VOID, PluginGeneratedSerialDescriptor);
  function typeParametersSerializers() {
    return get_EMPTY_SERIALIZER_ARRAY();
  }
  initMetadataForInterface(GeneratedSerializer, 'GeneratedSerializer', VOID, VOID, [KSerializer]);
  initMetadataForClass(InlinePrimitiveDescriptor$1, VOID, VOID, VOID, [GeneratedSerializer]);
  initMetadataForObject(NoOpEncoder, 'NoOpEncoder', VOID, AbstractEncoder);
  initMetadataForObject(NothingSerialDescriptor, 'NothingSerialDescriptor', VOID, VOID, [SerialDescriptor]);
  initMetadataForClass(NullableSerializer, 'NullableSerializer', VOID, VOID, [KSerializer]);
  initMetadataForClass(SerialDescriptorForNullable, 'SerialDescriptorForNullable', VOID, VOID, [SerialDescriptor, CachedNames]);
  initMetadataForClass(ObjectSerializer, 'ObjectSerializer', VOID, VOID, [KSerializer]);
  initMetadataForInterface(SerializerFactory, 'SerializerFactory');
  initMetadataForObject(CharArraySerializer_0, 'CharArraySerializer', VOID, PrimitiveArraySerializer, [KSerializer, PrimitiveArraySerializer]);
  initMetadataForObject(DoubleArraySerializer_0, 'DoubleArraySerializer', VOID, PrimitiveArraySerializer, [KSerializer, PrimitiveArraySerializer]);
  initMetadataForObject(FloatArraySerializer_0, 'FloatArraySerializer', VOID, PrimitiveArraySerializer, [KSerializer, PrimitiveArraySerializer]);
  initMetadataForObject(LongArraySerializer_0, 'LongArraySerializer', VOID, PrimitiveArraySerializer, [KSerializer, PrimitiveArraySerializer]);
  initMetadataForObject(ULongArraySerializer_0, 'ULongArraySerializer', VOID, PrimitiveArraySerializer, [KSerializer, PrimitiveArraySerializer]);
  initMetadataForObject(IntArraySerializer_0, 'IntArraySerializer', VOID, PrimitiveArraySerializer, [KSerializer, PrimitiveArraySerializer]);
  initMetadataForObject(UIntArraySerializer_0, 'UIntArraySerializer', VOID, PrimitiveArraySerializer, [KSerializer, PrimitiveArraySerializer]);
  initMetadataForObject(ShortArraySerializer_0, 'ShortArraySerializer', VOID, PrimitiveArraySerializer, [KSerializer, PrimitiveArraySerializer]);
  initMetadataForObject(UShortArraySerializer_0, 'UShortArraySerializer', VOID, PrimitiveArraySerializer, [KSerializer, PrimitiveArraySerializer]);
  initMetadataForObject(ByteArraySerializer_0, 'ByteArraySerializer', VOID, PrimitiveArraySerializer, [KSerializer, PrimitiveArraySerializer]);
  initMetadataForObject(UByteArraySerializer_0, 'UByteArraySerializer', VOID, PrimitiveArraySerializer, [KSerializer, PrimitiveArraySerializer]);
  initMetadataForObject(BooleanArraySerializer_0, 'BooleanArraySerializer', VOID, PrimitiveArraySerializer, [KSerializer, PrimitiveArraySerializer]);
  initMetadataForClass(CharArrayBuilder, 'CharArrayBuilder', VOID, PrimitiveArrayBuilder);
  initMetadataForClass(DoubleArrayBuilder, 'DoubleArrayBuilder', VOID, PrimitiveArrayBuilder);
  initMetadataForClass(FloatArrayBuilder, 'FloatArrayBuilder', VOID, PrimitiveArrayBuilder);
  initMetadataForClass(LongArrayBuilder, 'LongArrayBuilder', VOID, PrimitiveArrayBuilder);
  initMetadataForClass(ULongArrayBuilder, 'ULongArrayBuilder', VOID, PrimitiveArrayBuilder);
  initMetadataForClass(IntArrayBuilder, 'IntArrayBuilder', VOID, PrimitiveArrayBuilder);
  initMetadataForClass(UIntArrayBuilder, 'UIntArrayBuilder', VOID, PrimitiveArrayBuilder);
  initMetadataForClass(ShortArrayBuilder, 'ShortArrayBuilder', VOID, PrimitiveArrayBuilder);
  initMetadataForClass(UShortArrayBuilder, 'UShortArrayBuilder', VOID, PrimitiveArrayBuilder);
  initMetadataForClass(ByteArrayBuilder, 'ByteArrayBuilder', VOID, PrimitiveArrayBuilder);
  initMetadataForClass(UByteArrayBuilder, 'UByteArrayBuilder', VOID, PrimitiveArrayBuilder);
  initMetadataForClass(BooleanArrayBuilder, 'BooleanArrayBuilder', VOID, PrimitiveArrayBuilder);
  initMetadataForObject(StringSerializer, 'StringSerializer', VOID, VOID, [KSerializer]);
  initMetadataForClass(PrimitiveSerialDescriptor_0, 'PrimitiveSerialDescriptor', VOID, VOID, [SerialDescriptor]);
  initMetadataForObject(IntSerializer, 'IntSerializer', VOID, VOID, [KSerializer]);
  initMetadataForObject(LongSerializer, 'LongSerializer', VOID, VOID, [KSerializer]);
  initMetadataForObject(ByteSerializer, 'ByteSerializer', VOID, VOID, [KSerializer]);
  initMetadataForObject(ShortSerializer, 'ShortSerializer', VOID, VOID, [KSerializer]);
  initMetadataForObject(CharSerializer, 'CharSerializer', VOID, VOID, [KSerializer]);
  initMetadataForObject(DoubleSerializer, 'DoubleSerializer', VOID, VOID, [KSerializer]);
  initMetadataForObject(FloatSerializer, 'FloatSerializer', VOID, VOID, [KSerializer]);
  initMetadataForObject(BooleanSerializer, 'BooleanSerializer', VOID, VOID, [KSerializer]);
  initMetadataForObject(UnitSerializer, 'UnitSerializer', VOID, VOID, [KSerializer]);
  initMetadataForClass(TaggedDecoder, 'TaggedDecoder', VOID, VOID, [Decoder, CompositeDecoder]);
  initMetadataForClass(NamedValueDecoder, 'NamedValueDecoder', VOID, TaggedDecoder);
  initMetadataForClass(MapEntry, 'MapEntry', VOID, VOID, [Entry]);
  initMetadataForClass(KeyValueSerializer, 'KeyValueSerializer', VOID, VOID, [KSerializer]);
  initMetadataForClass(MapEntrySerializer_0, 'MapEntrySerializer', VOID, KeyValueSerializer);
  initMetadataForClass(PairSerializer_0, 'PairSerializer', VOID, KeyValueSerializer);
  initMetadataForClass(TripleSerializer_0, 'TripleSerializer', VOID, VOID, [KSerializer]);
  initMetadataForObject(UIntSerializer, 'UIntSerializer', VOID, VOID, [KSerializer]);
  initMetadataForObject(ULongSerializer, 'ULongSerializer', VOID, VOID, [KSerializer]);
  initMetadataForObject(UByteSerializer, 'UByteSerializer', VOID, VOID, [KSerializer]);
  initMetadataForObject(UShortSerializer, 'UShortSerializer', VOID, VOID, [KSerializer]);
  initMetadataForClass(SerializersModule, 'SerializersModule');
  initMetadataForClass(SerialModuleImpl, 'SerialModuleImpl', VOID, SerializersModule);
  initMetadataForClass(SerializableWith, 'SerializableWith', VOID, VOID, VOID, VOID, 0);
  initMetadataForClass(createCache$1);
  initMetadataForClass(createParametrizedCache$1);
  //endregion
  function KSerializer() {
  }
  function SerializationStrategy() {
  }
  function DeserializationStrategy() {
  }
  function PolymorphicSerializer$descriptor$delegate$lambda$lambda(this$0) {
    return function ($this$buildSerialDescriptor) {
      $this$buildSerialDescriptor.jh('type', serializer_0(StringCompanionObject_instance).yg());
      $this$buildSerialDescriptor.jh('value', buildSerialDescriptor('kotlinx.serialization.Polymorphic<' + this$0.kh_1.h8() + '>', CONTEXTUAL_getInstance(), []));
      $this$buildSerialDescriptor.dh_1 = this$0.lh_1;
      return Unit_instance;
    };
  }
  function PolymorphicSerializer$descriptor$delegate$lambda(this$0) {
    return function () {
      var tmp = OPEN_getInstance();
      return withContext(buildSerialDescriptor('kotlinx.serialization.Polymorphic', tmp, [], PolymorphicSerializer$descriptor$delegate$lambda$lambda(this$0)), this$0.kh_1);
    };
  }
  function PolymorphicSerializer$_get_descriptor_$ref_8tw9if() {
    return function (p0) {
      return p0.yg();
    };
  }
  function PolymorphicSerializer(baseClass) {
    AbstractPolymorphicSerializer.call(this);
    this.kh_1 = baseClass;
    this.lh_1 = emptyList();
    var tmp = this;
    var tmp_0 = LazyThreadSafetyMode_PUBLICATION_getInstance();
    tmp.mh_1 = lazy(tmp_0, PolymorphicSerializer$descriptor$delegate$lambda(this));
  }
  protoOf(PolymorphicSerializer).nh = function () {
    return this.kh_1;
  };
  protoOf(PolymorphicSerializer).yg = function () {
    var tmp0 = this.mh_1;
    var tmp = KProperty1;
    // Inline function 'kotlin.getValue' call
    getPropertyCallableRef('descriptor', 1, tmp, PolymorphicSerializer$_get_descriptor_$ref_8tw9if(), null);
    return tmp0.n1();
  };
  protoOf(PolymorphicSerializer).toString = function () {
    return 'kotlinx.serialization.PolymorphicSerializer(baseClass: ' + toString(this.kh_1) + ')';
  };
  function findPolymorphicSerializer(_this__u8e3s4, encoder, value) {
    var tmp0_elvis_lhs = _this__u8e3s4.qh(encoder, value);
    var tmp;
    if (tmp0_elvis_lhs == null) {
      throwSubtypeNotRegistered(getKClassFromExpression(value), _this__u8e3s4.nh());
    } else {
      tmp = tmp0_elvis_lhs;
    }
    return tmp;
  }
  function findPolymorphicSerializer_0(_this__u8e3s4, decoder, klassName) {
    var tmp0_elvis_lhs = _this__u8e3s4.ph(decoder, klassName);
    var tmp;
    if (tmp0_elvis_lhs == null) {
      throwSubtypeNotRegistered_0(klassName, _this__u8e3s4.nh());
    } else {
      tmp = tmp0_elvis_lhs;
    }
    return tmp;
  }
  function SealedClassSerializer$_get_descriptor_$ref_m511rz() {
    return function (p0) {
      return p0.yg();
    };
  }
  function SealedClassSerializer() {
  }
  protoOf(SealedClassSerializer).yg = function () {
    var tmp0 = this.rh_1;
    var tmp = KProperty1;
    // Inline function 'kotlin.getValue' call
    getPropertyCallableRef('descriptor', 1, tmp, SealedClassSerializer$_get_descriptor_$ref_m511rz(), null);
    return tmp0.n1();
  };
  function SerializationException_init_$Init$($this) {
    IllegalArgumentException_init_$Init$($this);
    SerializationException.call($this);
    return $this;
  }
  function SerializationException_init_$Create$() {
    var tmp = SerializationException_init_$Init$(objectCreate(protoOf(SerializationException)));
    captureStack(tmp, SerializationException_init_$Create$);
    return tmp;
  }
  function SerializationException_init_$Init$_0(message, $this) {
    IllegalArgumentException_init_$Init$_0(message, $this);
    SerializationException.call($this);
    return $this;
  }
  function SerializationException_init_$Create$_0(message) {
    var tmp = SerializationException_init_$Init$_0(message, objectCreate(protoOf(SerializationException)));
    captureStack(tmp, SerializationException_init_$Create$_0);
    return tmp;
  }
  function SerializationException_init_$Init$_1(message, cause, $this) {
    IllegalArgumentException_init_$Init$_1(message, cause, $this);
    SerializationException.call($this);
    return $this;
  }
  function SerializationException() {
    captureStack(this, SerializationException);
  }
  function UnknownFieldException_init_$Init$(index, $this) {
    UnknownFieldException.call($this, 'An unknown field for index ' + index);
    return $this;
  }
  function UnknownFieldException_init_$Create$(index) {
    var tmp = UnknownFieldException_init_$Init$(index, objectCreate(protoOf(UnknownFieldException)));
    captureStack(tmp, UnknownFieldException_init_$Create$);
    return tmp;
  }
  function UnknownFieldException(message) {
    SerializationException_init_$Init$_0(message, this);
    captureStack(this, UnknownFieldException);
  }
  function MissingFieldException_init_$Init$(missingFields, serialName, $this) {
    MissingFieldException.call($this, missingFields, missingFields.k() === 1 ? "Field '" + missingFields.l(0) + "' is required for type with serial name '" + serialName + "', but it was missing" : 'Fields ' + toString(missingFields) + " are required for type with serial name '" + serialName + "', but they were missing", null);
    return $this;
  }
  function MissingFieldException_init_$Create$(missingFields, serialName) {
    var tmp = MissingFieldException_init_$Init$(missingFields, serialName, objectCreate(protoOf(MissingFieldException)));
    captureStack(tmp, MissingFieldException_init_$Create$);
    return tmp;
  }
  function MissingFieldException(missingFields, message, cause) {
    SerializationException_init_$Init$_1(message, cause, this);
    captureStack(this, MissingFieldException);
    this.sh_1 = missingFields;
  }
  function serializerOrNull(_this__u8e3s4) {
    var tmp0_elvis_lhs = compiledSerializerImpl(_this__u8e3s4);
    return tmp0_elvis_lhs == null ? builtinSerializerOrNull(_this__u8e3s4) : tmp0_elvis_lhs;
  }
  function serializersForParameters(_this__u8e3s4, typeArguments, failOnMissingTypeArgSerializer) {
    var tmp;
    if (failOnMissingTypeArgSerializer) {
      // Inline function 'kotlin.collections.map' call
      // Inline function 'kotlin.collections.mapTo' call
      var destination = ArrayList_init_$Create$(collectionSizeOrDefault(typeArguments, 10));
      var _iterator__ex2g4s = typeArguments.h();
      while (_iterator__ex2g4s.i()) {
        var item = _iterator__ex2g4s.j();
        var tmp$ret$0 = serializer(_this__u8e3s4, item);
        destination.f(tmp$ret$0);
      }
      tmp = destination;
    } else {
      // Inline function 'kotlin.collections.map' call
      // Inline function 'kotlin.collections.mapTo' call
      var destination_0 = ArrayList_init_$Create$(collectionSizeOrDefault(typeArguments, 10));
      var _iterator__ex2g4s_0 = typeArguments.h();
      while (_iterator__ex2g4s_0.i()) {
        var item_0 = _iterator__ex2g4s_0.j();
        var tmp0_elvis_lhs = serializerOrNull_0(_this__u8e3s4, item_0);
        var tmp_0;
        if (tmp0_elvis_lhs == null) {
          return null;
        } else {
          tmp_0 = tmp0_elvis_lhs;
        }
        var tmp$ret$3 = tmp_0;
        destination_0.f(tmp$ret$3);
      }
      tmp = destination_0;
    }
    var serializers = tmp;
    return serializers;
  }
  function parametrizedSerializerOrNull(_this__u8e3s4, serializers, elementClassifierIfArray) {
    var tmp0_elvis_lhs = builtinParametrizedSerializer(_this__u8e3s4, serializers, elementClassifierIfArray);
    return tmp0_elvis_lhs == null ? compiledParametrizedSerializer(_this__u8e3s4, serializers) : tmp0_elvis_lhs;
  }
  function serializer(_this__u8e3s4, type) {
    var tmp0_elvis_lhs = serializerByKTypeImpl(_this__u8e3s4, type, true);
    var tmp;
    if (tmp0_elvis_lhs == null) {
      platformSpecificSerializerNotRegistered(kclass(type));
    } else {
      tmp = tmp0_elvis_lhs;
    }
    return tmp;
  }
  function serializerOrNull_0(_this__u8e3s4, type) {
    return serializerByKTypeImpl(_this__u8e3s4, type, false);
  }
  function builtinParametrizedSerializer(_this__u8e3s4, serializers, elementClassifierIfArray) {
    var tmp;
    if (_this__u8e3s4.equals(getKClass(Collection)) || _this__u8e3s4.equals(getKClass(KtList)) || (_this__u8e3s4.equals(getKClass(KtMutableList)) || _this__u8e3s4.equals(getKClass(ArrayList)))) {
      tmp = new ArrayListSerializer(serializers.l(0));
    } else if (_this__u8e3s4.equals(getKClass(HashSet))) {
      tmp = new HashSetSerializer(serializers.l(0));
    } else if (_this__u8e3s4.equals(getKClass(KtSet)) || (_this__u8e3s4.equals(getKClass(KtMutableSet)) || _this__u8e3s4.equals(getKClass(LinkedHashSet)))) {
      tmp = new LinkedHashSetSerializer(serializers.l(0));
    } else if (_this__u8e3s4.equals(getKClass(HashMap))) {
      tmp = new HashMapSerializer(serializers.l(0), serializers.l(1));
    } else if (_this__u8e3s4.equals(getKClass(KtMap)) || (_this__u8e3s4.equals(getKClass(KtMutableMap)) || _this__u8e3s4.equals(getKClass(LinkedHashMap)))) {
      tmp = new LinkedHashMapSerializer(serializers.l(0), serializers.l(1));
    } else if (_this__u8e3s4.equals(getKClass(Entry))) {
      tmp = MapEntrySerializer(serializers.l(0), serializers.l(1));
    } else if (_this__u8e3s4.equals(getKClass(Pair))) {
      tmp = PairSerializer(serializers.l(0), serializers.l(1));
    } else if (_this__u8e3s4.equals(getKClass(Triple))) {
      tmp = TripleSerializer(serializers.l(0), serializers.l(1), serializers.l(2));
    } else {
      var tmp_0;
      if (isReferenceArray(_this__u8e3s4)) {
        var tmp_1 = elementClassifierIfArray();
        tmp_0 = ArraySerializer((!(tmp_1 == null) ? isInterface(tmp_1, KClass) : false) ? tmp_1 : THROW_CCE(), serializers.l(0));
      } else {
        tmp_0 = null;
      }
      tmp = tmp_0;
    }
    return tmp;
  }
  function compiledParametrizedSerializer(_this__u8e3s4, serializers) {
    // Inline function 'kotlin.collections.toTypedArray' call
    var tmp$ret$0 = copyToArray(serializers);
    return constructSerializerForGivenTypeArgs(_this__u8e3s4, tmp$ret$0.slice());
  }
  function serializerByKTypeImpl(_this__u8e3s4, type, failOnMissingTypeArgSerializer) {
    var rootClass = kclass(type);
    var isNullable = type.u8();
    // Inline function 'kotlin.collections.map' call
    var this_0 = type.t8();
    // Inline function 'kotlin.collections.mapTo' call
    var destination = ArrayList_init_$Create$(collectionSizeOrDefault(this_0, 10));
    var _iterator__ex2g4s = this_0.h();
    while (_iterator__ex2g4s.i()) {
      var item = _iterator__ex2g4s.j();
      var tmp$ret$0 = typeOrThrow(item);
      destination.f(tmp$ret$0);
    }
    var typeArguments = destination;
    var tmp;
    if (typeArguments.q()) {
      var tmp_0;
      if (isInterface_0(rootClass) && !(_this__u8e3s4.uh(rootClass) == null)) {
        tmp_0 = null;
      } else {
        tmp_0 = findCachedSerializer(rootClass, isNullable);
      }
      tmp = tmp_0;
    } else {
      var tmp_1;
      if (_this__u8e3s4.th()) {
        tmp_1 = null;
      } else {
        // Inline function 'kotlin.Result.getOrNull' call
        var this_1 = findParametrizedCachedSerializer(rootClass, typeArguments, isNullable);
        var tmp_2;
        if (_Result___get_isFailure__impl__jpiriv(this_1)) {
          tmp_2 = null;
        } else {
          var tmp_3 = _Result___get_value__impl__bjfvqg(this_1);
          tmp_2 = (tmp_3 == null ? true : !(tmp_3 == null)) ? tmp_3 : THROW_CCE();
        }
        tmp_1 = tmp_2;
      }
      tmp = tmp_1;
    }
    var cachedSerializer = tmp;
    if (!(cachedSerializer == null))
      return cachedSerializer;
    var tmp_4;
    if (typeArguments.q()) {
      var tmp0_elvis_lhs = serializerOrNull(rootClass);
      var tmp1_elvis_lhs = tmp0_elvis_lhs == null ? _this__u8e3s4.uh(rootClass) : tmp0_elvis_lhs;
      var tmp_5;
      if (tmp1_elvis_lhs == null) {
        // Inline function 'kotlinx.serialization.polymorphicIfInterface' call
        tmp_5 = isInterface_0(rootClass) ? new PolymorphicSerializer(rootClass) : null;
      } else {
        tmp_5 = tmp1_elvis_lhs;
      }
      tmp_4 = tmp_5;
    } else {
      var tmp2_elvis_lhs = serializersForParameters(_this__u8e3s4, typeArguments, failOnMissingTypeArgSerializer);
      var tmp_6;
      if (tmp2_elvis_lhs == null) {
        return null;
      } else {
        tmp_6 = tmp2_elvis_lhs;
      }
      var serializers = tmp_6;
      var tmp3_elvis_lhs = parametrizedSerializerOrNull(rootClass, serializers, serializerByKTypeImpl$lambda(typeArguments));
      var tmp4_elvis_lhs = tmp3_elvis_lhs == null ? _this__u8e3s4.vh(rootClass, serializers) : tmp3_elvis_lhs;
      var tmp_7;
      if (tmp4_elvis_lhs == null) {
        // Inline function 'kotlinx.serialization.polymorphicIfInterface' call
        tmp_7 = isInterface_0(rootClass) ? new PolymorphicSerializer(rootClass) : null;
      } else {
        tmp_7 = tmp4_elvis_lhs;
      }
      tmp_4 = tmp_7;
    }
    var contextualSerializer = tmp_4;
    var tmp_8;
    if (contextualSerializer == null) {
      tmp_8 = null;
    } else {
      // Inline function 'kotlinx.serialization.internal.cast' call
      tmp_8 = isInterface(contextualSerializer, KSerializer) ? contextualSerializer : THROW_CCE();
    }
    var tmp6_safe_receiver = tmp_8;
    return tmp6_safe_receiver == null ? null : nullable(tmp6_safe_receiver, isNullable);
  }
  function nullable(_this__u8e3s4, shouldBeNullable) {
    if (shouldBeNullable)
      return get_nullable(_this__u8e3s4);
    return isInterface(_this__u8e3s4, KSerializer) ? _this__u8e3s4 : THROW_CCE();
  }
  function serializerByKTypeImpl$lambda($typeArguments) {
    return function () {
      return $typeArguments.l(0).s8();
    };
  }
  function get_SERIALIZERS_CACHE() {
    _init_properties_SerializersCache_kt__hgwi2p();
    return SERIALIZERS_CACHE;
  }
  var SERIALIZERS_CACHE;
  function get_SERIALIZERS_CACHE_NULLABLE() {
    _init_properties_SerializersCache_kt__hgwi2p();
    return SERIALIZERS_CACHE_NULLABLE;
  }
  var SERIALIZERS_CACHE_NULLABLE;
  function get_PARAMETRIZED_SERIALIZERS_CACHE() {
    _init_properties_SerializersCache_kt__hgwi2p();
    return PARAMETRIZED_SERIALIZERS_CACHE;
  }
  var PARAMETRIZED_SERIALIZERS_CACHE;
  function get_PARAMETRIZED_SERIALIZERS_CACHE_NULLABLE() {
    _init_properties_SerializersCache_kt__hgwi2p();
    return PARAMETRIZED_SERIALIZERS_CACHE_NULLABLE;
  }
  var PARAMETRIZED_SERIALIZERS_CACHE_NULLABLE;
  function findCachedSerializer(clazz, isNullable) {
    _init_properties_SerializersCache_kt__hgwi2p();
    var tmp;
    if (!isNullable) {
      var tmp0_safe_receiver = get_SERIALIZERS_CACHE().wh(clazz);
      var tmp_0;
      if (tmp0_safe_receiver == null) {
        tmp_0 = null;
      } else {
        // Inline function 'kotlinx.serialization.internal.cast' call
        tmp_0 = isInterface(tmp0_safe_receiver, KSerializer) ? tmp0_safe_receiver : THROW_CCE();
      }
      tmp = tmp_0;
    } else {
      tmp = get_SERIALIZERS_CACHE_NULLABLE().wh(clazz);
    }
    return tmp;
  }
  function findParametrizedCachedSerializer(clazz, types, isNullable) {
    _init_properties_SerializersCache_kt__hgwi2p();
    var tmp;
    if (!isNullable) {
      var tmp_0 = get_PARAMETRIZED_SERIALIZERS_CACHE().xh(clazz, types);
      tmp = new Result(tmp_0) instanceof Result ? tmp_0 : THROW_CCE();
    } else {
      tmp = get_PARAMETRIZED_SERIALIZERS_CACHE_NULLABLE().xh(clazz, types);
    }
    return tmp;
  }
  function SERIALIZERS_CACHE$lambda(it) {
    _init_properties_SerializersCache_kt__hgwi2p();
    var tmp0_elvis_lhs = serializerOrNull(it);
    var tmp;
    if (tmp0_elvis_lhs == null) {
      // Inline function 'kotlinx.serialization.polymorphicIfInterface' call
      tmp = isInterface_0(it) ? new PolymorphicSerializer(it) : null;
    } else {
      tmp = tmp0_elvis_lhs;
    }
    return tmp;
  }
  function SERIALIZERS_CACHE_NULLABLE$lambda(it) {
    _init_properties_SerializersCache_kt__hgwi2p();
    var tmp0_elvis_lhs = serializerOrNull(it);
    var tmp;
    if (tmp0_elvis_lhs == null) {
      // Inline function 'kotlinx.serialization.polymorphicIfInterface' call
      tmp = isInterface_0(it) ? new PolymorphicSerializer(it) : null;
    } else {
      tmp = tmp0_elvis_lhs;
    }
    var tmp1_safe_receiver = tmp;
    var tmp2_safe_receiver = tmp1_safe_receiver == null ? null : get_nullable(tmp1_safe_receiver);
    var tmp_0;
    if (tmp2_safe_receiver == null) {
      tmp_0 = null;
    } else {
      // Inline function 'kotlinx.serialization.internal.cast' call
      tmp_0 = isInterface(tmp2_safe_receiver, KSerializer) ? tmp2_safe_receiver : THROW_CCE();
    }
    return tmp_0;
  }
  function PARAMETRIZED_SERIALIZERS_CACHE$lambda(clazz, types) {
    _init_properties_SerializersCache_kt__hgwi2p();
    var serializers = ensureNotNull(serializersForParameters(EmptySerializersModule_0(), types, true));
    return parametrizedSerializerOrNull(clazz, serializers, PARAMETRIZED_SERIALIZERS_CACHE$lambda$lambda(types));
  }
  function PARAMETRIZED_SERIALIZERS_CACHE$lambda$lambda($types) {
    return function () {
      return $types.l(0).s8();
    };
  }
  function PARAMETRIZED_SERIALIZERS_CACHE_NULLABLE$lambda(clazz, types) {
    _init_properties_SerializersCache_kt__hgwi2p();
    var serializers = ensureNotNull(serializersForParameters(EmptySerializersModule_0(), types, true));
    var tmp0_safe_receiver = parametrizedSerializerOrNull(clazz, serializers, PARAMETRIZED_SERIALIZERS_CACHE_NULLABLE$lambda$lambda(types));
    var tmp1_safe_receiver = tmp0_safe_receiver == null ? null : get_nullable(tmp0_safe_receiver);
    var tmp;
    if (tmp1_safe_receiver == null) {
      tmp = null;
    } else {
      // Inline function 'kotlinx.serialization.internal.cast' call
      tmp = isInterface(tmp1_safe_receiver, KSerializer) ? tmp1_safe_receiver : THROW_CCE();
    }
    return tmp;
  }
  function PARAMETRIZED_SERIALIZERS_CACHE_NULLABLE$lambda$lambda($types) {
    return function () {
      return $types.l(0).s8();
    };
  }
  var properties_initialized_SerializersCache_kt_q8kf25;
  function _init_properties_SerializersCache_kt__hgwi2p() {
    if (!properties_initialized_SerializersCache_kt_q8kf25) {
      properties_initialized_SerializersCache_kt_q8kf25 = true;
      SERIALIZERS_CACHE = createCache(SERIALIZERS_CACHE$lambda);
      SERIALIZERS_CACHE_NULLABLE = createCache(SERIALIZERS_CACHE_NULLABLE$lambda);
      PARAMETRIZED_SERIALIZERS_CACHE = createParametrizedCache(PARAMETRIZED_SERIALIZERS_CACHE$lambda);
      PARAMETRIZED_SERIALIZERS_CACHE_NULLABLE = createParametrizedCache(PARAMETRIZED_SERIALIZERS_CACHE_NULLABLE$lambda);
    }
  }
  function serializer_0(_this__u8e3s4) {
    return StringSerializer_getInstance();
  }
  function serializer_1(_this__u8e3s4) {
    return UIntSerializer_getInstance();
  }
  function serializer_2(_this__u8e3s4) {
    return ULongSerializer_getInstance();
  }
  function serializer_3(_this__u8e3s4) {
    return UByteSerializer_getInstance();
  }
  function serializer_4(_this__u8e3s4) {
    return UShortSerializer_getInstance();
  }
  function get_nullable(_this__u8e3s4) {
    var tmp;
    if (_this__u8e3s4.yg().yh()) {
      tmp = isInterface(_this__u8e3s4, KSerializer) ? _this__u8e3s4 : THROW_CCE();
    } else {
      tmp = new NullableSerializer(_this__u8e3s4);
    }
    return tmp;
  }
  function serializer_5(_this__u8e3s4) {
    return IntSerializer_getInstance();
  }
  function serializer_6(_this__u8e3s4) {
    return LongSerializer_getInstance();
  }
  function serializer_7(_this__u8e3s4) {
    return ByteSerializer_getInstance();
  }
  function serializer_8(_this__u8e3s4) {
    return ShortSerializer_getInstance();
  }
  function serializer_9(_this__u8e3s4) {
    return CharSerializer_getInstance();
  }
  function CharArraySerializer() {
    return CharArraySerializer_getInstance();
  }
  function serializer_10(_this__u8e3s4) {
    return DoubleSerializer_getInstance();
  }
  function DoubleArraySerializer() {
    return DoubleArraySerializer_getInstance();
  }
  function serializer_11(_this__u8e3s4) {
    return FloatSerializer_getInstance();
  }
  function FloatArraySerializer() {
    return FloatArraySerializer_getInstance();
  }
  function LongArraySerializer() {
    return LongArraySerializer_getInstance();
  }
  function ULongArraySerializer() {
    return ULongArraySerializer_getInstance();
  }
  function IntArraySerializer() {
    return IntArraySerializer_getInstance();
  }
  function UIntArraySerializer() {
    return UIntArraySerializer_getInstance();
  }
  function ShortArraySerializer() {
    return ShortArraySerializer_getInstance();
  }
  function UShortArraySerializer() {
    return UShortArraySerializer_getInstance();
  }
  function ByteArraySerializer() {
    return ByteArraySerializer_getInstance();
  }
  function UByteArraySerializer() {
    return UByteArraySerializer_getInstance();
  }
  function serializer_12(_this__u8e3s4) {
    return BooleanSerializer_getInstance();
  }
  function BooleanArraySerializer() {
    return BooleanArraySerializer_getInstance();
  }
  function serializer_13(_this__u8e3s4) {
    return UnitSerializer_getInstance();
  }
  function NothingSerializer() {
    return NothingSerializer_getInstance();
  }
  function serializer_14(_this__u8e3s4) {
    return DurationSerializer_getInstance();
  }
  function serializer_15(_this__u8e3s4) {
    return InstantSerializer_getInstance();
  }
  function serializer_16(_this__u8e3s4) {
    return UuidSerializer_getInstance();
  }
  function MapEntrySerializer(keySerializer, valueSerializer) {
    return new MapEntrySerializer_0(keySerializer, valueSerializer);
  }
  function PairSerializer(keySerializer, valueSerializer) {
    return new PairSerializer_0(keySerializer, valueSerializer);
  }
  function TripleSerializer(aSerializer, bSerializer, cSerializer) {
    return new TripleSerializer_0(aSerializer, bSerializer, cSerializer);
  }
  function ArraySerializer(kClass, elementSerializer) {
    return new ReferenceArraySerializer(kClass, elementSerializer);
  }
  function MapSerializer(keySerializer, valueSerializer) {
    return new LinkedHashMapSerializer(keySerializer, valueSerializer);
  }
  function ListSerializer(elementSerializer) {
    return new ArrayListSerializer(elementSerializer);
  }
  function withContext(_this__u8e3s4, context) {
    return new ContextDescriptor(_this__u8e3s4, context);
  }
  function ContextDescriptor(original, kClass) {
    this.zh_1 = original;
    this.ai_1 = kClass;
    this.bi_1 = this.zh_1.ci() + '<' + this.ai_1.h8() + '>';
  }
  protoOf(ContextDescriptor).ci = function () {
    return this.bi_1;
  };
  protoOf(ContextDescriptor).equals = function (other) {
    var tmp0_elvis_lhs = other instanceof ContextDescriptor ? other : null;
    var tmp;
    if (tmp0_elvis_lhs == null) {
      return false;
    } else {
      tmp = tmp0_elvis_lhs;
    }
    var another = tmp;
    return equals(this.zh_1, another.zh_1) && another.ai_1.equals(this.ai_1);
  };
  protoOf(ContextDescriptor).hashCode = function () {
    var result = this.ai_1.hashCode();
    result = imul(31, result) + getStringHashCode(this.bi_1) | 0;
    return result;
  };
  protoOf(ContextDescriptor).toString = function () {
    return 'ContextDescriptor(kClass: ' + toString(this.ai_1) + ', original: ' + toString(this.zh_1) + ')';
  };
  protoOf(ContextDescriptor).di = function () {
    return this.zh_1.di();
  };
  protoOf(ContextDescriptor).yh = function () {
    return this.zh_1.yh();
  };
  protoOf(ContextDescriptor).ei = function () {
    return this.zh_1.ei();
  };
  protoOf(ContextDescriptor).fi = function () {
    return this.zh_1.fi();
  };
  protoOf(ContextDescriptor).gi = function () {
    return this.zh_1.gi();
  };
  protoOf(ContextDescriptor).hi = function (index) {
    return this.zh_1.hi(index);
  };
  protoOf(ContextDescriptor).ii = function (name) {
    return this.zh_1.ii(name);
  };
  protoOf(ContextDescriptor).ji = function (index) {
    return this.zh_1.ji(index);
  };
  protoOf(ContextDescriptor).ki = function (index) {
    return this.zh_1.ki(index);
  };
  protoOf(ContextDescriptor).li = function (index) {
    return this.zh_1.li(index);
  };
  function getContextualDescriptor(_this__u8e3s4, descriptor) {
    var tmp0_safe_receiver = get_capturedKClass(descriptor);
    var tmp;
    if (tmp0_safe_receiver == null) {
      tmp = null;
    } else {
      // Inline function 'kotlin.let' call
      var tmp0_safe_receiver_0 = _this__u8e3s4.uh(tmp0_safe_receiver);
      tmp = tmp0_safe_receiver_0 == null ? null : tmp0_safe_receiver_0.yg();
    }
    return tmp;
  }
  function get_capturedKClass(_this__u8e3s4) {
    var tmp;
    if (_this__u8e3s4 instanceof ContextDescriptor) {
      tmp = _this__u8e3s4.ai_1;
    } else {
      if (_this__u8e3s4 instanceof SerialDescriptorForNullable) {
        tmp = get_capturedKClass(_this__u8e3s4.mi_1);
      } else {
        tmp = null;
      }
    }
    return tmp;
  }
  function SerialDescriptor() {
  }
  function get_elementDescriptors(_this__u8e3s4) {
    // Inline function 'kotlin.collections.Iterable' call
    return new elementDescriptors$$inlined$Iterable$1(_this__u8e3s4);
  }
  function get_elementNames(_this__u8e3s4) {
    // Inline function 'kotlin.collections.Iterable' call
    return new elementNames$$inlined$Iterable$1(_this__u8e3s4);
  }
  function elementDescriptors$1($this_elementDescriptors) {
    this.qi_1 = $this_elementDescriptors;
    this.pi_1 = $this_elementDescriptors.fi();
  }
  protoOf(elementDescriptors$1).i = function () {
    return this.pi_1 > 0;
  };
  protoOf(elementDescriptors$1).j = function () {
    var tmp = this.qi_1.fi();
    var _unary__edvuaz = this.pi_1;
    this.pi_1 = _unary__edvuaz - 1 | 0;
    return this.qi_1.ki(tmp - _unary__edvuaz | 0);
  };
  function elementDescriptors$$inlined$Iterable$1($this_elementDescriptors) {
    this.ri_1 = $this_elementDescriptors;
  }
  protoOf(elementDescriptors$$inlined$Iterable$1).h = function () {
    return new elementDescriptors$1(this.ri_1);
  };
  function elementNames$1($this_elementNames) {
    this.ti_1 = $this_elementNames;
    this.si_1 = $this_elementNames.fi();
  }
  protoOf(elementNames$1).i = function () {
    return this.si_1 > 0;
  };
  protoOf(elementNames$1).j = function () {
    var tmp = this.ti_1.fi();
    var _unary__edvuaz = this.si_1;
    this.si_1 = _unary__edvuaz - 1 | 0;
    return this.ti_1.hi(tmp - _unary__edvuaz | 0);
  };
  function elementNames$$inlined$Iterable$1($this_elementNames) {
    this.ui_1 = $this_elementNames;
  }
  protoOf(elementNames$$inlined$Iterable$1).h = function () {
    return new elementNames$1(this.ui_1);
  };
  function buildSerialDescriptor(serialName, kind, typeParameters, builder) {
    var tmp;
    if (builder === VOID) {
      tmp = buildSerialDescriptor$lambda;
    } else {
      tmp = builder;
    }
    builder = tmp;
    // Inline function 'kotlin.text.isNotBlank' call
    // Inline function 'kotlin.require' call
    if (!!isBlank(serialName)) {
      var message = 'Blank serial names are prohibited';
      throw IllegalArgumentException_init_$Create$(toString(message));
    }
    // Inline function 'kotlin.require' call
    if (!!equals(kind, CLASS_getInstance())) {
      var message_0 = "For StructureKind.CLASS please use 'buildClassSerialDescriptor' instead";
      throw IllegalArgumentException_init_$Create$(toString(message_0));
    }
    var sdBuilder = new ClassSerialDescriptorBuilder(serialName);
    builder(sdBuilder);
    return new SerialDescriptorImpl(serialName, kind, sdBuilder.eh_1.k(), toList(typeParameters), sdBuilder);
  }
  function ClassSerialDescriptorBuilder(serialName) {
    this.bh_1 = serialName;
    this.ch_1 = false;
    this.dh_1 = emptyList();
    this.eh_1 = ArrayList_init_$Create$_0();
    this.fh_1 = HashSet_init_$Create$();
    this.gh_1 = ArrayList_init_$Create$_0();
    this.hh_1 = ArrayList_init_$Create$_0();
    this.ih_1 = ArrayList_init_$Create$_0();
  }
  protoOf(ClassSerialDescriptorBuilder).vi = function (elementName, descriptor, annotations, isOptional) {
    // Inline function 'kotlin.require' call
    if (!this.fh_1.f(elementName)) {
      var message = "Element with name '" + elementName + "' is already registered in " + this.bh_1;
      throw IllegalArgumentException_init_$Create$(toString(message));
    }
    // Inline function 'kotlin.collections.plusAssign' call
    this.eh_1.f(elementName);
    // Inline function 'kotlin.collections.plusAssign' call
    this.gh_1.f(descriptor);
    // Inline function 'kotlin.collections.plusAssign' call
    this.hh_1.f(annotations);
    // Inline function 'kotlin.collections.plusAssign' call
    this.ih_1.f(isOptional);
  };
  protoOf(ClassSerialDescriptorBuilder).jh = function (elementName, descriptor, annotations, isOptional, $super) {
    annotations = annotations === VOID ? emptyList() : annotations;
    isOptional = isOptional === VOID ? false : isOptional;
    var tmp;
    if ($super === VOID) {
      this.vi(elementName, descriptor, annotations, isOptional);
      tmp = Unit_instance;
    } else {
      tmp = $super.vi.call(this, elementName, descriptor, annotations, isOptional);
    }
    return tmp;
  };
  function _get__hashCode__tgwhef($this) {
    var tmp0 = $this.hj_1;
    var tmp = KProperty1;
    // Inline function 'kotlin.getValue' call
    getPropertyCallableRef('_hashCode', 1, tmp, SerialDescriptorImpl$_get__hashCode_$ref_2v7wzp(), null);
    return tmp0.n1();
  }
  function SerialDescriptorImpl$_hashCode$delegate$lambda(this$0) {
    return function () {
      return hashCodeImpl(this$0, this$0.gj_1);
    };
  }
  function SerialDescriptorImpl$_get__hashCode_$ref_2v7wzp() {
    return function (p0) {
      return _get__hashCode__tgwhef(p0);
    };
  }
  function SerialDescriptorImpl(serialName, kind, elementsCount, typeParameters, builder) {
    this.wi_1 = serialName;
    this.xi_1 = kind;
    this.yi_1 = elementsCount;
    this.zi_1 = builder.dh_1;
    this.aj_1 = toHashSet(builder.eh_1);
    var tmp = this;
    // Inline function 'kotlin.collections.toTypedArray' call
    var this_0 = builder.eh_1;
    tmp.bj_1 = copyToArray(this_0);
    this.cj_1 = compactArray(builder.gh_1);
    var tmp_0 = this;
    // Inline function 'kotlin.collections.toTypedArray' call
    var this_1 = builder.hh_1;
    tmp_0.dj_1 = copyToArray(this_1);
    this.ej_1 = toBooleanArray(builder.ih_1);
    var tmp_1 = this;
    // Inline function 'kotlin.collections.map' call
    var this_2 = withIndex(this.bj_1);
    // Inline function 'kotlin.collections.mapTo' call
    var destination = ArrayList_init_$Create$(collectionSizeOrDefault(this_2, 10));
    var _iterator__ex2g4s = this_2.h();
    while (_iterator__ex2g4s.i()) {
      var item = _iterator__ex2g4s.j();
      var tmp$ret$2 = to(item.eb_1, item.db_1);
      destination.f(tmp$ret$2);
    }
    tmp_1.fj_1 = toMap(destination);
    this.gj_1 = compactArray(typeParameters);
    var tmp_2 = this;
    tmp_2.hj_1 = lazy_0(SerialDescriptorImpl$_hashCode$delegate$lambda(this));
  }
  protoOf(SerialDescriptorImpl).ci = function () {
    return this.wi_1;
  };
  protoOf(SerialDescriptorImpl).di = function () {
    return this.xi_1;
  };
  protoOf(SerialDescriptorImpl).fi = function () {
    return this.yi_1;
  };
  protoOf(SerialDescriptorImpl).gi = function () {
    return this.zi_1;
  };
  protoOf(SerialDescriptorImpl).ij = function () {
    return this.aj_1;
  };
  protoOf(SerialDescriptorImpl).hi = function (index) {
    return getChecked(this.bj_1, index);
  };
  protoOf(SerialDescriptorImpl).ii = function (name) {
    var tmp0_elvis_lhs = this.fj_1.q1(name);
    return tmp0_elvis_lhs == null ? -3 : tmp0_elvis_lhs;
  };
  protoOf(SerialDescriptorImpl).ji = function (index) {
    return getChecked(this.dj_1, index);
  };
  protoOf(SerialDescriptorImpl).ki = function (index) {
    return getChecked(this.cj_1, index);
  };
  protoOf(SerialDescriptorImpl).li = function (index) {
    return getChecked_0(this.ej_1, index);
  };
  protoOf(SerialDescriptorImpl).equals = function (other) {
    var tmp$ret$0;
    $l$block_5: {
      // Inline function 'kotlinx.serialization.internal.equalsImpl' call
      if (this === other) {
        tmp$ret$0 = true;
        break $l$block_5;
      }
      if (!(other instanceof SerialDescriptorImpl)) {
        tmp$ret$0 = false;
        break $l$block_5;
      }
      if (!(this.ci() === other.ci())) {
        tmp$ret$0 = false;
        break $l$block_5;
      }
      if (!contentEquals(this.gj_1, other.gj_1)) {
        tmp$ret$0 = false;
        break $l$block_5;
      }
      if (!(this.fi() === other.fi())) {
        tmp$ret$0 = false;
        break $l$block_5;
      }
      var inductionVariable = 0;
      var last = this.fi();
      if (inductionVariable < last)
        do {
          var index = inductionVariable;
          inductionVariable = inductionVariable + 1 | 0;
          if (!(this.ki(index).ci() === other.ki(index).ci())) {
            tmp$ret$0 = false;
            break $l$block_5;
          }
          if (!equals(this.ki(index).di(), other.ki(index).di())) {
            tmp$ret$0 = false;
            break $l$block_5;
          }
        }
         while (inductionVariable < last);
      tmp$ret$0 = true;
    }
    return tmp$ret$0;
  };
  protoOf(SerialDescriptorImpl).hashCode = function () {
    return _get__hashCode__tgwhef(this);
  };
  protoOf(SerialDescriptorImpl).toString = function () {
    return toStringImpl(this);
  };
  function buildClassSerialDescriptor(serialName, typeParameters, builderAction) {
    var tmp;
    if (builderAction === VOID) {
      tmp = buildClassSerialDescriptor$lambda;
    } else {
      tmp = builderAction;
    }
    builderAction = tmp;
    // Inline function 'kotlin.text.isNotBlank' call
    // Inline function 'kotlin.require' call
    if (!!isBlank(serialName)) {
      var message = 'Blank serial names are prohibited';
      throw IllegalArgumentException_init_$Create$(toString(message));
    }
    var sdBuilder = new ClassSerialDescriptorBuilder(serialName);
    builderAction(sdBuilder);
    return new SerialDescriptorImpl(serialName, CLASS_getInstance(), sdBuilder.eh_1.k(), toList(typeParameters), sdBuilder);
  }
  function PrimitiveSerialDescriptor(serialName, kind) {
    // Inline function 'kotlin.text.isNotBlank' call
    // Inline function 'kotlin.require' call
    if (!!isBlank(serialName)) {
      var message = 'Blank serial names are prohibited';
      throw IllegalArgumentException_init_$Create$(toString(message));
    }
    return PrimitiveDescriptorSafe(serialName, kind);
  }
  function buildSerialDescriptor$lambda(_this__u8e3s4) {
    return Unit_instance;
  }
  function buildClassSerialDescriptor$lambda(_this__u8e3s4) {
    return Unit_instance;
  }
  function ENUM() {
    ENUM_instance = this;
    SerialKind.call(this);
  }
  var ENUM_instance;
  function ENUM_getInstance() {
    if (ENUM_instance == null)
      new ENUM();
    return ENUM_instance;
  }
  function CONTEXTUAL() {
    CONTEXTUAL_instance = this;
    SerialKind.call(this);
  }
  var CONTEXTUAL_instance;
  function CONTEXTUAL_getInstance() {
    if (CONTEXTUAL_instance == null)
      new CONTEXTUAL();
    return CONTEXTUAL_instance;
  }
  function SerialKind() {
  }
  protoOf(SerialKind).toString = function () {
    return ensureNotNull(getKClassFromExpression(this).h8());
  };
  protoOf(SerialKind).hashCode = function () {
    return getStringHashCode(this.toString());
  };
  function CLASS() {
    CLASS_instance = this;
    StructureKind.call(this);
  }
  var CLASS_instance;
  function CLASS_getInstance() {
    if (CLASS_instance == null)
      new CLASS();
    return CLASS_instance;
  }
  function LIST() {
    LIST_instance = this;
    StructureKind.call(this);
  }
  var LIST_instance;
  function LIST_getInstance() {
    if (LIST_instance == null)
      new LIST();
    return LIST_instance;
  }
  function MAP() {
    MAP_instance = this;
    StructureKind.call(this);
  }
  var MAP_instance;
  function MAP_getInstance() {
    if (MAP_instance == null)
      new MAP();
    return MAP_instance;
  }
  function OBJECT() {
    OBJECT_instance = this;
    StructureKind.call(this);
  }
  var OBJECT_instance;
  function OBJECT_getInstance() {
    if (OBJECT_instance == null)
      new OBJECT();
    return OBJECT_instance;
  }
  function StructureKind() {
    SerialKind.call(this);
  }
  function BOOLEAN() {
    BOOLEAN_instance = this;
    PrimitiveKind.call(this);
  }
  var BOOLEAN_instance;
  function BOOLEAN_getInstance() {
    if (BOOLEAN_instance == null)
      new BOOLEAN();
    return BOOLEAN_instance;
  }
  function BYTE() {
    BYTE_instance = this;
    PrimitiveKind.call(this);
  }
  var BYTE_instance;
  function BYTE_getInstance() {
    if (BYTE_instance == null)
      new BYTE();
    return BYTE_instance;
  }
  function CHAR() {
    CHAR_instance = this;
    PrimitiveKind.call(this);
  }
  var CHAR_instance;
  function CHAR_getInstance() {
    if (CHAR_instance == null)
      new CHAR();
    return CHAR_instance;
  }
  function SHORT() {
    SHORT_instance = this;
    PrimitiveKind.call(this);
  }
  var SHORT_instance;
  function SHORT_getInstance() {
    if (SHORT_instance == null)
      new SHORT();
    return SHORT_instance;
  }
  function INT() {
    INT_instance = this;
    PrimitiveKind.call(this);
  }
  var INT_instance;
  function INT_getInstance() {
    if (INT_instance == null)
      new INT();
    return INT_instance;
  }
  function LONG() {
    LONG_instance = this;
    PrimitiveKind.call(this);
  }
  var LONG_instance;
  function LONG_getInstance() {
    if (LONG_instance == null)
      new LONG();
    return LONG_instance;
  }
  function FLOAT() {
    FLOAT_instance = this;
    PrimitiveKind.call(this);
  }
  var FLOAT_instance;
  function FLOAT_getInstance() {
    if (FLOAT_instance == null)
      new FLOAT();
    return FLOAT_instance;
  }
  function DOUBLE() {
    DOUBLE_instance = this;
    PrimitiveKind.call(this);
  }
  var DOUBLE_instance;
  function DOUBLE_getInstance() {
    if (DOUBLE_instance == null)
      new DOUBLE();
    return DOUBLE_instance;
  }
  function STRING() {
    STRING_instance = this;
    PrimitiveKind.call(this);
  }
  var STRING_instance;
  function STRING_getInstance() {
    if (STRING_instance == null)
      new STRING();
    return STRING_instance;
  }
  function PrimitiveKind() {
    SerialKind.call(this);
  }
  function SEALED() {
    SEALED_instance = this;
    PolymorphicKind.call(this);
  }
  var SEALED_instance;
  function SEALED_getInstance() {
    if (SEALED_instance == null)
      new SEALED();
    return SEALED_instance;
  }
  function OPEN() {
    OPEN_instance = this;
    PolymorphicKind.call(this);
  }
  var OPEN_instance;
  function OPEN_getInstance() {
    if (OPEN_instance == null)
      new OPEN();
    return OPEN_instance;
  }
  function PolymorphicKind() {
    SerialKind.call(this);
  }
  function AbstractDecoder() {
  }
  protoOf(AbstractDecoder).jj = function () {
    throw SerializationException_init_$Create$_0(toString(getKClassFromExpression(this)) + " can't retrieve untyped values");
  };
  protoOf(AbstractDecoder).kj = function () {
    return true;
  };
  protoOf(AbstractDecoder).lj = function () {
    return null;
  };
  protoOf(AbstractDecoder).mj = function () {
    var tmp = this.jj();
    return typeof tmp === 'boolean' ? tmp : THROW_CCE();
  };
  protoOf(AbstractDecoder).nj = function () {
    var tmp = this.jj();
    return typeof tmp === 'number' ? tmp : THROW_CCE();
  };
  protoOf(AbstractDecoder).oj = function () {
    var tmp = this.jj();
    return typeof tmp === 'number' ? tmp : THROW_CCE();
  };
  protoOf(AbstractDecoder).pj = function () {
    var tmp = this.jj();
    return typeof tmp === 'number' ? tmp : THROW_CCE();
  };
  protoOf(AbstractDecoder).qj = function () {
    var tmp = this.jj();
    return tmp instanceof Long ? tmp : THROW_CCE();
  };
  protoOf(AbstractDecoder).rj = function () {
    var tmp = this.jj();
    return typeof tmp === 'number' ? tmp : THROW_CCE();
  };
  protoOf(AbstractDecoder).sj = function () {
    var tmp = this.jj();
    return typeof tmp === 'number' ? tmp : THROW_CCE();
  };
  protoOf(AbstractDecoder).tj = function () {
    var tmp = this.jj();
    return tmp instanceof Char ? tmp.x_1 : THROW_CCE();
  };
  protoOf(AbstractDecoder).uj = function () {
    var tmp = this.jj();
    return typeof tmp === 'string' ? tmp : THROW_CCE();
  };
  protoOf(AbstractDecoder).vj = function (enumDescriptor) {
    var tmp = this.jj();
    return typeof tmp === 'number' ? tmp : THROW_CCE();
  };
  protoOf(AbstractDecoder).wj = function (descriptor) {
    return this;
  };
  protoOf(AbstractDecoder).xj = function (deserializer, previousValue) {
    return this.yj(deserializer);
  };
  protoOf(AbstractDecoder).zj = function (descriptor) {
    return this;
  };
  protoOf(AbstractDecoder).ak = function (descriptor) {
  };
  protoOf(AbstractDecoder).bk = function (descriptor, index) {
    return this.mj();
  };
  protoOf(AbstractDecoder).ck = function (descriptor, index) {
    return this.nj();
  };
  protoOf(AbstractDecoder).dk = function (descriptor, index) {
    return this.oj();
  };
  protoOf(AbstractDecoder).ek = function (descriptor, index) {
    return this.pj();
  };
  protoOf(AbstractDecoder).fk = function (descriptor, index) {
    return this.qj();
  };
  protoOf(AbstractDecoder).gk = function (descriptor, index) {
    return this.rj();
  };
  protoOf(AbstractDecoder).hk = function (descriptor, index) {
    return this.sj();
  };
  protoOf(AbstractDecoder).ik = function (descriptor, index) {
    return this.tj();
  };
  protoOf(AbstractDecoder).jk = function (descriptor, index) {
    return this.uj();
  };
  protoOf(AbstractDecoder).kk = function (descriptor, index) {
    return this.wj(descriptor.ki(index));
  };
  protoOf(AbstractDecoder).lk = function (descriptor, index, deserializer, previousValue) {
    return this.xj(deserializer, previousValue);
  };
  function AbstractEncoder() {
  }
  protoOf(AbstractEncoder).zj = function (descriptor) {
    return this;
  };
  protoOf(AbstractEncoder).ak = function (descriptor) {
  };
  protoOf(AbstractEncoder).rk = function (descriptor, index) {
    return true;
  };
  protoOf(AbstractEncoder).sk = function (value) {
    throw SerializationException_init_$Create$_0('Non-serializable ' + toString(getKClassFromExpression(value)) + ' is not supported by ' + toString(getKClassFromExpression(this)) + ' encoder');
  };
  protoOf(AbstractEncoder).tk = function () {
    throw SerializationException_init_$Create$_0("'null' is not supported by default");
  };
  protoOf(AbstractEncoder).uk = function (value) {
    return this.sk(value);
  };
  protoOf(AbstractEncoder).vk = function (value) {
    return this.sk(value);
  };
  protoOf(AbstractEncoder).wk = function (value) {
    return this.sk(value);
  };
  protoOf(AbstractEncoder).xk = function (value) {
    return this.sk(value);
  };
  protoOf(AbstractEncoder).yk = function (value) {
    return this.sk(value);
  };
  protoOf(AbstractEncoder).zk = function (value) {
    return this.sk(value);
  };
  protoOf(AbstractEncoder).al = function (value) {
    return this.sk(value);
  };
  protoOf(AbstractEncoder).bl = function (value) {
    return this.sk(new Char(value));
  };
  protoOf(AbstractEncoder).cl = function (value) {
    return this.sk(value);
  };
  protoOf(AbstractEncoder).dl = function (enumDescriptor, index) {
    return this.sk(index);
  };
  protoOf(AbstractEncoder).el = function (descriptor) {
    return this;
  };
  protoOf(AbstractEncoder).fl = function (descriptor, index, value) {
    if (this.rk(descriptor, index)) {
      this.uk(value);
    }
  };
  protoOf(AbstractEncoder).gl = function (descriptor, index, value) {
    if (this.rk(descriptor, index)) {
      this.vk(value);
    }
  };
  protoOf(AbstractEncoder).hl = function (descriptor, index, value) {
    if (this.rk(descriptor, index)) {
      this.wk(value);
    }
  };
  protoOf(AbstractEncoder).il = function (descriptor, index, value) {
    if (this.rk(descriptor, index)) {
      this.xk(value);
    }
  };
  protoOf(AbstractEncoder).jl = function (descriptor, index, value) {
    if (this.rk(descriptor, index)) {
      this.yk(value);
    }
  };
  protoOf(AbstractEncoder).kl = function (descriptor, index, value) {
    if (this.rk(descriptor, index)) {
      this.zk(value);
    }
  };
  protoOf(AbstractEncoder).ll = function (descriptor, index, value) {
    if (this.rk(descriptor, index)) {
      this.al(value);
    }
  };
  protoOf(AbstractEncoder).ml = function (descriptor, index, value) {
    if (this.rk(descriptor, index)) {
      this.bl(value);
    }
  };
  protoOf(AbstractEncoder).nl = function (descriptor, index, value) {
    if (this.rk(descriptor, index)) {
      this.cl(value);
    }
  };
  protoOf(AbstractEncoder).ol = function (descriptor, index) {
    return this.rk(descriptor, index) ? this.el(descriptor.ki(index)) : NoOpEncoder_getInstance();
  };
  protoOf(AbstractEncoder).pl = function (descriptor, index, serializer, value) {
    if (this.rk(descriptor, index)) {
      this.ql(serializer, value);
    }
  };
  function Decoder() {
  }
  function CompositeDecoder() {
  }
  function Encoder() {
  }
  function CompositeEncoder() {
  }
  function decodeSequentially_0($this, compositeDecoder) {
    var klassName = compositeDecoder.jk($this.yg(), 0);
    var serializer = findPolymorphicSerializer_0($this, compositeDecoder, klassName);
    return compositeDecoder.mk($this.yg(), 1, serializer);
  }
  function AbstractPolymorphicSerializer() {
  }
  protoOf(AbstractPolymorphicSerializer).oh = function (encoder, value) {
    var actualSerializer = findPolymorphicSerializer(this, encoder, value);
    // Inline function 'kotlinx.serialization.encoding.encodeStructure' call
    var descriptor = this.yg();
    var composite = encoder.zj(descriptor);
    composite.nl(this.yg(), 0, actualSerializer.yg().ci());
    var tmp = this.yg();
    // Inline function 'kotlinx.serialization.internal.cast' call
    var tmp$ret$0 = isInterface(actualSerializer, SerializationStrategy) ? actualSerializer : THROW_CCE();
    composite.pl(tmp, 1, tmp$ret$0, value);
    composite.ak(descriptor);
  };
  protoOf(AbstractPolymorphicSerializer).zg = function (encoder, value) {
    return this.oh(encoder, !(value == null) ? value : THROW_CCE());
  };
  protoOf(AbstractPolymorphicSerializer).ah = function (decoder) {
    // Inline function 'kotlinx.serialization.encoding.decodeStructure' call
    var descriptor = this.yg();
    var composite = decoder.zj(descriptor);
    var tmp$ret$0;
    $l$block: {
      var klassName = null;
      var value = null;
      if (composite.ok()) {
        tmp$ret$0 = decodeSequentially_0(this, composite);
        break $l$block;
      }
      mainLoop: while (true) {
        var index = composite.pk(this.yg());
        switch (index) {
          case -1:
            break mainLoop;
          case 0:
            klassName = composite.jk(this.yg(), index);
            break;
          case 1:
            var tmp0 = klassName;
            var tmp$ret$2;
            $l$block_0: {
              // Inline function 'kotlin.requireNotNull' call
              if (tmp0 == null) {
                var message = 'Cannot read polymorphic value before its type token';
                throw IllegalArgumentException_init_$Create$(toString(message));
              } else {
                tmp$ret$2 = tmp0;
                break $l$block_0;
              }
            }

            klassName = tmp$ret$2;
            var serializer = findPolymorphicSerializer_0(this, composite, klassName);
            value = composite.mk(this.yg(), index, serializer);
            break;
          default:
            var tmp0_elvis_lhs = klassName;
            throw SerializationException_init_$Create$_0('Invalid index in polymorphic deserialization of ' + (tmp0_elvis_lhs == null ? 'unknown class' : tmp0_elvis_lhs) + ('\n Expected 0, 1 or DECODE_DONE(-1), but found ' + index));
        }
      }
      var tmp0_0 = value;
      var tmp$ret$4;
      $l$block_1: {
        // Inline function 'kotlin.requireNotNull' call
        if (tmp0_0 == null) {
          var message_0 = 'Polymorphic value has not been read for class ' + klassName;
          throw IllegalArgumentException_init_$Create$(toString(message_0));
        } else {
          tmp$ret$4 = tmp0_0;
          break $l$block_1;
        }
      }
      var tmp = tmp$ret$4;
      tmp$ret$0 = !(tmp == null) ? tmp : THROW_CCE();
    }
    var result = tmp$ret$0;
    composite.ak(descriptor);
    return result;
  };
  protoOf(AbstractPolymorphicSerializer).ph = function (decoder, klassName) {
    return decoder.nk().ul(this.nh(), klassName);
  };
  protoOf(AbstractPolymorphicSerializer).qh = function (encoder, value) {
    return encoder.nk().vl(this.nh(), value);
  };
  function throwSubtypeNotRegistered(subClass, baseClass) {
    var tmp0_elvis_lhs = subClass.h8();
    throwSubtypeNotRegistered_0(tmp0_elvis_lhs == null ? toString(subClass) : tmp0_elvis_lhs, baseClass);
  }
  function throwSubtypeNotRegistered_0(subClassName, baseClass) {
    var scope = "in the polymorphic scope of '" + baseClass.h8() + "'";
    throw SerializationException_init_$Create$_0(subClassName == null ? 'Class discriminator was missing and no default serializers were registered ' + scope + '.' : "Serializer for subclass '" + subClassName + "' is not found " + scope + '.\n' + ("Check if class with serial name '" + subClassName + "' exists and serializer is registered in a corresponding SerializersModule.\n") + ("To be registered automatically, class '" + subClassName + "' has to be '@Serializable', and the base class '" + baseClass.h8() + "' has to be sealed and '@Serializable'."));
  }
  function NothingSerializer_0() {
    NothingSerializer_instance = this;
    this.wl_1 = NothingSerialDescriptor_getInstance();
  }
  protoOf(NothingSerializer_0).yg = function () {
    return this.wl_1;
  };
  protoOf(NothingSerializer_0).xl = function (encoder, value) {
    throw SerializationException_init_$Create$_0("'kotlin.Nothing' cannot be serialized");
  };
  protoOf(NothingSerializer_0).zg = function (encoder, value) {
    var tmp;
    if (false) {
      tmp = value;
    } else {
      tmp = THROW_CCE();
    }
    return this.xl(encoder, tmp);
  };
  protoOf(NothingSerializer_0).ah = function (decoder) {
    throw SerializationException_init_$Create$_0("'kotlin.Nothing' does not have instances");
  };
  var NothingSerializer_instance;
  function NothingSerializer_getInstance() {
    if (NothingSerializer_instance == null)
      new NothingSerializer_0();
    return NothingSerializer_instance;
  }
  function DurationSerializer() {
    DurationSerializer_instance = this;
    this.yl_1 = new PrimitiveSerialDescriptor_0('kotlin.time.Duration', STRING_getInstance());
  }
  protoOf(DurationSerializer).yg = function () {
    return this.yl_1;
  };
  protoOf(DurationSerializer).zl = function (encoder, value) {
    encoder.cl(Duration__toIsoString_impl_9h6wsm(value));
  };
  protoOf(DurationSerializer).zg = function (encoder, value) {
    return this.zl(encoder, value instanceof Duration ? value.sd_1 : THROW_CCE());
  };
  protoOf(DurationSerializer).am = function (decoder) {
    return Companion_getInstance().rd(decoder.uj());
  };
  protoOf(DurationSerializer).ah = function (decoder) {
    return new Duration(this.am(decoder));
  };
  var DurationSerializer_instance;
  function DurationSerializer_getInstance() {
    if (DurationSerializer_instance == null)
      new DurationSerializer();
    return DurationSerializer_instance;
  }
  function InstantSerializer() {
    InstantSerializer_instance = this;
    this.bm_1 = new PrimitiveSerialDescriptor_0('kotlin.time.Instant', STRING_getInstance());
  }
  protoOf(InstantSerializer).yg = function () {
    return this.bm_1;
  };
  protoOf(InstantSerializer).cm = function (encoder, value) {
    encoder.cl(value.toString());
  };
  protoOf(InstantSerializer).zg = function (encoder, value) {
    return this.cm(encoder, value instanceof Instant ? value : THROW_CCE());
  };
  protoOf(InstantSerializer).ah = function (decoder) {
    return Companion_getInstance_0().yd(decoder.uj());
  };
  var InstantSerializer_instance;
  function InstantSerializer_getInstance() {
    if (InstantSerializer_instance == null)
      new InstantSerializer();
    return InstantSerializer_instance;
  }
  function UuidSerializer() {
    UuidSerializer_instance = this;
    this.dm_1 = new PrimitiveSerialDescriptor_0('kotlin.uuid.Uuid', STRING_getInstance());
  }
  protoOf(UuidSerializer).yg = function () {
    return this.dm_1;
  };
  protoOf(UuidSerializer).em = function (encoder, value) {
    encoder.cl(value.toString());
  };
  protoOf(UuidSerializer).zg = function (encoder, value) {
    return this.em(encoder, value instanceof Uuid ? value : THROW_CCE());
  };
  protoOf(UuidSerializer).ah = function (decoder) {
    return Companion_getInstance_1().ff(decoder.uj());
  };
  var UuidSerializer_instance;
  function UuidSerializer_getInstance() {
    if (UuidSerializer_instance == null)
      new UuidSerializer();
    return UuidSerializer_instance;
  }
  function CachedNames() {
  }
  function ArrayListClassDesc(elementDesc) {
    ListLikeDescriptor.call(this, elementDesc);
  }
  protoOf(ArrayListClassDesc).ci = function () {
    return 'kotlin.collections.ArrayList';
  };
  function HashSetClassDesc(elementDesc) {
    ListLikeDescriptor.call(this, elementDesc);
  }
  protoOf(HashSetClassDesc).ci = function () {
    return 'kotlin.collections.HashSet';
  };
  function LinkedHashSetClassDesc(elementDesc) {
    ListLikeDescriptor.call(this, elementDesc);
  }
  protoOf(LinkedHashSetClassDesc).ci = function () {
    return 'kotlin.collections.LinkedHashSet';
  };
  function HashMapClassDesc(keyDesc, valueDesc) {
    MapLikeDescriptor.call(this, 'kotlin.collections.HashMap', keyDesc, valueDesc);
  }
  function LinkedHashMapClassDesc(keyDesc, valueDesc) {
    MapLikeDescriptor.call(this, 'kotlin.collections.LinkedHashMap', keyDesc, valueDesc);
  }
  function ArrayClassDesc(elementDesc) {
    ListLikeDescriptor.call(this, elementDesc);
  }
  protoOf(ArrayClassDesc).ci = function () {
    return 'kotlin.Array';
  };
  function ListLikeDescriptor(elementDescriptor) {
    this.hm_1 = elementDescriptor;
    this.im_1 = 1;
  }
  protoOf(ListLikeDescriptor).di = function () {
    return LIST_getInstance();
  };
  protoOf(ListLikeDescriptor).fi = function () {
    return this.im_1;
  };
  protoOf(ListLikeDescriptor).hi = function (index) {
    return index.toString();
  };
  protoOf(ListLikeDescriptor).ii = function (name) {
    var tmp0_elvis_lhs = toIntOrNull(name);
    var tmp;
    if (tmp0_elvis_lhs == null) {
      throw IllegalArgumentException_init_$Create$(name + ' is not a valid list index');
    } else {
      tmp = tmp0_elvis_lhs;
    }
    return tmp;
  };
  protoOf(ListLikeDescriptor).li = function (index) {
    // Inline function 'kotlin.require' call
    if (!(index >= 0)) {
      var message = 'Illegal index ' + index + ', ' + this.ci() + ' expects only non-negative indices';
      throw IllegalArgumentException_init_$Create$(toString(message));
    }
    return false;
  };
  protoOf(ListLikeDescriptor).ji = function (index) {
    // Inline function 'kotlin.require' call
    if (!(index >= 0)) {
      var message = 'Illegal index ' + index + ', ' + this.ci() + ' expects only non-negative indices';
      throw IllegalArgumentException_init_$Create$(toString(message));
    }
    return emptyList();
  };
  protoOf(ListLikeDescriptor).ki = function (index) {
    // Inline function 'kotlin.require' call
    if (!(index >= 0)) {
      var message = 'Illegal index ' + index + ', ' + this.ci() + ' expects only non-negative indices';
      throw IllegalArgumentException_init_$Create$(toString(message));
    }
    return this.hm_1;
  };
  protoOf(ListLikeDescriptor).equals = function (other) {
    if (this === other)
      return true;
    if (!(other instanceof ListLikeDescriptor))
      return false;
    if (equals(this.hm_1, other.hm_1) && this.ci() === other.ci())
      return true;
    return false;
  };
  protoOf(ListLikeDescriptor).hashCode = function () {
    return imul(hashCode(this.hm_1), 31) + getStringHashCode(this.ci()) | 0;
  };
  protoOf(ListLikeDescriptor).toString = function () {
    return this.ci() + '(' + toString(this.hm_1) + ')';
  };
  function MapLikeDescriptor(serialName, keyDescriptor, valueDescriptor) {
    this.nm_1 = serialName;
    this.om_1 = keyDescriptor;
    this.pm_1 = valueDescriptor;
    this.qm_1 = 2;
  }
  protoOf(MapLikeDescriptor).ci = function () {
    return this.nm_1;
  };
  protoOf(MapLikeDescriptor).di = function () {
    return MAP_getInstance();
  };
  protoOf(MapLikeDescriptor).fi = function () {
    return this.qm_1;
  };
  protoOf(MapLikeDescriptor).hi = function (index) {
    return index.toString();
  };
  protoOf(MapLikeDescriptor).ii = function (name) {
    var tmp0_elvis_lhs = toIntOrNull(name);
    var tmp;
    if (tmp0_elvis_lhs == null) {
      throw IllegalArgumentException_init_$Create$(name + ' is not a valid map index');
    } else {
      tmp = tmp0_elvis_lhs;
    }
    return tmp;
  };
  protoOf(MapLikeDescriptor).li = function (index) {
    // Inline function 'kotlin.require' call
    if (!(index >= 0)) {
      var message = 'Illegal index ' + index + ', ' + this.ci() + ' expects only non-negative indices';
      throw IllegalArgumentException_init_$Create$(toString(message));
    }
    return false;
  };
  protoOf(MapLikeDescriptor).ji = function (index) {
    // Inline function 'kotlin.require' call
    if (!(index >= 0)) {
      var message = 'Illegal index ' + index + ', ' + this.ci() + ' expects only non-negative indices';
      throw IllegalArgumentException_init_$Create$(toString(message));
    }
    return emptyList();
  };
  protoOf(MapLikeDescriptor).ki = function (index) {
    // Inline function 'kotlin.require' call
    if (!(index >= 0)) {
      var message = 'Illegal index ' + index + ', ' + this.ci() + ' expects only non-negative indices';
      throw IllegalArgumentException_init_$Create$(toString(message));
    }
    var tmp;
    switch (index % 2 | 0) {
      case 0:
        tmp = this.om_1;
        break;
      case 1:
        tmp = this.pm_1;
        break;
      default:
        var message_0 = 'Unreached';
        throw IllegalStateException_init_$Create$(toString(message_0));
    }
    return tmp;
  };
  protoOf(MapLikeDescriptor).equals = function (other) {
    if (this === other)
      return true;
    if (!(other instanceof MapLikeDescriptor))
      return false;
    if (!(this.ci() === other.ci()))
      return false;
    if (!equals(this.om_1, other.om_1))
      return false;
    if (!equals(this.pm_1, other.pm_1))
      return false;
    return true;
  };
  protoOf(MapLikeDescriptor).hashCode = function () {
    var result = getStringHashCode(this.ci());
    result = imul(31, result) + hashCode(this.om_1) | 0;
    result = imul(31, result) + hashCode(this.pm_1) | 0;
    return result;
  };
  protoOf(MapLikeDescriptor).toString = function () {
    return this.ci() + '(' + toString(this.om_1) + ', ' + toString(this.pm_1) + ')';
  };
  function PrimitiveArrayDescriptor(primitive) {
    ListLikeDescriptor.call(this, primitive);
    this.vm_1 = primitive.ci() + 'Array';
  }
  protoOf(PrimitiveArrayDescriptor).ci = function () {
    return this.vm_1;
  };
  function ArrayListSerializer(element) {
    CollectionSerializer.call(this, element);
    this.xm_1 = new ArrayListClassDesc(element.yg());
  }
  protoOf(ArrayListSerializer).yg = function () {
    return this.xm_1;
  };
  protoOf(ArrayListSerializer).ym = function () {
    // Inline function 'kotlin.collections.arrayListOf' call
    return ArrayList_init_$Create$_0();
  };
  protoOf(ArrayListSerializer).zm = function (_this__u8e3s4) {
    return _this__u8e3s4.k();
  };
  protoOf(ArrayListSerializer).an = function (_this__u8e3s4) {
    return this.zm(_this__u8e3s4 instanceof ArrayList ? _this__u8e3s4 : THROW_CCE());
  };
  protoOf(ArrayListSerializer).bn = function (_this__u8e3s4) {
    return _this__u8e3s4;
  };
  protoOf(ArrayListSerializer).cn = function (_this__u8e3s4) {
    return this.bn(_this__u8e3s4 instanceof ArrayList ? _this__u8e3s4 : THROW_CCE());
  };
  protoOf(ArrayListSerializer).dn = function (_this__u8e3s4) {
    var tmp0_elvis_lhs = _this__u8e3s4 instanceof ArrayList ? _this__u8e3s4 : null;
    return tmp0_elvis_lhs == null ? ArrayList_init_$Create$_1(_this__u8e3s4) : tmp0_elvis_lhs;
  };
  protoOf(ArrayListSerializer).en = function (_this__u8e3s4) {
    return this.dn((!(_this__u8e3s4 == null) ? isInterface(_this__u8e3s4, KtList) : false) ? _this__u8e3s4 : THROW_CCE());
  };
  protoOf(ArrayListSerializer).fn = function (_this__u8e3s4, size) {
    return _this__u8e3s4.e4(size);
  };
  protoOf(ArrayListSerializer).gn = function (_this__u8e3s4, size) {
    return this.fn(_this__u8e3s4 instanceof ArrayList ? _this__u8e3s4 : THROW_CCE(), size);
  };
  protoOf(ArrayListSerializer).hn = function (_this__u8e3s4, index, element) {
    _this__u8e3s4.l3(index, element);
  };
  protoOf(ArrayListSerializer).in = function (_this__u8e3s4, index, element) {
    var tmp = _this__u8e3s4 instanceof ArrayList ? _this__u8e3s4 : THROW_CCE();
    return this.hn(tmp, index, (element == null ? true : !(element == null)) ? element : THROW_CCE());
  };
  function HashSetSerializer(eSerializer) {
    CollectionSerializer.call(this, eSerializer);
    this.tn_1 = new HashSetClassDesc(eSerializer.yg());
  }
  protoOf(HashSetSerializer).yg = function () {
    return this.tn_1;
  };
  protoOf(HashSetSerializer).ym = function () {
    return HashSet_init_$Create$();
  };
  protoOf(HashSetSerializer).un = function (_this__u8e3s4) {
    return _this__u8e3s4.k();
  };
  protoOf(HashSetSerializer).an = function (_this__u8e3s4) {
    return this.un(_this__u8e3s4 instanceof HashSet ? _this__u8e3s4 : THROW_CCE());
  };
  protoOf(HashSetSerializer).vn = function (_this__u8e3s4) {
    return _this__u8e3s4;
  };
  protoOf(HashSetSerializer).cn = function (_this__u8e3s4) {
    return this.vn(_this__u8e3s4 instanceof HashSet ? _this__u8e3s4 : THROW_CCE());
  };
  protoOf(HashSetSerializer).wn = function (_this__u8e3s4) {
    var tmp0_elvis_lhs = _this__u8e3s4 instanceof HashSet ? _this__u8e3s4 : null;
    return tmp0_elvis_lhs == null ? HashSet_init_$Create$_0(_this__u8e3s4) : tmp0_elvis_lhs;
  };
  protoOf(HashSetSerializer).en = function (_this__u8e3s4) {
    return this.wn((!(_this__u8e3s4 == null) ? isInterface(_this__u8e3s4, KtSet) : false) ? _this__u8e3s4 : THROW_CCE());
  };
  protoOf(HashSetSerializer).xn = function (_this__u8e3s4, size) {
  };
  protoOf(HashSetSerializer).gn = function (_this__u8e3s4, size) {
    return this.xn(_this__u8e3s4 instanceof HashSet ? _this__u8e3s4 : THROW_CCE(), size);
  };
  protoOf(HashSetSerializer).yn = function (_this__u8e3s4, index, element) {
    _this__u8e3s4.f(element);
  };
  protoOf(HashSetSerializer).in = function (_this__u8e3s4, index, element) {
    var tmp = _this__u8e3s4 instanceof HashSet ? _this__u8e3s4 : THROW_CCE();
    return this.yn(tmp, index, (element == null ? true : !(element == null)) ? element : THROW_CCE());
  };
  function LinkedHashSetSerializer(eSerializer) {
    CollectionSerializer.call(this, eSerializer);
    this.ao_1 = new LinkedHashSetClassDesc(eSerializer.yg());
  }
  protoOf(LinkedHashSetSerializer).yg = function () {
    return this.ao_1;
  };
  protoOf(LinkedHashSetSerializer).ym = function () {
    // Inline function 'kotlin.collections.linkedSetOf' call
    return LinkedHashSet_init_$Create$();
  };
  protoOf(LinkedHashSetSerializer).bo = function (_this__u8e3s4) {
    return _this__u8e3s4.k();
  };
  protoOf(LinkedHashSetSerializer).an = function (_this__u8e3s4) {
    return this.bo(_this__u8e3s4 instanceof LinkedHashSet ? _this__u8e3s4 : THROW_CCE());
  };
  protoOf(LinkedHashSetSerializer).co = function (_this__u8e3s4) {
    return _this__u8e3s4;
  };
  protoOf(LinkedHashSetSerializer).cn = function (_this__u8e3s4) {
    return this.co(_this__u8e3s4 instanceof LinkedHashSet ? _this__u8e3s4 : THROW_CCE());
  };
  protoOf(LinkedHashSetSerializer).wn = function (_this__u8e3s4) {
    var tmp0_elvis_lhs = _this__u8e3s4 instanceof LinkedHashSet ? _this__u8e3s4 : null;
    return tmp0_elvis_lhs == null ? LinkedHashSet_init_$Create$_0(_this__u8e3s4) : tmp0_elvis_lhs;
  };
  protoOf(LinkedHashSetSerializer).en = function (_this__u8e3s4) {
    return this.wn((!(_this__u8e3s4 == null) ? isInterface(_this__u8e3s4, KtSet) : false) ? _this__u8e3s4 : THROW_CCE());
  };
  protoOf(LinkedHashSetSerializer).do = function (_this__u8e3s4, size) {
  };
  protoOf(LinkedHashSetSerializer).gn = function (_this__u8e3s4, size) {
    return this.do(_this__u8e3s4 instanceof LinkedHashSet ? _this__u8e3s4 : THROW_CCE(), size);
  };
  protoOf(LinkedHashSetSerializer).eo = function (_this__u8e3s4, index, element) {
    _this__u8e3s4.f(element);
  };
  protoOf(LinkedHashSetSerializer).in = function (_this__u8e3s4, index, element) {
    var tmp = _this__u8e3s4 instanceof LinkedHashSet ? _this__u8e3s4 : THROW_CCE();
    return this.eo(tmp, index, (element == null ? true : !(element == null)) ? element : THROW_CCE());
  };
  function HashMapSerializer(kSerializer, vSerializer) {
    MapLikeSerializer.call(this, kSerializer, vSerializer);
    this.ho_1 = new HashMapClassDesc(kSerializer.yg(), vSerializer.yg());
  }
  protoOf(HashMapSerializer).yg = function () {
    return this.ho_1;
  };
  protoOf(HashMapSerializer).io = function (_this__u8e3s4) {
    return _this__u8e3s4.k();
  };
  protoOf(HashMapSerializer).jo = function (_this__u8e3s4) {
    return this.io((!(_this__u8e3s4 == null) ? isInterface(_this__u8e3s4, KtMap) : false) ? _this__u8e3s4 : THROW_CCE());
  };
  protoOf(HashMapSerializer).ko = function (_this__u8e3s4) {
    // Inline function 'kotlin.collections.iterator' call
    return _this__u8e3s4.t1().h();
  };
  protoOf(HashMapSerializer).lo = function (_this__u8e3s4) {
    return this.ko((!(_this__u8e3s4 == null) ? isInterface(_this__u8e3s4, KtMap) : false) ? _this__u8e3s4 : THROW_CCE());
  };
  protoOf(HashMapSerializer).ym = function () {
    return HashMap_init_$Create$();
  };
  protoOf(HashMapSerializer).mo = function (_this__u8e3s4) {
    return imul(_this__u8e3s4.k(), 2);
  };
  protoOf(HashMapSerializer).an = function (_this__u8e3s4) {
    return this.mo(_this__u8e3s4 instanceof HashMap ? _this__u8e3s4 : THROW_CCE());
  };
  protoOf(HashMapSerializer).no = function (_this__u8e3s4) {
    return _this__u8e3s4;
  };
  protoOf(HashMapSerializer).cn = function (_this__u8e3s4) {
    return this.no(_this__u8e3s4 instanceof HashMap ? _this__u8e3s4 : THROW_CCE());
  };
  protoOf(HashMapSerializer).oo = function (_this__u8e3s4) {
    var tmp0_elvis_lhs = _this__u8e3s4 instanceof HashMap ? _this__u8e3s4 : null;
    return tmp0_elvis_lhs == null ? HashMap_init_$Create$_0(_this__u8e3s4) : tmp0_elvis_lhs;
  };
  protoOf(HashMapSerializer).en = function (_this__u8e3s4) {
    return this.oo((!(_this__u8e3s4 == null) ? isInterface(_this__u8e3s4, KtMap) : false) ? _this__u8e3s4 : THROW_CCE());
  };
  protoOf(HashMapSerializer).po = function (_this__u8e3s4, size) {
  };
  protoOf(HashMapSerializer).gn = function (_this__u8e3s4, size) {
    return this.po(_this__u8e3s4 instanceof HashMap ? _this__u8e3s4 : THROW_CCE(), size);
  };
  function LinkedHashMapSerializer(kSerializer, vSerializer) {
    MapLikeSerializer.call(this, kSerializer, vSerializer);
    this.wo_1 = new LinkedHashMapClassDesc(kSerializer.yg(), vSerializer.yg());
  }
  protoOf(LinkedHashMapSerializer).yg = function () {
    return this.wo_1;
  };
  protoOf(LinkedHashMapSerializer).io = function (_this__u8e3s4) {
    return _this__u8e3s4.k();
  };
  protoOf(LinkedHashMapSerializer).jo = function (_this__u8e3s4) {
    return this.io((!(_this__u8e3s4 == null) ? isInterface(_this__u8e3s4, KtMap) : false) ? _this__u8e3s4 : THROW_CCE());
  };
  protoOf(LinkedHashMapSerializer).ko = function (_this__u8e3s4) {
    // Inline function 'kotlin.collections.iterator' call
    return _this__u8e3s4.t1().h();
  };
  protoOf(LinkedHashMapSerializer).lo = function (_this__u8e3s4) {
    return this.ko((!(_this__u8e3s4 == null) ? isInterface(_this__u8e3s4, KtMap) : false) ? _this__u8e3s4 : THROW_CCE());
  };
  protoOf(LinkedHashMapSerializer).ym = function () {
    return LinkedHashMap_init_$Create$();
  };
  protoOf(LinkedHashMapSerializer).xo = function (_this__u8e3s4) {
    return imul(_this__u8e3s4.k(), 2);
  };
  protoOf(LinkedHashMapSerializer).an = function (_this__u8e3s4) {
    return this.xo(_this__u8e3s4 instanceof LinkedHashMap ? _this__u8e3s4 : THROW_CCE());
  };
  protoOf(LinkedHashMapSerializer).yo = function (_this__u8e3s4) {
    return _this__u8e3s4;
  };
  protoOf(LinkedHashMapSerializer).cn = function (_this__u8e3s4) {
    return this.yo(_this__u8e3s4 instanceof LinkedHashMap ? _this__u8e3s4 : THROW_CCE());
  };
  protoOf(LinkedHashMapSerializer).oo = function (_this__u8e3s4) {
    var tmp0_elvis_lhs = _this__u8e3s4 instanceof LinkedHashMap ? _this__u8e3s4 : null;
    return tmp0_elvis_lhs == null ? LinkedHashMap_init_$Create$_0(_this__u8e3s4) : tmp0_elvis_lhs;
  };
  protoOf(LinkedHashMapSerializer).en = function (_this__u8e3s4) {
    return this.oo((!(_this__u8e3s4 == null) ? isInterface(_this__u8e3s4, KtMap) : false) ? _this__u8e3s4 : THROW_CCE());
  };
  protoOf(LinkedHashMapSerializer).zo = function (_this__u8e3s4, size) {
  };
  protoOf(LinkedHashMapSerializer).gn = function (_this__u8e3s4, size) {
    return this.zo(_this__u8e3s4 instanceof LinkedHashMap ? _this__u8e3s4 : THROW_CCE(), size);
  };
  function ReferenceArraySerializer(kClass, eSerializer) {
    CollectionLikeSerializer.call(this, eSerializer);
    this.bp_1 = kClass;
    this.cp_1 = new ArrayClassDesc(eSerializer.yg());
  }
  protoOf(ReferenceArraySerializer).yg = function () {
    return this.cp_1;
  };
  protoOf(ReferenceArraySerializer).dp = function (_this__u8e3s4) {
    return _this__u8e3s4.length;
  };
  protoOf(ReferenceArraySerializer).jo = function (_this__u8e3s4) {
    return this.dp((!(_this__u8e3s4 == null) ? isArray(_this__u8e3s4) : false) ? _this__u8e3s4 : THROW_CCE());
  };
  protoOf(ReferenceArraySerializer).ep = function (_this__u8e3s4) {
    return arrayIterator(_this__u8e3s4);
  };
  protoOf(ReferenceArraySerializer).lo = function (_this__u8e3s4) {
    return this.ep((!(_this__u8e3s4 == null) ? isArray(_this__u8e3s4) : false) ? _this__u8e3s4 : THROW_CCE());
  };
  protoOf(ReferenceArraySerializer).ym = function () {
    // Inline function 'kotlin.collections.arrayListOf' call
    return ArrayList_init_$Create$_0();
  };
  protoOf(ReferenceArraySerializer).fp = function (_this__u8e3s4) {
    return _this__u8e3s4.k();
  };
  protoOf(ReferenceArraySerializer).an = function (_this__u8e3s4) {
    return this.fp(_this__u8e3s4 instanceof ArrayList ? _this__u8e3s4 : THROW_CCE());
  };
  protoOf(ReferenceArraySerializer).gp = function (_this__u8e3s4) {
    return toNativeArrayImpl(_this__u8e3s4, this.bp_1);
  };
  protoOf(ReferenceArraySerializer).cn = function (_this__u8e3s4) {
    return this.gp(_this__u8e3s4 instanceof ArrayList ? _this__u8e3s4 : THROW_CCE());
  };
  protoOf(ReferenceArraySerializer).hp = function (_this__u8e3s4) {
    return ArrayList_init_$Create$_1(asList(_this__u8e3s4));
  };
  protoOf(ReferenceArraySerializer).en = function (_this__u8e3s4) {
    return this.hp((!(_this__u8e3s4 == null) ? isArray(_this__u8e3s4) : false) ? _this__u8e3s4 : THROW_CCE());
  };
  protoOf(ReferenceArraySerializer).ip = function (_this__u8e3s4, size) {
    return _this__u8e3s4.e4(size);
  };
  protoOf(ReferenceArraySerializer).gn = function (_this__u8e3s4, size) {
    return this.ip(_this__u8e3s4 instanceof ArrayList ? _this__u8e3s4 : THROW_CCE(), size);
  };
  protoOf(ReferenceArraySerializer).jp = function (_this__u8e3s4, index, element) {
    _this__u8e3s4.l3(index, element);
  };
  protoOf(ReferenceArraySerializer).in = function (_this__u8e3s4, index, element) {
    var tmp = _this__u8e3s4 instanceof ArrayList ? _this__u8e3s4 : THROW_CCE();
    return this.jp(tmp, index, (element == null ? true : !(element == null)) ? element : THROW_CCE());
  };
  function CollectionSerializer(element) {
    CollectionLikeSerializer.call(this, element);
  }
  protoOf(CollectionSerializer).kn = function (_this__u8e3s4) {
    return _this__u8e3s4.k();
  };
  protoOf(CollectionSerializer).jo = function (_this__u8e3s4) {
    return this.kn((!(_this__u8e3s4 == null) ? isInterface(_this__u8e3s4, Collection) : false) ? _this__u8e3s4 : THROW_CCE());
  };
  protoOf(CollectionSerializer).ln = function (_this__u8e3s4) {
    return _this__u8e3s4.h();
  };
  protoOf(CollectionSerializer).lo = function (_this__u8e3s4) {
    return this.ln((!(_this__u8e3s4 == null) ? isInterface(_this__u8e3s4, Collection) : false) ? _this__u8e3s4 : THROW_CCE());
  };
  function MapLikeSerializer(keySerializer, valueSerializer) {
    AbstractCollectionSerializer.call(this);
    this.qo_1 = keySerializer;
    this.ro_1 = valueSerializer;
  }
  protoOf(MapLikeSerializer).so = function (decoder, builder, startIndex, size) {
    // Inline function 'kotlin.require' call
    if (!(size >= 0)) {
      var message = 'Size must be known in advance when using READ_ALL';
      throw IllegalArgumentException_init_$Create$(toString(message));
    }
    var progression = step(until(0, imul(size, 2)), 2);
    var inductionVariable = progression.s_1;
    var last = progression.t_1;
    var step_0 = progression.u_1;
    if (step_0 > 0 && inductionVariable <= last || (step_0 < 0 && last <= inductionVariable))
      do {
        var index = inductionVariable;
        inductionVariable = inductionVariable + step_0 | 0;
        this.to(decoder, startIndex + index | 0, builder, false);
      }
       while (!(index === last));
  };
  protoOf(MapLikeSerializer).on = function (decoder, builder, startIndex, size) {
    return this.so(decoder, (!(builder == null) ? isInterface(builder, KtMutableMap) : false) ? builder : THROW_CCE(), startIndex, size);
  };
  protoOf(MapLikeSerializer).to = function (decoder, index, builder, checkIndex) {
    var key = decoder.mk(this.yg(), index, this.qo_1);
    var tmp;
    if (checkIndex) {
      // Inline function 'kotlin.also' call
      var this_0 = decoder.pk(this.yg());
      // Inline function 'kotlin.require' call
      if (!(this_0 === (index + 1 | 0))) {
        var message = 'Value must follow key in a map, index for key: ' + index + ', returned index for value: ' + this_0;
        throw IllegalArgumentException_init_$Create$(toString(message));
      }
      tmp = this_0;
    } else {
      tmp = index + 1 | 0;
    }
    var vIndex = tmp;
    var tmp_0;
    var tmp_1;
    if (builder.o1(key)) {
      var tmp_2 = this.ro_1.yg().di();
      tmp_1 = !(tmp_2 instanceof PrimitiveKind);
    } else {
      tmp_1 = false;
    }
    if (tmp_1) {
      tmp_0 = decoder.lk(this.yg(), vIndex, this.ro_1, getValue(builder, key));
    } else {
      tmp_0 = decoder.mk(this.yg(), vIndex, this.ro_1);
    }
    var value = tmp_0;
    // Inline function 'kotlin.collections.set' call
    builder.u1(key, value);
  };
  protoOf(MapLikeSerializer).pn = function (decoder, index, builder, checkIndex) {
    return this.to(decoder, index, (!(builder == null) ? isInterface(builder, KtMutableMap) : false) ? builder : THROW_CCE(), checkIndex);
  };
  protoOf(MapLikeSerializer).nn = function (encoder, value) {
    var size = this.jo(value);
    // Inline function 'kotlinx.serialization.encoding.encodeCollection' call
    var descriptor = this.yg();
    var composite = encoder.sl(descriptor, size);
    var iterator = this.lo(value);
    var index = 0;
    // Inline function 'kotlin.collections.forEach' call
    // Inline function 'kotlin.collections.iterator' call
    var _iterator__ex2g4s = iterator;
    while (_iterator__ex2g4s.i()) {
      var element = _iterator__ex2g4s.j();
      // Inline function 'kotlin.collections.component1' call
      var k = element.m1();
      // Inline function 'kotlin.collections.component2' call
      var v = element.n1();
      var tmp = this.yg();
      var _unary__edvuaz = index;
      index = _unary__edvuaz + 1 | 0;
      composite.pl(tmp, _unary__edvuaz, this.qo_1, k);
      var tmp_0 = this.yg();
      var _unary__edvuaz_0 = index;
      index = _unary__edvuaz_0 + 1 | 0;
      composite.pl(tmp_0, _unary__edvuaz_0, this.ro_1, v);
    }
    composite.ak(descriptor);
  };
  protoOf(MapLikeSerializer).zg = function (encoder, value) {
    return this.nn(encoder, (value == null ? true : !(value == null)) ? value : THROW_CCE());
  };
  function CollectionLikeSerializer(elementSerializer) {
    AbstractCollectionSerializer.call(this);
    this.mn_1 = elementSerializer;
  }
  protoOf(CollectionLikeSerializer).nn = function (encoder, value) {
    var size = this.jo(value);
    // Inline function 'kotlinx.serialization.encoding.encodeCollection' call
    var descriptor = this.yg();
    var composite = encoder.sl(descriptor, size);
    var iterator = this.lo(value);
    var inductionVariable = 0;
    if (inductionVariable < size)
      do {
        var index = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        composite.pl(this.yg(), index, this.mn_1, iterator.j());
      }
       while (inductionVariable < size);
    composite.ak(descriptor);
  };
  protoOf(CollectionLikeSerializer).zg = function (encoder, value) {
    return this.nn(encoder, (value == null ? true : !(value == null)) ? value : THROW_CCE());
  };
  protoOf(CollectionLikeSerializer).on = function (decoder, builder, startIndex, size) {
    // Inline function 'kotlin.require' call
    if (!(size >= 0)) {
      var message = 'Size must be known in advance when using READ_ALL';
      throw IllegalArgumentException_init_$Create$(toString(message));
    }
    var inductionVariable = 0;
    if (inductionVariable < size)
      do {
        var index = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        this.pn(decoder, startIndex + index | 0, builder, false);
      }
       while (inductionVariable < size);
  };
  protoOf(CollectionLikeSerializer).pn = function (decoder, index, builder, checkIndex) {
    this.in(builder, index, decoder.mk(this.yg(), index, this.mn_1));
  };
  function readSize($this, decoder, builder) {
    var size = decoder.qk($this.yg());
    $this.gn(builder, size);
    return size;
  }
  function AbstractCollectionSerializer() {
  }
  protoOf(AbstractCollectionSerializer).rn = function (decoder, previous) {
    var tmp1_elvis_lhs = previous == null ? null : this.en(previous);
    var builder = tmp1_elvis_lhs == null ? this.ym() : tmp1_elvis_lhs;
    var startIndex = this.an(builder);
    var compositeDecoder = decoder.zj(this.yg());
    if (compositeDecoder.ok()) {
      this.on(compositeDecoder, builder, startIndex, readSize(this, compositeDecoder, builder));
    } else {
      $l$loop: while (true) {
        var index = compositeDecoder.pk(this.yg());
        if (index === -1)
          break $l$loop;
        this.qn(compositeDecoder, startIndex + index | 0, builder);
      }
    }
    compositeDecoder.ak(this.yg());
    return this.cn(builder);
  };
  protoOf(AbstractCollectionSerializer).ah = function (decoder) {
    return this.rn(decoder, null);
  };
  protoOf(AbstractCollectionSerializer).qn = function (decoder, index, builder, checkIndex, $super) {
    checkIndex = checkIndex === VOID ? true : checkIndex;
    var tmp;
    if ($super === VOID) {
      this.pn(decoder, index, builder, checkIndex);
      tmp = Unit_instance;
    } else {
      tmp = $super.pn.call(this, decoder, index, builder, checkIndex);
    }
    return tmp;
  };
  function PrimitiveArraySerializer(primitiveSerializer) {
    CollectionLikeSerializer.call(this, primitiveSerializer);
    this.lp_1 = new PrimitiveArrayDescriptor(primitiveSerializer.yg());
  }
  protoOf(PrimitiveArraySerializer).yg = function () {
    return this.lp_1;
  };
  protoOf(PrimitiveArraySerializer).mp = function (_this__u8e3s4) {
    return _this__u8e3s4.np();
  };
  protoOf(PrimitiveArraySerializer).an = function (_this__u8e3s4) {
    return this.mp(_this__u8e3s4 instanceof PrimitiveArrayBuilder ? _this__u8e3s4 : THROW_CCE());
  };
  protoOf(PrimitiveArraySerializer).op = function (_this__u8e3s4) {
    return _this__u8e3s4.pp();
  };
  protoOf(PrimitiveArraySerializer).cn = function (_this__u8e3s4) {
    return this.op(_this__u8e3s4 instanceof PrimitiveArrayBuilder ? _this__u8e3s4 : THROW_CCE());
  };
  protoOf(PrimitiveArraySerializer).qp = function (_this__u8e3s4, size) {
    return _this__u8e3s4.rp(size);
  };
  protoOf(PrimitiveArraySerializer).gn = function (_this__u8e3s4, size) {
    return this.qp(_this__u8e3s4 instanceof PrimitiveArrayBuilder ? _this__u8e3s4 : THROW_CCE(), size);
  };
  protoOf(PrimitiveArraySerializer).sp = function (_this__u8e3s4) {
    var message = 'This method lead to boxing and must not be used, use writeContents instead';
    throw IllegalStateException_init_$Create$(toString(message));
  };
  protoOf(PrimitiveArraySerializer).lo = function (_this__u8e3s4) {
    return this.sp((_this__u8e3s4 == null ? true : !(_this__u8e3s4 == null)) ? _this__u8e3s4 : THROW_CCE());
  };
  protoOf(PrimitiveArraySerializer).tp = function (_this__u8e3s4, index, element) {
    var message = 'This method lead to boxing and must not be used, use Builder.append instead';
    throw IllegalStateException_init_$Create$(toString(message));
  };
  protoOf(PrimitiveArraySerializer).in = function (_this__u8e3s4, index, element) {
    var tmp = _this__u8e3s4 instanceof PrimitiveArrayBuilder ? _this__u8e3s4 : THROW_CCE();
    return this.tp(tmp, index, (element == null ? true : !(element == null)) ? element : THROW_CCE());
  };
  protoOf(PrimitiveArraySerializer).ym = function () {
    return this.en(this.up());
  };
  protoOf(PrimitiveArraySerializer).xp = function (encoder, value) {
    var size = this.jo(value);
    // Inline function 'kotlinx.serialization.encoding.encodeCollection' call
    var descriptor = this.lp_1;
    var composite = encoder.sl(descriptor, size);
    this.wp(composite, value, size);
    composite.ak(descriptor);
  };
  protoOf(PrimitiveArraySerializer).zg = function (encoder, value) {
    return this.xp(encoder, (value == null ? true : !(value == null)) ? value : THROW_CCE());
  };
  protoOf(PrimitiveArraySerializer).nn = function (encoder, value) {
    return this.xp(encoder, (value == null ? true : !(value == null)) ? value : THROW_CCE());
  };
  protoOf(PrimitiveArraySerializer).ah = function (decoder) {
    return this.rn(decoder, null);
  };
  function PrimitiveArrayBuilder() {
  }
  protoOf(PrimitiveArrayBuilder).yp = function (requiredCapacity, $super) {
    requiredCapacity = requiredCapacity === VOID ? this.np() + 1 | 0 : requiredCapacity;
    var tmp;
    if ($super === VOID) {
      this.rp(requiredCapacity);
      tmp = Unit_instance;
    } else {
      tmp = $super.rp.call(this, requiredCapacity);
    }
    return tmp;
  };
  function Companion() {
    Companion_instance_0 = this;
    this.zp_1 = longArray(0);
  }
  var Companion_instance_0;
  function Companion_getInstance_8() {
    if (Companion_instance_0 == null)
      new Companion();
    return Companion_instance_0;
  }
  function prepareHighMarksArray($this, elementsCount) {
    var slotsCount = (elementsCount - 1 | 0) >>> 6 | 0;
    var elementsInLastSlot = elementsCount & 63;
    var highMarks = longArray(slotsCount);
    if (!(elementsInLastSlot === 0)) {
      highMarks[get_lastIndex(highMarks)] = shiftLeft(new Long(-1, -1), elementsCount);
    }
    return highMarks;
  }
  function markHigh($this, index) {
    var slot = (index >>> 6 | 0) - 1 | 0;
    var offsetInSlot = index & 63;
    $this.dq_1[slot] = bitwiseOr($this.dq_1[slot], shiftLeft(new Long(1, 0), offsetInSlot));
  }
  function nextUnmarkedHighIndex($this) {
    var inductionVariable = 0;
    var last = $this.dq_1.length - 1 | 0;
    if (inductionVariable <= last)
      do {
        var slot = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        var slotOffset = imul(slot + 1 | 0, 64);
        var slotMarks = $this.dq_1[slot];
        while (!equalsLong(slotMarks, new Long(-1, -1))) {
          var indexInSlot = countTrailingZeroBits(invert(slotMarks));
          slotMarks = bitwiseOr(slotMarks, shiftLeft(new Long(1, 0), indexInSlot));
          var index = slotOffset + indexInSlot | 0;
          if ($this.bq_1($this.aq_1, index)) {
            $this.dq_1[slot] = slotMarks;
            return index;
          }
        }
        $this.dq_1[slot] = slotMarks;
      }
       while (inductionVariable <= last);
    return -1;
  }
  function ElementMarker(descriptor, readIfAbsent) {
    Companion_getInstance_8();
    this.aq_1 = descriptor;
    this.bq_1 = readIfAbsent;
    var elementsCount = this.aq_1.fi();
    if (elementsCount <= 64) {
      var tmp = this;
      var tmp_0;
      if (elementsCount === 64) {
        tmp_0 = new Long(0, 0);
      } else {
        tmp_0 = shiftLeft(new Long(-1, -1), elementsCount);
      }
      tmp.cq_1 = tmp_0;
      this.dq_1 = Companion_getInstance_8().zp_1;
    } else {
      this.cq_1 = new Long(0, 0);
      this.dq_1 = prepareHighMarksArray(this, elementsCount);
    }
  }
  protoOf(ElementMarker).eq = function (index) {
    if (index < 64) {
      this.cq_1 = bitwiseOr(this.cq_1, shiftLeft(new Long(1, 0), index));
    } else {
      markHigh(this, index);
    }
  };
  protoOf(ElementMarker).fq = function () {
    var elementsCount = this.aq_1.fi();
    while (!equalsLong(this.cq_1, new Long(-1, -1))) {
      var index = countTrailingZeroBits(invert(this.cq_1));
      this.cq_1 = bitwiseOr(this.cq_1, shiftLeft(new Long(1, 0), index));
      if (this.bq_1(this.aq_1, index)) {
        return index;
      }
    }
    if (elementsCount > 64) {
      return nextUnmarkedHighIndex(this);
    }
    return -1;
  };
  function createSimpleEnumSerializer(serialName, values) {
    return new EnumSerializer(serialName, values);
  }
  function createUnmarkedDescriptor($this, serialName) {
    var d = new EnumDescriptor(serialName, $this.gq_1.length);
    // Inline function 'kotlin.collections.forEach' call
    var indexedObject = $this.gq_1;
    var inductionVariable = 0;
    var last = indexedObject.length;
    while (inductionVariable < last) {
      var element = indexedObject[inductionVariable];
      inductionVariable = inductionVariable + 1 | 0;
      d.vq(element.a2_1);
    }
    return d;
  }
  function EnumSerializer$descriptor$delegate$lambda(this$0, $serialName) {
    return function () {
      var tmp0_elvis_lhs = this$0.hq_1;
      return tmp0_elvis_lhs == null ? createUnmarkedDescriptor(this$0, $serialName) : tmp0_elvis_lhs;
    };
  }
  function EnumSerializer$_get_descriptor_$ref_j67dlw() {
    return function (p0) {
      return p0.yg();
    };
  }
  function EnumSerializer(serialName, values) {
    this.gq_1 = values;
    this.hq_1 = null;
    var tmp = this;
    tmp.iq_1 = lazy_0(EnumSerializer$descriptor$delegate$lambda(this, serialName));
  }
  protoOf(EnumSerializer).yg = function () {
    var tmp0 = this.iq_1;
    var tmp = KProperty1;
    // Inline function 'kotlin.getValue' call
    getPropertyCallableRef('descriptor', 1, tmp, EnumSerializer$_get_descriptor_$ref_j67dlw(), null);
    return tmp0.n1();
  };
  protoOf(EnumSerializer).wq = function (encoder, value) {
    var index = indexOf(this.gq_1, value);
    if (index === -1) {
      throw SerializationException_init_$Create$_0(toString(value) + ' is not a valid enum ' + this.yg().ci() + ', ' + ('must be one of ' + contentToString(this.gq_1)));
    }
    encoder.dl(this.yg(), index);
  };
  protoOf(EnumSerializer).zg = function (encoder, value) {
    return this.wq(encoder, value instanceof Enum ? value : THROW_CCE());
  };
  protoOf(EnumSerializer).ah = function (decoder) {
    var index = decoder.vj(this.yg());
    if (!(0 <= index ? index <= (this.gq_1.length - 1 | 0) : false)) {
      throw SerializationException_init_$Create$_0('' + index + ' is not among valid ' + this.yg().ci() + ' enum values, ' + ('values size is ' + this.gq_1.length));
    }
    return this.gq_1[index];
  };
  protoOf(EnumSerializer).toString = function () {
    return 'kotlinx.serialization.internal.EnumSerializer<' + this.yg().ci() + '>';
  };
  function _get_elementDescriptors__y23q9p($this) {
    var tmp0 = $this.kr_1;
    var tmp = KProperty1;
    // Inline function 'kotlin.getValue' call
    getPropertyCallableRef('elementDescriptors', 1, tmp, EnumDescriptor$_get_elementDescriptors_$ref_5lvk4a(), null);
    return tmp0.n1();
  }
  function EnumDescriptor$elementDescriptors$delegate$lambda($elementsCount, $name, this$0) {
    return function () {
      var tmp = 0;
      var tmp_0 = $elementsCount;
      // Inline function 'kotlin.arrayOfNulls' call
      var tmp_1 = Array(tmp_0);
      while (tmp < tmp_0) {
        var tmp_2 = tmp;
        tmp_1[tmp_2] = buildSerialDescriptor($name + '.' + this$0.hi(tmp_2), OBJECT_getInstance(), []);
        tmp = tmp + 1 | 0;
      }
      return tmp_1;
    };
  }
  function EnumDescriptor$_get_elementDescriptors_$ref_5lvk4a() {
    return function (p0) {
      return _get_elementDescriptors__y23q9p(p0);
    };
  }
  function EnumDescriptor(name, elementsCount) {
    PluginGeneratedSerialDescriptor.call(this, name, VOID, elementsCount);
    this.jr_1 = ENUM_getInstance();
    var tmp = this;
    tmp.kr_1 = lazy_0(EnumDescriptor$elementDescriptors$delegate$lambda(elementsCount, name, this));
  }
  protoOf(EnumDescriptor).di = function () {
    return this.jr_1;
  };
  protoOf(EnumDescriptor).ki = function (index) {
    return getChecked(_get_elementDescriptors__y23q9p(this), index);
  };
  protoOf(EnumDescriptor).equals = function (other) {
    if (this === other)
      return true;
    if (other == null)
      return false;
    if (!(!(other == null) ? isInterface(other, SerialDescriptor) : false))
      return false;
    if (!(other.di() === ENUM_getInstance()))
      return false;
    if (!(this.ci() === other.ci()))
      return false;
    if (!equals(cachedSerialNames(this), cachedSerialNames(other)))
      return false;
    return true;
  };
  protoOf(EnumDescriptor).toString = function () {
    return joinToString(get_elementNames(this), ', ', this.ci() + '(', ')');
  };
  protoOf(EnumDescriptor).hashCode = function () {
    var result = getStringHashCode(this.ci());
    // Inline function 'kotlinx.serialization.internal.elementsHashCodeBy' call
    // Inline function 'kotlin.collections.fold' call
    var accumulator = 1;
    var _iterator__ex2g4s = get_elementNames(this).h();
    while (_iterator__ex2g4s.i()) {
      var element = _iterator__ex2g4s.j();
      var hash = accumulator;
      var tmp = imul(31, hash);
      // Inline function 'kotlin.hashCode' call
      var tmp1_elvis_lhs = element == null ? null : hashCode(element);
      accumulator = tmp + (tmp1_elvis_lhs == null ? 0 : tmp1_elvis_lhs) | 0;
    }
    var elementsHashCode = accumulator;
    result = imul(31, result) + elementsHashCode | 0;
    return result;
  };
  function InlinePrimitiveDescriptor(name, primitiveSerializer) {
    return new InlineClassDescriptor(name, new InlinePrimitiveDescriptor$1(primitiveSerializer));
  }
  function InlineClassDescriptor(name, generatedSerializer) {
    PluginGeneratedSerialDescriptor.call(this, name, generatedSerializer, 1);
    this.zr_1 = true;
  }
  protoOf(InlineClassDescriptor).ei = function () {
    return this.zr_1;
  };
  protoOf(InlineClassDescriptor).hashCode = function () {
    return imul(protoOf(PluginGeneratedSerialDescriptor).hashCode.call(this), 31);
  };
  protoOf(InlineClassDescriptor).equals = function (other) {
    var tmp$ret$0;
    $l$block_5: {
      // Inline function 'kotlinx.serialization.internal.equalsImpl' call
      if (this === other) {
        tmp$ret$0 = true;
        break $l$block_5;
      }
      if (!(other instanceof InlineClassDescriptor)) {
        tmp$ret$0 = false;
        break $l$block_5;
      }
      if (!(this.ci() === other.ci())) {
        tmp$ret$0 = false;
        break $l$block_5;
      }
      if (!(other.zr_1 && contentEquals(this.lr(), other.lr()))) {
        tmp$ret$0 = false;
        break $l$block_5;
      }
      if (!(this.fi() === other.fi())) {
        tmp$ret$0 = false;
        break $l$block_5;
      }
      var inductionVariable = 0;
      var last = this.fi();
      if (inductionVariable < last)
        do {
          var index = inductionVariable;
          inductionVariable = inductionVariable + 1 | 0;
          if (!(this.ki(index).ci() === other.ki(index).ci())) {
            tmp$ret$0 = false;
            break $l$block_5;
          }
          if (!equals(this.ki(index).di(), other.ki(index).di())) {
            tmp$ret$0 = false;
            break $l$block_5;
          }
        }
         while (inductionVariable < last);
      tmp$ret$0 = true;
    }
    return tmp$ret$0;
  };
  function InlinePrimitiveDescriptor$1($primitiveSerializer) {
    this.as_1 = $primitiveSerializer;
  }
  protoOf(InlinePrimitiveDescriptor$1).bs = function () {
    // Inline function 'kotlin.arrayOf' call
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    return [this.as_1];
  };
  protoOf(InlinePrimitiveDescriptor$1).yg = function () {
    var message = 'unsupported';
    throw IllegalStateException_init_$Create$(toString(message));
  };
  protoOf(InlinePrimitiveDescriptor$1).zg = function (encoder, value) {
    // Inline function 'kotlin.error' call
    var message = 'unsupported';
    throw IllegalStateException_init_$Create$(toString(message));
  };
  protoOf(InlinePrimitiveDescriptor$1).ah = function (decoder) {
    // Inline function 'kotlin.error' call
    var message = 'unsupported';
    throw IllegalStateException_init_$Create$(toString(message));
  };
  function jsonCachedSerialNames(_this__u8e3s4) {
    return cachedSerialNames(_this__u8e3s4);
  }
  function NoOpEncoder() {
    NoOpEncoder_instance = this;
    AbstractEncoder.call(this);
    this.ds_1 = EmptySerializersModule_0();
  }
  protoOf(NoOpEncoder).nk = function () {
    return this.ds_1;
  };
  protoOf(NoOpEncoder).sk = function (value) {
    return Unit_instance;
  };
  protoOf(NoOpEncoder).tk = function () {
    return Unit_instance;
  };
  protoOf(NoOpEncoder).uk = function (value) {
    return Unit_instance;
  };
  protoOf(NoOpEncoder).vk = function (value) {
    return Unit_instance;
  };
  protoOf(NoOpEncoder).wk = function (value) {
    return Unit_instance;
  };
  protoOf(NoOpEncoder).xk = function (value) {
    return Unit_instance;
  };
  protoOf(NoOpEncoder).yk = function (value) {
    return Unit_instance;
  };
  protoOf(NoOpEncoder).zk = function (value) {
    return Unit_instance;
  };
  protoOf(NoOpEncoder).al = function (value) {
    return Unit_instance;
  };
  protoOf(NoOpEncoder).bl = function (value) {
    return Unit_instance;
  };
  protoOf(NoOpEncoder).cl = function (value) {
    return Unit_instance;
  };
  protoOf(NoOpEncoder).dl = function (enumDescriptor, index) {
    return Unit_instance;
  };
  var NoOpEncoder_instance;
  function NoOpEncoder_getInstance() {
    if (NoOpEncoder_instance == null)
      new NoOpEncoder();
    return NoOpEncoder_instance;
  }
  function error($this) {
    throw IllegalStateException_init_$Create$('Descriptor for type `kotlin.Nothing` does not have elements');
  }
  function NothingSerialDescriptor() {
    NothingSerialDescriptor_instance = this;
    this.es_1 = OBJECT_getInstance();
    this.fs_1 = 'kotlin.Nothing';
  }
  protoOf(NothingSerialDescriptor).di = function () {
    return this.es_1;
  };
  protoOf(NothingSerialDescriptor).ci = function () {
    return this.fs_1;
  };
  protoOf(NothingSerialDescriptor).fi = function () {
    return 0;
  };
  protoOf(NothingSerialDescriptor).hi = function (index) {
    error(this);
  };
  protoOf(NothingSerialDescriptor).ii = function (name) {
    error(this);
  };
  protoOf(NothingSerialDescriptor).li = function (index) {
    error(this);
  };
  protoOf(NothingSerialDescriptor).ki = function (index) {
    error(this);
  };
  protoOf(NothingSerialDescriptor).ji = function (index) {
    error(this);
  };
  protoOf(NothingSerialDescriptor).toString = function () {
    return 'NothingSerialDescriptor';
  };
  protoOf(NothingSerialDescriptor).equals = function (other) {
    return this === other;
  };
  protoOf(NothingSerialDescriptor).hashCode = function () {
    return getStringHashCode(this.fs_1) + imul(31, this.es_1.hashCode()) | 0;
  };
  var NothingSerialDescriptor_instance;
  function NothingSerialDescriptor_getInstance() {
    if (NothingSerialDescriptor_instance == null)
      new NothingSerialDescriptor();
    return NothingSerialDescriptor_instance;
  }
  function NullableSerializer(serializer) {
    this.gs_1 = serializer;
    this.hs_1 = new SerialDescriptorForNullable(this.gs_1.yg());
  }
  protoOf(NullableSerializer).yg = function () {
    return this.hs_1;
  };
  protoOf(NullableSerializer).is = function (encoder, value) {
    if (!(value == null)) {
      encoder.rl();
      encoder.ql(this.gs_1, value);
    } else {
      encoder.tk();
    }
  };
  protoOf(NullableSerializer).zg = function (encoder, value) {
    return this.is(encoder, (value == null ? true : !(value == null)) ? value : THROW_CCE());
  };
  protoOf(NullableSerializer).ah = function (decoder) {
    return decoder.kj() ? decoder.yj(this.gs_1) : decoder.lj();
  };
  protoOf(NullableSerializer).equals = function (other) {
    if (this === other)
      return true;
    if (other == null || !getKClassFromExpression(this).equals(getKClassFromExpression(other)))
      return false;
    if (!(other instanceof NullableSerializer))
      THROW_CCE();
    if (!equals(this.gs_1, other.gs_1))
      return false;
    return true;
  };
  protoOf(NullableSerializer).hashCode = function () {
    return hashCode(this.gs_1);
  };
  function SerialDescriptorForNullable(original) {
    this.mi_1 = original;
    this.ni_1 = this.mi_1.ci() + '?';
    this.oi_1 = cachedSerialNames(this.mi_1);
  }
  protoOf(SerialDescriptorForNullable).ci = function () {
    return this.ni_1;
  };
  protoOf(SerialDescriptorForNullable).ij = function () {
    return this.oi_1;
  };
  protoOf(SerialDescriptorForNullable).yh = function () {
    return true;
  };
  protoOf(SerialDescriptorForNullable).equals = function (other) {
    if (this === other)
      return true;
    if (!(other instanceof SerialDescriptorForNullable))
      return false;
    if (!equals(this.mi_1, other.mi_1))
      return false;
    return true;
  };
  protoOf(SerialDescriptorForNullable).toString = function () {
    return toString(this.mi_1) + '?';
  };
  protoOf(SerialDescriptorForNullable).hashCode = function () {
    return imul(hashCode(this.mi_1), 31);
  };
  protoOf(SerialDescriptorForNullable).di = function () {
    return this.mi_1.di();
  };
  protoOf(SerialDescriptorForNullable).ei = function () {
    return this.mi_1.ei();
  };
  protoOf(SerialDescriptorForNullable).fi = function () {
    return this.mi_1.fi();
  };
  protoOf(SerialDescriptorForNullable).gi = function () {
    return this.mi_1.gi();
  };
  protoOf(SerialDescriptorForNullable).hi = function (index) {
    return this.mi_1.hi(index);
  };
  protoOf(SerialDescriptorForNullable).ii = function (name) {
    return this.mi_1.ii(name);
  };
  protoOf(SerialDescriptorForNullable).ji = function (index) {
    return this.mi_1.ji(index);
  };
  protoOf(SerialDescriptorForNullable).ki = function (index) {
    return this.mi_1.ki(index);
  };
  protoOf(SerialDescriptorForNullable).li = function (index) {
    return this.mi_1.li(index);
  };
  function ObjectSerializer$descriptor$delegate$lambda$lambda(this$0) {
    return function ($this$buildSerialDescriptor) {
      $this$buildSerialDescriptor.dh_1 = this$0.ks_1;
      return Unit_instance;
    };
  }
  function ObjectSerializer$descriptor$delegate$lambda($serialName, this$0) {
    return function () {
      var tmp = OBJECT_getInstance();
      return buildSerialDescriptor($serialName, tmp, [], ObjectSerializer$descriptor$delegate$lambda$lambda(this$0));
    };
  }
  function ObjectSerializer$_get_descriptor_$ref_7z4xb6() {
    return function (p0) {
      return p0.yg();
    };
  }
  function ObjectSerializer(serialName, objectInstance) {
    this.js_1 = objectInstance;
    this.ks_1 = emptyList();
    var tmp = this;
    var tmp_0 = LazyThreadSafetyMode_PUBLICATION_getInstance();
    tmp.ls_1 = lazy(tmp_0, ObjectSerializer$descriptor$delegate$lambda(serialName, this));
  }
  protoOf(ObjectSerializer).yg = function () {
    var tmp0 = this.ls_1;
    var tmp = KProperty1;
    // Inline function 'kotlin.getValue' call
    getPropertyCallableRef('descriptor', 1, tmp, ObjectSerializer$_get_descriptor_$ref_7z4xb6(), null);
    return tmp0.n1();
  };
  protoOf(ObjectSerializer).oh = function (encoder, value) {
    encoder.zj(this.yg()).ak(this.yg());
  };
  protoOf(ObjectSerializer).zg = function (encoder, value) {
    return this.oh(encoder, !(value == null) ? value : THROW_CCE());
  };
  protoOf(ObjectSerializer).ah = function (decoder) {
    // Inline function 'kotlinx.serialization.encoding.decodeStructure' call
    var descriptor = this.yg();
    var composite = decoder.zj(descriptor);
    var tmp$ret$0;
    $l$block_0: {
      if (composite.ok()) {
        tmp$ret$0 = Unit_instance;
        break $l$block_0;
      }
      var index = composite.pk(this.yg());
      if (index === -1) {
        tmp$ret$0 = Unit_instance;
        break $l$block_0;
      } else
        throw SerializationException_init_$Create$_0('Unexpected index ' + index);
    }
    var result = tmp$ret$0;
    composite.ak(descriptor);
    return this.js_1;
  };
  function get_EMPTY_DESCRIPTOR_ARRAY() {
    _init_properties_Platform_common_kt__3qzecs();
    return EMPTY_DESCRIPTOR_ARRAY;
  }
  var EMPTY_DESCRIPTOR_ARRAY;
  function cachedSerialNames(_this__u8e3s4) {
    _init_properties_Platform_common_kt__3qzecs();
    if (isInterface(_this__u8e3s4, CachedNames))
      return _this__u8e3s4.ij();
    var result = HashSet_init_$Create$_1(_this__u8e3s4.fi());
    var inductionVariable = 0;
    var last = _this__u8e3s4.fi();
    if (inductionVariable < last)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        // Inline function 'kotlin.collections.plusAssign' call
        var element = _this__u8e3s4.hi(i);
        result.f(element);
      }
       while (inductionVariable < last);
    return result;
  }
  function compactArray(_this__u8e3s4) {
    _init_properties_Platform_common_kt__3qzecs();
    // Inline function 'kotlin.takeUnless' call
    var tmp;
    // Inline function 'kotlin.collections.isNullOrEmpty' call
    if (!(_this__u8e3s4 == null || _this__u8e3s4.q())) {
      tmp = _this__u8e3s4;
    } else {
      tmp = null;
    }
    var tmp0_safe_receiver = tmp;
    var tmp_0;
    if (tmp0_safe_receiver == null) {
      tmp_0 = null;
    } else {
      // Inline function 'kotlin.collections.toTypedArray' call
      tmp_0 = copyToArray(tmp0_safe_receiver);
    }
    var tmp1_elvis_lhs = tmp_0;
    return tmp1_elvis_lhs == null ? get_EMPTY_DESCRIPTOR_ARRAY() : tmp1_elvis_lhs;
  }
  function kclass(_this__u8e3s4) {
    _init_properties_Platform_common_kt__3qzecs();
    var t = _this__u8e3s4.s8();
    var tmp;
    if (!(t == null) ? isInterface(t, KClass) : false) {
      tmp = t;
    } else {
      if (!(t == null) ? isInterface(t, KTypeParameter) : false) {
        throw IllegalArgumentException_init_$Create$('Captured type parameter ' + toString(t) + ' from generic non-reified function. ' + ('Such functionality cannot be supported because ' + toString(t) + ' is erased, either specify serializer explicitly or make ') + ('calling function inline with reified ' + toString(t) + '.'));
      } else {
        throw IllegalArgumentException_init_$Create$('Only KClass supported as classifier, got ' + toString_0(t));
      }
    }
    var tmp_0 = tmp;
    return isInterface(tmp_0, KClass) ? tmp_0 : THROW_CCE();
  }
  function typeOrThrow(_this__u8e3s4) {
    _init_properties_Platform_common_kt__3qzecs();
    var tmp0 = _this__u8e3s4.ns_1;
    var tmp$ret$1;
    $l$block: {
      // Inline function 'kotlin.requireNotNull' call
      if (tmp0 == null) {
        var message = 'Star projections in type arguments are not allowed, but had ' + toString_0(_this__u8e3s4.ns_1);
        throw IllegalArgumentException_init_$Create$(toString(message));
      } else {
        tmp$ret$1 = tmp0;
        break $l$block;
      }
    }
    return tmp$ret$1;
  }
  function notRegisteredMessage(_this__u8e3s4) {
    _init_properties_Platform_common_kt__3qzecs();
    var tmp0_elvis_lhs = _this__u8e3s4.h8();
    return notRegisteredMessage_0(tmp0_elvis_lhs == null ? '<local class name not available>' : tmp0_elvis_lhs);
  }
  function notRegisteredMessage_0(className) {
    _init_properties_Platform_common_kt__3qzecs();
    return "Serializer for class '" + className + "' is not found.\n" + "Please ensure that class is marked as '@Serializable' and that the serialization compiler plugin is applied.\n";
  }
  var properties_initialized_Platform_common_kt_i7q4ty;
  function _init_properties_Platform_common_kt__3qzecs() {
    if (!properties_initialized_Platform_common_kt_i7q4ty) {
      properties_initialized_Platform_common_kt_i7q4ty = true;
      // Inline function 'kotlin.arrayOf' call
      // Inline function 'kotlin.js.unsafeCast' call
      // Inline function 'kotlin.js.asDynamic' call
      EMPTY_DESCRIPTOR_ARRAY = [];
    }
  }
  function throwMissingFieldException(seen, goldenMask, descriptor) {
    // Inline function 'kotlin.collections.mutableListOf' call
    var missingFields = ArrayList_init_$Create$_0();
    var missingFieldsBits = goldenMask & ~seen;
    var inductionVariable = 0;
    if (inductionVariable < 32)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        if (!((missingFieldsBits & 1) === 0)) {
          // Inline function 'kotlin.collections.plusAssign' call
          var element = descriptor.hi(i);
          missingFields.f(element);
        }
        missingFieldsBits = missingFieldsBits >>> 1 | 0;
      }
       while (inductionVariable < 32);
    throw MissingFieldException_init_$Create$(missingFields, descriptor.ci());
  }
  function _get_childSerializers__7vnyfa($this) {
    var tmp0 = $this.sq_1;
    var tmp = KProperty1;
    // Inline function 'kotlin.getValue' call
    getPropertyCallableRef('childSerializers', 1, tmp, PluginGeneratedSerialDescriptor$_get_childSerializers_$ref_e7suca(), null);
    return tmp0.n1();
  }
  function _get__hashCode__tgwhef_0($this) {
    var tmp0 = $this.uq_1;
    var tmp = KProperty1;
    // Inline function 'kotlin.getValue' call
    getPropertyCallableRef('_hashCode', 1, tmp, PluginGeneratedSerialDescriptor$_get__hashCode_$ref_cmj4vz(), null);
    return tmp0.n1();
  }
  function buildIndices($this) {
    var indices = HashMap_init_$Create$();
    var inductionVariable = 0;
    var last = $this.nq_1.length - 1 | 0;
    if (inductionVariable <= last)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        // Inline function 'kotlin.collections.set' call
        var key = $this.nq_1[i];
        indices.u1(key, i);
      }
       while (inductionVariable <= last);
    return indices;
  }
  function PluginGeneratedSerialDescriptor$childSerializers$delegate$lambda(this$0) {
    return function () {
      var tmp0_safe_receiver = this$0.kq_1;
      var tmp1_elvis_lhs = tmp0_safe_receiver == null ? null : tmp0_safe_receiver.bs();
      return tmp1_elvis_lhs == null ? get_EMPTY_SERIALIZER_ARRAY() : tmp1_elvis_lhs;
    };
  }
  function PluginGeneratedSerialDescriptor$_get_childSerializers_$ref_e7suca() {
    return function (p0) {
      return _get_childSerializers__7vnyfa(p0);
    };
  }
  function PluginGeneratedSerialDescriptor$typeParameterDescriptors$delegate$lambda(this$0) {
    return function () {
      var tmp0_safe_receiver = this$0.kq_1;
      var tmp1_safe_receiver = tmp0_safe_receiver == null ? null : tmp0_safe_receiver.cs();
      var tmp;
      if (tmp1_safe_receiver == null) {
        tmp = null;
      } else {
        // Inline function 'kotlin.collections.map' call
        // Inline function 'kotlin.collections.mapTo' call
        var destination = ArrayList_init_$Create$(tmp1_safe_receiver.length);
        var inductionVariable = 0;
        var last = tmp1_safe_receiver.length;
        while (inductionVariable < last) {
          var item = tmp1_safe_receiver[inductionVariable];
          inductionVariable = inductionVariable + 1 | 0;
          var tmp$ret$0 = item.yg();
          destination.f(tmp$ret$0);
        }
        tmp = destination;
      }
      return compactArray(tmp);
    };
  }
  function PluginGeneratedSerialDescriptor$_get_typeParameterDescriptors_$ref_jk3pka() {
    return function (p0) {
      return p0.lr();
    };
  }
  function PluginGeneratedSerialDescriptor$_hashCode$delegate$lambda(this$0) {
    return function () {
      return hashCodeImpl(this$0, this$0.lr());
    };
  }
  function PluginGeneratedSerialDescriptor$_get__hashCode_$ref_cmj4vz() {
    return function (p0) {
      return _get__hashCode__tgwhef_0(p0);
    };
  }
  function PluginGeneratedSerialDescriptor(serialName, generatedSerializer, elementsCount) {
    generatedSerializer = generatedSerializer === VOID ? null : generatedSerializer;
    this.jq_1 = serialName;
    this.kq_1 = generatedSerializer;
    this.lq_1 = elementsCount;
    this.mq_1 = -1;
    var tmp = this;
    var tmp_0 = 0;
    var tmp_1 = this.lq_1;
    // Inline function 'kotlin.arrayOfNulls' call
    var tmp_2 = Array(tmp_1);
    while (tmp_0 < tmp_1) {
      tmp_2[tmp_0] = '[UNINITIALIZED]';
      tmp_0 = tmp_0 + 1 | 0;
    }
    tmp.nq_1 = tmp_2;
    var tmp_3 = this;
    // Inline function 'kotlin.arrayOfNulls' call
    var size = this.lq_1;
    tmp_3.oq_1 = Array(size);
    this.pq_1 = null;
    this.qq_1 = booleanArray(this.lq_1);
    this.rq_1 = emptyMap();
    var tmp_4 = this;
    var tmp_5 = LazyThreadSafetyMode_PUBLICATION_getInstance();
    tmp_4.sq_1 = lazy(tmp_5, PluginGeneratedSerialDescriptor$childSerializers$delegate$lambda(this));
    var tmp_6 = this;
    var tmp_7 = LazyThreadSafetyMode_PUBLICATION_getInstance();
    tmp_6.tq_1 = lazy(tmp_7, PluginGeneratedSerialDescriptor$typeParameterDescriptors$delegate$lambda(this));
    var tmp_8 = this;
    var tmp_9 = LazyThreadSafetyMode_PUBLICATION_getInstance();
    tmp_8.uq_1 = lazy(tmp_9, PluginGeneratedSerialDescriptor$_hashCode$delegate$lambda(this));
  }
  protoOf(PluginGeneratedSerialDescriptor).ci = function () {
    return this.jq_1;
  };
  protoOf(PluginGeneratedSerialDescriptor).fi = function () {
    return this.lq_1;
  };
  protoOf(PluginGeneratedSerialDescriptor).di = function () {
    return CLASS_getInstance();
  };
  protoOf(PluginGeneratedSerialDescriptor).gi = function () {
    var tmp0_elvis_lhs = this.pq_1;
    return tmp0_elvis_lhs == null ? emptyList() : tmp0_elvis_lhs;
  };
  protoOf(PluginGeneratedSerialDescriptor).ij = function () {
    return this.rq_1.r1();
  };
  protoOf(PluginGeneratedSerialDescriptor).lr = function () {
    var tmp0 = this.tq_1;
    var tmp = KProperty1;
    // Inline function 'kotlin.getValue' call
    getPropertyCallableRef('typeParameterDescriptors', 1, tmp, PluginGeneratedSerialDescriptor$_get_typeParameterDescriptors_$ref_jk3pka(), null);
    return tmp0.n1();
  };
  protoOf(PluginGeneratedSerialDescriptor).mr = function (name, isOptional) {
    this.mq_1 = this.mq_1 + 1 | 0;
    this.nq_1[this.mq_1] = name;
    this.qq_1[this.mq_1] = isOptional;
    this.oq_1[this.mq_1] = null;
    if (this.mq_1 === (this.lq_1 - 1 | 0)) {
      this.rq_1 = buildIndices(this);
    }
  };
  protoOf(PluginGeneratedSerialDescriptor).vq = function (name, isOptional, $super) {
    isOptional = isOptional === VOID ? false : isOptional;
    var tmp;
    if ($super === VOID) {
      this.mr(name, isOptional);
      tmp = Unit_instance;
    } else {
      tmp = $super.mr.call(this, name, isOptional);
    }
    return tmp;
  };
  protoOf(PluginGeneratedSerialDescriptor).ki = function (index) {
    return getChecked(_get_childSerializers__7vnyfa(this), index).yg();
  };
  protoOf(PluginGeneratedSerialDescriptor).li = function (index) {
    return getChecked_0(this.qq_1, index);
  };
  protoOf(PluginGeneratedSerialDescriptor).ji = function (index) {
    var tmp0_elvis_lhs = getChecked(this.oq_1, index);
    return tmp0_elvis_lhs == null ? emptyList() : tmp0_elvis_lhs;
  };
  protoOf(PluginGeneratedSerialDescriptor).hi = function (index) {
    return getChecked(this.nq_1, index);
  };
  protoOf(PluginGeneratedSerialDescriptor).ii = function (name) {
    var tmp0_elvis_lhs = this.rq_1.q1(name);
    return tmp0_elvis_lhs == null ? -3 : tmp0_elvis_lhs;
  };
  protoOf(PluginGeneratedSerialDescriptor).equals = function (other) {
    var tmp$ret$0;
    $l$block_5: {
      // Inline function 'kotlinx.serialization.internal.equalsImpl' call
      if (this === other) {
        tmp$ret$0 = true;
        break $l$block_5;
      }
      if (!(other instanceof PluginGeneratedSerialDescriptor)) {
        tmp$ret$0 = false;
        break $l$block_5;
      }
      if (!(this.ci() === other.ci())) {
        tmp$ret$0 = false;
        break $l$block_5;
      }
      if (!contentEquals(this.lr(), other.lr())) {
        tmp$ret$0 = false;
        break $l$block_5;
      }
      if (!(this.fi() === other.fi())) {
        tmp$ret$0 = false;
        break $l$block_5;
      }
      var inductionVariable = 0;
      var last = this.fi();
      if (inductionVariable < last)
        do {
          var index = inductionVariable;
          inductionVariable = inductionVariable + 1 | 0;
          if (!(this.ki(index).ci() === other.ki(index).ci())) {
            tmp$ret$0 = false;
            break $l$block_5;
          }
          if (!equals(this.ki(index).di(), other.ki(index).di())) {
            tmp$ret$0 = false;
            break $l$block_5;
          }
        }
         while (inductionVariable < last);
      tmp$ret$0 = true;
    }
    return tmp$ret$0;
  };
  protoOf(PluginGeneratedSerialDescriptor).hashCode = function () {
    return _get__hashCode__tgwhef_0(this);
  };
  protoOf(PluginGeneratedSerialDescriptor).toString = function () {
    return toStringImpl(this);
  };
  function hashCodeImpl(_this__u8e3s4, typeParams) {
    var result = getStringHashCode(_this__u8e3s4.ci());
    result = imul(31, result) + contentHashCode(typeParams) | 0;
    var elementDescriptors = get_elementDescriptors(_this__u8e3s4);
    // Inline function 'kotlinx.serialization.internal.elementsHashCodeBy' call
    // Inline function 'kotlin.collections.fold' call
    var accumulator = 1;
    var _iterator__ex2g4s = elementDescriptors.h();
    while (_iterator__ex2g4s.i()) {
      var element = _iterator__ex2g4s.j();
      var hash = accumulator;
      var tmp = imul(31, hash);
      // Inline function 'kotlin.hashCode' call
      var tmp0_safe_receiver = element.ci();
      var tmp1_elvis_lhs = tmp0_safe_receiver == null ? null : hashCode(tmp0_safe_receiver);
      accumulator = tmp + (tmp1_elvis_lhs == null ? 0 : tmp1_elvis_lhs) | 0;
    }
    var namesHash = accumulator;
    // Inline function 'kotlinx.serialization.internal.elementsHashCodeBy' call
    // Inline function 'kotlin.collections.fold' call
    var accumulator_0 = 1;
    var _iterator__ex2g4s_0 = elementDescriptors.h();
    while (_iterator__ex2g4s_0.i()) {
      var element_0 = _iterator__ex2g4s_0.j();
      var hash_0 = accumulator_0;
      var tmp_0 = imul(31, hash_0);
      // Inline function 'kotlin.hashCode' call
      var tmp0_safe_receiver_0 = element_0.di();
      var tmp1_elvis_lhs_0 = tmp0_safe_receiver_0 == null ? null : hashCode(tmp0_safe_receiver_0);
      accumulator_0 = tmp_0 + (tmp1_elvis_lhs_0 == null ? 0 : tmp1_elvis_lhs_0) | 0;
    }
    var kindHash = accumulator_0;
    result = imul(31, result) + namesHash | 0;
    result = imul(31, result) + kindHash | 0;
    return result;
  }
  function toStringImpl(_this__u8e3s4) {
    var tmp = until(0, _this__u8e3s4.fi());
    var tmp_0 = _this__u8e3s4.ci() + '(';
    return joinToString(tmp, ', ', tmp_0, ')', VOID, VOID, toStringImpl$lambda(_this__u8e3s4));
  }
  function toStringImpl$lambda($this_toStringImpl) {
    return function (i) {
      return $this_toStringImpl.hi(i) + ': ' + $this_toStringImpl.ki(i).ci();
    };
  }
  function get_EMPTY_SERIALIZER_ARRAY() {
    _init_properties_PluginHelperInterfaces_kt__xgvzfp();
    return EMPTY_SERIALIZER_ARRAY;
  }
  var EMPTY_SERIALIZER_ARRAY;
  function GeneratedSerializer() {
  }
  function SerializerFactory() {
  }
  var properties_initialized_PluginHelperInterfaces_kt_ap8in1;
  function _init_properties_PluginHelperInterfaces_kt__xgvzfp() {
    if (!properties_initialized_PluginHelperInterfaces_kt_ap8in1) {
      properties_initialized_PluginHelperInterfaces_kt_ap8in1 = true;
      // Inline function 'kotlin.arrayOf' call
      // Inline function 'kotlin.js.unsafeCast' call
      // Inline function 'kotlin.js.asDynamic' call
      EMPTY_SERIALIZER_ARRAY = [];
    }
  }
  function CharArraySerializer_0() {
    CharArraySerializer_instance = this;
    PrimitiveArraySerializer.call(this, serializer_9(Companion_getInstance_2()));
  }
  protoOf(CharArraySerializer_0).rs = function (_this__u8e3s4) {
    return _this__u8e3s4.length;
  };
  protoOf(CharArraySerializer_0).jo = function (_this__u8e3s4) {
    return this.rs((!(_this__u8e3s4 == null) ? isCharArray(_this__u8e3s4) : false) ? _this__u8e3s4 : THROW_CCE());
  };
  protoOf(CharArraySerializer_0).ss = function (_this__u8e3s4) {
    return new CharArrayBuilder(_this__u8e3s4);
  };
  protoOf(CharArraySerializer_0).en = function (_this__u8e3s4) {
    return this.ss((!(_this__u8e3s4 == null) ? isCharArray(_this__u8e3s4) : false) ? _this__u8e3s4 : THROW_CCE());
  };
  protoOf(CharArraySerializer_0).up = function () {
    return charArray(0);
  };
  protoOf(CharArraySerializer_0).ts = function (decoder, index, builder, checkIndex) {
    builder.ws(decoder.ik(this.lp_1, index));
  };
  protoOf(CharArraySerializer_0).pn = function (decoder, index, builder, checkIndex) {
    return this.ts(decoder, index, builder instanceof CharArrayBuilder ? builder : THROW_CCE(), checkIndex);
  };
  protoOf(CharArraySerializer_0).vp = function (decoder, index, builder, checkIndex) {
    return this.ts(decoder, index, builder instanceof CharArrayBuilder ? builder : THROW_CCE(), checkIndex);
  };
  protoOf(CharArraySerializer_0).xs = function (encoder, content, size) {
    var inductionVariable = 0;
    if (inductionVariable < size)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        encoder.ml(this.lp_1, i, content[i]);
      }
       while (inductionVariable < size);
  };
  protoOf(CharArraySerializer_0).wp = function (encoder, content, size) {
    return this.xs(encoder, (!(content == null) ? isCharArray(content) : false) ? content : THROW_CCE(), size);
  };
  var CharArraySerializer_instance;
  function CharArraySerializer_getInstance() {
    if (CharArraySerializer_instance == null)
      new CharArraySerializer_0();
    return CharArraySerializer_instance;
  }
  function DoubleArraySerializer_0() {
    DoubleArraySerializer_instance = this;
    PrimitiveArraySerializer.call(this, serializer_10(DoubleCompanionObject_instance));
  }
  protoOf(DoubleArraySerializer_0).at = function (_this__u8e3s4) {
    return _this__u8e3s4.length;
  };
  protoOf(DoubleArraySerializer_0).jo = function (_this__u8e3s4) {
    return this.at((!(_this__u8e3s4 == null) ? isDoubleArray(_this__u8e3s4) : false) ? _this__u8e3s4 : THROW_CCE());
  };
  protoOf(DoubleArraySerializer_0).bt = function (_this__u8e3s4) {
    return new DoubleArrayBuilder(_this__u8e3s4);
  };
  protoOf(DoubleArraySerializer_0).en = function (_this__u8e3s4) {
    return this.bt((!(_this__u8e3s4 == null) ? isDoubleArray(_this__u8e3s4) : false) ? _this__u8e3s4 : THROW_CCE());
  };
  protoOf(DoubleArraySerializer_0).up = function () {
    return new Float64Array(0);
  };
  protoOf(DoubleArraySerializer_0).ct = function (decoder, index, builder, checkIndex) {
    builder.ft(decoder.hk(this.lp_1, index));
  };
  protoOf(DoubleArraySerializer_0).pn = function (decoder, index, builder, checkIndex) {
    return this.ct(decoder, index, builder instanceof DoubleArrayBuilder ? builder : THROW_CCE(), checkIndex);
  };
  protoOf(DoubleArraySerializer_0).vp = function (decoder, index, builder, checkIndex) {
    return this.ct(decoder, index, builder instanceof DoubleArrayBuilder ? builder : THROW_CCE(), checkIndex);
  };
  protoOf(DoubleArraySerializer_0).gt = function (encoder, content, size) {
    var inductionVariable = 0;
    if (inductionVariable < size)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        encoder.ll(this.lp_1, i, content[i]);
      }
       while (inductionVariable < size);
  };
  protoOf(DoubleArraySerializer_0).wp = function (encoder, content, size) {
    return this.gt(encoder, (!(content == null) ? isDoubleArray(content) : false) ? content : THROW_CCE(), size);
  };
  var DoubleArraySerializer_instance;
  function DoubleArraySerializer_getInstance() {
    if (DoubleArraySerializer_instance == null)
      new DoubleArraySerializer_0();
    return DoubleArraySerializer_instance;
  }
  function FloatArraySerializer_0() {
    FloatArraySerializer_instance = this;
    PrimitiveArraySerializer.call(this, serializer_11(FloatCompanionObject_instance));
  }
  protoOf(FloatArraySerializer_0).jt = function (_this__u8e3s4) {
    return _this__u8e3s4.length;
  };
  protoOf(FloatArraySerializer_0).jo = function (_this__u8e3s4) {
    return this.jt((!(_this__u8e3s4 == null) ? isFloatArray(_this__u8e3s4) : false) ? _this__u8e3s4 : THROW_CCE());
  };
  protoOf(FloatArraySerializer_0).kt = function (_this__u8e3s4) {
    return new FloatArrayBuilder(_this__u8e3s4);
  };
  protoOf(FloatArraySerializer_0).en = function (_this__u8e3s4) {
    return this.kt((!(_this__u8e3s4 == null) ? isFloatArray(_this__u8e3s4) : false) ? _this__u8e3s4 : THROW_CCE());
  };
  protoOf(FloatArraySerializer_0).up = function () {
    return new Float32Array(0);
  };
  protoOf(FloatArraySerializer_0).lt = function (decoder, index, builder, checkIndex) {
    builder.ot(decoder.gk(this.lp_1, index));
  };
  protoOf(FloatArraySerializer_0).pn = function (decoder, index, builder, checkIndex) {
    return this.lt(decoder, index, builder instanceof FloatArrayBuilder ? builder : THROW_CCE(), checkIndex);
  };
  protoOf(FloatArraySerializer_0).vp = function (decoder, index, builder, checkIndex) {
    return this.lt(decoder, index, builder instanceof FloatArrayBuilder ? builder : THROW_CCE(), checkIndex);
  };
  protoOf(FloatArraySerializer_0).pt = function (encoder, content, size) {
    var inductionVariable = 0;
    if (inductionVariable < size)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        encoder.kl(this.lp_1, i, content[i]);
      }
       while (inductionVariable < size);
  };
  protoOf(FloatArraySerializer_0).wp = function (encoder, content, size) {
    return this.pt(encoder, (!(content == null) ? isFloatArray(content) : false) ? content : THROW_CCE(), size);
  };
  var FloatArraySerializer_instance;
  function FloatArraySerializer_getInstance() {
    if (FloatArraySerializer_instance == null)
      new FloatArraySerializer_0();
    return FloatArraySerializer_instance;
  }
  function LongArraySerializer_0() {
    LongArraySerializer_instance = this;
    PrimitiveArraySerializer.call(this, serializer_6(Companion_getInstance_3()));
  }
  protoOf(LongArraySerializer_0).st = function (_this__u8e3s4) {
    return _this__u8e3s4.length;
  };
  protoOf(LongArraySerializer_0).jo = function (_this__u8e3s4) {
    return this.st((!(_this__u8e3s4 == null) ? isLongArray(_this__u8e3s4) : false) ? _this__u8e3s4 : THROW_CCE());
  };
  protoOf(LongArraySerializer_0).tt = function (_this__u8e3s4) {
    return new LongArrayBuilder(_this__u8e3s4);
  };
  protoOf(LongArraySerializer_0).en = function (_this__u8e3s4) {
    return this.tt((!(_this__u8e3s4 == null) ? isLongArray(_this__u8e3s4) : false) ? _this__u8e3s4 : THROW_CCE());
  };
  protoOf(LongArraySerializer_0).up = function () {
    return longArray(0);
  };
  protoOf(LongArraySerializer_0).ut = function (decoder, index, builder, checkIndex) {
    builder.xt(decoder.fk(this.lp_1, index));
  };
  protoOf(LongArraySerializer_0).pn = function (decoder, index, builder, checkIndex) {
    return this.ut(decoder, index, builder instanceof LongArrayBuilder ? builder : THROW_CCE(), checkIndex);
  };
  protoOf(LongArraySerializer_0).vp = function (decoder, index, builder, checkIndex) {
    return this.ut(decoder, index, builder instanceof LongArrayBuilder ? builder : THROW_CCE(), checkIndex);
  };
  protoOf(LongArraySerializer_0).yt = function (encoder, content, size) {
    var inductionVariable = 0;
    if (inductionVariable < size)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        encoder.jl(this.lp_1, i, content[i]);
      }
       while (inductionVariable < size);
  };
  protoOf(LongArraySerializer_0).wp = function (encoder, content, size) {
    return this.yt(encoder, (!(content == null) ? isLongArray(content) : false) ? content : THROW_CCE(), size);
  };
  var LongArraySerializer_instance;
  function LongArraySerializer_getInstance() {
    if (LongArraySerializer_instance == null)
      new LongArraySerializer_0();
    return LongArraySerializer_instance;
  }
  function ULongArraySerializer_0() {
    ULongArraySerializer_instance = this;
    PrimitiveArraySerializer.call(this, serializer_2(Companion_getInstance_4()));
  }
  protoOf(ULongArraySerializer_0).bu = function (_this__u8e3s4) {
    return _ULongArray___get_size__impl__ju6dtr(_this__u8e3s4);
  };
  protoOf(ULongArraySerializer_0).jo = function (_this__u8e3s4) {
    return this.bu(_this__u8e3s4 instanceof ULongArray ? _this__u8e3s4.ng_1 : THROW_CCE());
  };
  protoOf(ULongArraySerializer_0).cu = function (_this__u8e3s4) {
    return new ULongArrayBuilder(_this__u8e3s4);
  };
  protoOf(ULongArraySerializer_0).en = function (_this__u8e3s4) {
    return this.cu(_this__u8e3s4 instanceof ULongArray ? _this__u8e3s4.ng_1 : THROW_CCE());
  };
  protoOf(ULongArraySerializer_0).du = function () {
    return _ULongArray___init__impl__twm1l3(0);
  };
  protoOf(ULongArraySerializer_0).up = function () {
    return new ULongArray(this.du());
  };
  protoOf(ULongArraySerializer_0).eu = function (decoder, index, builder, checkIndex) {
    // Inline function 'kotlin.toULong' call
    var this_0 = decoder.kk(this.lp_1, index).qj();
    var tmp$ret$0 = _ULong___init__impl__c78o9k(this_0);
    builder.hu(tmp$ret$0);
  };
  protoOf(ULongArraySerializer_0).pn = function (decoder, index, builder, checkIndex) {
    return this.eu(decoder, index, builder instanceof ULongArrayBuilder ? builder : THROW_CCE(), checkIndex);
  };
  protoOf(ULongArraySerializer_0).vp = function (decoder, index, builder, checkIndex) {
    return this.eu(decoder, index, builder instanceof ULongArrayBuilder ? builder : THROW_CCE(), checkIndex);
  };
  protoOf(ULongArraySerializer_0).iu = function (encoder, content, size) {
    var inductionVariable = 0;
    if (inductionVariable < size)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        var tmp = encoder.ol(this.lp_1, i);
        // Inline function 'kotlin.ULong.toLong' call
        var this_0 = ULongArray__get_impl_pr71q9(content, i);
        var tmp$ret$0 = _ULong___get_data__impl__fggpzb(this_0);
        tmp.yk(tmp$ret$0);
      }
       while (inductionVariable < size);
  };
  protoOf(ULongArraySerializer_0).wp = function (encoder, content, size) {
    return this.iu(encoder, content instanceof ULongArray ? content.ng_1 : THROW_CCE(), size);
  };
  var ULongArraySerializer_instance;
  function ULongArraySerializer_getInstance() {
    if (ULongArraySerializer_instance == null)
      new ULongArraySerializer_0();
    return ULongArraySerializer_instance;
  }
  function IntArraySerializer_0() {
    IntArraySerializer_instance = this;
    PrimitiveArraySerializer.call(this, serializer_5(IntCompanionObject_instance));
  }
  protoOf(IntArraySerializer_0).lu = function (_this__u8e3s4) {
    return _this__u8e3s4.length;
  };
  protoOf(IntArraySerializer_0).jo = function (_this__u8e3s4) {
    return this.lu((!(_this__u8e3s4 == null) ? isIntArray(_this__u8e3s4) : false) ? _this__u8e3s4 : THROW_CCE());
  };
  protoOf(IntArraySerializer_0).mu = function (_this__u8e3s4) {
    return new IntArrayBuilder(_this__u8e3s4);
  };
  protoOf(IntArraySerializer_0).en = function (_this__u8e3s4) {
    return this.mu((!(_this__u8e3s4 == null) ? isIntArray(_this__u8e3s4) : false) ? _this__u8e3s4 : THROW_CCE());
  };
  protoOf(IntArraySerializer_0).up = function () {
    return new Int32Array(0);
  };
  protoOf(IntArraySerializer_0).nu = function (decoder, index, builder, checkIndex) {
    builder.qu(decoder.ek(this.lp_1, index));
  };
  protoOf(IntArraySerializer_0).pn = function (decoder, index, builder, checkIndex) {
    return this.nu(decoder, index, builder instanceof IntArrayBuilder ? builder : THROW_CCE(), checkIndex);
  };
  protoOf(IntArraySerializer_0).vp = function (decoder, index, builder, checkIndex) {
    return this.nu(decoder, index, builder instanceof IntArrayBuilder ? builder : THROW_CCE(), checkIndex);
  };
  protoOf(IntArraySerializer_0).ru = function (encoder, content, size) {
    var inductionVariable = 0;
    if (inductionVariable < size)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        encoder.il(this.lp_1, i, content[i]);
      }
       while (inductionVariable < size);
  };
  protoOf(IntArraySerializer_0).wp = function (encoder, content, size) {
    return this.ru(encoder, (!(content == null) ? isIntArray(content) : false) ? content : THROW_CCE(), size);
  };
  var IntArraySerializer_instance;
  function IntArraySerializer_getInstance() {
    if (IntArraySerializer_instance == null)
      new IntArraySerializer_0();
    return IntArraySerializer_instance;
  }
  function UIntArraySerializer_0() {
    UIntArraySerializer_instance = this;
    PrimitiveArraySerializer.call(this, serializer_1(Companion_getInstance_5()));
  }
  protoOf(UIntArraySerializer_0).uu = function (_this__u8e3s4) {
    return _UIntArray___get_size__impl__r6l8ci(_this__u8e3s4);
  };
  protoOf(UIntArraySerializer_0).jo = function (_this__u8e3s4) {
    return this.uu(_this__u8e3s4 instanceof UIntArray ? _this__u8e3s4.dg_1 : THROW_CCE());
  };
  protoOf(UIntArraySerializer_0).vu = function (_this__u8e3s4) {
    return new UIntArrayBuilder(_this__u8e3s4);
  };
  protoOf(UIntArraySerializer_0).en = function (_this__u8e3s4) {
    return this.vu(_this__u8e3s4 instanceof UIntArray ? _this__u8e3s4.dg_1 : THROW_CCE());
  };
  protoOf(UIntArraySerializer_0).wu = function () {
    return _UIntArray___init__impl__ghjpc6(0);
  };
  protoOf(UIntArraySerializer_0).up = function () {
    return new UIntArray(this.wu());
  };
  protoOf(UIntArraySerializer_0).xu = function (decoder, index, builder, checkIndex) {
    // Inline function 'kotlin.toUInt' call
    var this_0 = decoder.kk(this.lp_1, index).pj();
    var tmp$ret$0 = _UInt___init__impl__l7qpdl(this_0);
    builder.av(tmp$ret$0);
  };
  protoOf(UIntArraySerializer_0).pn = function (decoder, index, builder, checkIndex) {
    return this.xu(decoder, index, builder instanceof UIntArrayBuilder ? builder : THROW_CCE(), checkIndex);
  };
  protoOf(UIntArraySerializer_0).vp = function (decoder, index, builder, checkIndex) {
    return this.xu(decoder, index, builder instanceof UIntArrayBuilder ? builder : THROW_CCE(), checkIndex);
  };
  protoOf(UIntArraySerializer_0).bv = function (encoder, content, size) {
    var inductionVariable = 0;
    if (inductionVariable < size)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        var tmp = encoder.ol(this.lp_1, i);
        // Inline function 'kotlin.UInt.toInt' call
        var this_0 = UIntArray__get_impl_gp5kza(content, i);
        var tmp$ret$0 = _UInt___get_data__impl__f0vqqw(this_0);
        tmp.xk(tmp$ret$0);
      }
       while (inductionVariable < size);
  };
  protoOf(UIntArraySerializer_0).wp = function (encoder, content, size) {
    return this.bv(encoder, content instanceof UIntArray ? content.dg_1 : THROW_CCE(), size);
  };
  var UIntArraySerializer_instance;
  function UIntArraySerializer_getInstance() {
    if (UIntArraySerializer_instance == null)
      new UIntArraySerializer_0();
    return UIntArraySerializer_instance;
  }
  function ShortArraySerializer_0() {
    ShortArraySerializer_instance = this;
    PrimitiveArraySerializer.call(this, serializer_8(ShortCompanionObject_instance));
  }
  protoOf(ShortArraySerializer_0).ev = function (_this__u8e3s4) {
    return _this__u8e3s4.length;
  };
  protoOf(ShortArraySerializer_0).jo = function (_this__u8e3s4) {
    return this.ev((!(_this__u8e3s4 == null) ? isShortArray(_this__u8e3s4) : false) ? _this__u8e3s4 : THROW_CCE());
  };
  protoOf(ShortArraySerializer_0).fv = function (_this__u8e3s4) {
    return new ShortArrayBuilder(_this__u8e3s4);
  };
  protoOf(ShortArraySerializer_0).en = function (_this__u8e3s4) {
    return this.fv((!(_this__u8e3s4 == null) ? isShortArray(_this__u8e3s4) : false) ? _this__u8e3s4 : THROW_CCE());
  };
  protoOf(ShortArraySerializer_0).up = function () {
    return new Int16Array(0);
  };
  protoOf(ShortArraySerializer_0).gv = function (decoder, index, builder, checkIndex) {
    builder.jv(decoder.dk(this.lp_1, index));
  };
  protoOf(ShortArraySerializer_0).pn = function (decoder, index, builder, checkIndex) {
    return this.gv(decoder, index, builder instanceof ShortArrayBuilder ? builder : THROW_CCE(), checkIndex);
  };
  protoOf(ShortArraySerializer_0).vp = function (decoder, index, builder, checkIndex) {
    return this.gv(decoder, index, builder instanceof ShortArrayBuilder ? builder : THROW_CCE(), checkIndex);
  };
  protoOf(ShortArraySerializer_0).kv = function (encoder, content, size) {
    var inductionVariable = 0;
    if (inductionVariable < size)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        encoder.hl(this.lp_1, i, content[i]);
      }
       while (inductionVariable < size);
  };
  protoOf(ShortArraySerializer_0).wp = function (encoder, content, size) {
    return this.kv(encoder, (!(content == null) ? isShortArray(content) : false) ? content : THROW_CCE(), size);
  };
  var ShortArraySerializer_instance;
  function ShortArraySerializer_getInstance() {
    if (ShortArraySerializer_instance == null)
      new ShortArraySerializer_0();
    return ShortArraySerializer_instance;
  }
  function UShortArraySerializer_0() {
    UShortArraySerializer_instance = this;
    PrimitiveArraySerializer.call(this, serializer_4(Companion_getInstance_6()));
  }
  protoOf(UShortArraySerializer_0).nv = function (_this__u8e3s4) {
    return _UShortArray___get_size__impl__jqto1b(_this__u8e3s4);
  };
  protoOf(UShortArraySerializer_0).jo = function (_this__u8e3s4) {
    return this.nv(_this__u8e3s4 instanceof UShortArray ? _this__u8e3s4.xg_1 : THROW_CCE());
  };
  protoOf(UShortArraySerializer_0).ov = function (_this__u8e3s4) {
    return new UShortArrayBuilder(_this__u8e3s4);
  };
  protoOf(UShortArraySerializer_0).en = function (_this__u8e3s4) {
    return this.ov(_this__u8e3s4 instanceof UShortArray ? _this__u8e3s4.xg_1 : THROW_CCE());
  };
  protoOf(UShortArraySerializer_0).pv = function () {
    return _UShortArray___init__impl__9b26ef(0);
  };
  protoOf(UShortArraySerializer_0).up = function () {
    return new UShortArray(this.pv());
  };
  protoOf(UShortArraySerializer_0).qv = function (decoder, index, builder, checkIndex) {
    // Inline function 'kotlin.toUShort' call
    var this_0 = decoder.kk(this.lp_1, index).oj();
    var tmp$ret$0 = _UShort___init__impl__jigrne(this_0);
    builder.tv(tmp$ret$0);
  };
  protoOf(UShortArraySerializer_0).pn = function (decoder, index, builder, checkIndex) {
    return this.qv(decoder, index, builder instanceof UShortArrayBuilder ? builder : THROW_CCE(), checkIndex);
  };
  protoOf(UShortArraySerializer_0).vp = function (decoder, index, builder, checkIndex) {
    return this.qv(decoder, index, builder instanceof UShortArrayBuilder ? builder : THROW_CCE(), checkIndex);
  };
  protoOf(UShortArraySerializer_0).uv = function (encoder, content, size) {
    var inductionVariable = 0;
    if (inductionVariable < size)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        var tmp = encoder.ol(this.lp_1, i);
        // Inline function 'kotlin.UShort.toShort' call
        var this_0 = UShortArray__get_impl_fnbhmx(content, i);
        var tmp$ret$0 = _UShort___get_data__impl__g0245(this_0);
        tmp.wk(tmp$ret$0);
      }
       while (inductionVariable < size);
  };
  protoOf(UShortArraySerializer_0).wp = function (encoder, content, size) {
    return this.uv(encoder, content instanceof UShortArray ? content.xg_1 : THROW_CCE(), size);
  };
  var UShortArraySerializer_instance;
  function UShortArraySerializer_getInstance() {
    if (UShortArraySerializer_instance == null)
      new UShortArraySerializer_0();
    return UShortArraySerializer_instance;
  }
  function ByteArraySerializer_0() {
    ByteArraySerializer_instance = this;
    PrimitiveArraySerializer.call(this, serializer_7(ByteCompanionObject_instance));
  }
  protoOf(ByteArraySerializer_0).xv = function (_this__u8e3s4) {
    return _this__u8e3s4.length;
  };
  protoOf(ByteArraySerializer_0).jo = function (_this__u8e3s4) {
    return this.xv((!(_this__u8e3s4 == null) ? isByteArray(_this__u8e3s4) : false) ? _this__u8e3s4 : THROW_CCE());
  };
  protoOf(ByteArraySerializer_0).yv = function (_this__u8e3s4) {
    return new ByteArrayBuilder(_this__u8e3s4);
  };
  protoOf(ByteArraySerializer_0).en = function (_this__u8e3s4) {
    return this.yv((!(_this__u8e3s4 == null) ? isByteArray(_this__u8e3s4) : false) ? _this__u8e3s4 : THROW_CCE());
  };
  protoOf(ByteArraySerializer_0).up = function () {
    return new Int8Array(0);
  };
  protoOf(ByteArraySerializer_0).zv = function (decoder, index, builder, checkIndex) {
    builder.cw(decoder.ck(this.lp_1, index));
  };
  protoOf(ByteArraySerializer_0).pn = function (decoder, index, builder, checkIndex) {
    return this.zv(decoder, index, builder instanceof ByteArrayBuilder ? builder : THROW_CCE(), checkIndex);
  };
  protoOf(ByteArraySerializer_0).vp = function (decoder, index, builder, checkIndex) {
    return this.zv(decoder, index, builder instanceof ByteArrayBuilder ? builder : THROW_CCE(), checkIndex);
  };
  protoOf(ByteArraySerializer_0).dw = function (encoder, content, size) {
    var inductionVariable = 0;
    if (inductionVariable < size)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        encoder.gl(this.lp_1, i, content[i]);
      }
       while (inductionVariable < size);
  };
  protoOf(ByteArraySerializer_0).wp = function (encoder, content, size) {
    return this.dw(encoder, (!(content == null) ? isByteArray(content) : false) ? content : THROW_CCE(), size);
  };
  var ByteArraySerializer_instance;
  function ByteArraySerializer_getInstance() {
    if (ByteArraySerializer_instance == null)
      new ByteArraySerializer_0();
    return ByteArraySerializer_instance;
  }
  function UByteArraySerializer_0() {
    UByteArraySerializer_instance = this;
    PrimitiveArraySerializer.call(this, serializer_3(Companion_getInstance_7()));
  }
  protoOf(UByteArraySerializer_0).gw = function (_this__u8e3s4) {
    return _UByteArray___get_size__impl__h6pkdv(_this__u8e3s4);
  };
  protoOf(UByteArraySerializer_0).jo = function (_this__u8e3s4) {
    return this.gw(_this__u8e3s4 instanceof UByteArray ? _this__u8e3s4.tf_1 : THROW_CCE());
  };
  protoOf(UByteArraySerializer_0).hw = function (_this__u8e3s4) {
    return new UByteArrayBuilder(_this__u8e3s4);
  };
  protoOf(UByteArraySerializer_0).en = function (_this__u8e3s4) {
    return this.hw(_this__u8e3s4 instanceof UByteArray ? _this__u8e3s4.tf_1 : THROW_CCE());
  };
  protoOf(UByteArraySerializer_0).iw = function () {
    return _UByteArray___init__impl__ip4y9n(0);
  };
  protoOf(UByteArraySerializer_0).up = function () {
    return new UByteArray(this.iw());
  };
  protoOf(UByteArraySerializer_0).jw = function (decoder, index, builder, checkIndex) {
    // Inline function 'kotlin.toUByte' call
    var this_0 = decoder.kk(this.lp_1, index).nj();
    var tmp$ret$0 = _UByte___init__impl__g9hnc4(this_0);
    builder.mw(tmp$ret$0);
  };
  protoOf(UByteArraySerializer_0).pn = function (decoder, index, builder, checkIndex) {
    return this.jw(decoder, index, builder instanceof UByteArrayBuilder ? builder : THROW_CCE(), checkIndex);
  };
  protoOf(UByteArraySerializer_0).vp = function (decoder, index, builder, checkIndex) {
    return this.jw(decoder, index, builder instanceof UByteArrayBuilder ? builder : THROW_CCE(), checkIndex);
  };
  protoOf(UByteArraySerializer_0).nw = function (encoder, content, size) {
    var inductionVariable = 0;
    if (inductionVariable < size)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        var tmp = encoder.ol(this.lp_1, i);
        // Inline function 'kotlin.UByte.toByte' call
        var this_0 = UByteArray__get_impl_t5f3hv(content, i);
        var tmp$ret$0 = _UByte___get_data__impl__jof9qr(this_0);
        tmp.vk(tmp$ret$0);
      }
       while (inductionVariable < size);
  };
  protoOf(UByteArraySerializer_0).wp = function (encoder, content, size) {
    return this.nw(encoder, content instanceof UByteArray ? content.tf_1 : THROW_CCE(), size);
  };
  var UByteArraySerializer_instance;
  function UByteArraySerializer_getInstance() {
    if (UByteArraySerializer_instance == null)
      new UByteArraySerializer_0();
    return UByteArraySerializer_instance;
  }
  function BooleanArraySerializer_0() {
    BooleanArraySerializer_instance = this;
    PrimitiveArraySerializer.call(this, serializer_12(BooleanCompanionObject_instance));
  }
  protoOf(BooleanArraySerializer_0).qw = function (_this__u8e3s4) {
    return _this__u8e3s4.length;
  };
  protoOf(BooleanArraySerializer_0).jo = function (_this__u8e3s4) {
    return this.qw((!(_this__u8e3s4 == null) ? isBooleanArray(_this__u8e3s4) : false) ? _this__u8e3s4 : THROW_CCE());
  };
  protoOf(BooleanArraySerializer_0).rw = function (_this__u8e3s4) {
    return new BooleanArrayBuilder(_this__u8e3s4);
  };
  protoOf(BooleanArraySerializer_0).en = function (_this__u8e3s4) {
    return this.rw((!(_this__u8e3s4 == null) ? isBooleanArray(_this__u8e3s4) : false) ? _this__u8e3s4 : THROW_CCE());
  };
  protoOf(BooleanArraySerializer_0).up = function () {
    return booleanArray(0);
  };
  protoOf(BooleanArraySerializer_0).sw = function (decoder, index, builder, checkIndex) {
    builder.vw(decoder.bk(this.lp_1, index));
  };
  protoOf(BooleanArraySerializer_0).pn = function (decoder, index, builder, checkIndex) {
    return this.sw(decoder, index, builder instanceof BooleanArrayBuilder ? builder : THROW_CCE(), checkIndex);
  };
  protoOf(BooleanArraySerializer_0).vp = function (decoder, index, builder, checkIndex) {
    return this.sw(decoder, index, builder instanceof BooleanArrayBuilder ? builder : THROW_CCE(), checkIndex);
  };
  protoOf(BooleanArraySerializer_0).ww = function (encoder, content, size) {
    var inductionVariable = 0;
    if (inductionVariable < size)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        encoder.fl(this.lp_1, i, content[i]);
      }
       while (inductionVariable < size);
  };
  protoOf(BooleanArraySerializer_0).wp = function (encoder, content, size) {
    return this.ww(encoder, (!(content == null) ? isBooleanArray(content) : false) ? content : THROW_CCE(), size);
  };
  var BooleanArraySerializer_instance;
  function BooleanArraySerializer_getInstance() {
    if (BooleanArraySerializer_instance == null)
      new BooleanArraySerializer_0();
    return BooleanArraySerializer_instance;
  }
  function CharArrayBuilder(bufferWithData) {
    PrimitiveArrayBuilder.call(this);
    this.us_1 = bufferWithData;
    this.vs_1 = bufferWithData.length;
    this.rp(10);
  }
  protoOf(CharArrayBuilder).np = function () {
    return this.vs_1;
  };
  protoOf(CharArrayBuilder).rp = function (requiredCapacity) {
    if (this.us_1.length < requiredCapacity)
      this.us_1 = copyOf(this.us_1, coerceAtLeast(requiredCapacity, imul(this.us_1.length, 2)));
  };
  protoOf(CharArrayBuilder).ws = function (c) {
    this.yp();
    var tmp = this.us_1;
    var _unary__edvuaz = this.vs_1;
    this.vs_1 = _unary__edvuaz + 1 | 0;
    tmp[_unary__edvuaz] = c;
  };
  protoOf(CharArrayBuilder).pp = function () {
    return copyOf(this.us_1, this.vs_1);
  };
  function DoubleArrayBuilder(bufferWithData) {
    PrimitiveArrayBuilder.call(this);
    this.dt_1 = bufferWithData;
    this.et_1 = bufferWithData.length;
    this.rp(10);
  }
  protoOf(DoubleArrayBuilder).np = function () {
    return this.et_1;
  };
  protoOf(DoubleArrayBuilder).rp = function (requiredCapacity) {
    if (this.dt_1.length < requiredCapacity)
      this.dt_1 = copyOf_0(this.dt_1, coerceAtLeast(requiredCapacity, imul(this.dt_1.length, 2)));
  };
  protoOf(DoubleArrayBuilder).ft = function (c) {
    this.yp();
    var tmp = this.dt_1;
    var _unary__edvuaz = this.et_1;
    this.et_1 = _unary__edvuaz + 1 | 0;
    tmp[_unary__edvuaz] = c;
  };
  protoOf(DoubleArrayBuilder).pp = function () {
    return copyOf_0(this.dt_1, this.et_1);
  };
  function FloatArrayBuilder(bufferWithData) {
    PrimitiveArrayBuilder.call(this);
    this.mt_1 = bufferWithData;
    this.nt_1 = bufferWithData.length;
    this.rp(10);
  }
  protoOf(FloatArrayBuilder).np = function () {
    return this.nt_1;
  };
  protoOf(FloatArrayBuilder).rp = function (requiredCapacity) {
    if (this.mt_1.length < requiredCapacity)
      this.mt_1 = copyOf_1(this.mt_1, coerceAtLeast(requiredCapacity, imul(this.mt_1.length, 2)));
  };
  protoOf(FloatArrayBuilder).ot = function (c) {
    this.yp();
    var tmp = this.mt_1;
    var _unary__edvuaz = this.nt_1;
    this.nt_1 = _unary__edvuaz + 1 | 0;
    tmp[_unary__edvuaz] = c;
  };
  protoOf(FloatArrayBuilder).pp = function () {
    return copyOf_1(this.mt_1, this.nt_1);
  };
  function LongArrayBuilder(bufferWithData) {
    PrimitiveArrayBuilder.call(this);
    this.vt_1 = bufferWithData;
    this.wt_1 = bufferWithData.length;
    this.rp(10);
  }
  protoOf(LongArrayBuilder).np = function () {
    return this.wt_1;
  };
  protoOf(LongArrayBuilder).rp = function (requiredCapacity) {
    if (this.vt_1.length < requiredCapacity)
      this.vt_1 = copyOf_2(this.vt_1, coerceAtLeast(requiredCapacity, imul(this.vt_1.length, 2)));
  };
  protoOf(LongArrayBuilder).xt = function (c) {
    this.yp();
    var tmp = this.vt_1;
    var _unary__edvuaz = this.wt_1;
    this.wt_1 = _unary__edvuaz + 1 | 0;
    tmp[_unary__edvuaz] = c;
  };
  protoOf(LongArrayBuilder).pp = function () {
    return copyOf_2(this.vt_1, this.wt_1);
  };
  function ULongArrayBuilder(bufferWithData) {
    PrimitiveArrayBuilder.call(this);
    this.fu_1 = bufferWithData;
    this.gu_1 = _ULongArray___get_size__impl__ju6dtr(bufferWithData);
    this.rp(10);
  }
  protoOf(ULongArrayBuilder).np = function () {
    return this.gu_1;
  };
  protoOf(ULongArrayBuilder).rp = function (requiredCapacity) {
    if (_ULongArray___get_size__impl__ju6dtr(this.fu_1) < requiredCapacity) {
      var tmp = this;
      var tmp0 = this.fu_1;
      // Inline function 'kotlin.collections.copyOf' call
      var newSize = coerceAtLeast(requiredCapacity, imul(_ULongArray___get_size__impl__ju6dtr(this.fu_1), 2));
      tmp.fu_1 = _ULongArray___init__impl__twm1l3_0(copyOf_2(_ULongArray___get_storage__impl__28e64j(tmp0), newSize));
    }
  };
  protoOf(ULongArrayBuilder).hu = function (c) {
    this.yp();
    var tmp = this.fu_1;
    var _unary__edvuaz = this.gu_1;
    this.gu_1 = _unary__edvuaz + 1 | 0;
    ULongArray__set_impl_z19mvh(tmp, _unary__edvuaz, c);
  };
  protoOf(ULongArrayBuilder).xw = function () {
    var tmp0 = this.fu_1;
    // Inline function 'kotlin.collections.copyOf' call
    var newSize = this.gu_1;
    return _ULongArray___init__impl__twm1l3_0(copyOf_2(_ULongArray___get_storage__impl__28e64j(tmp0), newSize));
  };
  protoOf(ULongArrayBuilder).pp = function () {
    return new ULongArray(this.xw());
  };
  function IntArrayBuilder(bufferWithData) {
    PrimitiveArrayBuilder.call(this);
    this.ou_1 = bufferWithData;
    this.pu_1 = bufferWithData.length;
    this.rp(10);
  }
  protoOf(IntArrayBuilder).np = function () {
    return this.pu_1;
  };
  protoOf(IntArrayBuilder).rp = function (requiredCapacity) {
    if (this.ou_1.length < requiredCapacity)
      this.ou_1 = copyOf_3(this.ou_1, coerceAtLeast(requiredCapacity, imul(this.ou_1.length, 2)));
  };
  protoOf(IntArrayBuilder).qu = function (c) {
    this.yp();
    var tmp = this.ou_1;
    var _unary__edvuaz = this.pu_1;
    this.pu_1 = _unary__edvuaz + 1 | 0;
    tmp[_unary__edvuaz] = c;
  };
  protoOf(IntArrayBuilder).pp = function () {
    return copyOf_3(this.ou_1, this.pu_1);
  };
  function UIntArrayBuilder(bufferWithData) {
    PrimitiveArrayBuilder.call(this);
    this.yu_1 = bufferWithData;
    this.zu_1 = _UIntArray___get_size__impl__r6l8ci(bufferWithData);
    this.rp(10);
  }
  protoOf(UIntArrayBuilder).np = function () {
    return this.zu_1;
  };
  protoOf(UIntArrayBuilder).rp = function (requiredCapacity) {
    if (_UIntArray___get_size__impl__r6l8ci(this.yu_1) < requiredCapacity) {
      var tmp = this;
      var tmp0 = this.yu_1;
      // Inline function 'kotlin.collections.copyOf' call
      var newSize = coerceAtLeast(requiredCapacity, imul(_UIntArray___get_size__impl__r6l8ci(this.yu_1), 2));
      tmp.yu_1 = _UIntArray___init__impl__ghjpc6_0(copyOf_3(_UIntArray___get_storage__impl__92a0v0(tmp0), newSize));
    }
  };
  protoOf(UIntArrayBuilder).av = function (c) {
    this.yp();
    var tmp = this.yu_1;
    var _unary__edvuaz = this.zu_1;
    this.zu_1 = _unary__edvuaz + 1 | 0;
    UIntArray__set_impl_7f2zu2(tmp, _unary__edvuaz, c);
  };
  protoOf(UIntArrayBuilder).yw = function () {
    var tmp0 = this.yu_1;
    // Inline function 'kotlin.collections.copyOf' call
    var newSize = this.zu_1;
    return _UIntArray___init__impl__ghjpc6_0(copyOf_3(_UIntArray___get_storage__impl__92a0v0(tmp0), newSize));
  };
  protoOf(UIntArrayBuilder).pp = function () {
    return new UIntArray(this.yw());
  };
  function ShortArrayBuilder(bufferWithData) {
    PrimitiveArrayBuilder.call(this);
    this.hv_1 = bufferWithData;
    this.iv_1 = bufferWithData.length;
    this.rp(10);
  }
  protoOf(ShortArrayBuilder).np = function () {
    return this.iv_1;
  };
  protoOf(ShortArrayBuilder).rp = function (requiredCapacity) {
    if (this.hv_1.length < requiredCapacity)
      this.hv_1 = copyOf_4(this.hv_1, coerceAtLeast(requiredCapacity, imul(this.hv_1.length, 2)));
  };
  protoOf(ShortArrayBuilder).jv = function (c) {
    this.yp();
    var tmp = this.hv_1;
    var _unary__edvuaz = this.iv_1;
    this.iv_1 = _unary__edvuaz + 1 | 0;
    tmp[_unary__edvuaz] = c;
  };
  protoOf(ShortArrayBuilder).pp = function () {
    return copyOf_4(this.hv_1, this.iv_1);
  };
  function UShortArrayBuilder(bufferWithData) {
    PrimitiveArrayBuilder.call(this);
    this.rv_1 = bufferWithData;
    this.sv_1 = _UShortArray___get_size__impl__jqto1b(bufferWithData);
    this.rp(10);
  }
  protoOf(UShortArrayBuilder).np = function () {
    return this.sv_1;
  };
  protoOf(UShortArrayBuilder).rp = function (requiredCapacity) {
    if (_UShortArray___get_size__impl__jqto1b(this.rv_1) < requiredCapacity) {
      var tmp = this;
      var tmp0 = this.rv_1;
      // Inline function 'kotlin.collections.copyOf' call
      var newSize = coerceAtLeast(requiredCapacity, imul(_UShortArray___get_size__impl__jqto1b(this.rv_1), 2));
      tmp.rv_1 = _UShortArray___init__impl__9b26ef_0(copyOf_4(_UShortArray___get_storage__impl__t2jpv5(tmp0), newSize));
    }
  };
  protoOf(UShortArrayBuilder).tv = function (c) {
    this.yp();
    var tmp = this.rv_1;
    var _unary__edvuaz = this.sv_1;
    this.sv_1 = _unary__edvuaz + 1 | 0;
    UShortArray__set_impl_6d8whp(tmp, _unary__edvuaz, c);
  };
  protoOf(UShortArrayBuilder).zw = function () {
    var tmp0 = this.rv_1;
    // Inline function 'kotlin.collections.copyOf' call
    var newSize = this.sv_1;
    return _UShortArray___init__impl__9b26ef_0(copyOf_4(_UShortArray___get_storage__impl__t2jpv5(tmp0), newSize));
  };
  protoOf(UShortArrayBuilder).pp = function () {
    return new UShortArray(this.zw());
  };
  function ByteArrayBuilder(bufferWithData) {
    PrimitiveArrayBuilder.call(this);
    this.aw_1 = bufferWithData;
    this.bw_1 = bufferWithData.length;
    this.rp(10);
  }
  protoOf(ByteArrayBuilder).np = function () {
    return this.bw_1;
  };
  protoOf(ByteArrayBuilder).rp = function (requiredCapacity) {
    if (this.aw_1.length < requiredCapacity)
      this.aw_1 = copyOf_5(this.aw_1, coerceAtLeast(requiredCapacity, imul(this.aw_1.length, 2)));
  };
  protoOf(ByteArrayBuilder).cw = function (c) {
    this.yp();
    var tmp = this.aw_1;
    var _unary__edvuaz = this.bw_1;
    this.bw_1 = _unary__edvuaz + 1 | 0;
    tmp[_unary__edvuaz] = c;
  };
  protoOf(ByteArrayBuilder).pp = function () {
    return copyOf_5(this.aw_1, this.bw_1);
  };
  function UByteArrayBuilder(bufferWithData) {
    PrimitiveArrayBuilder.call(this);
    this.kw_1 = bufferWithData;
    this.lw_1 = _UByteArray___get_size__impl__h6pkdv(bufferWithData);
    this.rp(10);
  }
  protoOf(UByteArrayBuilder).np = function () {
    return this.lw_1;
  };
  protoOf(UByteArrayBuilder).rp = function (requiredCapacity) {
    if (_UByteArray___get_size__impl__h6pkdv(this.kw_1) < requiredCapacity) {
      var tmp = this;
      var tmp0 = this.kw_1;
      // Inline function 'kotlin.collections.copyOf' call
      var newSize = coerceAtLeast(requiredCapacity, imul(_UByteArray___get_size__impl__h6pkdv(this.kw_1), 2));
      tmp.kw_1 = _UByteArray___init__impl__ip4y9n_0(copyOf_5(_UByteArray___get_storage__impl__d4kctt(tmp0), newSize));
    }
  };
  protoOf(UByteArrayBuilder).mw = function (c) {
    this.yp();
    var tmp = this.kw_1;
    var _unary__edvuaz = this.lw_1;
    this.lw_1 = _unary__edvuaz + 1 | 0;
    UByteArray__set_impl_jvcicn(tmp, _unary__edvuaz, c);
  };
  protoOf(UByteArrayBuilder).ax = function () {
    var tmp0 = this.kw_1;
    // Inline function 'kotlin.collections.copyOf' call
    var newSize = this.lw_1;
    return _UByteArray___init__impl__ip4y9n_0(copyOf_5(_UByteArray___get_storage__impl__d4kctt(tmp0), newSize));
  };
  protoOf(UByteArrayBuilder).pp = function () {
    return new UByteArray(this.ax());
  };
  function BooleanArrayBuilder(bufferWithData) {
    PrimitiveArrayBuilder.call(this);
    this.tw_1 = bufferWithData;
    this.uw_1 = bufferWithData.length;
    this.rp(10);
  }
  protoOf(BooleanArrayBuilder).np = function () {
    return this.uw_1;
  };
  protoOf(BooleanArrayBuilder).rp = function (requiredCapacity) {
    if (this.tw_1.length < requiredCapacity)
      this.tw_1 = copyOf_6(this.tw_1, coerceAtLeast(requiredCapacity, imul(this.tw_1.length, 2)));
  };
  protoOf(BooleanArrayBuilder).vw = function (c) {
    this.yp();
    var tmp = this.tw_1;
    var _unary__edvuaz = this.uw_1;
    this.uw_1 = _unary__edvuaz + 1 | 0;
    tmp[_unary__edvuaz] = c;
  };
  protoOf(BooleanArrayBuilder).pp = function () {
    return copyOf_6(this.tw_1, this.uw_1);
  };
  function get_BUILTIN_SERIALIZERS() {
    _init_properties_Primitives_kt__k0eto4();
    return BUILTIN_SERIALIZERS;
  }
  var BUILTIN_SERIALIZERS;
  function StringSerializer() {
    StringSerializer_instance = this;
    this.bx_1 = new PrimitiveSerialDescriptor_0('kotlin.String', STRING_getInstance());
  }
  protoOf(StringSerializer).yg = function () {
    return this.bx_1;
  };
  protoOf(StringSerializer).cx = function (encoder, value) {
    return encoder.cl(value);
  };
  protoOf(StringSerializer).zg = function (encoder, value) {
    return this.cx(encoder, (!(value == null) ? typeof value === 'string' : false) ? value : THROW_CCE());
  };
  protoOf(StringSerializer).ah = function (decoder) {
    return decoder.uj();
  };
  var StringSerializer_instance;
  function StringSerializer_getInstance() {
    if (StringSerializer_instance == null)
      new StringSerializer();
    return StringSerializer_instance;
  }
  function error_0($this) {
    throw IllegalStateException_init_$Create$('Primitive descriptor ' + $this.dx_1 + ' does not have elements');
  }
  function PrimitiveSerialDescriptor_0(serialName, kind) {
    this.dx_1 = serialName;
    this.ex_1 = kind;
  }
  protoOf(PrimitiveSerialDescriptor_0).ci = function () {
    return this.dx_1;
  };
  protoOf(PrimitiveSerialDescriptor_0).di = function () {
    return this.ex_1;
  };
  protoOf(PrimitiveSerialDescriptor_0).fi = function () {
    return 0;
  };
  protoOf(PrimitiveSerialDescriptor_0).hi = function (index) {
    error_0(this);
  };
  protoOf(PrimitiveSerialDescriptor_0).ii = function (name) {
    error_0(this);
  };
  protoOf(PrimitiveSerialDescriptor_0).li = function (index) {
    error_0(this);
  };
  protoOf(PrimitiveSerialDescriptor_0).ki = function (index) {
    error_0(this);
  };
  protoOf(PrimitiveSerialDescriptor_0).ji = function (index) {
    error_0(this);
  };
  protoOf(PrimitiveSerialDescriptor_0).toString = function () {
    return 'PrimitiveDescriptor(' + this.dx_1 + ')';
  };
  protoOf(PrimitiveSerialDescriptor_0).equals = function (other) {
    if (this === other)
      return true;
    if (!(other instanceof PrimitiveSerialDescriptor_0))
      return false;
    if (this.dx_1 === other.dx_1 && equals(this.ex_1, other.ex_1))
      return true;
    return false;
  };
  protoOf(PrimitiveSerialDescriptor_0).hashCode = function () {
    return getStringHashCode(this.dx_1) + imul(31, this.ex_1.hashCode()) | 0;
  };
  function builtinSerializerOrNull(_this__u8e3s4) {
    _init_properties_Primitives_kt__k0eto4();
    var tmp = get_BUILTIN_SERIALIZERS().q1(_this__u8e3s4);
    return (tmp == null ? true : isInterface(tmp, KSerializer)) ? tmp : THROW_CCE();
  }
  function IntSerializer() {
    IntSerializer_instance = this;
    this.fx_1 = new PrimitiveSerialDescriptor_0('kotlin.Int', INT_getInstance());
  }
  protoOf(IntSerializer).yg = function () {
    return this.fx_1;
  };
  protoOf(IntSerializer).gx = function (encoder, value) {
    return encoder.xk(value);
  };
  protoOf(IntSerializer).zg = function (encoder, value) {
    return this.gx(encoder, (!(value == null) ? typeof value === 'number' : false) ? value : THROW_CCE());
  };
  protoOf(IntSerializer).ah = function (decoder) {
    return decoder.pj();
  };
  var IntSerializer_instance;
  function IntSerializer_getInstance() {
    if (IntSerializer_instance == null)
      new IntSerializer();
    return IntSerializer_instance;
  }
  function LongSerializer() {
    LongSerializer_instance = this;
    this.hx_1 = new PrimitiveSerialDescriptor_0('kotlin.Long', LONG_getInstance());
  }
  protoOf(LongSerializer).yg = function () {
    return this.hx_1;
  };
  protoOf(LongSerializer).ix = function (encoder, value) {
    return encoder.yk(value);
  };
  protoOf(LongSerializer).zg = function (encoder, value) {
    return this.ix(encoder, value instanceof Long ? value : THROW_CCE());
  };
  protoOf(LongSerializer).ah = function (decoder) {
    return decoder.qj();
  };
  var LongSerializer_instance;
  function LongSerializer_getInstance() {
    if (LongSerializer_instance == null)
      new LongSerializer();
    return LongSerializer_instance;
  }
  function ByteSerializer() {
    ByteSerializer_instance = this;
    this.jx_1 = new PrimitiveSerialDescriptor_0('kotlin.Byte', BYTE_getInstance());
  }
  protoOf(ByteSerializer).yg = function () {
    return this.jx_1;
  };
  protoOf(ByteSerializer).kx = function (encoder, value) {
    return encoder.vk(value);
  };
  protoOf(ByteSerializer).zg = function (encoder, value) {
    return this.kx(encoder, (!(value == null) ? typeof value === 'number' : false) ? value : THROW_CCE());
  };
  protoOf(ByteSerializer).ah = function (decoder) {
    return decoder.nj();
  };
  var ByteSerializer_instance;
  function ByteSerializer_getInstance() {
    if (ByteSerializer_instance == null)
      new ByteSerializer();
    return ByteSerializer_instance;
  }
  function ShortSerializer() {
    ShortSerializer_instance = this;
    this.lx_1 = new PrimitiveSerialDescriptor_0('kotlin.Short', SHORT_getInstance());
  }
  protoOf(ShortSerializer).yg = function () {
    return this.lx_1;
  };
  protoOf(ShortSerializer).mx = function (encoder, value) {
    return encoder.wk(value);
  };
  protoOf(ShortSerializer).zg = function (encoder, value) {
    return this.mx(encoder, (!(value == null) ? typeof value === 'number' : false) ? value : THROW_CCE());
  };
  protoOf(ShortSerializer).ah = function (decoder) {
    return decoder.oj();
  };
  var ShortSerializer_instance;
  function ShortSerializer_getInstance() {
    if (ShortSerializer_instance == null)
      new ShortSerializer();
    return ShortSerializer_instance;
  }
  function CharSerializer() {
    CharSerializer_instance = this;
    this.nx_1 = new PrimitiveSerialDescriptor_0('kotlin.Char', CHAR_getInstance());
  }
  protoOf(CharSerializer).yg = function () {
    return this.nx_1;
  };
  protoOf(CharSerializer).ox = function (encoder, value) {
    return encoder.bl(value);
  };
  protoOf(CharSerializer).zg = function (encoder, value) {
    return this.ox(encoder, value instanceof Char ? value.x_1 : THROW_CCE());
  };
  protoOf(CharSerializer).px = function (decoder) {
    return decoder.tj();
  };
  protoOf(CharSerializer).ah = function (decoder) {
    return new Char(this.px(decoder));
  };
  var CharSerializer_instance;
  function CharSerializer_getInstance() {
    if (CharSerializer_instance == null)
      new CharSerializer();
    return CharSerializer_instance;
  }
  function DoubleSerializer() {
    DoubleSerializer_instance = this;
    this.qx_1 = new PrimitiveSerialDescriptor_0('kotlin.Double', DOUBLE_getInstance());
  }
  protoOf(DoubleSerializer).yg = function () {
    return this.qx_1;
  };
  protoOf(DoubleSerializer).rx = function (encoder, value) {
    return encoder.al(value);
  };
  protoOf(DoubleSerializer).zg = function (encoder, value) {
    return this.rx(encoder, (!(value == null) ? typeof value === 'number' : false) ? value : THROW_CCE());
  };
  protoOf(DoubleSerializer).ah = function (decoder) {
    return decoder.sj();
  };
  var DoubleSerializer_instance;
  function DoubleSerializer_getInstance() {
    if (DoubleSerializer_instance == null)
      new DoubleSerializer();
    return DoubleSerializer_instance;
  }
  function FloatSerializer() {
    FloatSerializer_instance = this;
    this.sx_1 = new PrimitiveSerialDescriptor_0('kotlin.Float', FLOAT_getInstance());
  }
  protoOf(FloatSerializer).yg = function () {
    return this.sx_1;
  };
  protoOf(FloatSerializer).tx = function (encoder, value) {
    return encoder.zk(value);
  };
  protoOf(FloatSerializer).zg = function (encoder, value) {
    return this.tx(encoder, (!(value == null) ? typeof value === 'number' : false) ? value : THROW_CCE());
  };
  protoOf(FloatSerializer).ah = function (decoder) {
    return decoder.rj();
  };
  var FloatSerializer_instance;
  function FloatSerializer_getInstance() {
    if (FloatSerializer_instance == null)
      new FloatSerializer();
    return FloatSerializer_instance;
  }
  function BooleanSerializer() {
    BooleanSerializer_instance = this;
    this.ux_1 = new PrimitiveSerialDescriptor_0('kotlin.Boolean', BOOLEAN_getInstance());
  }
  protoOf(BooleanSerializer).yg = function () {
    return this.ux_1;
  };
  protoOf(BooleanSerializer).vx = function (encoder, value) {
    return encoder.uk(value);
  };
  protoOf(BooleanSerializer).zg = function (encoder, value) {
    return this.vx(encoder, (!(value == null) ? typeof value === 'boolean' : false) ? value : THROW_CCE());
  };
  protoOf(BooleanSerializer).ah = function (decoder) {
    return decoder.mj();
  };
  var BooleanSerializer_instance;
  function BooleanSerializer_getInstance() {
    if (BooleanSerializer_instance == null)
      new BooleanSerializer();
    return BooleanSerializer_instance;
  }
  function UnitSerializer() {
    UnitSerializer_instance = this;
    this.wx_1 = new ObjectSerializer('kotlin.Unit', Unit_instance);
  }
  protoOf(UnitSerializer).yg = function () {
    return this.wx_1.yg();
  };
  protoOf(UnitSerializer).xx = function (encoder, value) {
    this.wx_1.oh(encoder, Unit_instance);
  };
  protoOf(UnitSerializer).zg = function (encoder, value) {
    return this.xx(encoder, value instanceof Unit ? value : THROW_CCE());
  };
  protoOf(UnitSerializer).yx = function (decoder) {
    this.wx_1.ah(decoder);
  };
  protoOf(UnitSerializer).ah = function (decoder) {
    this.yx(decoder);
    return Unit_instance;
  };
  var UnitSerializer_instance;
  function UnitSerializer_getInstance() {
    if (UnitSerializer_instance == null)
      new UnitSerializer();
    return UnitSerializer_instance;
  }
  function PrimitiveDescriptorSafe(serialName, kind) {
    _init_properties_Primitives_kt__k0eto4();
    checkNameIsNotAPrimitive(serialName);
    return new PrimitiveSerialDescriptor_0(serialName, kind);
  }
  function checkNameIsNotAPrimitive(serialName) {
    _init_properties_Primitives_kt__k0eto4();
    var values = get_BUILTIN_SERIALIZERS().s1();
    var _iterator__ex2g4s = values.h();
    while (_iterator__ex2g4s.i()) {
      var primitive = _iterator__ex2g4s.j();
      var primitiveName = primitive.yg().ci();
      if (serialName === primitiveName) {
        throw IllegalArgumentException_init_$Create$(trimIndent('\n                The name of serial descriptor should uniquely identify associated serializer.\n                For serial name ' + serialName + ' there already exists ' + getKClassFromExpression(primitive).h8() + '.\n                Please refer to SerialDescriptor documentation for additional information.\n            '));
      }
    }
  }
  var properties_initialized_Primitives_kt_6dpii6;
  function _init_properties_Primitives_kt__k0eto4() {
    if (!properties_initialized_Primitives_kt_6dpii6) {
      properties_initialized_Primitives_kt_6dpii6 = true;
      BUILTIN_SERIALIZERS = initBuiltins();
    }
  }
  function NamedValueDecoder() {
    TaggedDecoder.call(this);
  }
  protoOf(NamedValueDecoder).by = function (_this__u8e3s4, index) {
    return this.dy(this.cy(_this__u8e3s4, index));
  };
  protoOf(NamedValueDecoder).dy = function (nestedName) {
    var tmp0_elvis_lhs = this.gy();
    return this.hy(tmp0_elvis_lhs == null ? '' : tmp0_elvis_lhs, nestedName);
  };
  protoOf(NamedValueDecoder).cy = function (descriptor, index) {
    return descriptor.hi(index);
  };
  protoOf(NamedValueDecoder).hy = function (parentName, childName) {
    var tmp;
    // Inline function 'kotlin.text.isEmpty' call
    if (charSequenceLength(parentName) === 0) {
      tmp = childName;
    } else {
      tmp = parentName + '.' + childName;
    }
    return tmp;
  };
  protoOf(NamedValueDecoder).iy = function () {
    return this.ey_1.q() ? '$' : joinToString(this.ey_1, '.', '$.');
  };
  function tagBlock($this, tag, block) {
    $this.wy(tag);
    var r = block();
    if (!$this.fy_1) {
      $this.xy();
    }
    $this.fy_1 = false;
    return r;
  }
  function TaggedDecoder$decodeSerializableElement$lambda(this$0, $deserializer, $previousValue) {
    return function () {
      return this$0.xj($deserializer, $previousValue);
    };
  }
  function TaggedDecoder() {
    var tmp = this;
    // Inline function 'kotlin.collections.arrayListOf' call
    tmp.ey_1 = ArrayList_init_$Create$_0();
    this.fy_1 = false;
  }
  protoOf(TaggedDecoder).nk = function () {
    return EmptySerializersModule_0();
  };
  protoOf(TaggedDecoder).jy = function (tag) {
    throw SerializationException_init_$Create$_0(toString(getKClassFromExpression(this)) + " can't retrieve untyped values");
  };
  protoOf(TaggedDecoder).ky = function (tag) {
    return true;
  };
  protoOf(TaggedDecoder).ly = function (tag) {
    var tmp = this.jy(tag);
    return typeof tmp === 'boolean' ? tmp : THROW_CCE();
  };
  protoOf(TaggedDecoder).my = function (tag) {
    var tmp = this.jy(tag);
    return typeof tmp === 'number' ? tmp : THROW_CCE();
  };
  protoOf(TaggedDecoder).ny = function (tag) {
    var tmp = this.jy(tag);
    return typeof tmp === 'number' ? tmp : THROW_CCE();
  };
  protoOf(TaggedDecoder).oy = function (tag) {
    var tmp = this.jy(tag);
    return typeof tmp === 'number' ? tmp : THROW_CCE();
  };
  protoOf(TaggedDecoder).py = function (tag) {
    var tmp = this.jy(tag);
    return tmp instanceof Long ? tmp : THROW_CCE();
  };
  protoOf(TaggedDecoder).qy = function (tag) {
    var tmp = this.jy(tag);
    return typeof tmp === 'number' ? tmp : THROW_CCE();
  };
  protoOf(TaggedDecoder).ry = function (tag) {
    var tmp = this.jy(tag);
    return typeof tmp === 'number' ? tmp : THROW_CCE();
  };
  protoOf(TaggedDecoder).sy = function (tag) {
    var tmp = this.jy(tag);
    return tmp instanceof Char ? tmp.x_1 : THROW_CCE();
  };
  protoOf(TaggedDecoder).ty = function (tag) {
    var tmp = this.jy(tag);
    return typeof tmp === 'string' ? tmp : THROW_CCE();
  };
  protoOf(TaggedDecoder).uy = function (tag, enumDescriptor) {
    var tmp = this.jy(tag);
    return typeof tmp === 'number' ? tmp : THROW_CCE();
  };
  protoOf(TaggedDecoder).vy = function (tag, inlineDescriptor) {
    // Inline function 'kotlin.apply' call
    this.wy(tag);
    return this;
  };
  protoOf(TaggedDecoder).xj = function (deserializer, previousValue) {
    return this.yj(deserializer);
  };
  protoOf(TaggedDecoder).wj = function (descriptor) {
    return this.vy(this.xy(), descriptor);
  };
  protoOf(TaggedDecoder).kj = function () {
    var tmp0_elvis_lhs = this.gy();
    var tmp;
    if (tmp0_elvis_lhs == null) {
      return false;
    } else {
      tmp = tmp0_elvis_lhs;
    }
    var currentTag = tmp;
    return this.ky(currentTag);
  };
  protoOf(TaggedDecoder).lj = function () {
    return null;
  };
  protoOf(TaggedDecoder).mj = function () {
    return this.ly(this.xy());
  };
  protoOf(TaggedDecoder).nj = function () {
    return this.my(this.xy());
  };
  protoOf(TaggedDecoder).oj = function () {
    return this.ny(this.xy());
  };
  protoOf(TaggedDecoder).pj = function () {
    return this.oy(this.xy());
  };
  protoOf(TaggedDecoder).qj = function () {
    return this.py(this.xy());
  };
  protoOf(TaggedDecoder).rj = function () {
    return this.qy(this.xy());
  };
  protoOf(TaggedDecoder).sj = function () {
    return this.ry(this.xy());
  };
  protoOf(TaggedDecoder).tj = function () {
    return this.sy(this.xy());
  };
  protoOf(TaggedDecoder).uj = function () {
    return this.ty(this.xy());
  };
  protoOf(TaggedDecoder).vj = function (enumDescriptor) {
    return this.uy(this.xy(), enumDescriptor);
  };
  protoOf(TaggedDecoder).zj = function (descriptor) {
    return this;
  };
  protoOf(TaggedDecoder).ak = function (descriptor) {
  };
  protoOf(TaggedDecoder).bk = function (descriptor, index) {
    return this.ly(this.by(descriptor, index));
  };
  protoOf(TaggedDecoder).ck = function (descriptor, index) {
    return this.my(this.by(descriptor, index));
  };
  protoOf(TaggedDecoder).dk = function (descriptor, index) {
    return this.ny(this.by(descriptor, index));
  };
  protoOf(TaggedDecoder).ek = function (descriptor, index) {
    return this.oy(this.by(descriptor, index));
  };
  protoOf(TaggedDecoder).fk = function (descriptor, index) {
    return this.py(this.by(descriptor, index));
  };
  protoOf(TaggedDecoder).gk = function (descriptor, index) {
    return this.qy(this.by(descriptor, index));
  };
  protoOf(TaggedDecoder).hk = function (descriptor, index) {
    return this.ry(this.by(descriptor, index));
  };
  protoOf(TaggedDecoder).ik = function (descriptor, index) {
    return this.sy(this.by(descriptor, index));
  };
  protoOf(TaggedDecoder).jk = function (descriptor, index) {
    return this.ty(this.by(descriptor, index));
  };
  protoOf(TaggedDecoder).kk = function (descriptor, index) {
    return this.vy(this.by(descriptor, index), descriptor.ki(index));
  };
  protoOf(TaggedDecoder).lk = function (descriptor, index, deserializer, previousValue) {
    var tmp = this.by(descriptor, index);
    return tagBlock(this, tmp, TaggedDecoder$decodeSerializableElement$lambda(this, deserializer, previousValue));
  };
  protoOf(TaggedDecoder).gy = function () {
    return lastOrNull(this.ey_1);
  };
  protoOf(TaggedDecoder).wy = function (name) {
    this.ey_1.f(name);
  };
  protoOf(TaggedDecoder).xy = function () {
    var r = this.ey_1.y1(get_lastIndex_0(this.ey_1));
    this.fy_1 = true;
    return r;
  };
  function get_NULL() {
    _init_properties_Tuples_kt__dz0qyd();
    return NULL;
  }
  var NULL;
  function MapEntry(key, value) {
    this.yy_1 = key;
    this.zy_1 = value;
  }
  protoOf(MapEntry).m1 = function () {
    return this.yy_1;
  };
  protoOf(MapEntry).n1 = function () {
    return this.zy_1;
  };
  protoOf(MapEntry).toString = function () {
    return 'MapEntry(key=' + toString_0(this.yy_1) + ', value=' + toString_0(this.zy_1) + ')';
  };
  protoOf(MapEntry).hashCode = function () {
    var result = this.yy_1 == null ? 0 : hashCode(this.yy_1);
    result = imul(result, 31) + (this.zy_1 == null ? 0 : hashCode(this.zy_1)) | 0;
    return result;
  };
  protoOf(MapEntry).equals = function (other) {
    if (this === other)
      return true;
    if (!(other instanceof MapEntry))
      return false;
    var tmp0_other_with_cast = other instanceof MapEntry ? other : THROW_CCE();
    if (!equals(this.yy_1, tmp0_other_with_cast.yy_1))
      return false;
    if (!equals(this.zy_1, tmp0_other_with_cast.zy_1))
      return false;
    return true;
  };
  function MapEntrySerializer$descriptor$lambda($keySerializer, $valueSerializer) {
    return function ($this$buildSerialDescriptor) {
      $this$buildSerialDescriptor.jh('key', $keySerializer.yg());
      $this$buildSerialDescriptor.jh('value', $valueSerializer.yg());
      return Unit_instance;
    };
  }
  function MapEntrySerializer_0(keySerializer, valueSerializer) {
    KeyValueSerializer.call(this, keySerializer, valueSerializer);
    var tmp = this;
    var tmp_0 = MAP_getInstance();
    tmp.cz_1 = buildSerialDescriptor('kotlin.collections.Map.Entry', tmp_0, [], MapEntrySerializer$descriptor$lambda(keySerializer, valueSerializer));
  }
  protoOf(MapEntrySerializer_0).yg = function () {
    return this.cz_1;
  };
  protoOf(MapEntrySerializer_0).dz = function (_this__u8e3s4) {
    return _this__u8e3s4.m1();
  };
  protoOf(MapEntrySerializer_0).ez = function (_this__u8e3s4) {
    return this.dz((!(_this__u8e3s4 == null) ? isInterface(_this__u8e3s4, Entry) : false) ? _this__u8e3s4 : THROW_CCE());
  };
  protoOf(MapEntrySerializer_0).fz = function (_this__u8e3s4) {
    return _this__u8e3s4.n1();
  };
  protoOf(MapEntrySerializer_0).gz = function (_this__u8e3s4) {
    return this.fz((!(_this__u8e3s4 == null) ? isInterface(_this__u8e3s4, Entry) : false) ? _this__u8e3s4 : THROW_CCE());
  };
  protoOf(MapEntrySerializer_0).hz = function (key, value) {
    return new MapEntry(key, value);
  };
  function PairSerializer$descriptor$lambda($keySerializer, $valueSerializer) {
    return function ($this$buildClassSerialDescriptor) {
      $this$buildClassSerialDescriptor.jh('first', $keySerializer.yg());
      $this$buildClassSerialDescriptor.jh('second', $valueSerializer.yg());
      return Unit_instance;
    };
  }
  function PairSerializer_0(keySerializer, valueSerializer) {
    KeyValueSerializer.call(this, keySerializer, valueSerializer);
    var tmp = this;
    tmp.nz_1 = buildClassSerialDescriptor('kotlin.Pair', [], PairSerializer$descriptor$lambda(keySerializer, valueSerializer));
  }
  protoOf(PairSerializer_0).yg = function () {
    return this.nz_1;
  };
  protoOf(PairSerializer_0).oz = function (_this__u8e3s4) {
    return _this__u8e3s4.mb_1;
  };
  protoOf(PairSerializer_0).ez = function (_this__u8e3s4) {
    return this.oz(_this__u8e3s4 instanceof Pair ? _this__u8e3s4 : THROW_CCE());
  };
  protoOf(PairSerializer_0).pz = function (_this__u8e3s4) {
    return _this__u8e3s4.nb_1;
  };
  protoOf(PairSerializer_0).gz = function (_this__u8e3s4) {
    return this.pz(_this__u8e3s4 instanceof Pair ? _this__u8e3s4 : THROW_CCE());
  };
  protoOf(PairSerializer_0).hz = function (key, value) {
    return to(key, value);
  };
  function decodeSequentially_1($this, composite) {
    var a = composite.mk($this.tz_1, 0, $this.qz_1);
    var b = composite.mk($this.tz_1, 1, $this.rz_1);
    var c = composite.mk($this.tz_1, 2, $this.sz_1);
    composite.ak($this.tz_1);
    return new Triple(a, b, c);
  }
  function decodeStructure($this, composite) {
    var a = get_NULL();
    var b = get_NULL();
    var c = get_NULL();
    mainLoop: while (true) {
      var index = composite.pk($this.tz_1);
      switch (index) {
        case -1:
          break mainLoop;
        case 0:
          a = composite.mk($this.tz_1, 0, $this.qz_1);
          break;
        case 1:
          b = composite.mk($this.tz_1, 1, $this.rz_1);
          break;
        case 2:
          c = composite.mk($this.tz_1, 2, $this.sz_1);
          break;
        default:
          throw SerializationException_init_$Create$_0('Unexpected index ' + index);
      }
    }
    composite.ak($this.tz_1);
    if (a === get_NULL())
      throw SerializationException_init_$Create$_0("Element 'first' is missing");
    if (b === get_NULL())
      throw SerializationException_init_$Create$_0("Element 'second' is missing");
    if (c === get_NULL())
      throw SerializationException_init_$Create$_0("Element 'third' is missing");
    var tmp = (a == null ? true : !(a == null)) ? a : THROW_CCE();
    var tmp_0 = (b == null ? true : !(b == null)) ? b : THROW_CCE();
    return new Triple(tmp, tmp_0, (c == null ? true : !(c == null)) ? c : THROW_CCE());
  }
  function TripleSerializer$descriptor$lambda(this$0) {
    return function ($this$buildClassSerialDescriptor) {
      $this$buildClassSerialDescriptor.jh('first', this$0.qz_1.yg());
      $this$buildClassSerialDescriptor.jh('second', this$0.rz_1.yg());
      $this$buildClassSerialDescriptor.jh('third', this$0.sz_1.yg());
      return Unit_instance;
    };
  }
  function TripleSerializer_0(aSerializer, bSerializer, cSerializer) {
    this.qz_1 = aSerializer;
    this.rz_1 = bSerializer;
    this.sz_1 = cSerializer;
    var tmp = this;
    tmp.tz_1 = buildClassSerialDescriptor('kotlin.Triple', [], TripleSerializer$descriptor$lambda(this));
  }
  protoOf(TripleSerializer_0).yg = function () {
    return this.tz_1;
  };
  protoOf(TripleSerializer_0).uz = function (encoder, value) {
    var structuredEncoder = encoder.zj(this.tz_1);
    structuredEncoder.pl(this.tz_1, 0, this.qz_1, value.cf_1);
    structuredEncoder.pl(this.tz_1, 1, this.rz_1, value.df_1);
    structuredEncoder.pl(this.tz_1, 2, this.sz_1, value.ef_1);
    structuredEncoder.ak(this.tz_1);
  };
  protoOf(TripleSerializer_0).zg = function (encoder, value) {
    return this.uz(encoder, value instanceof Triple ? value : THROW_CCE());
  };
  protoOf(TripleSerializer_0).ah = function (decoder) {
    var composite = decoder.zj(this.tz_1);
    if (composite.ok()) {
      return decodeSequentially_1(this, composite);
    }
    return decodeStructure(this, composite);
  };
  function KeyValueSerializer(keySerializer, valueSerializer) {
    this.iz_1 = keySerializer;
    this.jz_1 = valueSerializer;
  }
  protoOf(KeyValueSerializer).kz = function (encoder, value) {
    var structuredEncoder = encoder.zj(this.yg());
    structuredEncoder.pl(this.yg(), 0, this.iz_1, this.ez(value));
    structuredEncoder.pl(this.yg(), 1, this.jz_1, this.gz(value));
    structuredEncoder.ak(this.yg());
  };
  protoOf(KeyValueSerializer).zg = function (encoder, value) {
    return this.kz(encoder, (value == null ? true : !(value == null)) ? value : THROW_CCE());
  };
  protoOf(KeyValueSerializer).ah = function (decoder) {
    // Inline function 'kotlinx.serialization.encoding.decodeStructure' call
    var descriptor = this.yg();
    var composite = decoder.zj(descriptor);
    var tmp$ret$0;
    $l$block: {
      if (composite.ok()) {
        var key = composite.mk(this.yg(), 0, this.iz_1);
        var value = composite.mk(this.yg(), 1, this.jz_1);
        tmp$ret$0 = this.hz(key, value);
        break $l$block;
      }
      var key_0 = get_NULL();
      var value_0 = get_NULL();
      mainLoop: while (true) {
        var idx = composite.pk(this.yg());
        switch (idx) {
          case -1:
            break mainLoop;
          case 0:
            key_0 = composite.mk(this.yg(), 0, this.iz_1);
            break;
          case 1:
            value_0 = composite.mk(this.yg(), 1, this.jz_1);
            break;
          default:
            throw SerializationException_init_$Create$_0('Invalid index: ' + idx);
        }
      }
      if (key_0 === get_NULL())
        throw SerializationException_init_$Create$_0("Element 'key' is missing");
      if (value_0 === get_NULL())
        throw SerializationException_init_$Create$_0("Element 'value' is missing");
      var tmp = (key_0 == null ? true : !(key_0 == null)) ? key_0 : THROW_CCE();
      tmp$ret$0 = this.hz(tmp, (value_0 == null ? true : !(value_0 == null)) ? value_0 : THROW_CCE());
    }
    var result = tmp$ret$0;
    composite.ak(descriptor);
    return result;
  };
  var properties_initialized_Tuples_kt_3vs7ar;
  function _init_properties_Tuples_kt__dz0qyd() {
    if (!properties_initialized_Tuples_kt_3vs7ar) {
      properties_initialized_Tuples_kt_3vs7ar = true;
      NULL = new Object();
    }
  }
  function UIntSerializer() {
    UIntSerializer_instance = this;
    this.vz_1 = InlinePrimitiveDescriptor('kotlin.UInt', serializer_5(IntCompanionObject_instance));
  }
  protoOf(UIntSerializer).yg = function () {
    return this.vz_1;
  };
  protoOf(UIntSerializer).wz = function (encoder, value) {
    var tmp = encoder.el(this.vz_1);
    // Inline function 'kotlin.UInt.toInt' call
    var tmp$ret$0 = _UInt___get_data__impl__f0vqqw(value);
    tmp.xk(tmp$ret$0);
  };
  protoOf(UIntSerializer).zg = function (encoder, value) {
    return this.wz(encoder, value instanceof UInt ? value.yf_1 : THROW_CCE());
  };
  protoOf(UIntSerializer).xz = function (decoder) {
    // Inline function 'kotlin.toUInt' call
    var this_0 = decoder.wj(this.vz_1).pj();
    return _UInt___init__impl__l7qpdl(this_0);
  };
  protoOf(UIntSerializer).ah = function (decoder) {
    return new UInt(this.xz(decoder));
  };
  var UIntSerializer_instance;
  function UIntSerializer_getInstance() {
    if (UIntSerializer_instance == null)
      new UIntSerializer();
    return UIntSerializer_instance;
  }
  function ULongSerializer() {
    ULongSerializer_instance = this;
    this.yz_1 = InlinePrimitiveDescriptor('kotlin.ULong', serializer_6(Companion_getInstance_3()));
  }
  protoOf(ULongSerializer).yg = function () {
    return this.yz_1;
  };
  protoOf(ULongSerializer).zz = function (encoder, value) {
    var tmp = encoder.el(this.yz_1);
    // Inline function 'kotlin.ULong.toLong' call
    var tmp$ret$0 = _ULong___get_data__impl__fggpzb(value);
    tmp.yk(tmp$ret$0);
  };
  protoOf(ULongSerializer).zg = function (encoder, value) {
    return this.zz(encoder, value instanceof ULong ? value.ig_1 : THROW_CCE());
  };
  protoOf(ULongSerializer).a10 = function (decoder) {
    // Inline function 'kotlin.toULong' call
    var this_0 = decoder.wj(this.yz_1).qj();
    return _ULong___init__impl__c78o9k(this_0);
  };
  protoOf(ULongSerializer).ah = function (decoder) {
    return new ULong(this.a10(decoder));
  };
  var ULongSerializer_instance;
  function ULongSerializer_getInstance() {
    if (ULongSerializer_instance == null)
      new ULongSerializer();
    return ULongSerializer_instance;
  }
  function UByteSerializer() {
    UByteSerializer_instance = this;
    this.b10_1 = InlinePrimitiveDescriptor('kotlin.UByte', serializer_7(ByteCompanionObject_instance));
  }
  protoOf(UByteSerializer).yg = function () {
    return this.b10_1;
  };
  protoOf(UByteSerializer).c10 = function (encoder, value) {
    var tmp = encoder.el(this.b10_1);
    // Inline function 'kotlin.UByte.toByte' call
    var tmp$ret$0 = _UByte___get_data__impl__jof9qr(value);
    tmp.vk(tmp$ret$0);
  };
  protoOf(UByteSerializer).zg = function (encoder, value) {
    return this.c10(encoder, value instanceof UByte ? value.of_1 : THROW_CCE());
  };
  protoOf(UByteSerializer).d10 = function (decoder) {
    // Inline function 'kotlin.toUByte' call
    var this_0 = decoder.wj(this.b10_1).nj();
    return _UByte___init__impl__g9hnc4(this_0);
  };
  protoOf(UByteSerializer).ah = function (decoder) {
    return new UByte(this.d10(decoder));
  };
  var UByteSerializer_instance;
  function UByteSerializer_getInstance() {
    if (UByteSerializer_instance == null)
      new UByteSerializer();
    return UByteSerializer_instance;
  }
  function UShortSerializer() {
    UShortSerializer_instance = this;
    this.e10_1 = InlinePrimitiveDescriptor('kotlin.UShort', serializer_8(ShortCompanionObject_instance));
  }
  protoOf(UShortSerializer).yg = function () {
    return this.e10_1;
  };
  protoOf(UShortSerializer).f10 = function (encoder, value) {
    var tmp = encoder.el(this.e10_1);
    // Inline function 'kotlin.UShort.toShort' call
    var tmp$ret$0 = _UShort___get_data__impl__g0245(value);
    tmp.wk(tmp$ret$0);
  };
  protoOf(UShortSerializer).zg = function (encoder, value) {
    return this.f10(encoder, value instanceof UShort ? value.sg_1 : THROW_CCE());
  };
  protoOf(UShortSerializer).g10 = function (decoder) {
    // Inline function 'kotlin.toUShort' call
    var this_0 = decoder.wj(this.e10_1).oj();
    return _UShort___init__impl__jigrne(this_0);
  };
  protoOf(UShortSerializer).ah = function (decoder) {
    return new UShort(this.g10(decoder));
  };
  var UShortSerializer_instance;
  function UShortSerializer_getInstance() {
    if (UShortSerializer_instance == null)
      new UShortSerializer();
    return UShortSerializer_instance;
  }
  function get_EmptySerializersModuleLegacyJs() {
    _init_properties_SerializersModule_kt__u78ha3();
    return EmptySerializersModule;
  }
  var EmptySerializersModule;
  function SerializersModule() {
  }
  protoOf(SerializersModule).uh = function (kClass, typeArgumentsSerializers, $super) {
    typeArgumentsSerializers = typeArgumentsSerializers === VOID ? emptyList() : typeArgumentsSerializers;
    return $super === VOID ? this.vh(kClass, typeArgumentsSerializers) : $super.vh.call(this, kClass, typeArgumentsSerializers);
  };
  function SerialModuleImpl(class2ContextualFactory, polyBase2Serializers, polyBase2DefaultSerializerProvider, polyBase2NamedSerializers, polyBase2DefaultDeserializerProvider, hasInterfaceContextualSerializers) {
    SerializersModule.call(this);
    this.h10_1 = class2ContextualFactory;
    this.i10_1 = polyBase2Serializers;
    this.j10_1 = polyBase2DefaultSerializerProvider;
    this.k10_1 = polyBase2NamedSerializers;
    this.l10_1 = polyBase2DefaultDeserializerProvider;
    this.m10_1 = hasInterfaceContextualSerializers;
  }
  protoOf(SerialModuleImpl).th = function () {
    return this.m10_1;
  };
  protoOf(SerialModuleImpl).vl = function (baseClass, value) {
    if (!baseClass.i8(value))
      return null;
    var tmp0_safe_receiver = this.i10_1.q1(baseClass);
    var tmp = tmp0_safe_receiver == null ? null : tmp0_safe_receiver.q1(getKClassFromExpression(value));
    var registered = (!(tmp == null) ? isInterface(tmp, SerializationStrategy) : false) ? tmp : null;
    if (!(registered == null))
      return registered;
    var tmp_0 = this.j10_1.q1(baseClass);
    var tmp1_safe_receiver = (!(tmp_0 == null) ? typeof tmp_0 === 'function' : false) ? tmp_0 : null;
    return tmp1_safe_receiver == null ? null : tmp1_safe_receiver(value);
  };
  protoOf(SerialModuleImpl).ul = function (baseClass, serializedClassName) {
    var tmp0_safe_receiver = this.k10_1.q1(baseClass);
    var tmp;
    if (tmp0_safe_receiver == null) {
      tmp = null;
    } else {
      // Inline function 'kotlin.collections.get' call
      tmp = (isInterface(tmp0_safe_receiver, KtMap) ? tmp0_safe_receiver : THROW_CCE()).q1(serializedClassName);
    }
    var tmp_0 = tmp;
    var registered = (!(tmp_0 == null) ? isInterface(tmp_0, KSerializer) : false) ? tmp_0 : null;
    if (!(registered == null))
      return registered;
    var tmp_1 = this.l10_1.q1(baseClass);
    var tmp1_safe_receiver = (!(tmp_1 == null) ? typeof tmp_1 === 'function' : false) ? tmp_1 : null;
    return tmp1_safe_receiver == null ? null : tmp1_safe_receiver(serializedClassName);
  };
  protoOf(SerialModuleImpl).vh = function (kClass, typeArgumentsSerializers) {
    var tmp0_safe_receiver = this.h10_1.q1(kClass);
    var tmp = tmp0_safe_receiver == null ? null : tmp0_safe_receiver.n10(typeArgumentsSerializers);
    return (tmp == null ? true : isInterface(tmp, KSerializer)) ? tmp : null;
  };
  var properties_initialized_SerializersModule_kt_fjigjn;
  function _init_properties_SerializersModule_kt__u78ha3() {
    if (!properties_initialized_SerializersModule_kt_fjigjn) {
      properties_initialized_SerializersModule_kt_fjigjn = true;
      EmptySerializersModule = new SerialModuleImpl(emptyMap(), emptyMap(), emptyMap(), emptyMap(), emptyMap(), false);
    }
  }
  function EmptySerializersModule_0() {
    return get_EmptySerializersModuleLegacyJs();
  }
  function SerializableWith(serializer) {
    this.o10_1 = serializer;
  }
  protoOf(SerializableWith).equals = function (other) {
    if (!(other instanceof SerializableWith))
      return false;
    var tmp0_other_with_cast = other instanceof SerializableWith ? other : THROW_CCE();
    if (!this.o10_1.equals(tmp0_other_with_cast.o10_1))
      return false;
    return true;
  };
  protoOf(SerializableWith).hashCode = function () {
    return imul(getStringHashCode('serializer'), 127) ^ this.o10_1.hashCode();
  };
  protoOf(SerializableWith).toString = function () {
    return '@kotlinx.serialization.SerializableWith(' + 'serializer=' + toString(this.o10_1) + ')';
  };
  function createCache(factory) {
    return new createCache$1(factory);
  }
  function createParametrizedCache(factory) {
    return new createParametrizedCache$1(factory);
  }
  function isInterface_0(_this__u8e3s4) {
    return get_isInterfaceHack(_this__u8e3s4);
  }
  function getChecked(_this__u8e3s4, index) {
    if (!(0 <= index ? index <= (_this__u8e3s4.length - 1 | 0) : false))
      throw IndexOutOfBoundsException_init_$Create$('Index ' + index + ' out of bounds ' + get_indices(_this__u8e3s4).toString());
    return _this__u8e3s4[index];
  }
  function getChecked_0(_this__u8e3s4, index) {
    if (!(0 <= index ? index <= (_this__u8e3s4.length - 1 | 0) : false))
      throw IndexOutOfBoundsException_init_$Create$('Index ' + index + ' out of bounds ' + get_indices_0(_this__u8e3s4).toString());
    return _this__u8e3s4[index];
  }
  function initBuiltins() {
    return mapOf([to(PrimitiveClasses_getInstance().g9(), serializer_0(StringCompanionObject_instance)), to(getKClass(Char), serializer_9(Companion_getInstance_2())), to(PrimitiveClasses_getInstance().j9(), CharArraySerializer()), to(PrimitiveClasses_getInstance().e9(), serializer_10(DoubleCompanionObject_instance)), to(PrimitiveClasses_getInstance().p9(), DoubleArraySerializer()), to(PrimitiveClasses_getInstance().d9(), serializer_11(FloatCompanionObject_instance)), to(PrimitiveClasses_getInstance().o9(), FloatArraySerializer()), to(getKClass(Long), serializer_6(Companion_getInstance_3())), to(PrimitiveClasses_getInstance().n9(), LongArraySerializer()), to(getKClass(ULong), serializer_2(Companion_getInstance_4())), to(getKClass(ULongArray), ULongArraySerializer()), to(PrimitiveClasses_getInstance().b9(), serializer_5(IntCompanionObject_instance)), to(PrimitiveClasses_getInstance().m9(), IntArraySerializer()), to(getKClass(UInt), serializer_1(Companion_getInstance_5())), to(getKClass(UIntArray), UIntArraySerializer()), to(PrimitiveClasses_getInstance().a9(), serializer_8(ShortCompanionObject_instance)), to(PrimitiveClasses_getInstance().l9(), ShortArraySerializer()), to(getKClass(UShort), serializer_4(Companion_getInstance_6())), to(getKClass(UShortArray), UShortArraySerializer()), to(PrimitiveClasses_getInstance().z8(), serializer_7(ByteCompanionObject_instance)), to(PrimitiveClasses_getInstance().k9(), ByteArraySerializer()), to(getKClass(UByte), serializer_3(Companion_getInstance_7())), to(getKClass(UByteArray), UByteArraySerializer()), to(PrimitiveClasses_getInstance().y8(), serializer_12(BooleanCompanionObject_instance)), to(PrimitiveClasses_getInstance().i9(), BooleanArraySerializer()), to(getKClass(Unit), serializer_13(Unit_instance)), to(PrimitiveClasses_getInstance().x8(), NothingSerializer()), to(getKClass(Duration), serializer_14(Companion_getInstance())), to(getKClass(Instant), serializer_15(Companion_getInstance_0())), to(getKClass(Uuid), serializer_16(Companion_getInstance_1()))]);
  }
  function get_isInterfaceHack(_this__u8e3s4) {
    if (_this__u8e3s4 === PrimitiveClasses_getInstance().x8())
      return false;
    // Inline function 'kotlin.js.asDynamic' call
    var tmp0_safe_receiver = get_js(_this__u8e3s4).$metadata$;
    return (tmp0_safe_receiver == null ? null : tmp0_safe_receiver.kind) == 'interface';
  }
  function compiledSerializerImpl(_this__u8e3s4) {
    var tmp0_elvis_lhs = constructSerializerForGivenTypeArgs(_this__u8e3s4, []);
    var tmp;
    if (tmp0_elvis_lhs == null) {
      var tmp_0;
      if (_this__u8e3s4 === PrimitiveClasses_getInstance().x8()) {
        tmp_0 = NothingSerializer_getInstance();
      } else {
        // Inline function 'kotlin.js.asDynamic' call
        var tmp1_safe_receiver = get_js(_this__u8e3s4).Companion;
        tmp_0 = tmp1_safe_receiver == null ? null : tmp1_safe_receiver.serializer();
      }
      var tmp_1 = tmp_0;
      tmp = (!(tmp_1 == null) ? isInterface(tmp_1, KSerializer) : false) ? tmp_1 : null;
    } else {
      tmp = tmp0_elvis_lhs;
    }
    return tmp;
  }
  function platformSpecificSerializerNotRegistered(_this__u8e3s4) {
    throw SerializationException_init_$Create$_0(notRegisteredMessage(_this__u8e3s4) + 'To get enum serializer on Kotlin/JS, it should be annotated with @Serializable annotation.');
  }
  function isReferenceArray(rootClass) {
    return rootClass.equals(PrimitiveClasses_getInstance().f9());
  }
  function constructSerializerForGivenTypeArgs(_this__u8e3s4, args) {
    var tmp;
    try {
      // Inline function 'kotlin.reflect.findAssociatedObject' call
      var assocObject = findAssociatedObject(_this__u8e3s4, getKClass(SerializableWith));
      var tmp_0;
      if (!(assocObject == null) ? isInterface(assocObject, KSerializer) : false) {
        tmp_0 = isInterface(assocObject, KSerializer) ? assocObject : THROW_CCE();
      } else {
        if (!(assocObject == null) ? isInterface(assocObject, SerializerFactory) : false) {
          var tmp_1 = assocObject.os(args.slice());
          tmp_0 = isInterface(tmp_1, KSerializer) ? tmp_1 : THROW_CCE();
        } else {
          tmp_0 = null;
        }
      }
      tmp = tmp_0;
    } catch ($p) {
      var tmp_2;
      var e = $p;
      tmp_2 = null;
      tmp = tmp_2;
    }
    return tmp;
  }
  function toNativeArrayImpl(_this__u8e3s4, eClass) {
    // Inline function 'kotlin.collections.toTypedArray' call
    return copyToArray(_this__u8e3s4);
  }
  function createCache$1($factory) {
    this.p10_1 = $factory;
  }
  protoOf(createCache$1).wh = function (key) {
    return this.p10_1(key);
  };
  function createParametrizedCache$1($factory) {
    this.q10_1 = $factory;
  }
  protoOf(createParametrizedCache$1).xh = function (key, types) {
    // Inline function 'kotlin.runCatching' call
    var tmp;
    try {
      // Inline function 'kotlin.Companion.success' call
      var value = this.q10_1(key, types);
      tmp = _Result___init__impl__xyqfz8(value);
    } catch ($p) {
      var tmp_0;
      if ($p instanceof Error) {
        var e = $p;
        // Inline function 'kotlin.Companion.failure' call
        tmp_0 = _Result___init__impl__xyqfz8(createFailure(e));
      } else {
        throw $p;
      }
      tmp = tmp_0;
    }
    return tmp;
  };
  //region block: post-declaration
  protoOf(SerialDescriptorImpl).yh = get_isNullable;
  protoOf(SerialDescriptorImpl).ei = get_isInline;
  protoOf(AbstractDecoder).mk = decodeSerializableElement$default;
  protoOf(AbstractDecoder).yj = decodeSerializableValue;
  protoOf(AbstractDecoder).ok = decodeSequentially;
  protoOf(AbstractDecoder).qk = decodeCollectionSize;
  protoOf(AbstractEncoder).rl = encodeNotNullMark;
  protoOf(AbstractEncoder).sl = beginCollection;
  protoOf(AbstractEncoder).ql = encodeSerializableValue;
  protoOf(AbstractEncoder).tl = shouldEncodeElementDefault;
  protoOf(ListLikeDescriptor).yh = get_isNullable;
  protoOf(ListLikeDescriptor).ei = get_isInline;
  protoOf(ListLikeDescriptor).gi = get_annotations;
  protoOf(MapLikeDescriptor).yh = get_isNullable;
  protoOf(MapLikeDescriptor).ei = get_isInline;
  protoOf(MapLikeDescriptor).gi = get_annotations;
  protoOf(PluginGeneratedSerialDescriptor).yh = get_isNullable;
  protoOf(PluginGeneratedSerialDescriptor).ei = get_isInline;
  protoOf(InlinePrimitiveDescriptor$1).cs = typeParametersSerializers;
  protoOf(NothingSerialDescriptor).yh = get_isNullable;
  protoOf(NothingSerialDescriptor).ei = get_isInline;
  protoOf(NothingSerialDescriptor).gi = get_annotations;
  protoOf(PrimitiveSerialDescriptor_0).yh = get_isNullable;
  protoOf(PrimitiveSerialDescriptor_0).ei = get_isInline;
  protoOf(PrimitiveSerialDescriptor_0).gi = get_annotations;
  protoOf(TaggedDecoder).mk = decodeSerializableElement$default;
  protoOf(TaggedDecoder).yj = decodeSerializableValue;
  protoOf(TaggedDecoder).ok = decodeSequentially;
  protoOf(TaggedDecoder).qk = decodeCollectionSize;
  //endregion
  //region block: exports
  _.$_$ = _.$_$ || {};
  _.$_$.a = SerializationException_init_$Init$_0;
  _.$_$.b = SerializationException_init_$Create$_0;
  _.$_$.c = UnknownFieldException_init_$Create$;
  _.$_$.d = SEALED_getInstance;
  _.$_$.e = STRING_getInstance;
  _.$_$.f = CONTEXTUAL_getInstance;
  _.$_$.g = ENUM_getInstance;
  _.$_$.h = CLASS_getInstance;
  _.$_$.i = LIST_getInstance;
  _.$_$.j = MAP_getInstance;
  _.$_$.k = OBJECT_getInstance;
  _.$_$.l = BooleanSerializer_getInstance;
  _.$_$.m = StringSerializer_getInstance;
  _.$_$.n = ListSerializer;
  _.$_$.o = MapSerializer;
  _.$_$.p = serializer_0;
  _.$_$.q = serializer_4;
  _.$_$.r = serializer_1;
  _.$_$.s = serializer_3;
  _.$_$.t = serializer_2;
  _.$_$.u = PolymorphicKind;
  _.$_$.v = PrimitiveKind;
  _.$_$.w = PrimitiveSerialDescriptor;
  _.$_$.x = get_annotations;
  _.$_$.y = get_isInline;
  _.$_$.z = get_isNullable;
  _.$_$.a1 = SerialDescriptor;
  _.$_$.b1 = ENUM;
  _.$_$.c1 = buildSerialDescriptor;
  _.$_$.d1 = getContextualDescriptor;
  _.$_$.e1 = AbstractDecoder;
  _.$_$.f1 = AbstractEncoder;
  _.$_$.g1 = CompositeDecoder;
  _.$_$.h1 = CompositeEncoder;
  _.$_$.i1 = Decoder;
  _.$_$.j1 = Encoder;
  _.$_$.k1 = AbstractPolymorphicSerializer;
  _.$_$.l1 = ArrayListSerializer;
  _.$_$.m1 = ElementMarker;
  _.$_$.n1 = typeParametersSerializers;
  _.$_$.o1 = GeneratedSerializer;
  _.$_$.p1 = InlinePrimitiveDescriptor;
  _.$_$.q1 = NamedValueDecoder;
  _.$_$.r1 = PluginGeneratedSerialDescriptor;
  _.$_$.s1 = SerializerFactory;
  _.$_$.t1 = createSimpleEnumSerializer;
  _.$_$.u1 = jsonCachedSerialNames;
  _.$_$.v1 = throwMissingFieldException;
  _.$_$.w1 = EmptySerializersModule_0;
  _.$_$.x1 = DeserializationStrategy;
  _.$_$.y1 = KSerializer;
  _.$_$.z1 = MissingFieldException;
  _.$_$.a2 = SealedClassSerializer;
  _.$_$.b2 = SerializationException;
  _.$_$.c2 = SerializationStrategy;
  _.$_$.d2 = findPolymorphicSerializer_0;
  _.$_$.e2 = findPolymorphicSerializer;
  _.$_$.f2 = serializer;
  //endregion
  return _;
}));

//# sourceMappingURL=kotlinx-serialization-kotlinx-serialization-core.js.map
