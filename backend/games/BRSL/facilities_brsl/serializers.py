from games.BRSL.facilities_brsl.models import Facility, FacilityEffect, FacilitySet, FacilityEffData, FacilityEffLine, FacilityIng, IngData
from games.BRSL.items_brsl.serializers import BRSLEffectSerializer, BRSLCategorySerializer, BRSLItemNameSerializer
from rest_framework import serializers
from collections import OrderedDict
from games._helpers.serializer_helper import LegacyTranslatedField

class BRSLFacilityEffectSerializer(serializers.ModelSerializer):
    name = LegacyTranslatedField(obj_prefix='eff', field_name='name')
    desc = LegacyTranslatedField(obj_prefix='eff', field_name='desc')
    class Meta:
        model = FacilityEffect
        fields = ['name', 'desc']#, 'act0', 'val0','act1', 'val1','act2', 'val2']
    def to_representation(self, instance):
        result = super(BRSLFacilityEffectSerializer, self).to_representation(instance)
        return OrderedDict((k, v) for k, v in result.items() 
                           if v not in [None, [], '', False, {}])

class BRSLFacilityEffDataSerializer(serializers.ModelSerializer):
    effect = BRSLFacilityEffectSerializer()
    class Meta:
        model = FacilityEffData
        fields = ['effect']

class BRSLFacilityEffLineSerializer(serializers.ModelSerializer):
    effectdata = BRSLFacilityEffDataSerializer(many=True)
    class Meta:
        model = FacilityEffLine
        fields = ['effectdata', 'line']
        
class BRSLIngDatSerializer(serializers.ModelSerializer):
    effect = BRSLEffectSerializer()
    item = BRSLItemNameSerializer()
    category = BRSLCategorySerializer()
    class Meta:
        model = IngData
        fields = ['num', 'item', 'category', 'effect']
    def to_representation(self, instance):
        result = super(BRSLIngDatSerializer, self).to_representation(instance)
        return OrderedDict((k, v) for k, v in result.items() 
                           if v not in [None, [], '', False, {}])
        
class BRSLFacilityIngSerializer(serializers.ModelSerializer):
    data = BRSLIngDatSerializer(many=True)
    class Meta:
        model = FacilityIng
        fields = ['level', 'data']
    def to_representation(self, instance):
        result = super(BRSLFacilityIngSerializer, self).to_representation(instance)
        return OrderedDict((k, v) for k, v in result.items() 
                           if v not in [None, [], '', False, {}])
        

class BRSLFacilityNameSerializer(serializers.ModelSerializer):
    id = serializers.CharField(source='slug')
    name = LegacyTranslatedField(obj_prefix='facility', field_name='name')
    class Meta:
        model = Facility
        fields = ['id', 'index', 'name']
        
class BRSLFacilitySimpleSerializer(serializers.ModelSerializer):
    id = serializers.CharField(source='slug')
    name = LegacyTranslatedField(obj_prefix='facility', field_name='name')
    class Meta:
        model = Facility
        fields = ['id', 'index', 'name', 'size', 'isDLC']
    def to_representation(self, instance):
        result = super(BRSLFacilitySimpleSerializer, self).to_representation(instance)
        return OrderedDict((k, v) for k, v in result.items() 
                           if v not in [None, [], '', False, {}])

class BRSLFacilitySerializer(serializers.ModelSerializer):
    id = serializers.CharField(source='slug')
    name = LegacyTranslatedField(obj_prefix='facility', field_name='name')
    desc = LegacyTranslatedField(obj_prefix='facility', field_name='desc')
    facilityeffline_set = BRSLFacilityEffLineSerializer(many=True)
    facilitying_set = BRSLFacilityIngSerializer(many=True)
    class Meta:
        model = Facility
        fields = ['id', 'index', 'name', 'desc', 'char', 'size', 'isDLC', 'facilityeffline_set', 'facilitying_set']
    def to_representation(self, instance):
        result = super(BRSLFacilitySerializer, self).to_representation(instance)
        return OrderedDict((k, v) for k, v in result.items() 
                           if v not in [None, [], '', False, {}])

class BRSLFacilitySetSerializer(serializers.ModelSerializer):
    effect = BRSLFacilityEffectSerializer()
    facilities = BRSLFacilityNameSerializer(many=True)
    class Meta:
        model = FacilitySet
        fields = ['index', 'effect', 'facilities']