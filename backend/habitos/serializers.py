from rest_framework import serializers
from .models import Habito

class HabitoSerializer(serializers.ModelSerializer):
    """
    Serializador para o modelo Habito
    """
    class Meta:
        model = Habito
        fields = ['id', 'titulo', 'descricao', 'criado_em']
        read_only_fields = ['id', 'criado_em']
