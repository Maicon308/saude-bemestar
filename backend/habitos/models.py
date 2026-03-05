from django.db import models

class Habito(models.Model):
    """
    Modelo para armazenar os hábitos de saúde e bem-estar
    """
    titulo = models.CharField(max_length=200, verbose_name="Título")
    descricao = models.TextField(verbose_name="Descrição")
    criado_em = models.DateTimeField(auto_now_add=True, verbose_name="Criado em")
    
    class Meta:
        verbose_name = "Hábito"
        verbose_name_plural = "Hábitos"
        ordering = ['-criado_em']
    
    def __str__(self):
        return self.titulo
