from games.BRSL.skills_brsl.models import Skill
from games.BRSL.fragments_brsl.models import Character
from rest_framework import serializers
from collections import OrderedDict
from games._helpers.serializer_helper import LegacyTranslatedField


class BRSLSkillSerializer(serializers.ModelSerializer):
    name = LegacyTranslatedField(obj_prefix='skill', field_name='name')
    desc = LegacyTranslatedField(obj_prefix='skill', field_name='desc')
    class Meta:
        model = Skill
        fields = ['index', 'name', 'desc', 'level', 'ether', 'ether_rec', 'knockback', 'range', 'cycle','attTag0','actTag0','min_1_0','max_1_0','min_2_0','max_2_0','attTag1','actTag1','min_1_1','max_1_1','min_2_1','max_2_1']
    def to_representation(self, instance):
        result = super(BRSLSkillSerializer, self).to_representation(instance)
        return OrderedDict((k, v) for k, v in result.items() 
                           if v not in [None, [], '', False, {}])

# Guess I need to create a null or skill character
class BRSLCharacterSkillSerializer(serializers.ModelSerializer):
    skill_set = BRSLSkillSerializer(many=True)
    id = serializers.CharField(source='slug')
    name = serializers.SerializerMethodField()
    class Meta:
        model = Character
        fields = ['id', 'index', 'name', 'skill_set']
    def get_name(self,obj):
        return {
            language: getattr(obj, f'char_{language}')
            for language in ('en', 'ja', 'sc', 'tc')
            if getattr(obj, f'char_{language}')
        }
    def to_representation(self, instance):
        result = super(BRSLCharacterSkillSerializer, self).to_representation(instance)
        return OrderedDict((k, v) for k, v in result.items() 
                           if v not in [None, [], '', False, {}])