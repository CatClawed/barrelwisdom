
from collections import OrderedDict
from rest_framework import serializers
from games.BR1.skills_br1.models import Skill

class BR1SkillSerializer(serializers.ModelSerializer):
    name = serializers.SerializerMethodField()
    effect = serializers.SerializerMethodField()
    character = serializers.SerializerMethodField()
    rng = serializers.SerializerMethodField()

    class Meta:
        model = Skill
        fields = ['index', 'name', 'effect', 'character', 'rng', 'atk', 'dfn', 'sup', 'tec', 'lvl', 'wt', 'mp', 'slots', 'isRankUp']

    def get_name(self, obj):
        return {'en': obj.name} if obj.name else {}

    def get_effect(self, obj):
        return {'en': obj.effect} if obj.effect else {}

    def get_character(self, obj):
        return {'en': obj.character} if obj.character else {}

    def get_rng(self, obj):
        return {'en': obj.rng} if obj.rng else {}

    def to_representation(self, instance):
        result = super(BR1SkillSerializer, self).to_representation(instance)
        return OrderedDict((k, v) for k, v in result.items() 
                           if v not in [None, [], '', {}])