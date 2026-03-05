from django.contrib import admin
from .models import Habito

@admin.register(Habito)
class HabitoAdmin(admin.ModelAdmin):
    list_display = ('titulo', 'criado_em')
    search_fields = ('titulo', 'descricao')
    list_filter = ('criado_em',)
    ordering = ('-criado_em',)
