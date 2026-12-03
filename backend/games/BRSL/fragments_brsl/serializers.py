from rest_framework import serializers
from games.BRSL.fragments_brsl.models import Event, Character, Choice, Fragment, SchoolLocations
from collections import OrderedDict


class BRSLCharacterSerializer(serializers.ModelSerializer):
    name = serializers.SerializerMethodField()
    id = serializers.CharField(source='slug')
    class Meta:
        model = Character
        fields = ['id', 'index', 'name']
    def get_name(self,obj):
        return {
            language: getattr(obj, f'char_{language}')
            for language in ('en', 'ja', 'sc', 'tc')
            if getattr(obj, f'char_{language}')
        }

class BRSLFragmentSerializer(serializers.ModelSerializer):
    name = serializers.SerializerMethodField()
    eff = serializers.SerializerMethodField()
    desc = serializers.SerializerMethodField()
    class Meta:
        model = Fragment
        fields = ['index', 'size', 'gear', 'name', 'eff', 'desc', 'actTag0', 'min1_0', 'max1_0', 'min2_0', 'max2_0', 'actTag1', 'min1_1', 'max1_1' ]
    
    def to_representation(self, instance):
        result = super(BRSLFragmentSerializer, self).to_representation(instance)
        return OrderedDict((k, v) for k, v in result.items() 
                           if v is not None and v != [] and v != '' and v is not False and v != {})

    def get_name(self,obj):
        return {
            language: getattr(obj, f'frag_{language}').name
            for language in ('en', 'ja', 'sc', 'tc')
            if getattr(obj, f'frag_{language}').name
        }
    def get_eff(self,obj):
        return {
            language: getattr(obj, f'frag_{language}').eff
            for language in ('en', 'ja', 'sc', 'tc')
            if getattr(obj, f'frag_{language}').eff
        }
    def get_desc(self,obj):
        return {
            language: getattr(obj, f'frag_{language}').desc
            for language in ('en', 'ja', 'sc', 'tc')
            if getattr(obj, f'frag_{language}').desc
        }

class BRSLChoiceSerializer(serializers.ModelSerializer):
    choice = serializers.SerializerMethodField()
    class Meta:
        model = Choice
        fields = ['index', 'choice']
    def get_choice(self,obj):
        return {
            language: getattr(obj, f'choice_{language}')
            for language in ('en', 'ja', 'sc', 'tc')
            if getattr(obj, f'choice_{language}')
        }

class BRSLSchoolLocationSerializer(serializers.ModelSerializer):
    class Meta:
        model = SchoolLocations
        fields = ['loc_en', 'loc_ja', 'loc_sc', 'loc_tc']

    def to_representation(self, instance):
        return {
            language: getattr(instance, f'loc_{language}')
            for language in ('en', 'ja', 'sc', 'tc')
            if getattr(instance, f'loc_{language}')
        }

class BRSLEventSerializer(serializers.ModelSerializer):
    character = BRSLCharacterSerializer()
    choices = BRSLChoiceSerializer(many=True)
    fragment = BRSLFragmentSerializer(many=True)
    location = BRSLSchoolLocationSerializer()
    class Meta:
        model = Event
        fields = ['index', 'location', 'character', 'choices', 'fragment', 'isDLC']
    def to_representation(self, instance):
        result = super(BRSLEventSerializer, self).to_representation(instance)
        return OrderedDict((k, v) for k, v in result.items() 
                           if v not in [None, [], '', False, {}])