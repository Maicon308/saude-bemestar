from rest_framework import viewsets
from rest_framework.decorators import action
from rest_framework.response import Response
from rest_framework.permissions import AllowAny
from .models import Habito
from .serializers import HabitoSerializer

class HabitoViewSet(viewsets.ModelViewSet):
    """
    ViewSet para gerenciar hábitos de saúde e bem-estar
    
    Endpoints:
    - GET /api/habitos/ - lista todos os hábitos
    - POST /api/habitos/ - cria um novo hábito
    - GET /api/habitos/{id}/ - obtém um hábito específico
    - PUT /api/habitos/{id}/ - atualiza um hábito
    - DELETE /api/habitos/{id}/ - deleta um hábito
    """
    queryset = Habito.objects.all()
    serializer_class = HabitoSerializer
    permission_classes = [AllowAny]
    
    @action(detail=False, methods=['get'])
    def resumo(self, request):
        """
        Ação customizada para obter um resumo dos hábitos
        """
        total = self.queryset.count()
        return Response({'total_habitos': total})
